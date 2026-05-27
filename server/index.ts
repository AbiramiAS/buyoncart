import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { PrismaClient, Role } from "@prisma/client";
import Razorpay from "razorpay";
import { z } from "zod";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.API_PORT || 4000);
const jwtSecret = process.env.JWT_SECRET || "development-secret";
const razorpayKeyId = process.env.RAZORPAY_KEY_ID || "";
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || "";
const razorpay =
  razorpayKeyId && razorpayKeySecret
    ? new Razorpay({
        key_id: razorpayKeyId,
        key_secret: razorpayKeySecret,
      })
    : null;

app.use(cors());
app.use(express.json());

function signToken(userId: string, role: Role) {
  return jwt.sign({ userId, role }, jwtSecret, { expiresIn: "7d" });
}

async function getUserFromRequest(req: express.Request) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;

  try {
    const payload = jwt.verify(token, jwtSecret) as { userId: string; role: Role };
    return prisma.user.findUnique({ where: { id: payload.userId } });
  } catch {
    return null;
  }
}

function requireAuth(handler: express.RequestHandler): express.RequestHandler {
  return async (req, res, next) => {
    const user = await getUserFromRequest(req);
    if (!user) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }
    res.locals.user = user;
    return handler(req, res, next);
  };
}

function requireAdmin(handler: express.RequestHandler): express.RequestHandler {
  return requireAuth((req, res, next) => {
    if (res.locals.user.role !== "ADMIN") {
      res.status(403).json({ message: "Admin access required" });
      return;
    }
    return handler(req, res, next);
  });
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "shoppilot-api" });
});

app.get("/api/products", async (req, res) => {
  const query = String(req.query.q || "");
  const category = String(req.query.category || "");
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      name: query ? { contains: query, mode: "insensitive" } : undefined,
      category: category ? { slug: category } : undefined,
    },
    include: { category: true, reviews: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(products);
});

app.get("/api/products/:slug", async (req, res) => {
  const slug = String(req.params.slug);
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true, reviews: { include: { user: { select: { name: true } } } } },
  });

  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(product);
});

app.post("/api/auth/register", async (req, res) => {
  const input = z
    .object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(6),
    })
    .parse(req.body);

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await prisma.user.create({
    data: { name: input.name, email: input.email.toLowerCase(), passwordHash },
    select: { id: true, name: true, email: true, role: true },
  });

  res.status(201).json({ user, token: signToken(user.id, user.role) });
});

app.post("/api/auth/login", async (req, res) => {
  const input = z.object({ email: z.string().email(), password: z.string() }).parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });

  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }

  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: signToken(user.id, user.role),
  });
});

app.get("/api/me", requireAuth((_req, res) => {
  const user = res.locals.user;
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
}));

app.get("/api/cart", requireAuth(async (_req, res) => {
  const user = res.locals.user;
  const cart = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: true },
  });
  res.json(cart);
}));

app.post("/api/cart", requireAuth(async (req, res) => {
  const user = res.locals.user;
  const input = z.object({ productId: z.string(), quantity: z.number().int().min(1) }).parse(req.body);
  const cartItem = await prisma.cartItem.upsert({
    where: { userId_productId: { userId: user.id, productId: input.productId } },
    create: { userId: user.id, productId: input.productId, quantity: input.quantity },
    update: { quantity: { increment: input.quantity } },
  });
  res.status(201).json(cartItem);
}));

app.get("/api/wishlist", requireAuth(async (_req, res) => {
  const user = res.locals.user;
  const wishlist = await prisma.wishlist.findMany({
    where: { userId: user.id },
    include: { product: true },
  });
  res.json(wishlist);
}));

app.post("/api/wishlist", requireAuth(async (req, res) => {
  const user = res.locals.user;
  const input = z.object({ productId: z.string() }).parse(req.body);
  const item = await prisma.wishlist.upsert({
    where: { userId_productId: { userId: user.id, productId: input.productId } },
    create: { userId: user.id, productId: input.productId },
    update: {},
  });
  res.status(201).json(item);
}));

app.get("/api/orders", requireAuth(async (_req, res) => {
  const user = res.locals.user;
  const orders = await prisma.order.findMany({
    where: user.role === "ADMIN" ? undefined : { userId: user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
}));

app.post("/api/orders", requireAuth(async (req, res) => {
  const user = res.locals.user;
  const input = z
    .object({
      address: z.string().min(10),
      items: z.array(z.object({ productId: z.string(), quantity: z.number().int().min(1), price: z.number().positive() })),
      discount: z.number().min(0).default(0),
    })
    .parse(req.body);

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = Math.max(0, subtotal - input.discount);
  const order = await prisma.order.create({
    data: {
      userId: user.id,
      address: input.address,
      subtotal,
      discount: input.discount,
      total,
      status: "PAID",
      items: {
        create: input.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: { items: true },
  });

  res.status(201).json(order);
}));

app.post("/api/payments/razorpay/order", async (req, res) => {
  if (!razorpay) {
    res.status(503).json({
      message: "Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
    });
    return;
  }

  const input = z
    .object({
      amount: z.number().positive(),
      currency: z.string().default("INR"),
      receipt: z.string().optional(),
      notes: z.record(z.string()).optional(),
    })
    .parse(req.body);

  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(input.amount * 100),
    currency: input.currency,
    receipt: input.receipt || `receipt_${Date.now()}`,
    notes: input.notes,
  });

  res.status(201).json({
    id: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    receipt: razorpayOrder.receipt,
    keyId: razorpayKeyId,
  });
});

app.post("/api/payments/razorpay/verify", async (req, res) => {
  if (!razorpayKeySecret) {
    res.status(503).json({ message: "Razorpay is not configured." });
    return;
  }

  const input = z
    .object({
      razorpay_order_id: z.string(),
      razorpay_payment_id: z.string(),
      razorpay_signature: z.string(),
      orderId: z.string().optional(),
    })
    .parse(req.body);

  const body = `${input.razorpay_order_id}|${input.razorpay_payment_id}`;
  const expectedSignature = crypto.createHmac("sha256", razorpayKeySecret).update(body).digest("hex");
  const expected = Buffer.from(expectedSignature);
  const received = Buffer.from(input.razorpay_signature);

  if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
    res.status(400).json({ message: "Payment signature verification failed" });
    return;
  }

  if (input.orderId) {
    await prisma.order.update({
      where: { id: input.orderId },
      data: {
        status: "PAID",
        paymentId: input.razorpay_payment_id,
        razorpayOrderId: input.razorpay_order_id,
        razorpayPaymentId: input.razorpay_payment_id,
      },
    });
  }

  res.json({
    verified: true,
    razorpayOrderId: input.razorpay_order_id,
    razorpayPaymentId: input.razorpay_payment_id,
  });
});

app.post("/api/products/:productId/reviews", requireAuth(async (req, res) => {
  const user = res.locals.user;
  const productId = String(req.params.productId);
  const input = z.object({ rating: z.number().int().min(1).max(5), comment: z.string().min(3) }).parse(req.body);
  const review = await prisma.review.create({
    data: { userId: user.id, productId, rating: input.rating, comment: input.comment },
  });
  res.status(201).json(review);
}));

app.post("/api/admin/products", requireAdmin(async (req, res) => {
  const input = z
    .object({
      name: z.string().min(2),
      slug: z.string().min(2),
      description: z.string().min(10),
      price: z.number().positive(),
      imageUrl: z.string().url(),
      stock: z.number().int().min(0),
      categoryId: z.string(),
    })
    .parse(req.body);
  const product = await prisma.product.create({ data: input });
  res.status(201).json(product);
}));

app.post("/api/admin/coupons", requireAdmin(async (req, res) => {
  const input = z
    .object({
      code: z.string().min(3),
      type: z.enum(["PERCENT", "FLAT"]),
      value: z.number().positive(),
      isActive: z.boolean().default(true),
    })
    .parse(req.body);
  const coupon = await prisma.coupon.create({ data: { ...input, code: input.code.toUpperCase() } });
  res.status(201).json(coupon);
}));

app.post("/api/contact", async (req, res) => {
  const input = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(10) }).parse(req.body);
  await prisma.notification.create({
    data: { title: `Contact request from ${input.name}`, message: `${input.email}: ${input.message}` },
  });
  res.status(201).json({ message: "Message received" });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof z.ZodError) {
    res.status(400).json({ message: "Validation failed", issues: error.issues });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(port, () => {
  console.log(`ShopPilot API running on http://localhost:${port}`);
});

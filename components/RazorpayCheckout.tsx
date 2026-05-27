"use client";

import { useState } from "react";

type RazorpayOrderResponse = {
  id: string;
  amount: number;
  currency: string;
  keyId: string;
};

type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpaySuccessResponse) => void;
  modal: {
    ondismiss: () => void;
  };
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
const fallbackKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function RazorpayCheckout() {
  const [status, setStatus] = useState("Ready to create a Razorpay test order.");
  const [isLoading, setIsLoading] = useState(false);

  async function startPayment() {
    setIsLoading(true);
    setStatus("Connecting to Razorpay...");

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      setStatus("Could not load Razorpay Checkout. Please check your connection.");
      setIsLoading(false);
      return;
    }

    try {
      const orderResponse = await fetch(`${apiUrl}/payments/razorpay/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 5798,
          currency: "INR",
          receipt: `checkout_${Date.now()}`,
          notes: { source: "ShopPilot checkout" },
        }),
      });

      if (!orderResponse.ok) {
        const error = (await orderResponse.json()) as { message?: string };
        throw new Error(error.message || "Unable to create Razorpay order.");
      }

      const order = (await orderResponse.json()) as RazorpayOrderResponse;
      const key = order.keyId || fallbackKeyId;

      if (!key || !window.Razorpay) {
        throw new Error("Razorpay key is missing.");
      }

      const checkout = new window.Razorpay({
        key,
        amount: order.amount,
        currency: order.currency,
        name: "ShopPilot Commerce",
        description: "Ecommerce checkout payment",
        order_id: order.id,
        prefill: {
          name: "Aditi Sharma",
          email: "aditi@example.com",
          contact: "9876543210",
        },
        theme: {
          color: "#0f766e",
        },
        handler: async (response) => {
          setStatus("Verifying payment signature...");
          const verifyResponse = await fetch(`${apiUrl}/payments/razorpay/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });

          if (!verifyResponse.ok) {
            setStatus("Payment returned, but signature verification failed.");
            setIsLoading(false);
            return;
          }

          setStatus(`Payment verified. Payment ID: ${response.razorpay_payment_id}`);
          setIsLoading(false);
        },
        modal: {
          ondismiss: () => {
            setStatus("Payment window closed before completion.");
            setIsLoading(false);
          },
        },
      });

      checkout.open();
      setStatus("Razorpay Checkout opened.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to start payment.");
      setIsLoading(false);
    }
  }

  return (
    <section className="panel stack" aria-live="polite">
      <h2>Razorpay payment</h2>
      <p className="muted">
        Creates a server-side Razorpay order, opens Razorpay Checkout, and verifies the returned signature on the backend.
      </p>
      <button className="button" type="button" onClick={startPayment} disabled={isLoading}>
        {isLoading ? "Processing..." : "Pay with Razorpay"}
      </button>
      <p className="muted">{status}</p>
    </section>
  );
}

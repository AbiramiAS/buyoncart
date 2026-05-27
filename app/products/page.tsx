import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { categories, products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Product listing" title="Browse products">
        <p>Search, category filters, price filters, and sorting are designed into this route for the storefront experience.</p>
      </PageHero>

      <form className="toolbar" role="search" aria-label="Product filters">
        <label className="field">
          <span>Search</span>
          <input name="query" placeholder="Search products" />
        </label>
        <label className="field">
          <span>Category</span>
          <select name="category" defaultValue="All">
            <option>All</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Max price</span>
          <input name="maxPrice" type="number" min="0" placeholder="Any" />
        </label>
        <label className="field">
          <span>Sort</span>
          <select name="sort" defaultValue="featured">
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </form>

      <section className="grid three" aria-label="Products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}

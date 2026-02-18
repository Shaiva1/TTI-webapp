import { products } from "../data/products";
import ProductCard from "../components/ProductCard";


function Home() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="hero-video">
        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
        >
          {/* Replace this src once editor sends video */}
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>TRIMURTI TEXTILE INDUSTRIES</h1>
          <p>Premium Innerwear Manufacturing Since 1987</p>
          <button
            className="hero-btn"
            onClick={() =>
              document
                .getElementById("products-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Collection
          </button>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      

      {/* ================= PRODUCTS PREVIEW ================= */}
      <section id="products-section" className="home-products">
        <h2>Our Product Categories</h2>

        {products.map((category) => (
          <div key={category.category} className="home-category-block">
            <h3>{category.category}</h3>

            <div className="grid">
              {category.items.slice(0, 4).map((item) => (
                <ProductCard
  key={item.id}
  name={item.name}
  image={item.image}
/>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

export default Home;

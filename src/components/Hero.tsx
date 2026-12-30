// Hero banner section (corresponding to temp/index.html .hero)
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-content">
        <h1>Freshly Brewed Coffee &amp; Warm Bakes</h1>
        <p>
          Order handcrafted espresso, ceremonial matcha, sourdough sandwiches, and warm pastries
          from one page.
        </p>
        <a href="#menu" className="btn btn-primary">
          Explore Menu
        </a>
      </div>
    </section>
  );
}

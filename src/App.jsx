
import Header from "./components/Header/Header";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-label">WELCOME TO OMNISTORE</p>

            <h1>
              Find Your Next
              <br />
              <span>Favorite Thing.</span>
            </h1>

            <p className="hero-description">
              Explore our collection of carefully selected
              products designed for your everyday life.
            </p>

            <a href="#products" className="hero-button">
              Explore Collection →
            </a>
          </div>
        </section>

        <ProductGrid />
      </main>

      <Footer />
    </>
  );
}

export default App;

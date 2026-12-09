
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">

        <div className="hero-top">
          <span>EST. 2026 — CURATED FOR EVERYDAY</span>
          <span>QUALITY OVER QUANTITY.</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">

            <div className="hero-eyebrow">
              <span className="hero-dot"></span>
              THE EVERYDAY EDITION
            </div>

            <h1>
              Good things.
              <br />
              <span>Great finds.</span>
            </h1>

            <p>
              Discover products that bring style,
              simplicity and purpose to your everyday life.
              Thoughtfully selected. Made to stand out.
            </p>

            <a href="#products" className="hero-button">
              EXPLORE COLLECTION
              <ArrowUpRight size={17} />
            </a>

          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
              alt="Curated fashion collection"
            />

            <div className="hero-image-label">
              <span>01 / THE COLLECTION</span>
              <ArrowDownRight size={20} />
            </div>

            <div className="hero-side-text">
              LESS, BUT BETTER.
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGNED FOR YOUR EVERYDAY.</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;

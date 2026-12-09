import { ArrowUpRight, ArrowUp } from "lucide-react";
import { FaInstagram, FaGithub } from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand-section">
          <a href="#" className="footer-brand">
            OMNI<span>STORE.</span>
          </a>

          <p>
            Good things. Great finds.
            <br />A little better, every day.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>

            <a
              href="https://github.com/ManavDobariya"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <span>EXPLORE</span>
          <a href="#">Home</a>
          <a href="#products">Collection</a>
          <a href="#products">Products</a>
        </div>

        <div className="footer-column">
          <span>PROJECT</span>
          <a
            href="https://github.com/ManavDobariya/OmniStore"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href="#footer">About OmniStore</a>
        </div>

        <div className="footer-top-link">
          <a href="#">
            BACK TO TOP <ArrowUp size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 OMNISTORE. ALL RIGHTS RESERVED.</span>
        <span>CRAFTED WITH REACT.</span>
      </div>
    </footer>
  );
}

export default Footer;

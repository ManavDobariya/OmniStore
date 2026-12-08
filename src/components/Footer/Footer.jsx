
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">

        <h2>Omni<span>Store.</span></h2>

        <p>
          Discover quality products for your everyday lifestyle.
        </p>

        <p className="copyright">
          © {new Date().getFullYear()} OmniStore. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;

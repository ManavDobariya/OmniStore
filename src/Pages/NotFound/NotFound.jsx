import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found-section">
      <div className="not-found-card">
        <span className="not-found-eyebrow">404 — NOT FOUND</span>

        <h1>
          Page <span>not found.</span>
        </h1>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Return to the collection to keep exploring.
        </p>

        <Link to="/" className="not-found-button">
          <ArrowLeft size={16} />
          BACK TO HOME
        </Link>
      </div>
    </section>
  );
}

export default NotFound;

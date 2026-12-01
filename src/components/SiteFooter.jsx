import { Link } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";
import Brand from "./Brand.jsx";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>
              Freight, customs and multimodal support from Ulwe, Navi Mumbai.
              One point of contact from port to destination.
            </p>
          </div>
          <div className="footer-cta">
            <p>Have a shipment in mind?</p>
            <Link to="/services#quote">
              Let’s map the next move <ArrowIcon diagonal />
            </Link>
          </div>
          <div className="footer-contact">
            <span>Speak with our team</span>
            <a href="mailto:Eximworld@gmail.com">Eximworld@gmail.com</a>
            <a href="mailto:sales@eximwl.com">sales@eximwl.com</a>
            <a href="mailto:accounts@eximwl.com">accounts@eximwl.com</a>
            <span>Ulwe, Navi Mumbai, India</span>
          </div>
        </div>
        <div className="footer-route" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Exim World Logistics Services</span>
          <div>
            <Link to="/">Overview</Link>
            <Link to="/services">Services</Link>
            <a href="mailto:Eximworld@gmail.com">Email us</a>
          </div>
          <span>Sea · Air · Road · Rail · Customs</span>
        </div>
      </div>
    </footer>
  );
}

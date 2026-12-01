import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import RoutePlot from "../components/RoutePlot.jsx";

const servicePreview = [
  {
    title: "Sea freight",
    detail: "Full and less-than-container load, with coverage across major Indian ports.",
  },
  {
    title: "Air cargo",
    detail: "Express, consolidated and temperature-controlled freight for time-sensitive cargo.",
  },
  {
    title: "Road & rail",
    detail: "Container drayage, FTL / PTL trucking and inland rail connectivity.",
  },
  {
    title: "Customs & warehousing",
    detail: "Import/export documentation, port coordination and warehousing support.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__location">
              <span /> Ulwe, Navi Mumbai <i aria-hidden="true" /> Near JNPT
            </p>
            <h1 id="hero-title">A closer point of contact for freight that goes further.</h1>
            <p className="hero__intro">
              Sea, air, road, rail and customs support—coordinated from one strategic base near Nhava Sheva.
            </p>
            <div className="hero__actions">
              <Link className="button button--light" to="/services#quote">
                Plan a shipment <ArrowIcon diagonal />
              </Link>
              <Link className="text-link text-link--light" to="/#about">
                Discover Exim World <ArrowIcon />
              </Link>
            </div>
            <div className="hero__signature">
              <span>SEA</span><i /><span>AIR</span><i /><span>ROAD</span><i /><span>RAIL</span><i /><span>CUSTOMS</span>
            </div>
          </div>
          <RoutePlot />
        </div>
        <div className="hero__bottom container" aria-hidden="true">
          <span>GLOBAL FREIGHT · LOCAL KNOW-HOW</span>
          <span>EXIM WORLD · NAVI MUMBAI</span>
        </div>
      </section>

      <section className="intro-section section-pad" id="about" tabIndex={-1}>
        <div className="container intro-layout">
          <h2>Close to the port.<br />Connected to what’s next.</h2>
          <div className="intro-copy">
            <p className="lead-copy">
              Exim World Logistics Services is based in Ulwe, Navi Mumbai—minutes from JNPT / Nhava Sheva and close to the Navi Mumbai International Airport corridor.
            </p>
            <p>
              From factory pickup to customs clearance and onward transit, we bring sea, air, road and rail services into one coordinated shipment conversation.
            </p>
            <Link className="text-link" to="/services" aria-label="Explore all logistics services">
              How we move cargo <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="container proximity-strip">
          <div>
            <span className="proximity-strip__mark" aria-hidden="true">PORT</span>
            <p><strong>Port-side coordination</strong><br />On-ground proximity to JNPT terminals and CFS yards.</p>
          </div>
          <div>
            <span className="proximity-strip__mark" aria-hidden="true">HANDOFF</span>
            <p><strong>One connected handoff</strong><br />From pickup and stuffing through clearance and delivery.</p>
          </div>
          <div>
            <span className="proximity-strip__mark" aria-hidden="true">QUOTE</span>
            <p><strong>Clear conversations</strong><br />Proactive milestone updates and transparent quotations.</p>
          </div>
        </div>
      </section>

      <section className="services-preview section-pad" id="services" tabIndex={-1}>
        <div className="container">
          <div className="section-heading section-heading--split">
            <h2>Every mode has a place in the plan.</h2>
            <p>Move through the services, then find the right combination for your shipment.</p>
          </div>
          <div className="service-index">
            {servicePreview.map((service) => (
              <Link className="service-index__row" key={service.title} to="/services">
                <h3>{service.title}</h3>
                <p>{service.detail}</p>
                <span className="service-index__arrow"><ArrowIcon diagonal /></span>
              </Link>
            ))}
          </div>
          <div className="service-index__footer">
            <span>FCL · LCL · FTL · PTL · CHA · ICD</span>
            <Link className="text-link" to="/services">
              Explore the full service range <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="coverage-section section-pad">
        <div className="container coverage-layout">
          <div className="coverage-heading">
            <h2>One primary hub.<br />All-port reach.</h2>
            <p>Export and import handling across major Indian seaports and hinterland ICDs.</p>
            <Link className="text-link text-link--light" to="/services#coverage">
              See all covered ports <ArrowIcon />
            </Link>
          </div>
          <div className="coverage-list">
            <div><span>West coast</span><p>JNPT / Nhava Sheva · Mumbai · Mundra · Kandla · Pipavav · Hazira</p></div>
            <div><span>South & east coast</span><p>Chennai · Ennore / Kattupalli · Tuticorin · Cochin · Visakhapatnam · Kolkata / Haldia</p></div>
            <div><span>Inland dry ports</span><p>ICD Tughlakabad & Dadri · ICD Ahmedabad & Pune</p></div>
          </div>
        </div>
      </section>

      <section className="closing-cta section-pad">
        <div className="container closing-cta__inner">
          <h2>Tell us where your shipment needs to go.</h2>
          <p>Share the origin, destination, cargo and preferred mode. We’ll take it from there.</p>
          <Link className="button button--burgundy" to="/services#quote">
            Request a freight quote <ArrowIcon diagonal />
          </Link>
        </div>
      </section>
    </>
  );
}

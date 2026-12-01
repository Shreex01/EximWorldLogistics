import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import QuoteForm from "../components/QuoteForm.jsx";
import RoutePlot from "../components/RoutePlot.jsx";

const ports = [
  "JNPT / Nhava Sheva (Primary Hub)",
  "Mumbai Port",
  "Mundra Port",
  "Kandla (Deendayal)",
  "Pipavav",
  "Hazira",
  "Chennai Port",
  "Ennore / Kattupalli",
  "Tuticorin",
  "Cochin",
  "Visakhapatnam",
  "Kolkata / Haldia",
  "ICD Tughlakabad & Dadri",
  "ICD Ahmedabad & Pune",
];

function ServiceRow({ label, title, description, children, id }) {
  return (
    <section className="service-detail" id={id} tabIndex={-1}>
      <div className="service-detail__label">{label}</div>
      <div className="service-detail__body">
        <div className="service-detail__intro">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="service-detail__content">{children}</div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="services-hero" aria-labelledby="services-title">
        <div className="container services-hero__layout">
          <div>
            <Link className="back-link" to="/"><ArrowIcon /> Back to overview</Link>
            <h1 id="services-title">The right mode.<br />The right handoff.</h1>
            <p>Explore the freight, customs and coordination services available from Exim World Logistics Services.</p>
            <Link className="button button--light services-hero__cta" to="/services#quote">
              Request a freight quote <ArrowIcon diagonal />
            </Link>
          </div>
          <RoutePlot compact />
        </div>
      </section>

      <section className="service-details container section-pad" aria-label="Logistics services">
        <ServiceRow
          description="Direct carrier contracts and multi-port vessel schedules support reliable space allocation and smooth port handling."
          id="sea"
          label="OCEAN"
          title="Sea freight, FCL & LCL"
        >
          <div className="freight-pair">
            <article>
              <span>Full container load</span>
              <h3>FCL</h3>
              <p>Dedicated 20′ GP, 40′ GP, 40′ High Cube, Open Top, Flat Rack and Reefer equipment.</p>
              <ul>
                <li>Factory or CFS container stuffing</li>
                <li>Direct port-to-port routing</li>
                <li>Best suited to 15+ CBM or full truckloads</li>
              </ul>
            </article>
            <article>
              <span>Less than container load</span>
              <h3>LCL</h3>
              <p>Consolidated freight for smaller shipments, billed per cubic metre or weight ton.</p>
              <ul>
                <li>Weekly export and import consolidation</li>
                <li>Palletization, labeling and cargo segregation</li>
                <li>Best suited to 1–15 CBM</li>
              </ul>
            </article>
          </div>
          <p className="service-note">Transit time and pricing depend on the shipment and selected routing. Ask us for a tailored quote.</p>
        </ServiceRow>

        <ServiceRow
          description="Time-sensitive, consolidated and special cargo options from Mumbai, Delhi and global hubs."
          id="air"
          label="AIR"
          title="Air cargo solutions"
        >
          <div className="service-facts">
            <div><strong>Express & priority</strong><p>Next-flight-out options for urgent spares, pharma and samples.</p></div>
            <div><strong>Air consolidation</strong><p>Cost-effective weekly air cargo via Mumbai (BOM), Delhi (DEL) and global hubs.</p></div>
            <div><strong>Special cargo</strong><p>IATA-compliant Dangerous Goods and temperature-sensitive shipments.</p></div>
          </div>
        </ServiceRow>

        <ServiceRow
          description="Port-to-door and inland connections for containerized and general cargo."
          id="surface"
          label="SURFACE"
          title="Road & rail transport"
        >
          <div className="service-facts">
            <div><strong>Port-to-factory drayage</strong><p>20ft and 40ft skeletal or flatbed trailers from JNPT and Mumbai ports.</p></div>
            <div><strong>Pan-India trucking</strong><p>FTL and PTL options with closed-body trucks, LCVs and open trucks.</p></div>
            <div><strong>Project & ODC cargo</strong><p>Heavy low-bed trailers for over-dimensional industrial machinery.</p></div>
            <div><strong>Rail container freight</strong><p>Scheduled port-to-ICD rail connectivity with road-rail-road first and last mile support.</p></div>
          </div>
        </ServiceRow>

        <ServiceRow
          description="Documentation, classification and port coordination for import and export movements."
          id="customs"
          label="CLEARANCE"
          title="Customs & warehousing"
        >
          <div className="customs-list">
            <div><p><strong>Import & export filing</strong>Electronic Bills of Entry and Shipping Bills via ICEGATE.</p></div>
            <div><p><strong>Tariff & duty advisory</strong>HSN classification, FTA / preferential duty, EPCG and Advance Authorization support.</p></div>
            <div><p><strong>Port & CFS coordination</strong>Customs examination, FSSAI / PQ / ADC clearances, and bonded or general warehousing near JNPT.</p></div>
          </div>
        </ServiceRow>
      </section>

      <section className="port-coverage section-pad" id="coverage" tabIndex={-1}>
        <div className="container port-coverage__layout">
          <div>
            <h2>Where the network meets the coast.</h2>
            <p>Export and import handling, vessel booking and port operations across major Indian seaports and dry ports.</p>
          </div>
          <ul className="port-list">
            {ports.map((port) => <li key={port}>{port}</li>)}
          </ul>
        </div>
      </section>

      <section className="quote-section section-pad" id="quote" tabIndex={-1}>
        <div className="container quote-layout">
          <div className="quote-copy">
            <h2>Let’s get your shipment moving.</h2>
            <p>Send the details you have. Our team can follow up on the rest.</p>
            <div className="quote-contact">
              <span>Prefer email?</span>
              <a href="mailto:Eximworld@gmail.com">Eximworld@gmail.com <ArrowIcon diagonal /></a>
              <span>Office · Ulwe, Navi Mumbai</span>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}

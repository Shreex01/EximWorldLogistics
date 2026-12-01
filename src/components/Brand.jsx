import { Link } from "react-router-dom";

export default function Brand({ inverse = false }) {
  if (!inverse) {
    return (
      <Link aria-label="Exim World Logistics Services home" className="brand" to="/">
        <img alt="" className="brand__logo" height="724" src="/logo.png" width="2172" />
      </Link>
    );
  }

  return (
    <Link
      aria-label="Exim World Logistics Services home"
      className="brand brand--inverse"
      to="/"
    >
      <svg aria-hidden="true" className="brand__mark" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="17" />
        <path d="M7 24h34M24 7c5 4.3 7 10 7 17s-2 12.7-7 17M24 7c-5 4.3-7 10-7 17s2 12.7 7 17M11 15h26M11 33h26" />
        <path d="M8.5 28.5c5.1-2.7 10.1-2.7 15.2 0s10.1 2.7 15.2 0" />
      </svg>
      <span className="brand__wordmark">
        <strong>Exim<span>World</span></strong>
        <small>Logistics Services</small>
      </span>
    </Link>
  );
}

import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link aria-label="Exim World Logistics Services home" className="brand" to="/">
      <img alt="" className="brand__logo" height="724" src="/logo.png" width="2172" />
    </Link>
  );
}

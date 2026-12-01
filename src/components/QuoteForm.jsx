import { useState } from "react";
import ArrowIcon from "./ArrowIcon.jsx";

const initialForm = {
  name: "",
  email: "",
  origin: "",
  destination: "",
  commodity: "",
  weightVolume: "",
  mode: "",
};

function createMailto(form) {
  const subject = encodeURIComponent(`Freight quote request — ${form.origin} to ${form.destination}`);
  const body = encodeURIComponent(
    [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Origin: ${form.origin}`,
      `Destination: ${form.destination}`,
      `Commodity: ${form.commodity}`,
      `Weight / volume: ${form.weightVolume}`,
      `Preferred mode: ${form.mode}`,
    ].join("\n"),
  );

  return `mailto:Eximworld@gmail.com?subject=${subject}&body=${body}`;
}

export default function QuoteForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status !== "idle") setStatus("idle");
  }

  async function submitQuote(event) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setMessage("");

    try {
      let response;
      try {
        response = await fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } catch {
        throw new Error("We couldn't reach the quote service.");
      }

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The quote service returned an unexpected response.");
      }

      if (!response.ok) {
        throw new Error(result?.message || "We couldn't send your request.");
      }

      setStatus("success");
      setMessage(result?.message || "Your quote request has been sent.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We couldn't send your request.");
    }
  }

  return (
    <form className="quote-form" onSubmit={submitQuote}>
      <fieldset aria-label="Shipment details" className="form-grid" disabled={status === "submitting"}>
        <label>
          Your name
          <input autoComplete="name" maxLength={100} name="name" onChange={updateField} required value={form.name} />
        </label>
        <label>
          Email address
          <input autoComplete="email" maxLength={254} name="email" onChange={updateField} required type="email" value={form.email} />
        </label>
        <label>
          Origin
          <input maxLength={120} name="origin" onChange={updateField} placeholder="City, port or country" required value={form.origin} />
        </label>
        <label>
          Destination
          <input maxLength={120} name="destination" onChange={updateField} placeholder="City, port or country" required value={form.destination} />
        </label>
        <label>
          Commodity
          <input maxLength={160} name="commodity" onChange={updateField} required value={form.commodity} />
        </label>
        <label>
          Weight or volume
          <input maxLength={80} name="weightVolume" onChange={updateField} placeholder="e.g. 12 MT or 8 CBM" required value={form.weightVolume} />
        </label>
        <label className="form-grid__wide">
          Preferred mode
          <select name="mode" onChange={updateField} required value={form.mode}>
            <option disabled value="">Choose a service</option>
            <option>Sea freight — FCL</option>
            <option>Sea freight — LCL</option>
            <option>Air cargo</option>
            <option>Road transport</option>
            <option>Rail freight</option>
            <option>Customs clearance</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </fieldset>
      <div className="quote-form__submit">
        <button className="button button--light" disabled={status === "submitting"} type="submit">
          {status === "submitting" ? "Sending request…" : "Send quote request"}
          {status !== "submitting" && <ArrowIcon diagonal />}
        </button>
        <p>We’ll use these details to understand your shipment.</p>
      </div>
      <div aria-live="polite" className={`form-feedback form-feedback--${status}`} role={status === "error" ? "alert" : "status"}>
        {status === "success" && <p>{message}</p>}
        {status === "error" && (
          <p>
            {message} You can still send the details by{" "}
            <a href={createMailto(form)}>emailing Exim World</a>.
          </p>
        )}
      </div>
    </form>
  );
}

import { useState } from "react";
import { ArrowRightIcon } from "./Icons";

const serviceOptions = ["Outdoor", "Print", "Digital", "Public relations"];
const cityOptions = ["Hyderabad", "Visakhapatnam", "Vijayawada", "Rajahmundry", "Kakinada", "Tirupati", "Nidadavolu"];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  brief: "",
};

export function Enquiry() {
  const [service, setService] = useState(serviceOptions[0]);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="enquiry-section enquiry-success" id="enquire">
        <div className="page-shell">
          <p className="section-label">Campaign enquiry</p>
          <h2>
            Brief received.
            <br />
            Let’s make it visible.
          </h2>
          <p>
            Thank you, {form.name}. Your {service.toLowerCase()} campaign brief for {form.city} is ready
            for the Abhinandana team.
          </p>
          <button
            className="button button-black"
            onClick={() => {
              setSubmitted(false);
              setForm(initialForm);
            }}
            type="button"
          >
            Send another enquiry <ArrowRightIcon />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="enquiry-section" id="enquire">
      <div className="page-shell enquiry-layout">
        <div className="enquiry-heading">
          <p className="section-label">Start a campaign</p>
          <h2>
            Tell us where
            <br />
            you need
            <br />
            to be seen.
          </h2>
        </div>
        <form onSubmit={submitForm}>
          <div className="form-grid">
            <label>
              Name
              <input name="name" onChange={updateField} required value={form.name} />
            </label>
            <label>
              Work email
              <input name="email" onChange={updateField} required type="email" value={form.email} />
            </label>
            <label>
              Phone
              <input name="phone" onChange={updateField} required type="tel" value={form.phone} />
            </label>
            <label>
              City
              <select name="city" onChange={updateField} required value={form.city}>
                <option disabled value="">Select city</option>
                {cityOptions.map((city) => <option key={city}>{city}</option>)}
              </select>
            </label>
          </div>
          <fieldset>
            <legend>Service</legend>
            <div className="service-options">
              {serviceOptions.map((option) => (
                <button
                  aria-pressed={service === option}
                  className={service === option ? "is-active" : ""}
                  key={option}
                  onClick={() => setService(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="brief-field">
            Campaign brief
            <textarea name="brief" onChange={updateField} required rows="3" value={form.brief} />
          </label>
          <button className="button button-black submit-button" type="submit">
            Send enquiry <ArrowRightIcon />
          </button>
        </form>
      </div>
    </section>
  );
}

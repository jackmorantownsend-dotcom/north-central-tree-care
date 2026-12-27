"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function EstimateForm({ towns }: { towns: string[] }) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const town = String(data.get("town") || "");
    const service = String(data.get("service") || "");
    const message = String(data.get("message") || "");
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Town: ${town}`,
      `Service: ${service}`,
      "",
      message,
    ].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Estimate request from ${town || "North Central MA"}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form className="estimate-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Town
          <select name="town" required defaultValue="">
            <option value="" disabled>
              Choose a town
            </option>
            {towns.map((town) => (
              <option key={town} value={town}>
                {town}
              </option>
            ))}
            <option value="Other North Central MA">Other North Central town</option>
          </select>
        </label>
        <label>
          What do you need?
          <select name="service" required defaultValue="Tree removal">
            <option>Tree removal</option>
            <option>Pruning</option>
            <option>Stump grinding</option>
            <option>Storm damage</option>
            <option>Lot clearing</option>
            <option>Cabling or plant health</option>
            <option>Not sure</option>
          </select>
        </label>
      </div>
      <label>
        What is the tree close to?
        <textarea
          name="message"
          rows={6}
          required
          placeholder="House, wires, driveway, fence, septic, or already on a structure."
        />
      </label>
      <button className="btn btn-gold" type="submit">
        Email this request
      </button>
      {sent ? (
        <p role="status" className="form-status">
          Your email app should be open with the details filled in. If it did not, call {site.phoneDisplay}.
        </p>
      ) : (
        <p className="form-note">This opens an email to {site.email}. For a tree on a house, call instead.</p>
      )}
    </form>
  );
}

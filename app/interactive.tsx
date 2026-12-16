"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import cities from "./cities.json";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Menu, X, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  pages,
  stages,
  regions,
  services,
  sectors,
  site,
  basePath,
} from "./content";
export function Navigation() {
  const [open, set] = useState(false),
    path = usePathname(),
    trigger = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="nav"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        className="toggle"
        ref={trigger}
        aria-expanded={open}
        aria-label="Main menu"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "shown" : ""}>
        {[["", "Home"], ...pages.slice(0, 7)].map(([slug, name]) => (
          <a
            key={slug}
            className={slug === "contact" ? "btn dark" : ""}
            aria-current={path.split("/")[1] === slug ? "page" : undefined}
            href={basePath + (slug ? "/" + slug + "/" : "/")}
            onClick={() => set(false)}
          >
            {name}
            {slug === "contact" && <ArrowRight size={17} />}
          </a>
        ))}
      </nav>
    </div>
  );
}
export function Hero() {
  const [index, set] = useState(0),
    reduce = useReducedMotion();
  return (
    <section className="hero">
      <motion.div
        className="absolute inset-0"
        key={index}
        initial={index && !reduce ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Image
          fill
          priority
          src={basePath + "/" + cities[index].photo + ".webp"}
          alt={cities[index].alt}
          data-city={cities[index].name}
          style={{ objectPosition: cities[index].focus + "% 47%" }}
        />
      </motion.div>
      <div className="wrap relative">
        <div className="eyebrow">International Procurement Advisory</div>
        <h1>
          Unlocking Global
          <br />
          Procurement
          <br />
          <em>Opportunities.</em>
        </h1>
        <p>
          We welcome preliminary enquiries about future tenders and
          international market entry. Advisory assignments will begin only after
          incorporation.
        </p>
        <div className="actions">
          <a className="btn" href={basePath + "/contact/"}>
            Make a preliminary enquiry <ArrowRight size={18} />
          </a>
          <a className="btn outlineBtn" href={basePath + "/services/"}>
            Explore our planned services <ArrowRight size={18} />
          </a>
        </div>
        <div className="controls flex items-center gap-3">
          {[-1, 1].map((n) => (
            <button
              key={n}
              aria-label={(n < 0 ? "Previous" : "Next") + " city"}
              onClick={() => set((index + n + cities.length) % cities.length)}
            >
              {n < 0 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
          ))}
          <span className="ml-2">0{index + 1}</span>
          <div className="track">
            <div style={{ width: ((index + 1) * 100) / cities.length + "%" }} />
          </div>
          0{cities.length}
          <span className="ml-auto flex items-center gap-2" aria-live="polite">
            <MapPin size={16} />
            {[cities[index].name, cities[index].country]
              .filter(Boolean)
              .join(", ")}
          </span>
        </div>
      </div>
    </section>
  );
}
export function Markets() {
  const [market, set] = useState(0);
  return (
    <section className="ocean">
      <div className="wrap section">
        <div className="eyebrow">Global Markets</div>
        <h2>
          Global Opportunities. <em>Local Intelligence.</em>
        </h2>
        <p className="mapNote">
          Select a city to explore its procurement region. The markers show city
          centres, not SATOSEI offices.
        </p>
        <div className="marketGrid">
          <div
            className="world"
            id="city-map"
            style={{ backgroundImage: "url(" + basePath + "/map.svg)" }}
          >
            <svg
              viewBox="0 0 900 460"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full"
            >
              {cities.map(({ x, y, lx, ly, name }, i) => (
                <g key={name} className={market === i ? "selectedCity" : ""}>
                  <line
                    x1={x}
                    y1={y}
                    x2={lx}
                    y2={ly}
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={i < 2 ? 4.4 : 6}
                    fill="currentColor"
                    stroke="#091e35"
                    strokeWidth="1.2"
                  />
                </g>
              ))}
            </svg>
            {cities.map(({ lx, ly, name, lat, lon }, i) => (
              <button
                key={name}
                aria-pressed={market === i}
                title={name + " · " + lat + ", " + lon}
                style={{ left: lx / 9 + "%", top: ly / 4.6 + "%" }}
                onClick={() => set(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div>
            {regions.map(([name, info], i) => (
              <div className="region" key={name}>
                <button aria-expanded={market === i} onClick={() => set(i)}>
                  {name}
                  <ArrowRight size={20} />
                </button>
                {market === i && (
                  <p aria-live="polite">
                    <strong className="cityFocus">
                      {cities[i].name} · {cities[i].lat}° N,{" "}
                      {Math.abs(cities[i].lon)}° {cities[i].lon < 0 ? "W" : "E"}
                    </strong>
                    {info}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Process() {
  const [stage, set] = useState(0);
  return (
    <div className="section wrap">
      <div className="eyebrow">Our Approach</div>
      <h2>From Opportunity to Contract.</h2>
      <div className="steps">
        {stages.map(([name], i) => (
          <button key={name} aria-pressed={stage === i} onClick={() => set(i)}>
            0{i + 1}
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div className="stage" aria-live="polite">
        <h3>{stages[stage][0]}</h3>
        <p>{stages[stage][1]}</p>
        <button className="textLink" onClick={() => set((stage + 1) % 6)}>
          {stage === 5 ? "Start again" : "Next stage"} <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
export function Contact() {
  const [status, set] = useState("");
  return (
    <div className="wrap section split">
      <div>
        <div className="eyebrow">Business enquiries</div>
        <h2>Make a preliminary enquiry</h2>
        <a className="textLink" href={"mailto:" + site.email}>
          {site.email}
          <ArrowRight size={17} />
        </a>
        <p>
          We are taking preliminary enquiries only. We cannot take on a live bid
          or manage a submission deadline at this stage.
        </p>
        <p>
          Please leave out confidential tender documents, pricing, passwords and
          sensitive personal information.
        </p>
      </div>
      <form
        method="post"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          if (data.get("website")) return;
          data.delete("website");
          const body = Array.from(data.entries())
            .filter(([, v]) => v)
            .map(([k, v]) => k + ": " + v)
            .join("\n");
          location.href =
            "mailto:" +
            site.email +
            "?subject=" +
            encodeURIComponent(String(data.get("Enquiry"))) +
            "&body=" +
            encodeURIComponent(body);
          set(
            "Send the draft in your email app to finish. If it did not open, email " +
              site.email +
              " directly.",
          );
        }}
      >
        <label>
          Enquiry
          <select name="Enquiry">
            {[
              "General enquiry",
              "Future tender support",
              "International market entry",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <div className="grid sm:grid-cols-2 gap-x-5">
          {["Name", "Company", "Business email", "Telephone", "Country"].map(
            (x, i) => (
              <label key={x}>
                {x}
                {i === 0 || i === 2 ? " *" : ""}
                <input
                  required={i === 0 || i === 2}
                  name={x}
                  type={i === 2 ? "email" : i === 3 ? "tel" : "text"}
                  pattern={i === 0 ? " .*".trim() + "\\S.*" : undefined}
                  autoComplete={
                    ["name", "organization", "email", "tel", "country-name"][i]
                  }
                  maxLength={100}
                />
              </label>
            ),
          )}
          {[sectors, regions, services].map((list, i) => {
            const x = [
              "Industry",
              "Target procurement market",
              "Area of interest (optional)",
            ][i];
            return (
              <label key={x}>
                {x}
                <select name={x}>
                  <option value="">Select if applicable</option>
                  {list.map(([s]) => (
                    <option key={s}>{s}</option>
                  ))}
                  <option>Other</option>
                </select>
              </label>
            );
          })}
        </div>
        <input
          type="text"
          name="website"
          hidden
          tabIndex={-1}
          autoComplete="off"
        />
        <label>
          Brief outline of your enquiry *
          <textarea
            required
            name="Description"
            rows={5}
            maxLength={900}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please describe your enquiry.",
              )
            }
          />
        </label>
        <p>
          We use your details to respond to your enquiry. Read our{" "}
          <a className="underline" href={basePath + "/privacy/"}>
            Privacy Policy
          </a>
          .{" "}
          {
            "Selecting “Prepare email” opens a draft in your email app. You decide whether to send it."
          }
        </p>
        <button className="btn dark">
          Prepare email <ArrowRight size={18} />
        </button>
        <p role="status">{status}</p>
      </form>
    </div>
  );
}

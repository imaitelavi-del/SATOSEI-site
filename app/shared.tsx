import Image from "next/image";

import {
  ArrowRight,
  Plus,
  ScanSearch,
  Globe2,
  FilePenLine,
  ClipboardCheck,
} from "lucide-react";
import { services, site, articles, basePath } from "./content";
export function seo(title: string, description: string, path = "", photo = 0) {
  const url = site.url + "/" + (path ? path + "/" : ""),
    images = [site.url + "/" + photo + ".webp"];
  return {
    title: title + " | SATOSEI",
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images,
      locale: "en_GB",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function Photo({ id }: { id: number }) {
  return (
    <div className="photo">
      <Image fill src={basePath + "/" + id + ".webp"} alt="" />
    </div>
  );
}
export function Intro() {
  return (
    <section className="section wrap split">
      <div>
        <div className="eyebrow">About SATOSEI</div>
        <h2>Global Opportunities. Local Intelligence.</h2>
      </div>
      <div>
        <p>
          SATOSEI is being established as an international procurement advisory
          business. We plan to register a UK limited company to help
          organisations identify and compete for public and private sector
          contracts across borders.
        </p>
        <p>
          We welcome preliminary enquiries about future projects. We will begin
          accepting advisory assignments only after incorporation.
        </p>
        <a className="textLink" href={basePath + "/about/"}>
          About us <ArrowRight />
        </a>
      </div>
    </section>
  );
}
export function Capabilities({ full = false }) {
  return (
    <div className="warm">
      <section className="wrap section">
        <div className="eyebrow">Our planned services</div>
        <h2>International procurement advisory</h2>
        <p>
          After incorporation, we plan to support organisations with opportunity
          assessment, local procurement requirements, bid preparation and tender
          submissions. The examples below describe how we intend to work with
          clients.
        </p>
        {services.map(([title, q, body, items], i) => {
          const Icon = [ScanSearch, Globe2, FilePenLine, ClipboardCheck][i];
          const content = (
            <div className="detail">
              <h3>{q}</h3>
              <p>{body}</p>
              <ul>
                {items.split("|").map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          );
          const label = (
            <>
              <Icon size={34} strokeWidth={1.4} />
              {title}
            </>
          );
          return full ? (
            <section className="row" key={title}>
              <h3>{label}</h3>
              {content}
            </section>
          ) : (
            <details key={title}>
              <summary>
                {label}
                <Plus className="ml-auto" />
              </summary>
              {content}
            </details>
          );
        })}
        {!full && (
          <a className="textLink" href={basePath + "/services/"}>
            Explore our planned services <ArrowRight />
          </a>
        )}
      </section>
    </div>
  );
}
export function Insights() {
  return (
    <section className="wrap section">
      <div className="eyebrow">Insights</div>
      <h2>Notes for bid teams</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {articles.map(([slug, title, category, id]) => (
          <a key={slug} href={basePath + "/" + slug + "/"}>
            <Photo id={id} />
            <div className="eyebrow mt-6">{category}</div>
            <h3>{title}</h3>
            <ArrowRight />
          </a>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="warm">
      <div className="wrap section flex justify-between items-center flex-wrap gap-6">
        <div>
          <h2>Considering a future tender?</h2>
          <p>
            Tell us which market you are exploring and what support you may
            need.
          </p>
        </div>
        <a className="btn dark" href={basePath + "/contact/"}>
          Make a preliminary enquiry <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

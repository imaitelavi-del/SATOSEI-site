import cities from "../cities.json";
import { notFound } from "next/navigation";

import { articles, pages, sectors, site, basePath } from "../content";
import { seo, Photo, Capabilities, Insights, CTA } from "../shared";
import { Markets, Contact, Process } from "../interactive";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return [...pages, ...articles].map(([slug]) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = pages.find((x) => x[0] === slug),
    a = articles.find((x) => x[0] === slug);
  if (p)
    return seo(
      p[1] + " — International Procurement Advisory",
      p[3],
      slug,
      p[4],
    );
  if (a) return seo(a[1], a[4].split(".")[0] + ".", slug, a[3]);
}
function Policy({ slug }: { slug: string }) {
  return (
    <article className="prose section wrap">
      {slug === "privacy" ? (
        <>
          <h2>Business enquiries</h2>
          <p>
            {site.controller} handles your contact details, organisation, market
            interests and message to assess and answer your request. Our basis
            is our legitimate interest in responding to business enquiries, or
            taking steps you request before entering a contract with you.
          </p>
          <p>
            The form creates a draft locally. We receive its contents only when
            you send the email. Our email provider processes correspondence. The
            hosting provider may log IP addresses, request times and browser
            details for site security.
          </p>
          <h2>Retention and access</h2>
          <p>
            We keep enquiries while discussions are active and review them at
            closure. We delete details once they are no longer needed for
            follow-up, agreed work or legal obligations.
          </p>
          <p>
            Contact {site.email} to ask about access, correction, deletion,
            restriction, objection or portability where applicable. You may
            complain to the{" "}
            <a
              href="https://ico.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Information Commissioner’s Office{" "}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            or your local supervisory authority.
          </p>
        </>
      ) : slug === "terms" ? (
        <>
          <h2>Information and advice</h2>
          <p>
            This website provides general commercial information. Verify
            requirements, dates and eligibility in the original procurement
            documents and seek qualified advice for your circumstances. An
            enquiry does not create an advisory engagement. Scope and fees are
            agreed separately in writing. Procurement outcomes remain with the
            buyer.
          </p>
          <h2>Using our materials</h2>
          <p>
            You may share links for business research. Please request permission
            before republishing our content. Third-party names belong to their
            owners. References to procurement platforms imply no endorsement or
            affiliation.
          </p>
          <section id="credits" className="credits">
            <h2>Image and map licences</h2>
            <p>
              City photographs from Wikimedia Commons, resized and converted to
              WebP. The layout crops each photograph to fit the screen. Each
              photograph retains the licence shown below.
            </p>
            {cities.map((c) => (
              <p key={c.name}>
                <strong>{c.name}</strong> ·{" "}
                <a
                  href={"https://commons.wikimedia.org/wiki/File:" + c.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.file.replaceAll("_", " ")} ↗
                </a>{" "}
                by {c.author} ·{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={
                    "https://creativecommons.org/" +
                    {
                      "CC BY 2.0": "licenses/by/2.0/",
                      "CC BY-SA 4.0": "licenses/by-sa/4.0/",
                      "CC0 1.0": "publicdomain/zero/1.0/",
                    }[c.license]
                  }
                >
                  {c.license} ↗
                </a>
              </p>
            ))}
            <p>
              City coordinates from{" "}
              <a
                href="https://www.geonames.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GeoNames ↗
              </a>{" "}
              (
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 4.0 ↗
              </a>
              ). Map data from Natural Earth. Other illustrations are
              AI-generated.
            </p>
          </section>
        </>
      ) : (
        <>
          <p>Last updated 16 December 2026</p>
          <p>
            SATOSEI respects your privacy. We do not use advertising cookies,
            behavioural tracking technologies or third-party analytics.
            Accordingly, no optional cookie consent is requested when you visit
            our website.
          </p>
          <h2>How this website works</h2>
          <p>
            Our site does not save your choices in local storage or session
            storage.
          </p>
          <p>
            The menu, image carousel, market map and procurement stages use
            temporary page memory to respond to your selections. Your browser
            may cache files such as images, fonts and styles so pages load more
            quickly. We serve these files from satosei.com.
          </p>
          <h2>Your choices</h2>
          <p>
            You can review and clear site data and cached files in your browser
            settings. We currently have no optional tracking technologies for
            you to manage. If we introduce technologies that require consent, we
            will explain them and ask for your choice before activating them.
            You will be able to change that choice.
          </p>
        </>
      )}
      <p>
        Questions? <a href={"mailto:" + site.email}>{site.email}</a>
      </p>
    </article>
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    a = articles.find((x) => x[0] === slug),
    p = pages.find((x) => x[0] === slug);
  if (a)
    return (
      <>
        <article className="wrap section prose">
          <div className="eyebrow">{a[2]}</div>
          <h1>{a[1]}</h1>
          <Photo id={a[3]} />
          {a.slice(4).map((t) => (
            <p key={t}>{t}</p>
          ))}
          <a href={basePath + "/insights/"}>All insights</a>
        </article>
        <CTA />
      </>
    );
  if (!p) notFound();
  const policy = ["privacy", "terms", "cookies"].includes(slug);
  return (
    <>
      {policy ? (
        <div className="warm">
          <h1 className="section wrap">{p[2]}</h1>
        </div>
      ) : (
        <section className="banner">
          <Photo id={p[4]} />
          <div className="wrap relative">
            <div className="eyebrow">{p[1]}</div>
            <h1>{p[2]}</h1>
            <p>{p[3]}</p>
          </div>
        </section>
      )}
      {policy ? (
        <Policy slug={slug} />
      ) : (
        <>
          {slug === "about" && (
            <>
              <section className="wrap section split">
                <div>
                  <div className="eyebrow">
                    International procurement consultancy
                  </div>
                  <h2>Global Opportunities. Local Intelligence.</h2>
                  <p>
                    Strategic procurement intelligence. International market
                    access. End-to-end tender management.
                  </p>
                </div>
                <div>
                  <p>
                    SATOSEI is being established as an international procurement
                    advisory business. We plan to register a UK limited company
                    to help organisations identify and compete for public and
                    private sector contracts across borders.
                  </p>
                  <p>
                    We welcome preliminary enquiries about future projects. We
                    will begin accepting advisory assignments only after
                    incorporation.
                  </p>
                </div>
              </section>
              <section className="warm">
                <div className="wrap section split">
                  <Photo id={9} />
                  <div>
                    <h2>Our principles</h2>
                    <h3>Discretion</h3>
                    <p>
                      Agree who needs access before circulating bid material.
                    </p>
                    <h3>Precision</h3>
                    <p>
                      Trace every claim to evidence and every commitment to an
                      owner.
                    </p>
                    <h3>Local understanding</h3>
                    <p>
                      Check how buyers interpret technical and commercial terms
                      before adapting a response for a new market.
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}
          {slug === "services" && (
            <>
              <Capabilities full />
              <section className="wrap section split">
                <div>
                  <h2>Procurement sources</h2>
                  <p>
                    We plan to tailor searches to the buyer, territory and
                    procurement route. These independent sources are examples.
                    SATOSEI has no official affiliation with them.
                  </p>
                </div>
                <ul>
                  {[
                    "UK Find a Tender",
                    "Contracts Finder",
                    "EU Tenders Electronic Daily (TED)",
                    "United Nations Global Marketplace (UNGM)",
                    "US SAM.gov",
                    "World Bank procurement opportunities",
                  ].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </section>
            </>
          )}
          {slug === "global-markets" && <Markets />}
          {slug === "industries" && (
            <div className="wrap section">
              {sectors.map(([name, t], i) => (
                <section key={name} className="sector">
                  {i % 2 === 0 && <Photo id={[7, 6, 5, 3, 4][i / 2]} />}
                  <div className="row">
                    <h2>{name}</h2>
                    <p>{t}</p>
                  </div>
                </section>
              ))}
            </div>
          )}
          {slug === "our-approach" && <Process />}
          {slug === "insights" && <Insights />}
          {slug === "contact" ? <Contact /> : <CTA />}
        </>
      )}
    </>
  );
}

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
            <a href="https://ico.org.uk/">Information Commissioner’s Office</a>{" "}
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
        </>
      ) : (
        <>
          <h2>Site preferences and tracking</h2>
          <p>
            This site uses no advertising or analytics cookies. The menu, market
            selection and tender stages use temporary page memory. We serve
            fonts and photography locally. There are no optional tracking
            technologies to accept or reject.
          </p>
          <p>
            External websites and your email provider have their own policies.
            You can review stored data in your browser settings.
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
                    SATOSEI helps manufacturers, contractors, technology firms
                    and service providers compete beyond their home markets. We
                    work alongside internal commercial teams, from an SME
                    exploring its first export tender to an enterprise
                    coordinating several regional partners.
                  </p>
                  <p>
                    Can you fulfil the buyer’s requirements on terms that work
                    for your business? Our advice includes a recommendation to
                    step away when the evidence points against a bid.
                  </p>
                </div>
              </section>
              <section className="warm">
                <div className="wrap section split">
                  <Photo id={9} />
                  <div>
                    <h2>How we work</h2>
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
                  <h2>Where we look</h2>
                  <p>
                    We tailor searches to the buyer, territory and procurement
                    route. These independent sources are examples. SATOSEI has
                    no official affiliation with them.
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

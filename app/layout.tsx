import "./styles.css";
import cities from "./cities.json";
import Image from "next/image";
import { Navigation } from "./interactive";
import { site, pages, basePath } from "./content";
export const metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: site.url + "/favicon.svg" },
};
function Logo() {
  return (
    <a href={basePath + "/"} aria-label="SATOSEI home">
      <Image
        width={198}
        height={41}
        src={basePath + "/logo.svg"}
        alt="SATOSEI"
      />
    </a>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="wrap flex items-center justify-between">
            <Logo />
            <Navigation />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="flex justify-between flex-wrap gap-9">
              <div>
                <Logo />
                <p>International Procurement Advisory</p>
                <a href={"mailto:" + site.email}>{site.email}</a>
              </div>
              <div className="grid grid-cols-2 gap-x-10 gap-y-3">
                {pages.map(([s, n]) => (
                  <a key={s} href={basePath + "/" + s + "/"}>
                    {n}
                  </a>
                ))}
              </div>
            </div>
            <div className="fine">
              SATOSEI is preparing to register as a UK limited company.
              Preliminary enquiries only.
              <br />© {new Date().getFullYear()} {site.name}. All rights
              reserved except where otherwise licensed. Imagery is illustrative.
              <details className="credits">
                <summary>Photography and map credits</summary>
                <p>
                  City photographs from Wikimedia Commons, resized and converted
                  to WebP. The layout crops each photograph to fit the screen.
                  Each photograph retains the licence shown below.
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
              </details>
            </div>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              email: site.email,
              logo: site.url + "/logo.svg",
            }),
          }}
        />
      </body>
    </html>
  );
}

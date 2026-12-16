import "./styles.css";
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

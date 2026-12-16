import { Hero, Markets, Process } from "./interactive";
import { seo, Intro, Capabilities, Insights, CTA } from "./shared";
export const metadata = seo(
  "International Procurement Advisory Firm",
  "SATOSEI plans to help companies identify, qualify and pursue public and private contracts across the UK, Europe, Asia and North America.",
);
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Capabilities />
      <Markets />
      <Process />
      <Insights />
      <CTA />
    </>
  );
}

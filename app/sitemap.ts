import { site, pages, articles } from "./content";
export default function sitemap() {
  return ["", ...[...pages, ...articles].map(([s]) => s + "/")].map((s) => ({
    url: site.url + "/" + s,
  }));
}
export const dynamic = "force-static";

import { basePath } from "./content";
export const metadata = { title: "Page not found | SATOSEI" };

export default function Missing() {
  return (
    <div className="wrap section">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <a href={basePath + "/"} className="btn dark">
        Return home
      </a>
    </div>
  );
}

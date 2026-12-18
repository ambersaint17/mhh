import Nav from "@/components/Nav";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (<><Nav home={false} /><main id="main" className="nf"><div><h1>404</h1><p style={{ color: "var(--ink-2)", margin: "18px 0 28px" }}>That page does not exist. The work is on the home page.</p><a className="btn btn-primary" href="/">Back to the home page</a></div></main></>);
}

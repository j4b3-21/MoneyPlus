import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="page-kicker">Page not found</p>
        <h1>This page is not available.</h1>
        <Link className="button button-primary" href="/">Return home</Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Page } from "@/components/Page";

export default function NotFound() {
  return (
    <Page>
      <section className="nf" data-head="Missing plate">
        <p className="label">Erratum</p>
        <h1 className="nf-title">
          This plate is <em>missing</em> from the book.
        </h1>
        <Link href="/" className="more big">
          Return to the cover <span>→</span>
        </Link>
      </section>
    </Page>
  );
}

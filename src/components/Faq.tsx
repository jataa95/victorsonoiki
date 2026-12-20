import { faqs } from "@/content/site";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section className="section" id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap section-head" style={{ marginBottom: 0, alignItems: "start" }}>
        <div>
          <Reveal>
            <span className="kicker">Before you enquire</span>
          </Reveal>
          <h2 className="h2" style={{ marginTop: 20, fontSize: "clamp(40px, 5vw, 76px)" }}>
            <Reveal kind="mask">Notes for</Reveal>
            <Reveal kind="mask" delay={120}>
              <em>collectors</em>
            </Reveal>
          </h2>
        </div>
        <Reveal className="faq" delay={150}>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

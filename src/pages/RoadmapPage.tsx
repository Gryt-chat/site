import { Link } from "react-router-dom";

import { beforeOne, FEATURE_AREAS, featureLines, upcoming, type UpcomingFeature } from "../data/features";
import styles from "./RoadmapPage.module.css";

const LATEST = 4;
const SHOWN = 7;

function Upcoming({ title, filled, items, children }: { title: string; filled: boolean; items: UpcomingFeature[]; children?: React.ReactNode }) {
  return (
    <div>
      <h2 className={styles.colTitle}>
        <span aria-hidden="true" className={filled ? styles.dot : styles.ring} />
        {title}
      </h2>
      <ul className={styles.list}>
        {items.map((f) => (
          <li key={f.title} className={styles.item}>
            <span className={styles.itemHead}>
              <span className={styles.itemTitle}>{f.title}</span>
              <span className={styles.tag}>{FEATURE_AREAS[f.area]}</span>
            </span>
            <span className={styles.itemText}>{f.text}</span>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

/** v1 of the roadmap design: what's being built, what's planned, and every line that shipped. */
export function RoadmapPage() {
  const months = (l: (typeof featureLines)[number]) => l.features[l.features.length - 1]?.month ?? "";
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.in}>
          <p className={styles.eyebrow}>Roadmap</p>
          <h1 className={styles.h1}>What we're building, and what's already here.</h1>
          <p className={styles.sub}>
            What's being worked on now, what's planned next, and everything that has shipped so far. There are no dates on what's next.
          </p>
        </div>
      </section>

      <section className={styles.section} style={{ borderTop: "none", paddingTop: 56 }}>
        <div className={`${styles.in} ${styles.cols}`}>
          <Upcoming title="Being built now" filled items={upcoming.filter((f) => f.status === "In progress")}>
            <div className={styles.ask}>
              <p className={styles.askTitle}>Missing something?</p>
              <p className={styles.itemText}>
                Ask for it, or vote on what others asked for, at <a href="https://feedback.gryt.chat">feedback.gryt.chat</a>.
              </p>
            </div>
          </Upcoming>
          <Upcoming title="Planned" filled={false} items={upcoming.filter((f) => f.status === "Planned")} />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.in}>
          <p className={styles.eyebrow}>Shipped</p>
          <div className={styles.head}>
            <h2 className={styles.h2}>Already in Gryt</h2>
            <Link to="/changelog">The full changelog</Link>
          </div>
          <p className={styles.sub}>Each release line and what it added, newest first.</p>
          <div className={styles.ships}>
            {featureLines.slice(0, LATEST).map((l) => (
              <div key={l.version} className={styles.ship}>
                <div>
                  <div className={styles.line}>{l.version}</div>
                  <div className={styles.month}>{l.features[0]?.month}</div>
                </div>
                <div>
                  <ul className={styles.shipped}>
                    {l.features.slice(0, SHOWN).map((f) => <li key={f.title}>{f.title}</li>)}
                  </ul>
                  <Link className={styles.more} to="/features">
                    {l.features.length > SHOWN ? `All ${l.features.length} in ${l.version}` : "Every feature"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.earlier}>
            Earlier:{" "}
            {featureLines.slice(LATEST).map((l, i) => (
              <span key={l.version}>
                {i > 0 && " · "}
                <Link to="/features">{l.version}</Link> <span className={styles.month}>{months(l)}</span>
              </span>
            ))}
            {beforeOne.length > 0 && <> · <Link to="/features">Before 1.0</Link></>}
          </p>
        </div>
      </section>
    </main>
  );
}

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PiGithubLogoFill } from "react-icons/pi";
import { PageHeader } from "../components/PageHeader";
import { formatSince, sponsors, type Sponsor } from "../data/sponsors";
import { pageTitle } from "../lib/title";
import styles from "./SponsorsPage.module.css";

const pictureOf = (s: Sponsor) =>
  s.logo ?? (s.github ? `https://github.com/${s.github}.png?size=192` : "/logo-square.svg");

function Handle({ github }: { github: string }) {
  return (
    <a className={styles.handle} href={`https://github.com/${github}`} target="_blank" rel="noreferrer">
      @{github}
    </a>
  );
}

/** Everyone who has sponsored Gryt. How to join them is on /sponsor. */
export function SponsorsPage() {
  useEffect(() => {
    document.title = pageTitle("Sponsors");
  }, []);

  const recurring = sponsors
    .filter((s) => s.kind === "recurring")
    .sort((a, b) => a.since.localeCompare(b.since));
  const once = sponsors
    .filter((s) => s.kind === "once")
    .sort((a, b) => b.since.localeCompare(a.since));
  const newest = sponsors.reduce<Sponsor | undefined>((n, s) => (!n || s.since > n.since ? s : n), undefined);

  const person = (s: Sponsor, date: string) => (
    <li key={`${s.name}-${s.since}`} className={styles.person}>
      <img className={styles.picture} src={pictureOf(s)} alt="" loading="lazy" />
      <span className={styles.text}>
        <span className={styles.name}>
          {s.href ? <a href={s.href} target="_blank" rel="noreferrer">{s.name}</a> : s.name}
        </span>
        <span className={styles.meta}>
          {s.github && <Handle github={s.github} />}
          <span className={styles.date}>{date}</span>
        </span>
      </span>
    </li>
  );

  return (
    <main className={styles.page}>
      <PageHeader
        eyebrow="Sponsors"
        title="People who have chipped in"
        lede={<>Everyone who's helped pay Gryt's bills. Nothing goes up here without asking first. Thank you.</>}
      />

      {newest && (
        <section className={styles.newest} aria-labelledby="newest-sponsor">
          <img className={styles.newestPicture} src={pictureOf(newest)} alt="" />
          <div className={styles.newestText}>
            <p id="newest-sponsor" className={styles.newestLabel}>Newest sponsor</p>
            <p className={styles.newestName}>{newest.name}</p>
            <p className={styles.newestWhen}>
              {newest.kind === "recurring"
                ? `Sponsoring monthly since ${formatSince(newest.since)}`
                : `Sponsored once, ${formatSince(newest.since)}`}
            </p>
            {newest.github && (
              <a className={styles.newestLink} href={`https://github.com/${newest.github}`} target="_blank" rel="noreferrer">
                <PiGithubLogoFill aria-hidden="true" />@{newest.github}
              </a>
            )}
          </div>
        </section>
      )}

      {recurring.length > 0 && (
        <section className={styles.block}>
          <h2 className={styles.blockHeading}>
            Sponsoring monthly <span className={styles.count}>{recurring.length}</span>
          </h2>
          <p className={styles.blockNote}>A bit every month, through GitHub Sponsors.</p>
          <ul className={`${styles.people} ${styles.monthly}`}>
            {recurring.map((s) => person(s, `since ${formatSince(s.since)}`))}
          </ul>
        </section>
      )}

      {once.length > 0 && (
        <section className={styles.block}>
          <h2 className={styles.blockHeading}>
            Chipped in once <span className={styles.count}>{once.length}</span>
          </h2>
          <p className={styles.blockNote}>A one-off payment.</p>
          <ul className={styles.people}>
            {once.map((s) => person(s, formatSince(s.since)))}
          </ul>
        </section>
      )}

      <section className={styles.join}>
        <span className={styles.joinText}>
          <span className={styles.joinHeading}>Want your name here?</span>
          <span className={styles.joinNote}>Monthly or once, through GitHub Sponsors.</span>
        </span>
        <Link className={styles.button} to="/sponsor">Sponsor Gryt</Link>
      </section>
    </main>
  );
}

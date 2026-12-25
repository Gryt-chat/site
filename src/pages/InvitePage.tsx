import { useEffect, useState, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@gryt/ui";
import { PiClockFill, PiUsersThreeFill, PiWarningCircleFill } from "react-icons/pi";
import { GrytLogo } from "../components/GrytLogo";
import { isBlocked } from "../data/blockedInvites";
import { DEFAULT_COLOUR, iconColour, isColour, sceneUrl, tintOf } from "../lib/inviteScenes";
import { useHydrated } from "../lib/useHydrated";
import handoff from "../styles/handoff.module.css";
import styles from "./InvitePage.module.css";

type ServerPreview = {
  name?: string;
  description?: string;
  members?: string;
  bannerColour?: string;
  inviteBackground?: string;
  inviteScene?: string;
};

type Sent = { inviter?: string | null; expiresAt?: string | null; error?: string };

const GONE: Record<string, string> = {
  not_found: "This invite doesn’t exist.",
  expired: "This invite has expired.",
  used_up: "This invite has been used up.",
  revoked: "This invite was revoked.",
};

/** The query both apps read. A server anyone can join is shared without a code. */
function inviteQuery(host: string, code: string): string {
  const query = `host=${encodeURIComponent(host)}`;
  return code ? `${query}&code=${encodeURIComponent(code)}` : query;
}

const deepLink = (host: string, code: string) => `gryt://invite?${inviteQuery(host, code)}`;
const webLink = (host: string, code: string) => `https://app.gryt.chat/invite?${inviteQuery(host, code)}`;

/** A host with nothing else in it, so it can't smuggle a path or a login into the addresses below. */
const isHost = (host: string) => /^[a-z0-9.-]+(:\d{1,5})?$|^\[[0-9a-f:]+\](:\d{1,5})?$/i.test(host);
const onCloud = (host: string) => /\.gryt\.host$/i.test(host);

const CARE = "Make sure you trust who runs it before you join, and be careful what you share.";

function whoRunsIt(host: string): string {
  if (/\.gryt\.chat$/i.test(host)) return `${host} is run by Gryt.`;
  if (onCloud(host)) return `${host} is hosted on Gryt Cloud, but we’re not affiliated with it. ${CARE}`;
  return `We’re not affiliated with ${host}. ${CARE}`;
}

function expiresLine(at: string | null | undefined): string | null {
  const left = at ? Date.parse(at) - Date.now() : NaN;
  if (!(left > 0)) return null;
  const unit = (n: number, one: string) => `Expires in ${n} ${one}${n === 1 ? "" : "s"}`;
  if (left < 3_600_000) return unit(Math.max(1, Math.floor(left / 60_000)), "minute");
  if (left < 172_800_000) return unit(Math.floor(left / 3_600_000), "hour");
  return unit(Math.floor(left / 86_400_000), "day");
}

function useInvite(host: string, code: string) {
  const [preview, setPreview] = useState<ServerPreview>({});
  const [sent, setSent] = useState<Sent>({});
  const [colour, setColour] = useState<string | null>(null);

  useEffect(() => {
    if (!host) return;
    const ac = new AbortController();
    const base = `https://${host}`;
    const json = (path: string) => fetch(`${base}${path}`, { signal: ac.signal }).then((r) => r.json());
    void (async () => {
      const info: ServerPreview = await json("/info").catch(() => ({}));
      if (ac.signal.aborted) return;
      setPreview(info);
      const picked = isColour(info.bannerColour) ? info.bannerColour : await iconColour(`${base}/icon`, ac.signal);
      if (!ac.signal.aborted) setColour(picked ?? DEFAULT_COLOUR);
    })();
    if (code) json(`/api/invites/${encodeURIComponent(code)}`).then((s: Sent) => !ac.signal.aborted && setSent(s), () => {});
    return () => ac.abort();
  }, [host, code]);

  return { preview, sent, colour };
}

function Background({ host, preview, colour }: { host: string; preview: ServerPreview; colour: string | null }) {
  const version = preview.inviteBackground;
  const video = version?.endsWith("-video") ?? false;
  const own = version ? `https://${host}/invite-background?v=${encodeURIComponent(version)}` : null;
  // We can take a picture down on Gryt Cloud. Anywhere else, whoever visits decides whether to look.
  const [shown, setShown] = useState(false);
  const [scene, setScene] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const useOwn = own !== null && !failed;

  useEffect(() => {
    if (!colour || useOwn) return;
    let live = true;
    void sceneUrl(preview.inviteScene, colour).then((url) => live && setScene(url));
    return () => {
      live = false;
    };
  }, [colour, useOwn, preview.inviteScene]);

  if (useOwn && !shown && !onCloud(host)) {
    return (
      <div className={styles.background}>
        <button type="button" className={styles.show} onClick={() => setShown(true)}>
          Show background
        </button>
      </div>
    );
  }
  const src = useOwn ? own : scene;
  if (useOwn && video) {
    // Without autoplay it stays on its first picture.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return (
      <div className={styles.background}>
        <video key={own} src={own.replace("?", "/video?")} poster={own} autoPlay={!still} preload="auto" muted loop playsInline aria-hidden="true" />
      </div>
    );
  }
  return <div className={styles.background}>{src && <img key={src} src={src} alt="" onError={() => setFailed(true)} />}</div>;
}

function ServerIcon({ host, name }: { host: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={styles.icon} aria-hidden="true">
        {(name[0] || "S").toUpperCase()}
      </div>
    );
  }
  return <img className={styles.icon} src={`https://${host}/icon`} alt="" onError={() => setFailed(true)} />;
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <main className={handoff.page}>
      <div className={handoff.panel}>
        <GrytLogo size={44} className={handoff.logo} />
        <h1 className={handoff.title}>{title}</h1>
        <p className={handoff.body}>{text}</p>
        <div className={handoff.actions}>
          <Button render={<a href="https://app.gryt.chat" />} size="large" tone="neutral">
            Open Gryt
          </Button>
        </div>
      </div>
    </main>
  );
}

function Invite({ host, code }: { host: string; code: string }) {
  const { preview, sent, colour } = useInvite(host, code);

  const name = preview.name || host;
  const gone = sent.error ? GONE[sent.error] : undefined;
  const expires = expiresLine(sent.expiresAt);
  const { hue, chroma } = tintOf(colour ?? DEFAULT_COLOUR);
  const report = `mailto:contact@gryt.chat?subject=${encodeURIComponent(`Report a server: ${host}`)}&body=${encodeURIComponent("What’s wrong with it?\n\n")}`;

  return (
    <div className={styles.page} style={{ "--hue": hue, "--chroma": chroma } as CSSProperties}>
      <main className={styles.side}>
        <ServerIcon host={host} name={name} />
        <div>
          {!gone && <p className={styles.who}>{sent.inviter ? `${sent.inviter} invited you` : "You’re invited to"}</p>}
          <h1 className={styles.name}>{name}</h1>
        </div>
        {preview.description && <p className={styles.description}>{preview.description}</p>}
        {gone ? (
          <p className={styles.gone}>
            <PiWarningCircleFill aria-hidden="true" />
            {gone}
          </p>
        ) : (
          <>
            {(preview.members || expires) && (
              <p className={styles.facts}>
                {preview.members && (
                  <span>
                    <PiUsersThreeFill aria-hidden="true" />
                    {preview.members} {preview.members === "1" ? "member" : "members"}
                  </span>
                )}
                {expires && (
                  <span>
                    <PiClockFill aria-hidden="true" />
                    {expires}
                  </span>
                )}
              </p>
            )}
            <div className={styles.actions}>
              <a className={styles.open} href={deepLink(host, code)}>
                Open in Gryt
              </a>
              <a className={styles.browser} href={webLink(host, code)}>
                Open in the browser
              </a>
            </div>
          </>
        )}
        <p className={styles.note}>
          {whoRunsIt(host)}{" "}
          <a href={report}>Report this server</a>
          <br />
          <Link to="/terms">Terms of Use</Link> · <Link to="/privacy">Privacy Policy</Link>
        </p>
      </main>
      <Background host={host} preview={preview} colour={colour} />
    </div>
  );
}

export function InvitePage() {
  const [params] = useSearchParams();
  const host = params.get("host")?.trim() ?? "";
  const code = params.get("code") ?? "";
  /* The prerendered page has no query string, so it cannot know the server or whether the link
     is whole. It hydrates as the placeholder App shows while a page loads. */
  const hydrated = useHydrated();
  const [blocked, setBlocked] = useState<boolean | null>(null);

  useEffect(() => {
    let live = true;
    void isBlocked(host).then((b) => live && setBlocked(b));
    return () => {
      live = false;
    };
  }, [host]);

  if (!hydrated || blocked === null) {
    return <main className="routePending" aria-busy="true" aria-label="Loading page" />;
  }
  if (!isHost(host)) {
    return <Message title="This invite link is incomplete" text="It doesn’t say which server, so there’s nowhere to send you. Ask whoever sent it for the whole link." />;
  }
  if (blocked) {
    return <Message title="We don’t show this invite" text="Somebody reported this server, and we’ve stopped showing its invites on gryt.chat." />;
  }
  return <Invite key={`${host} ${code}`} host={host} code={code} />;
}

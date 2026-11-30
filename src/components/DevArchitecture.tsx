import styles from "../styles/devHub.module.css";

const PARTS = [
  { title: "The client", detail: "Desktop, web and phone", slot: "Addon", slotDetail: "a theme, or a plugin in a worker" },
  { title: "The server", detail: "Yours, on your machine", slot: "Server plugin", slotDetail: "the process, and the database" },
  { title: "The voice server", detail: "Go, on Pion. Relays media.", slot: "@gryt/voice", slotDetail: "the calling half, on its own" },
];
const WIRES = [
  { label: "sockets", on: true },
  { label: "media", on: false },
];

/** Where somebody else's code attaches to Gryt (GRYT-956). Goes stale the day the architecture moves. */
export function DevArchitecture() {
  return (
    <figure
      className={styles.arch}
      aria-label={
        "How Gryt fits together, and the four places your own code attaches. " +
        "The client runs addons: a theme, or a plugin in a worker. " +
        "The server runs server plugins inside its own process with its database, " +
        "and a bot connects to it like any other client. " +
        "The voice server is what @gryt/voice talks to. " +
        "The client and server speak over sockets; the server and voice server carry media."
      }
    >
      {PARTS.map((part, i) => (
        <div key={part.title} className={styles.archCell}>
          {i > 0 && (
            <div className={WIRES[i - 1].on ? styles.archWireOn : styles.archWire}>
              <span>{WIRES[i - 1].label}</span>
            </div>
          )}
          <div className={styles.archPanel}>
            <div className={styles.archTitle}>{part.title}</div>
            <div className={styles.archDetail}>{part.detail}</div>
            <div className={styles.archSlot}>
              <div className={styles.archSlotName}>{part.slot}</div>
              <div className={styles.archDetail}>{part.slotDetail}</div>
            </div>
          </div>
        </div>
      ))}
      <div className={styles.archBot}>
        <div className={styles.archSlotName}>A bot</div>
        <div className={styles.archDetail}>joins like any other client</div>
      </div>
    </figure>
  );
}

/**
 * Every release, and what it did.
 *
 * Each release gets a `line` and a `changes` list, and that's the whole entry. A
 * release that carried a big feature also names the blog post about it in `post`,
 * rather than growing a longer entry. The changelog is the record and the blog is
 * the story, and a feature rarely lands in one release anyway: threads is part of
 * 1.9.8, four more merges, and a server half that went out in 1.9.14.
 *
 * No new `.mdx` release notes (decided 2026-09-28). The eleven beside this file
 * are older than that, and they stay and render the way they always have.
 * `src/lib/changelog.ts` joins them to these lines by version.
 *
 * **Lines are written, not generated.** The commit range says what changed and
 * the line says it from the reader's side. Generating one gives you the first
 * commit subject, which for 1.9.14 is "Cut the comments in the auth path" out
 * of twenty-two commits, and for a reader that is worse than nothing.
 *
 * Where the facts come from: `.release/manifest.json` is committed on every
 * release tag and names the exact commit each component shipped at. Diff two
 * manifests, read that range per component, write from it. Never from memory —
 * writing the 1.4.0 notes that way caught two things that felt certain and were
 * not in the range.
 */

export type Surface = "app" | "server" | "voice" | "images" | "grytrs";

/**
 * What a change is, for the reader deciding whether to keep reading.
 *
 * `security` is the only one that changes what somebody should do about the
 * release, so it is the only one worth a separate word from `fixed`.
 */
export type ChangeKind = "new" | "fixed" | "changed" | "security";

/**
 * The part of Gryt a change touches, as the heading it's listed under, in the
 * order the headings are drawn. Security is a kind rather than an area.
 */
export const AREAS = {
  voice: "Voice & video",
  chat: "Chat",
  notifications: "Notifications",
  servers: "Servers & invites",
  settings: "Settings & app",
  phone: "Phone",
  "self-hosting": "Self-hosting",
} as const;

export type Area = keyof typeof AREAS;

export interface Change {
  kind: ChangeKind;
  /** Where a reader would look for it. check-changelog-lines.mjs requires one on new app releases. */
  area?: Area;
  /** One sentence, same voice as `line`. */
  text: string;
  /** Credit for whoever found or asked for it, shown under the change in italics. */
  thanks?: string;
}

export interface ReleaseLine {
  /** The version, which is also the URL when there is a note. */
  version: string;
  /** ISO date the release was published. */
  date: string;
  /** Omitted for stable, as in the note frontmatter. */
  channel?: "beta";
  /**
   * One sentence, present tense, from the reader's side.
   *
   * A release that carried nothing but packaging says so. That is a real
   * answer to "did I miss anything", and padding it out would not be.
   */
  line: string;
  /**
   * The same release split into what each change is, for the modal the app
   * opens after it updates itself. The line stays either way — the changelog
   * index wants one sentence, and a list of four reads badly there.
   *
   * Absent on everything before 1.10, and that is on purpose. The modal shows
   * the version you have just updated *to*, so nobody sees 1.9.5's again and
   * splitting the whole history buys nothing. Fill it in going forward.
   */
  changes?: Change[];
  /** Slug of the blog post telling this release's story, where there is one. */
  post?: string;
  /** A picture for the app's What's new, under public/. Defaults to the post's image. The modal
      is about 414px wide, so crop to the one feature rather than a whole window. */
  image?: string;
  /** Who paid for this release, shown as its own thanks line. */
  sponsor?: string;
}

/**
 * A published security fix. The app shows owners and admins of a server older
 * than `fixedIn` a notice that links to `url`.
 */
export interface SecurityNotice {
  /** Never reused: the app remembers a dismissal by server and id. */
  id: string;
  /** The component the fix is in. The apps check `server`, and `server-rs` on a Rust server. */
  surface: Surface | "server-rs";
  /** The first release with the fix, e.g. 1.2.3 or 1.2.3-beta.4. */
  fixedIn: string;
  title: string;
  /** Where to read about it. https only. */
  url: string;
  /** ISO date the notice went up. */
  published: string;
}

/** Newest first. emit-changelog-json.mjs checks each one, and a bad one fails the build. */
export const securityNotices: SecurityNotice[] = [
  {
    id: "gryt-server-1.12.1-node-brotli",
    surface: "server",
    fixedIn: "1.12.1",
    title: "Link previews could hand the server a hostile Brotli body",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-12-1",
    published: "2026-10-23",
  },
  {
    id: "gryt-server-1.10.19-voice-join",
    surface: "server",
    fixedIn: "1.10.19",
    title: "Members could join voice channels the app kept them out of",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-19",
    published: "2026-09-21",
  },
  {
    id: "gryt-server-1.10.19-folder-names",
    surface: "server",
    fixedIn: "1.10.19",
    title: "Folder names reached members who couldn't see into them",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-19",
    published: "2026-09-21",
  },
  {
    id: "GHSA-pwj4-mw52-f7cj",
    surface: "server",
    fixedIn: "1.10.15",
    title: "Members' sign-in tokens were sent to other members",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-15",
    published: "2026-09-15",
  },
  {
    id: "GHSA-whvq-3x27-w5jv",
    surface: "server",
    fixedIn: "1.10.15",
    title: "Channel messages reached people who could not read the channel",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-15",
    published: "2026-09-15",
  },
  {
    id: "GHSA-w9c7-pp72-54xg",
    surface: "server",
    fixedIn: "1.10.14",
    title: "Link previews and webhook pictures could reach the server's own network",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-15",
    published: "2026-09-15",
  },
  {
    id: "GHSA-m3qc-p5wr-2cq9",
    surface: "server",
    fixedIn: "1.10.8",
    title: "Other members could open files from private channels and direct messages",
    url: "https://gryt.chat/blog/security-update-gryt-server-1-10-15",
    published: "2026-09-15",
  },
];

/**
 * The app: what you install. The desktop build and gryt.chat in a browser.
 *
 * Newest first, matching the order the page renders and the order the GitHub
 * releases list comes back in.
 */
export const app: ReleaseLine[] = [
  {
    version: "1.16.12",
    date: "2026-12-24",
    line: "A slimmer channel banner, a cropper that shows the circle, and an easier way to change the server's icon.",
    changes: [
      { kind: "changed", area: "servers", text: "Click the server's icon in server settings to change it. That page is called Details now." },
      { kind: "changed", area: "servers", text: "A channel's banner is as slim as the plain header once you scroll, so messages get more room." },
      { kind: "changed", area: "settings", text: "The cropper shows a circle where the picture is round, and has no empty space around it." },
      { kind: "fixed", area: "chat", text: "System messages in search say System instead of Someone." },
    ],
  },
  {
    version: "1.16.11",
    date: "2026-12-23",
    line: "Emoji from all your connected servers show up in the picker, where the server allows it.",
    changes: [
      { kind: "fixed", area: "chat", text: "The emoji picker shows custom emoji from every server you're connected to. It used to show only the ones whose chat you'd opened since starting the app." },
      { kind: "changed", area: "chat", text: "The : list offers emoji from your other servers too, after this server's own." },
      { kind: "fixed", area: "servers", text: "Owners of a GrytRS server no longer see security notices meant for the regular Gryt server. The server has to be on 1.0.5." },
      { kind: "changed", area: "settings", text: "What's new has more space above the line that thanks a sponsor." },
    ],
  },
  {
    version: "1.16.10",
    date: "2026-12-22",
    line: "Give a DM its own theme, and the whole app wears it while you're in that chat.",
    post: "a-theme-for-each-dm",
    sponsor: "a private sponsor",
    changes: [
      { kind: "new", area: "chat", text: "A DM's info panel has a Theme row, with colours, patterns, the app's own themes and one you build yourself. Both of you see the theme you pick, and it follows your light or dark mode. The server needs 1.13.9." },
      { kind: "new", area: "settings", text: "Settings > Chat has \"Show conversation themes\". Turn it off and every chat uses your own colours." },
      { kind: "new", area: "chat", text: "The DM says who changed its theme. That line doesn't send a notification or mark the chat unread." },
      { kind: "changed", area: "chat", text: "A reaction with a custom emoji that's been deleted from the server shows a red cross instead of the emoji's name." },
      { kind: "fixed", area: "voice", text: "When someone's connection drops and they're back within 5 seconds, the leave and join sounds don't play." },
      { kind: "changed", area: "voice", text: "Picking an instrument for Connect sound or Disconnect sound sets both. A sound you uploaded stays." },
      { kind: "fixed", area: "chat", text: "Searching with only a before: date finds messages." },
      { kind: "fixed", area: "settings", text: "A backup file that only holds your seed restores properly." },
      { kind: "fixed", area: "settings", text: "If you close the window to the tray right after starting the app, it stays closed." },
      { kind: "changed", area: "settings", text: "The tour opens the profile menu and shows you where to send feedback and report bugs." },
      { kind: "fixed", area: "self-hosting", text: "If the app crashed while hosting a server, the next start stops what was left running, so your server can start again." },
    ],
  },
  {
    version: "1.16.10-beta.1",
    date: "2026-12-22",
    channel: "beta",
    line: "Beta: give a DM its own theme, and the whole app wears it while you're in that chat.",
    sponsor: "a private sponsor",
    changes: [
      { kind: "new", area: "chat", text: "A DM's info panel has a Theme row, with colours, patterns, the app's own themes and one you build yourself. Everyone in the chat sees the theme you pick, and it follows your light or dark mode. The server needs 1.13.9." },
      { kind: "new", area: "settings", text: "Settings > Chat has \"Show conversation themes\". Turn it off and every chat uses your own colours." },
      { kind: "fixed", area: "voice", text: "When someone's connection drops and they're back within 5 seconds, the leave and join sounds don't play." },
      { kind: "changed", area: "voice", text: "Picking an instrument for Connect sound or Disconnect sound sets both. A sound you uploaded stays." },
      { kind: "fixed", area: "chat", text: "Searching with only a before: date finds messages." },
      { kind: "fixed", area: "settings", text: "A backup file that only holds your seed restores properly." },
      { kind: "fixed", area: "settings", text: "If you close the window to the tray right after starting the app, it stays closed." },
      { kind: "changed", area: "settings", text: "The tour opens the profile menu and shows you where to send feedback and report bugs." },
      { kind: "fixed", area: "self-hosting", text: "If the app crashed while hosting a server, the next start stops what was left running, so your server can start again." },
    ],
  },
  {
    version: "1.16.9",
    date: "2026-12-15",
    line: "Emoji look the same on every computer, flags included, and pictures from other places load through your server.",
    sponsor: "Tom Gullberg",
    changes: [
      { kind: "new", area: "chat", text: "Emoji in messages, reactions, the picker and autocomplete are drawn from Gryt's own set, so they look the same on every computer. That includes country flags, which Windows used to show as two letters." },
      { kind: "new", area: "settings", text: "Appearance has an Emoji style setting. Pick System to get your computer's emoji back." },
      { kind: "changed", area: "chat", text: "Emoji from other servers, Discord pictures in bridged channels and game icons on member cards load through your server. The server needs 1.13.6." },
      { kind: "security", area: "chat", text: "An encrypted DM only opens if it was sealed with the key your app already has for the person it says it's from." },
      { kind: "fixed", area: "settings", text: "Linking a browser or desktop no longer hangs on the pictures. The new device has a They match button, and you approve on the other one." },
      { kind: "fixed", area: "chat", text: "A file the server couldn't make a preview of shows as a download card." },
      { kind: "fixed", area: "settings", text: "The owl in the tour waves properly now. Until you've joined a server, the Direct messages button tells you why it can't open yet." },
    ],
  },
  {
    version: "1.16.9-beta.1",
    date: "2026-12-14",
    channel: "beta",
    line: "Beta: emoji look the same on every computer, and pictures from other places load through your server.",
    changes: [
      { kind: "new", area: "chat", text: "Emoji in messages, reactions, the picker and autocomplete are drawn from Gryt's own set, so they look the same on every computer. Flags still come from your system." },
      { kind: "new", area: "settings", text: "Appearance has an Emoji style setting. Pick System to get your computer's emoji back." },
      { kind: "changed", area: "chat", text: "Emoji from other servers, Discord pictures in bridged channels and game icons on member cards load through your server. The server needs 1.13.6." },
      { kind: "fixed", area: "chat", text: "A file the server couldn't make a preview of shows as a download card." },
    ],
  },
  {
    version: "1.16.8",
    date: "2026-12-14",
    line: "Pick an instrument for the join and leave sounds, set the resolution and frame rate when you share, and DM keys are signed for you on each server.",
    changes: [
      { kind: "new", area: "voice", text: "Connect sound and Disconnect sound each have a Sound list with 23 instruments besides the Marimba, from pianos and a music box to a kalimba, an accordion and a tuba. Picking one plays it." },
      { kind: "new", area: "voice", text: "The instrument you pick for Connect sound also plays when someone joins your channel. The one for Disconnect sound plays when someone leaves or the call fails." },
      { kind: "changed", area: "voice", text: "The camera menu, the share picker and the share menu let you pick a Resolution and a Frame rate directly, instead of a preset." },
      { kind: "new", area: "chat", text: "Click inline code in a message to copy it." },
      { kind: "new", area: "servers", text: "Roles can be kept from using emojis from other servers, with Use emojis from other servers in the role editor. The server needs 1.13.5." },
      { kind: "changed", area: "settings", text: "When you link a device, you type the code into one box per character." },
      { kind: "security", area: "chat", text: "Your DM keys are signed for you on each server, with proof that your device holds them, so a server can't pass someone else's key off as yours." },
      { kind: "changed", area: "chat", text: "If a server says you're a different member than before, the app stops publishing DM keys there and tells you. Your messages still open." },
      { kind: "fixed", area: "chat", text: "DM sender names come from the encrypted message instead of from what the server says." },
      { kind: "fixed", area: "chat", text: "Adding a new device to an encrypted DM works with apps that read the standard MLS format. Update the app on all your devices. An older version can't add a device to a DM started on this one." },
      { kind: "fixed", area: "servers", text: "The Discord tab asks for Presence Intent too. Without it the bot couldn't log in, and the tab kept saying an intent was off." },
      { kind: "fixed", area: "settings", text: "A Whole card banner covers the card again and only fades at the bottom. Opening more of the card doesn't zoom it." },
    ],
  },
  {
    version: "1.16.8-beta.3",
    date: "2026-12-11",
    channel: "beta",
    line: "Beta: pick a resolution and frame rate for camera and screen sharing, and DM sender names come from the encrypted message.",
    changes: [
      { kind: "changed", area: "voice", text: "The camera menu, the share picker and the share menu let you pick a Resolution and a Frame rate directly, instead of a preset." },
      { kind: "fixed", area: "chat", text: "DM sender names now come from the encrypted message instead of from what the server says." },
    ],
  },
  {
    version: "1.16.8-beta.2",
    date: "2026-12-07",
    channel: "beta",
    line: "Beta: pick an instrument for the join and leave sounds.",
    changes: [
      { kind: "new", area: "voice", text: "Connect sound and Disconnect sound each have a Sound list with 23 instruments besides the Marimba, from pianos and a music box to a kalimba, an accordion and a tuba. Picking one plays it." },
      { kind: "new", area: "voice", text: "The instrument you pick for Connect sound also plays when someone joins your channel. The one for Disconnect sound plays when someone leaves or the call fails." },
      { kind: "fixed", area: "servers", text: "The Discord tab asks for Presence Intent too. Without it the bot couldn't log in, and the tab kept saying an intent was off." },
    ],
  },
  {
    version: "1.16.8-beta.1",
    date: "2026-12-05",
    channel: "beta",
    line: "Beta: click inline code to copy it, and whole-card banners fill the card again.",
    changes: [
      { kind: "new", area: "chat", text: "Click inline code in a message to copy it." },
      { kind: "changed", area: "settings", text: "When you link a device, you type the code into one box per character." },
      { kind: "new", area: "servers", text: "Roles can be kept from using emojis from other servers, with Use emojis from other servers in the role editor. The server needs 1.13.5." },
      { kind: "fixed", area: "settings", text: "A Whole card banner covers the card again and only fades at the bottom. Opening more of the card doesn't zoom it." },
    ],
  },
  {
    version: "1.16.7",
    date: "2026-12-03",
    line: "Click a mention to see who it is, and DM unread counts are right again.",
    changes: [
      { kind: "new", area: "chat", text: "Clicking someone's @mention opens their member card." },
      { kind: "new", area: "chat", text: "Right-click a picture in the full-size view to copy it, save it or copy its link." },
      { kind: "fixed", area: "notifications", text: "A DM only counts as unread for a new message. Reactions, edits and deletes don't add to it, and messages that came in while you were offline do." },
      { kind: "changed", area: "chat", text: "Unread DMs show on the messages button only, not next to the person in the member list." },
      { kind: "fixed", area: "chat", text: "Edit isn't offered on messages in older encrypted DMs, which can't take one." },
      { kind: "fixed", area: "voice", text: "Declining a call doesn't show \"Call declined\" on your own other devices." },
      { kind: "fixed", area: "servers", text: "Replace identity refuses a member's server ID in the new Gryt User ID field." },
      { kind: "security", area: "servers", text: "When you join a server, the app signs only for the server it checked on that connection." },
    ],
  },
  {
    version: "1.16.7-beta.1",
    date: "2026-11-30",
    channel: "beta",
    line: "Beta: click a mention to see who it is.",
    changes: [
      { kind: "new", area: "chat", text: "Clicking someone's @mention in chat opens their member card, the same one you get from the member list." },
    ],
  },
  {
    version: "1.16.6",
    date: "2026-11-30",
    line: "Channels can have a poster and a colour, audio gets its own player, and your phone stays quiet while you're at the computer.",
    changes: [
      { kind: "new", area: "chat", text: "Anyone who can manage channels can give a channel a poster and a colour. The poster shows at the start of its history and folds into the header as you scroll, and the colour tints its icon. The server needs 1.13.3." },
      { kind: "new", area: "chat", text: "Audio in chat plays in Gryt's own player, with a seek bar, volume, Download, playback speed and Loop. Starting one pauses any other." },
      { kind: "new", area: "chat", text: "In a DM's info panel, click a picture or video under Shared files to go through every one in the conversation in the lightbox." },
      { kind: "new", area: "servers", text: "With no servers yet, the start screen lets you paste an invite, create a server on this computer or on Gryt Cloud, or join the community server, without opening a dialog first." },
      { kind: "changed", area: "notifications", text: "Your phone only gets a push once your computer has gone five minutes without a key press or mouse move. Working in another app no longer counts as away. In a browser, where Gryt can't see that, it waits five minutes out of focus instead of one." },
      { kind: "changed", area: "servers", text: "Edit channel is the same size as Settings now, with its pages in a sidebar: Overview, Look, Voice, Notifications and Permissions." },
      { kind: "changed", area: "servers", text: "Creating a server on this computer says which step it's on, and the server you have open gets a ring in the server list." },
      { kind: "changed", area: "settings", text: "Settings opens faster, and framing a picture tells you the size it's best at." },
      { kind: "fixed", area: "settings", text: "On Windows, a taskbar pin made before 1.16.6 opened Gryt as a second taskbar button. Old pins get fixed when Gryt starts." },
      { kind: "fixed", area: "chat", text: "Link previews are as wide as what's in them, and the thread panel's close button no longer sits under the window's own on Windows." },
    ],
  },
  {
    version: "1.16.6-beta.4",
    date: "2026-11-30",
    channel: "beta",
    line: "Beta: your phone stays quiet while you're at the computer, and screen shares can go over the new video path.",
    changes: [
      { kind: "changed", area: "notifications", text: "Your phone only gets a push once your computer has gone five minutes without a key press or mouse move. Working in another app no longer counts as away. In a browser, where Gryt can't see that, it waits five minutes out of focus instead of one." },
      { kind: "changed", area: "voice", text: "On voice servers that offer it, screen shares from beta go over Gryt's own video path instead of WebRTC. Only other beta users can watch those for now." },
      { kind: "fixed", area: "chat", text: "Link previews are as wide as what's in them, so a short one doesn't stretch out with empty space." },
      { kind: "fixed", area: "settings", text: "On Windows, a taskbar pin made before 1.16.6 opened Gryt as a second taskbar button. Old pins now get fixed when Gryt starts." },
    ],
  },
  {
    version: "1.16.6-beta.3",
    date: "2026-11-26",
    channel: "beta",
    line: "Beta: Edit channel opens as a full dialog with a sidebar, like Settings.",
    changes: [
      { kind: "changed", area: "servers", text: "Edit channel got too long and narrow, so it's now the same size as Settings, with pages in a sidebar: Overview, Look, Voice, Notifications and Permissions. Look shows the poster big, with the patterns in their own column. Everything still saves as you change it." },
    ],
  },
  {
    version: "1.16.6-beta.2",
    date: "2026-11-26",
    channel: "beta",
    line: "Beta: a channel's poster folds into the header as you scroll, and audio gets its own player.",
    changes: [
      { kind: "new", area: "chat", text: "In a DM's info panel, click a picture or video under Shared files to go through every one in the conversation in the lightbox. Each opens on this device as you get to it." },
      { kind: "new", area: "chat", text: "Audio in chat plays in Gryt's own player instead of the browser's. It has the video player's seek bar and volume, plus Download, playback speed and Loop under the three dots. Starting one pauses any other." },
      { kind: "changed", area: "chat", text: "The poster and the header strip don't show at once anymore. While the poster is on screen the header is plain, and as you scroll past it the strip rises in from its bottom edge." },
      { kind: "changed", area: "chat", text: "The chat panel and member list have rounder corners, and the header, its pills and the poster nest inside them." },
      { kind: "changed", area: "servers", text: "The channel poster editor offers every line pattern from Edit my card, in a list you can scroll." },
      { kind: "changed", area: "settings", text: "When you frame a picture, Gryt says what size it's best at, like 256 × 256 px for an avatar." },
    ],
  },
  {
    version: "1.16.6-beta.1",
    date: "2026-11-26",
    channel: "beta",
    line: "Beta: channels can have a poster and a colour, and with no servers yet you can join or create one right from the start screen.",
    changes: [
      { kind: "new", area: "chat", text: "Anyone who can manage channels can give a channel a poster and a colour. The poster shows behind the channel's header and at the start of its history, and the colour tints its icon. The server needs 1.13.3-beta.1 or newer." },
      { kind: "new", area: "servers", text: "With no servers yet, the start screen says Welcome to Gryt and lets you paste an invite, create a server on this computer or on Gryt Cloud, or join the community server, without opening a dialog first." },
      { kind: "changed", area: "servers", text: "Creating a server on this computer says which step it's on. On Windows, if it takes a while, it reminds you to allow Gryt when Windows asks about network access." },
      { kind: "changed", area: "servers", text: "The server you have open gets a ring around it in the server list." },
      { kind: "changed", area: "settings", text: "Settings opens faster. It only loads the page you land on, not every page at once." },
      { kind: "fixed", area: "chat", text: "On Windows the thread panel's close button sat right under the window's own, so it looked like there were two. The panel now sits inside the chat panel with a border." },
    ],
  },
  {
    version: "1.16.5",
    date: "2026-11-26",
    line: "Notifications show up on Windows, and a shared picture in a DM opens full size.",
    changes: [
      { kind: "fixed", area: "notifications", text: "On Windows the taskbar flashed for a new message, but no notification showed up, because Gryt never told Windows its app ID. It does now, which is what Windows needs before it shows one." },
      { kind: "changed", area: "chat", text: "Click a picture under Shared files in a DM to open it full size. Any other file takes you to the message it came in, and right-click has Go to message." },
      { kind: "fixed", area: "settings", text: "A theme font from Google Fonts that comes in only one weight, like Lobster, loads now. Before, it also stopped the theme's other fonts from loading." },
    ],
  },
  {
    version: "1.16.4",
    date: "2026-11-24",
    line: "Direct messages show their first line on the other person's phone after you restart Gryt too.",
    changes: [
      { kind: "fixed", area: "notifications", text: "After Gryt was restarted, a direct message you sent went out without its first line, so the other person's phone only said \"New direct message\". It carries the line again." },
    ],
  },
  {
    version: "1.16.3",
    date: "2026-11-24",
    line: "Phones can show the first line of a direct message, and the server name in a DM opens that server.",
    changes: [
      { kind: "new", area: "notifications", text: "A direct message you send now carries its first line, sealed on your computer to the other person's phone, so their notification can show it. The server never sees it. Their phone needs the newest Gryt, and the server needs 1.13.2 or newer." },
      { kind: "changed", area: "chat", text: "Click the server name next to a direct message's title to open that server." },
      { kind: "fixed", area: "servers", text: "When a server you run on this computer crashes, the error says why, and Server logs shows even while it's stopped. The logs are also saved to a file in the app's logs folder." },
    ],
  },
  {
    version: "1.16.3-beta.1",
    date: "2026-11-24",
    channel: "beta",
    line: "Beta: phones can show the first line of a direct message, and the server name in a DM opens that server.",
    changes: [
      { kind: "new", area: "notifications", text: "A direct message you send now carries its first line, sealed on your computer to the other person's phone, so their notification can show it. The server never sees it. Their phone needs the newest Gryt, and the server needs 1.13.2-beta.1 or newer." },
      { kind: "changed", area: "chat", text: "Click the server name next to a direct message's title to open that server." },
    ],
  },
  {
    version: "1.16.2",
    date: "2026-11-24",
    line: "Pick a picture for a new server before you create it, and stuck DMs can start over.",
    changes: [
      { kind: "new", area: "servers", text: "When you create a server on this computer, click its picture to pick one and frame it before you hit Create." },
      { kind: "changed", area: "servers", text: "Add a server has its back button in the top left. In the desktop app, Join no longer offers the community server, since it's already on the start screen." },
      { kind: "fixed", area: "chat", text: "A direct message where every device that was in it has since been removed can start over, so you can write in it again. The server needs 1.13.1 or newer." },
    ],
  },
  {
    version: "1.16.2-beta.1",
    date: "2026-11-24",
    channel: "beta",
    line: "Beta: pick a picture for a new server before you create it, and stuck DMs can start over.",
    changes: [
      { kind: "new", area: "servers", text: "When you create a server on this computer, click its picture to pick one and frame it before you hit Create." },
      { kind: "changed", area: "servers", text: "Add a server has its back button in the top left. In the desktop app, Join no longer offers the community server, since it's already on the start screen." },
      { kind: "fixed", area: "chat", text: "A direct message where every device that was in it has since been removed can start over, so you can write in it again. The server needs 1.13.1-beta.1 or newer." },
    ],
  },
  {
    version: "1.16.1",
    date: "2026-11-23",
    line: "Watching a screen share no longer crashes a server you host from the Windows desktop app.",
    changes: [
      { kind: "fixed", area: "voice", text: "A server hosted from the Windows desktop app dropped everyone from voice as soon as someone started watching a screen share. It now ships voice server 1.1.1, which fixes that." },
    ],
  },
  {
    version: "1.16.0",
    date: "2026-11-23",
    line: "Bring a Discord server over to Gryt and keep the two in step, see what takes space on your server, and mute with a key in voice.",
    changes: [
      { kind: "new", area: "servers", text: "Server settings has a Discord tab for the owner. Make a Discord app, paste its ID and bot token, and invite the bot. Then every channel comes over with its history, files, threads, reactions, pins, roles and custom emoji, and new messages keep flowing one way or both. You pick which channels and people sync. It needs a server on 1.13.0 or newer." },
      { kind: "new", area: "servers", text: "On a server that already has channels, the Discord tab suggests where each Discord channel goes, and you can change any of them before the copy starts." },
      { kind: "new", area: "servers", text: "Link Discord in the server menu connects your Discord account, so your old Discord messages show under your name. It only shows while that server's bridge is connected. People who are only on Discord get their own section in the member list." },
      { kind: "new", area: "servers", text: "Server settings › Storage shows how much space your server uses, its biggest channels and files, and every file people have posted. You can sort them, open one in the lightbox, jump to its message, and delete one or many. Free up space deletes old or big files in one go. It needs a server on 1.13.0 or newer." },
      { kind: "new", area: "chat", text: "A file that was deleted leaves its message in place, with the file's name struck through and Deleted next to it." },
      { kind: "new", area: "servers", text: "Server settings › Uploads has a Videos in chat choice: original quality, up to 1080p at 60 fps, or 720p at 30 fps. It needs a server on 1.13.0 or newer." },
      { kind: "new", area: "servers", text: "The first time you own a server, the guide owl shows you where its name, who can join, roles and uploads are. Show me around in Server settings › Overview plays it again." },
      { kind: "new", area: "servers", text: "Replace a custom emoji from Server settings › Emojis. Everyone gets the new picture straight away, in old messages and reactions too." },
      { kind: "changed", area: "servers", text: "Server settings has nine tabs instead of seventeen, and Overview comes first. The tab you're in lists its pages in the sidebar, Replace with another account is in each member's menu, and Settings is split into Profile, Uploads, Chat and Joining." },
      { kind: "changed", area: "servers", text: "Add a server asks first whether you're joining one or making your own." },
      { kind: "new", area: "voice", text: "Push to mute. Hold a key or mouse button and your mic goes quiet until you let go. Set it under Hotkeys while you're on voice activity." },
      { kind: "new", area: "voice", text: "A short sound plays when someone joins or leaves your voice channel. The join and leave sounds are clearer and louder, and there's a sound when a call can't connect." },
      { kind: "changed", area: "voice", text: "The noise gate starts at 50 for anyone who hasn't moved it, so background noise doesn't open the mic." },
      { kind: "changed", area: "settings", text: "The Experimental voice connection setting says it plainly: it's Gryt's own voice layer instead of WebRTC, and it's experimental." },
      { kind: "fixed", area: "voice", text: "A screen share picked at 60 fps is sent at 60. The first shared window was held to 30." },
      { kind: "fixed", area: "voice", text: "On experimental voice, turning it off during a call no longer leaves you hearing nobody, connected people no longer show the connecting spinner, and someone who rejoined while you were on another server is no longer heard twice." },
      { kind: "fixed", area: "voice", text: "Changing the voice preset no longer crashes the app, and the computer doesn't go to sleep during a voice call." },
      { kind: "new", area: "chat", text: "Click a picture or video waiting in the message box to open it full size before you send it. Arrow keys or a swipe move between them, and Escape closes it." },
      { kind: "new", area: "chat", text: "Paste a Twitch channel link into emoji import to get that channel's BetterTTV emotes." },
      { kind: "changed", area: "chat", text: "Hiding a direct message takes it out of the list straight away, with Undo in case it was a slip. Message them again, or wait for them to write, and it's back." },
      { kind: "changed", area: "chat", text: "A new device you sign in on gets the older messages in your encrypted DMs, not only the ones from after it joined." },
      { kind: "changed", area: "chat", text: "Link embeds and pictures get bigger in windows 1500 px wide and up, which includes a 1080p screen at 125%." },
      { kind: "fixed", area: "chat", text: "A video avatar shows next to your messages. It showed your first letter there." },
      { kind: "fixed", area: "chat", text: "Right-clicking the message box opens Cut, Copy and Paste in the desktop app, and the emoji button closes the picker it opened." },
      { kind: "fixed", area: "chat", text: "A message that's only a typed smiley, like :D, is as big as one picked from the emoji menu." },
      { kind: "new", area: "settings", text: "Quit Gryt is in the account menu on Linux, where there's no tray to quit from. The menu also shows your whole email address." },
      { kind: "new", area: "settings", text: "Edit my card shows your row in the member list under the card preview, the way the list draws it." },
      { kind: "changed", area: "settings", text: "A bug report includes the last two minutes of the call before the current one, since that's usually the one that went wrong." },
      { kind: "fixed", area: "settings", text: "Signing in through your own identity service goes straight back to the desktop app." },
      { kind: "fixed", area: "servers", text: "Open in Gryt on a server you already have opens it, rather than an invite saying you're already a member. Leaving a server takes it off the sidebar straight away, and joining your first server opens that server instead of your last direct message." },
    ],
  },
  {
    version: "1.16.0-beta.12",
    date: "2026-11-23",
    channel: "beta",
    line: "Beta: hiding a DM is one click, video avatars show next to messages, and the Gryt Cloud welcome turns up.",
    changes: [
      { kind: "changed", area: "chat", text: "Hiding a direct message takes it out of the list straight away, with Undo in case it was a slip. There's no Hidden list: message them again, or wait for them to write, and it's back." },
      { kind: "changed", area: "settings", text: "The account menu shows your whole email address, so you can tell two accounts apart." },
      { kind: "changed", area: "settings", text: "Quit Gryt in the account menu only shows on Linux. Windows and macOS have it in the tray and the dock." },
      { kind: "changed", area: "settings", text: "A bug report includes the last two minutes of the call before the current one, since that's usually the one that went wrong." },
      { kind: "fixed", area: "chat", text: "A video avatar shows next to your messages. It showed your first letter there." },
      { kind: "fixed", area: "servers", text: "Open in Gryt on a server you already have opens it, rather than an invite saying you're already a member." },
      { kind: "fixed", area: "servers", text: "The welcome for a new Gryt Cloud server shows up when you open it from the console." },
    ],
  },
  {
    version: "1.16.0-beta.11",
    date: "2026-11-23",
    channel: "beta",
    line: "Beta: push to mute, sounds when people join or leave, and screen shares that reach 60 fps.",
    changes: [
      { kind: "new", area: "voice", text: "Push to mute. Hold a key or mouse button and your mic goes quiet until you let go. Set it under Hotkeys while you're on voice activity." },
      { kind: "new", area: "voice", text: "A short sound plays when someone joins or leaves your voice channel. The join and leave sounds are clearer and louder, and there's a sound when a call can't connect." },
      { kind: "new", area: "chat", text: "Paste a Twitch channel link into emoji import to get that channel's BetterTTV emotes." },
      { kind: "new", area: "settings", text: "Quit Gryt is in the account menu in the desktop app, for when there's no tray to quit from." },
      { kind: "changed", area: "servers", text: "Add a server asks first whether you're joining one or making your own." },
      { kind: "changed", area: "servers", text: "When a Gryt Cloud server doesn't answer, Gryt says whether it was closed, paused or is down." },
      { kind: "changed", area: "voice", text: "The noise gate starts at 50 for anyone who hasn't moved it, so background noise doesn't open the mic." },
      { kind: "changed", area: "chat", text: "Link embeds and pictures get bigger in windows 1500 px wide and up, which includes a 1080p screen at 125%." },
      { kind: "fixed", area: "voice", text: "A screen share picked at 60 fps is sent at 60. The first shared window was held to 30." },
      { kind: "fixed", area: "voice", text: "Turning experimental voice off during a call no longer leaves you hearing nobody." },
      { kind: "fixed", area: "voice", text: "On experimental voice, people who are connected no longer show the connecting spinner, and quiet people no longer look like their mic is live." },
      { kind: "fixed", area: "voice", text: "Someone who rejoined while you were looking at another server is no longer heard twice." },
      { kind: "fixed", area: "voice", text: "Changing the voice preset no longer crashes the app." },
      { kind: "fixed", area: "voice", text: "The computer doesn't go to sleep during a voice call." },
      { kind: "fixed", area: "chat", text: "Right-clicking the message box opens Cut, Copy and Paste in the desktop app." },
      { kind: "fixed", area: "chat", text: "The emoji button closes the picker it opened, and it sits centred in the message box." },
      { kind: "fixed", area: "servers", text: "Leaving a server takes it off the sidebar straight away, and a Gryt Cloud server you own shows up without restarting." },
      { kind: "fixed", area: "settings", text: "Signing in through your own identity service goes straight back to the desktop app." },
      { kind: "fixed", area: "servers", text: "On a device with no servers yet, your first Gryt Cloud server opens instead of an empty list of DMs." },
    ],
  },
  {
    version: "1.16.0-beta.10",
    date: "2026-11-20",
    channel: "beta",
    line: "Beta: Server settings lists each tab's pages in the sidebar, and Settings is split into four.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "In Server settings, the tab you're in lists its pages in the sidebar, like your own settings do. Members, Roles, Moderation and Integrations no longer have a switch or a list of rows inside the page.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The server's Settings tab is split into Profile, Uploads, Chat and Joining.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "A dialog opened on top of another one blurs and darkens the one underneath, so it's clear which one you're in.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Free up space's Delete button always works. When no files match, it tells you instead of sitting greyed out.",
      },
    ],
  },
  {
    version: "1.16.0-beta.9",
    date: "2026-11-20",
    channel: "beta",
    line: "Beta: Replace with another account moves into each member's menu, and Link Discord only shows when it can work.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Replace with another account is in each member's menu now, next to Kick and Ban. It used to be a view of its own under Members.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Link Discord in the server menu only shows while that server's Discord bridge is connected. Before, every member saw it on every server, even where it couldn't work.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The whole server name card at the top of the channel list opens the server menu, not just the name.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A paused Gryt Cloud server's Renew button shows the price, and the dialog that explains why says which payment didn't go through and when.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Gryt Cloud's banners, the paused and storage-full screens and the welcome card have bigger buttons and clearer rows.",
      },
    ],
  },
  {
    version: "1.16.0-beta.8",
    date: "2026-11-19",
    channel: "beta",
    line: "Beta: server settings in nine tabs with an Overview first, and Gryt Cloud owners go straight into their server.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Server settings has nine tabs instead of seventeen. Overview comes first: the server's name and address, members, messages and who's online, how full it is, Invite a friend, and anything waiting for you. Requests moved into Members, channel permissions into Roles, Reports, Bans and the audit log into Moderation, bots, webhooks and Discord into Integrations, and Storage into Hosting.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Open in Gryt from Gryt Cloud takes the owner straight into their server, with no invite code to type. The app also adds the Gryt Cloud servers your account owns when you sign in.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A Gryt Cloud server's owner sees its plan, storage and transfer this month under Server settings › Hosting.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Joining your first server opens that server instead of your last direct message.",
      },
    ],
  },
  {
    version: "1.16.0-beta.7",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: beta.6 for the Mac, which didn't build the first time.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "1.16.0-beta.6 came out for Windows and Linux only, because a file the Mac build needs was missing from a package. This beta has the same changes, the storage overview included, on every system.",
      },
    ],
  },
  {
    version: "1.16.0-beta.6",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: see what takes space on your server, and delete files to free it.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Server settings › Storage shows how much space your server uses, its biggest channels and files, and every file people have posted. You can sort them, open one in the lightbox, jump to its message, and delete one or many. Free up space deletes old or big files in one go. It shows on servers running 1.13.0-beta.6 or newer.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When a file is deleted, its message stays and shows the file's name struck through with Deleted, so the conversation still makes sense.",
      },
    ],
  },
  {
    version: "1.16.0-beta.5",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: a new server owner gets a short tour of their server settings.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The first time you own a server, the guide owl shows you where its name, who can join, roles and uploads are. Show me around in Server settings › Overview plays it again.",
      },
    ],
  },
  {
    version: "1.16.0-beta.4",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: choose how videos posted in chat are stored on your server.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Server settings › Uploads has a Videos in chat choice: original quality, up to 1080p at 60 fps, or 720p at 30 fps. It shows on servers running 1.13.0-beta.3 or newer.",
      },
    ],
  },
  {
    version: "1.16.0-beta.3",
    date: "2026-11-17",
    channel: "beta",
    line: "Beta: replace a server emoji in place, and people who are only on Discord show up in Gryt.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Replace a custom emoji from Server settings › Emojis. You see the same message before and after, and once you replace it everyone gets the new picture, in old messages and reactions too.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A replaced emoji shows its new picture straight away. It used to keep the old one for up to a week.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message that's only a typed smiley, like :D, is as big as one picked from the emoji menu.",
      },
      {
        kind: "new",
        area: "servers",
        text: "People who are only on Discord get their own section in the member list, a Discord badge on their picture and a plain card.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The Discord tab is a few short steps: which way messages go, which channels and people, then start. You can link a Discord person to a Gryt member from a list.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A new device you sign in on gets the older messages in your encrypted DMs, not only the ones from after it joined.",
      },
    ],
  },
  {
    version: "1.16.0-beta.2",
    date: "2026-11-17",
    channel: "beta",
    line: "Beta: look at your attachments full size before you send them, and pick what the Discord bridge syncs.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Click a picture or video waiting in the message box to open it full size before you send it. Arrow keys or a swipe move between them, and Escape closes it.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Attachments waiting in the message box shrink along with it when you click away, and a video shows a frame from the clip.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Once the Discord bridge is running, the Discord tab lets you pick which channels sync, turn on syncing for new Discord channels, and switch syncing off per Discord person or per member.",
      },
    ],
  },
  {
    version: "1.16.0-beta.1",
    date: "2026-11-17",
    channel: "beta",
    line: "Beta: bring a Discord server over to Gryt and keep the two in step.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Server settings has a Discord tab for the owner. Make a Discord app, paste its ID and bot token, and invite the bot. Then every channel comes over with its history, files, threads, reactions, pins, roles and custom emoji, and new messages keep flowing one way or both. It needs a server on 1.13.0-beta.1 or newer.",
      },
      {
        kind: "new",
        area: "servers",
        text: "On a server that already has channels, the Discord tab suggests where each Discord channel goes, and you can change any of them before the copy starts.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Link Discord in the server menu. Run /link on the bot in Discord, enter the code here, and your old Discord messages show under your name. The owner can also link people from the Discord tab.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A new server with no messages yet asks its owner, inside the first channel, whether they run a Discord server already.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A server with every channel deleted says \"No channels yet\", with a Create channel button for people who can make one, instead of loading forever.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Edit my card shows your row in the member list under the card preview, the way the list draws it.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Each voice preset has its own icon in the dropdown: a sparkle, a lightning bolt, a crosshair and faders.",
      },
    ],
  },
  {
    version: "1.15.21",
    date: "2026-11-17",
    line: "Mute a DM, put your banner behind your whole card, and a huge picture can't freeze the cropper.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Mute a DM from its side panel, or right-click it in the list: Everything or Nothing, and Only mentions in a group. A muted DM shows a crossed-out bell and no badge, and its messages still arrive. Muting a server no longer silences its DMs.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your banner can fill your whole card instead of a strip across the top. Pick Whole card when you crop it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Picking a very large picture for your avatar or banner is turned away before it's decoded, so the app doesn't freeze, and the crop handles stay inside the frame.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The bug report and feedback forms say where a screenshot goes: a GitHub issue, which opens with what you wrote already filled in.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The old per-server key handover is gone from the app. A contact's new key always asks you to compare codes.",
      },
    ],
  },
  {
    version: "1.15.21-beta.1",
    date: "2026-11-17",
    channel: "beta",
    line: "A huge picture can't freeze the cropper, and the report form shows where a screenshot goes.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Picking a very large picture for your avatar or banner is turned away before it's decoded, so the app doesn't freeze, and the crop handles stay inside the frame.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The bug report and feedback forms say where a screenshot goes: a GitHub issue, which opens with what you wrote already filled in.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The old per-server key handover is gone from the app. A contact's new key always asks you to compare codes, and there's no \"key is being reset\" line any more.",
      },
    ],
  },
  {
    version: "1.15.20",
    date: "2026-11-16",
    line: "All your devices share one key, a new device is approved by one you already use, and mono mics are heard in both ears.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Every device on your account uses the same key. When you sign in on a new device, your other devices ask whether to approve it. Approve opens Link a device, and Not me helps you change your password.",
      },
      {
        kind: "new",
        area: "chat",
        text: "If your account gets a key none of your devices made, your devices tell you once, with Change password.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A server that still had an older device's key moves to your account key by itself, with nothing to approve. If that changes your key there, people you talk to compare codes with you once.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Before a new avatar or banner uploads, you frame it by dragging its corners, with your card shown next to it.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Voice on Gryt's own voice connection goes up to 510 kbps, and that's the new default. Sound settings shows a left and a right meter during a call.",
      },
      {
        kind: "new",
        area: "settings",
        text: "When Gryt crashes, Report a bug is the first button, with the error already filled in.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "When a DM opens empty on a new or wiped device, your other devices fill it in by themselves.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Your device's name is encrypted before it leaves the device. Support Gryt sits at the bottom of settings, and the Message key warnings switch is gone.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A mono mic on one input of a two-input device was heard in only one ear on the lowest latency preset. Everyone hears it in both ears now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device still on someone's old key stopped every message in that chat. It's taken out of the chat now, and messages go to their current devices.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device linked after it had its own key couldn't send DMs, and moving history during a link gave up when a server restarted. Both work now, and \"Not sent.\" says why.",
      },
    ],
  },
  {
    version: "1.15.20-beta.8",
    date: "2026-11-16",
    channel: "beta",
    line: "Servers follow your account key now, so there's nothing left to approve or reset server by server.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A server no longer asks one of your devices to approve another, and there's no reset per server. You approve a new device, or say you've lost every device, once for your whole account.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The \"Message key warnings\" switch is gone from Security, along with the warning it turned off. A server moves to your account key by itself, so there's nothing to warn about.",
      },
    ],
  },
  {
    version: "1.15.20-beta.7",
    date: "2026-11-16",
    channel: "beta",
    line: "Servers still on an old device's key switch to your account key by themselves, and an old device no longer blocks a chat.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A server that still has the key of an older device of yours switches to your account key by itself. No notice, and no other device has to approve it. People you talk to there compare codes with you once.",
      },
      {
        kind: "new",
        area: "chat",
        text: "If your account gets a key none of your devices made, your devices tell you once, with Change password.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device still on someone's old key stopped every message in that chat with \"Someone in this chat has a key this device doesn't know\". It's taken out of the chat now, and messages go to their current devices.",
      },
    ],
  },
  {
    version: "1.15.20-beta.6",
    date: "2026-11-16",
    channel: "beta",
    line: "After another device approves this one, DMs work right away, and a browser that has to approve is named as one.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "After another of your devices approved this one for a server, DMs there only started working after a restart. They work right away now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "If the device that has to approve is a browser, the notice says to open gryt.chat in it, not to open Gryt on it.",
      },
    ],
  },
  {
    version: "1.15.20-beta.5",
    date: "2026-11-16",
    channel: "beta",
    line: "Approve this device shows up straight away instead of after you leave the chat.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Right after Gryt started, a DM could show the old notice with two buttons instead of Approve this device, until you opened another chat and came back.",
      },
    ],
  },
  {
    version: "1.15.20-beta.4",
    date: "2026-11-16",
    channel: "beta",
    line: "A server where DMs don't work yet on this device asks you to approve it, and says which device does that.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "If a server still has an older device's key, the DM shows one button, Approve this device, and names the device that approves it. It shows the code to check while it waits, and offers the 30-day way if you don't have that device any more.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The approve prompt on your other device says what's asking, shows the code, and has Approve and That's not mine.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Support Gryt stays at the bottom of settings in a short window, and What it pays for opens the page with the tiers.",
      },
    ],
  },
  {
    version: "1.15.20-beta.3",
    date: "2026-11-16",
    channel: "beta",
    line: "A device that was signed in before the one-key change now asks to be approved when it starts.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A device that stayed signed in after the one-key change never asked to be approved, so its DMs failed with \"a key this device doesn't know\". It now asks when it starts, and your other devices show the prompt.",
      },
    ],
  },
  {
    version: "1.15.20-beta.2",
    date: "2026-11-16",
    channel: "beta",
    line: "All your devices share one key, a new device asks your other ones to approve it, and device names are encrypted.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "When you sign in on a new device, your other devices ask whether to approve it. Approve opens Link a device, where you type the code the new device shows. Not me turns it away and helps you change your password.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "If your devices each had their own key, the first one to update keeps its key for your whole account. The others ask to be approved from it.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Approve this device shows the code straight away, with steps for where to type it. The QR code is one click away, for when you approve from your phone.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Your device's name is encrypted before it leaves the device, so only your own devices can read it.",
      },
    ],
  },
  {
    version: "1.15.20-beta.1",
    date: "2026-11-16",
    channel: "beta",
    line: "A mic that only uses one side is heard in both ears, voice can go up to 510 kbps, and you can report a bug straight from the crash screen.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "A mono mic plugged into one input of a two-input device was heard in only one ear on the lowest latency preset. It's now sent in mono at full level, so everyone hears it in both ears.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Voice quality on Gryt's own voice connection now goes up to 510 kbps, and that's the new default. If you moved the slider, your setting stays.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Sound settings shows a left and a right output meter during a call, so you can see when someone's voice only reaches one side.",
      },
      {
        kind: "new",
        area: "settings",
        text: "When Gryt crashes, Report a bug is the first button, and it opens a bug report with the error already filled in.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When a DM opens empty on a new or wiped device, your other devices fill it in by themselves.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "\"Send them your copy\" stays clickable while it's sending and tells you if your copy is already on its way. The approve-this-device dialog no longer tells a guest they're signed in.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device that had its own key and was then linked to your account couldn't send DMs. It now leaves its old key behind and joins your chats again.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Moving your message history during a link no longer gives up when a server restarts halfway. If it does stop, it says why.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "\"Not sent.\" now says why, and that the message is back in the box to send again.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Linking no longer shows \"has a different key for you\" for servers it has just moved to your account's key.",
      },
    ],
  },
  {
    version: "1.15.19",
    date: "2026-11-15",
    line: "Friend requests pop up where you'll see them, every DM notice has a button that fixes it, and a device that's missing messages can ask the other person for their copy.",
    changes: [
      {
        kind: "new",
        area: "notifications",
        text: "A friend request shows up as a toast with Accept and Decline, and as a system notification when Gryt isn't in front. The Messages button counts the requests waiting for you.",
      },
      {
        kind: "new",
        area: "chat",
        text: "If this device can't open some messages in a DM, or its older ones were cleared, \"Ask them for their copy\" sends the other person a request. Their app offers to send it, but only if they trust your key.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Every DM notice now comes with a button that does something about it: Rejoin, Ask to be added again, Use my account's key, Remove unused devices, Compare codes, or Fix it on the key warning.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "When a message won't send, the error says what you can do about it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Ticking \"Include the app's recent log\" in a bug report attaches everything from the last five minutes, so the report shows what led up to the problem.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Rejoin did nothing when this device had lost track of a DM. It now drops its broken copy and joins again.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A server's unread badge counts every message only from channels set to Everything. A channel on mentions only still lights it up when someone mentions you, just not for every message.",
      },
    ],
  },
  {
    version: "1.15.18",
    date: "2026-11-14",
    line: "Moving your key to a new device no longer makes your contacts compare codes again, member cards are tidier, and a call from someone whose key changed says so.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A key change that the person's previous key signed, from linking a device or approving one, is trusted on its own. A reset or an admin wipe still asks you to compare codes.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Member cards no longer carry key codes and trust buttons. Comparing codes happens in the DM, and \"Send them your copy\" shows there after you trust a new key.",
      },
      {
        kind: "new",
        area: "voice",
        text: "When someone whose key changed calls you, the ringing card tells you to compare codes on the call before you trust it's them.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The line about a changed key now points at Compare codes instead of their card.",
      },
    ],
  },
  {
    version: "1.15.17",
    date: "2026-11-14",
    line: "Comparing codes with someone is one click from the chat, and a message waiting to send survives a restart.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Compare codes from the DM itself: \"Show code\" or \"Compare codes\" sits in the line above the message box, and \"Encrypted\" in the header opens it too. It can start a call so you can read the numbers out loud.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message waiting for this device to be added to a DM was lost if the app restarted. It now waits on disk and sends once the device is added.",
      },
    ],
  },
  {
    version: "1.15.16",
    date: "2026-11-14",
    line: "QR codes look like the ones you're used to, and linking a device no longer leaves a server stuck on its old key.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Permission settings show allow and deny as pills, and permissions that can hurt the server are marked with a red stripe on their row instead of a red fill.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "QR codes for linking a device, signing in with your phone and your recovery words are dots with rounded corners and the owl in the middle.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Linking a device that was set up before the one-key rule threw its old key away, and any server still using that key had to wait 30 days for a reset. It now hands those servers over to your account's key first.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Custom emoji you'd reacted with before showed up as their names in the quick reaction row if the server didn't have them any more. They're left out now.",
      },
    ],
  },
  {
    version: "1.15.15",
    date: "2026-11-14",
    line: "A device waiting for its key to be approved tells you where to approve it, and the code to check.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "After a reload, a device waiting for approval forgot which of your devices to approve it on, and the code to compare. It now shows both until it's approved.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "On a device set up before the one-key rule, \"Other ways\" in a DM now asks your other device to approve it, so you're not stuck with only a 30-day reset.",
      },
    ],
  },
  {
    version: "1.15.14",
    date: "2026-11-14",
    line: "Videos keep their picture when you press play, and Gryt works better with your own login service.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Pressing play on a video in chat turned it black and shrank it while it loaded. The picture now stays in place until the video starts.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "With your own login service, the desktop app no longer goes through gryt.chat to finish signing in. It hands the sign-in straight back to the app.",
        thanks: "Thanks to Inferlopec for finding it!",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Servers you joined before linking an account could disappear when you signed in, if that account already had servers of its own. Both lists are kept now.",
        thanks: "Thanks to Inferlopec for finding it!",
      },
    ],
  },
  {
    version: "1.15.13",
    date: "2026-11-14",
    line: "Posts from X show properly, settings fit small windows, and a lot of small chat fixes.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A post from X showed up as a plain white box with the text in it. It shows as the real post now, in your light or dark theme.",
        thanks: "Thanks to Harald for finding it!",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Links you send yourself load their video or post straight away. Links from other people still ask first.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "In a narrow window, the \"Loads from youtube-nocookie.com\" box squeezed its text into one letter per line.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A custom emoji this server doesn't have, like :vance:, showed as its name in huge letters. It shows as a small \"?\" box now, with the name when you hover it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Reacting to a message no longer jumps the chat to the bottom.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Reactions are spaced evenly with the heart centred, the add-reaction button only shows on hover, the buttons on a message have tooltips, and the emoji picker fits in a small window.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Picking ringtones or message sounds one after another played them all on top of each other, and they kept playing after you closed settings.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "In a narrow window, settings and server settings open their list of pages from a menu button instead of squeezing it in.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "In mini mode the call button was invisible, and the call slid in from the side before going up. You can see the button now, and the call slides up from the bottom across the full width.",
      },
    ],
  },
  {
    version: "1.15.12",
    date: "2026-11-13",
    line: "Housekeeping only.",
  },
  {
    version: "1.15.11",
    date: "2026-11-11",
    line: "The drop hint goes away when you drop a file on the message box, and Minimize to tray works without an account.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Dropping a file onto the message box left \"Drop files here\" on screen until you went to another page. It goes away as soon as the file lands now.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "With a local identity and no account, Minimize to tray on close quit Gryt instead of hiding it. It hides to the tray now, signed in or not.",
      },
    ],
  },
  {
    version: "1.15.10",
    date: "2026-11-11",
    line: "Add a server shows Gryt Cloud, the hosting we're working on, and a call you're not in is easier to spot.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "A voice channel with people in it has a faint outline around them in the sidebar, the same shape as the call you're in, so you can see who's talking together.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Add a server has a Gryt Cloud card: your own server, always online, and we run it for you. It isn't open yet, so the card takes you to the waitlist at gryt.chat/cloud.",
      },
    ],
  },
  {
    version: "1.15.9",
    date: "2026-11-10",
    line: "An owl shows you around Gryt now, and a screen share tells you its quality and frame rate.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Get a tour, on the welcome or in Settings › About, has Gryt's owl fly over to each thing worth knowing and tell you what it's for. It waves hello and goodbye, and you can go back a step.",
      },
      {
        kind: "new",
        area: "phone",
        text: "The phone's tour has the owl too, after you join your first server.",
      },
      {
        kind: "new",
        area: "voice",
        text: "A screen share you're watching shows its resolution and frame rate in its corner, like 1080p | 240 fps. Hover it for the codec, bitrate, packet loss and dropped frames.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Clicking a video in the picture viewer plays or pauses it, instead of zooming in.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The BOT tag in the member list was dark on dark on a light member card. It takes its colour from the row now.",
      },
    ],
  },
  {
    version: "1.15.8",
    date: "2026-11-10",
    line: "Old messages you bring over when linking a phone and a computer now show up on the new device.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Linking a phone from your computer, or a computer from your phone, said your old messages came across, but they didn't show in your chats. Now they do. Linking between two computers already worked.",
      },
    ],
  },
  {
    version: "1.15.7",
    date: "2026-11-10",
    line: "Old messages come across to a linked device through your own server, never through Gryt, and the welcome is just a hello again.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "When you link a new device, your old messages wait for it on one of your own servers, locked so the server can't read them. Before, they went through Gryt's relay.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "If none of your servers will carry them, both devices say your old messages stay on the one you linked from, instead of saying nothing.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Server settings has a switch under Linking a new device, for whether your server carries members' old messages to a device they link.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The welcome message no longer shows a code to sign in with your phone. It's in Settings → Account.",
      },
    ],
  },
  {
    version: "1.15.6",
    date: "2026-11-09",
    line: "Sign in on a computer by scanning a code with your phone, linking a device shows every step, and What's new thanks whoever found a bug.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "The welcome screen and Settings → Account show a code you can scan with your phone's camera to sign in. Your account, servers and messages come over from the phone, so you don't have to join a server first.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Settings → Your devices has Link a device for adding another one, and Link this device for setting up the one you're on. Before, a signed-in computer without your key had nowhere in Settings to start it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "While a device links, both sides list each step from Approve to Done and ask you to keep Gryt open on both. The screen stays on until it's done.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Linking finishes sooner. The new device is added on every server at once, and to several chats at a time.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "After linking a computer that was already signed in, its servers show up straight away instead of after a restart. When linking replaces a guest identity, Gryt restarts by itself once it's done.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "If your other device closes partway through linking, the new one says so instead of spinning forever.",
      },
      {
        kind: "new",
        area: "settings",
        text: "When somebody found a bug or asked for a change, What's new thanks them by name, in a line under the change.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "What's new shows all the betas of one version as a single entry, with each change under its area's heading.",
      },
      {
        kind: "changed",
        area: "notifications",
        text: "Picking a sound plays it, and letting go of the volume slider plays it again at the new level. The ringtone keeps playing while you drag, so you hear the level change. The separate play button is gone.",
      },
      {
        kind: "changed",
        area: "notifications",
        text: "The message sound follows its volume slider the same way the other sounds do. It used to play louder than the slider said, so its default is now 60%, about as loud as before.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A mention in a forum topic's preview or a search result showed up as a string of code instead of the person's name. Now it shows @name.",
        thanks: "Thanks to Leo from the community server for finding it!",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A link preview whose server never answers stops showing as loading after a while and goes away, instead of staying a grey card.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When you say no to a device asking for your DM key, only that device shows it, not every device on your account that's waiting.",
      },
    ],
  },
  {
    version: "1.15.6-beta.4",
    date: "2026-11-09",
    channel: "beta",
    line: "Beta: sign in on a computer by scanning a code with your phone, and linking a device shows every step.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "The welcome screen and Settings → Account show a code you can scan with your phone's camera to sign in. Your account, servers and messages come over from the phone, so you don't have to join a server first.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Settings → Your devices has Link a device for adding another one, and Link this device for setting up the one you're on. Before, a signed-in computer without your key had nowhere in Settings to start it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "While a device links, both sides list each step from Approve to Done and ask you to keep Gryt open on both. The screen stays on until it's done.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Linking finishes sooner. The new device is added on every server at once, and to several chats at a time.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "After linking a computer that was already signed in, its servers show up straight away instead of after a restart. When linking replaces a guest identity, Gryt restarts by itself once it's done.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "If your other device closes partway through linking, the new one says so instead of spinning forever.",
      },
    ],
  },
  {
    version: "1.15.6-beta.3",
    date: "2026-11-06",
    channel: "beta",
    line: "Beta: What's new groups a version's betas into one entry and thanks whoever found a bug, and stuck link previews give up.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "What's new shows all the betas of one version as a single entry, with each change under its area's heading.",
      },
      {
        kind: "new",
        area: "settings",
        text: "When somebody found a bug or asked for a change, What's new thanks them by name, in a line under the change.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A link preview whose server never answers stops showing as loading after a while and goes away, instead of staying a grey card.",
      },
    ],
  },
  {
    version: "1.15.6-beta.2",
    date: "2026-11-06",
    channel: "beta",
    line: "Beta: mentions in forum previews and search results show as names again, thanks to Leo from the community server.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A mention in a forum topic's preview or a search result showed up as a string of code instead of the person's name. Now it shows @name.",
        thanks: "Thanks to Leo from the community server for finding it!",
      },
    ],
  },
  {
    version: "1.15.6-beta.1",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: sound previews play at the volume you set, and the ringtone changes live as you drag.",
    changes: [
      {
        kind: "changed",
        area: "notifications",
        text: "Picking a sound plays it, and letting go of the volume slider plays it again at the new level. The ringtone keeps playing while you drag, so you hear the level change. The separate play button is gone.",
      },
      {
        kind: "changed",
        area: "notifications",
        text: "The message sound follows its volume slider the same way the other sounds do. It used to play louder than the slider said, so its default is now 60%, about as loud as before.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When you say no to a device asking for your DM key, only that device shows it, not every device on your account that's waiting.",
      },
    ],
  },
  {
    version: "1.15.5",
    date: "2026-11-03",
    line: "Calls ring, you can pick your own sounds, and bots are easier to manage.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "When somebody calls you, Gryt plays a ringtone until you answer or decline, flashes in the taskbar, and shows a notification if the app isn't in front.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Settings \u2192 Notifications has a ringtone and a sound picker: six ringtones and seven message sounds, or your own file. Picking one plays it.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A bot that's already in can ask for more permissions. It shows up in Server settings \u2192 Bots with what it has and the new ones to approve, and the red count on Server settings includes bots waiting for an answer.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A bot waiting in Server settings \u2192 Bots has Approve and Decline buttons, and each answered bot shows the start of its id and when it knocked, so two bots with the same name can be told apart.",
      },
      {
        kind: "new",
        area: "servers",
        text: "The role editor has a See diagnostics permission, for who's in voice, their latency and the voice server's numbers. Only the owner has it to begin with.",
      },
      {
        kind: "new",
        area: "servers",
        text: "If you saved a server by its home network address and it isn't answering, Gryt offers to connect through its public address, when the server has one.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A device waiting to be approved for DMs says which of your devices has the key, when you last used it, and the date it takes over by itself if nobody answers. If none of your devices with the key has been on that server for 30 days, it takes over right away.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "When you sign in, the app proves it holds your account's key, and Gryt writes down that it did. Later, a new device signing in with only a password will need approval from one of your devices or your 24 words.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "A DM has one call button. Turn the camera on once you're in the call.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The buttons on a DM key problem match what the line says, and \"Check their key\" opens the pictures to compare.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The person card in a DM's info panel scrolls instead of being cut off, the BOT tag is readable on every card colour, and the typing line shows #2 when two people share a name.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Searching settings finds the advanced ones too, like the overlay.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The number on the Discover badge sits in the middle of it.",
      },
    ],
  },
  {
    version: "1.15.5-beta.4",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: the app proves it holds your key when you sign in, the first step toward sign-ins that need one of your own devices.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "When you sign in, the app now proves it holds your account's key, and Gryt writes down that it did. Later, a new device signing in with only a password will need approval from one of your devices or your 24 words.",
      },
    ],
  },
  {
    version: "1.15.5-beta.3",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: a device waiting for your key says which device it's waiting for, and when you last used it.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A device waiting to be approved for DMs says which of your devices has the key, when you last used it, and the date it takes over by itself if nobody answers.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "If none of your devices with the key has been on that server for 30 days, the new one takes over right away. People you message are still asked to check it's you.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The buttons on a DM key problem now match what the line says, and \"Check their key\" opens the pictures to compare instead of a page of details.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Picking a sound plays it, and the play button sits next to the picker.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "A DM has one call button. Turn the camera on once you're in the call.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The person card in a DM's info panel scrolls instead of being cut off.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Searching settings finds the advanced ones too, like the overlay.",
      },
    ],
  },
  {
    version: "1.15.5-beta.2",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: calls ring, and you can pick your message sound and ringtone.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "When somebody calls you, Gryt plays a ringtone until you answer or decline, flashes in the taskbar, and shows a notification if the app isn't in front.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Settings → Notifications has a ringtone and a sound picker: six ringtones and seven message sounds to choose from, or your own file.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A bot that's already in can ask for more permissions. It shows up in Server settings → Bots with what it has ticked and greyed out, and the new ones to approve.",
      },
      {
        kind: "new",
        area: "servers",
        text: "The red count on Server settings includes bots waiting for an answer, not just reports.",
      },
      {
        kind: "new",
        area: "servers",
        text: "If you saved a server by its home network address and it isn't answering, Gryt offers to connect through its public address, when the server has one.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The number on the Discover badge sits in the middle of it.",
      },
    ],
  },
  {
    version: "1.15.5-beta.1",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: bots are easier to tell apart, and approving one says Approve.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "A bot waiting in Server settings → Bots has Approve and Decline buttons instead of \"Let it in with 5\" and \"Turn away\".",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Each answered bot shows the start of its id and when it knocked and was answered, so two bots with the same name can be told apart.",
      },
      {
        kind: "new",
        area: "servers",
        text: "The role editor has a See diagnostics permission, for who's in voice, their latency and the voice server's numbers. Only the owner has it to begin with.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The BOT tag on a member card was almost invisible on some card colours. It's readable on all of them now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When two people share a name, the typing line shows which one with their #2.",
      },
    ],
  },
  {
    version: "1.15.4",
    date: "2026-11-02",
    line: "A thread can fill the whole chat area, and you can start one from the message hover bar.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Threads open in a side panel and can expand to fill the chat area. Each channel remembers the thread you had open.",
      },
      {
        kind: "new",
        area: "chat",
        text: "The hover bar on a message has a button that starts a thread.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A thread with no replies yet doesn't show a replies line under its message.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The sidebar no longer shows your full email address, so it won't end up on a stream.",
      },
    ],
  },
  {
    version: "1.15.3",
    date: "2026-11-01",
    line: "A pill points at unread channels you've scrolled past, and Cancel takes one click while editing.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "When a channel with something new is scrolled out of the list, a pill at the top or bottom says so and takes you there.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Cancelling an edit takes one click. The message box used to shrink under the press and the click missed.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Sent messages are spaced the way the message box draws them, two or more link previews sit side by side when there's room, and the box grows and shrinks more slowly.",
      },
    ],
  },
  {
    version: "1.15.2",
    date: "2026-11-01",
    line: "Paste a draft into the message box and it shows the way it'll send.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Pasted Markdown shows formatted right away: numbered and nested lists, bold, quotes and code. A paste inside a code block stays as it is.",
      },
    ],
  },
  {
    version: "1.15.1",
    date: "2026-11-01",
    line: "Numbered lists and nested lists in the message box, and a keyboard way out of it.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The format bar has a numbered list button. In a list, Tab makes a second level and Shift+Tab takes it back out.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Typing ->, <- or => turns into an arrow as you type.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Tab and Escape now leave the message box. Tab used to put you straight back in it.",
      },
    ],
  },
  {
    version: "1.15.0",
    date: "2026-10-31",
    line: "The call sits beside your chat, you can share several windows at once, and you can bring your Discord DMs over.",
    post: "gryt-1-15-the-call-beside-your-chat",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "Clicking a voice channel opens the call beside the chat you were reading. A grip between them sizes the call, from one camera wide to the whole middle or hidden, and tiles fill the space with shares first, then cameras, then everyone else.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Share several windows at once. Each one gets its own quality and sound, a shared window only sends its own sound, and viewers get a Watch tile for each with its name and volume. Nothing is sent to them until they press Watch.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Mic, headset and camera have a small arrow beside them for picking devices, and the camera shows you a preview first. Camera quality adds Native and Custom.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Messages in the call's chat pop up as bubbles on the sender's tile. Hover one to reply, react or open it in the chat.",
      },
      {
        kind: "new",
        area: "voice",
        text: "A fullscreen button, and a pop-out that puts the call in a small window of its own, which can stay on top of a game. With the call hidden, its controls sit in the rail and cameras show as small live dots in the channel list.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Your camera can center your face when it starts and keep checking every few seconds.",
      },
      {
        kind: "new",
        area: "voice",
        text: "The experimental voice connection switch works right away, sends your voice once when everyone in the call is on it, and has a quality slider from 96 to 192 kbps. It needs server 1.12.2 or newer.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Import your Discord DMs in a DM's side panel. Ask Discord for your data, drop the .zip in and pick the chat. Your side comes across encrypted with its files and original dates, and a receipt lists any files that didn't make it, so you can try them again.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Hover the time on an imported message to see when the server received it. Its date is what your package says.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Bold, italics, headings, lists, quotes and code show in the message box as you type, with a format bar when you select text. Web and email addresses turn into links.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Before a message with @everyone or @here goes out, Gryt tells you how many people it'll notify and waits for you to confirm.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Unread counts survive a restart and follow you to another device. It needs server 1.12.2 or newer.",
      },
      {
        kind: "new",
        area: "chat",
        text: "In a DM, the side panel uses the card the other person made as its background, with search right under them.",
      },
      {
        kind: "new",
        area: "settings",
        text: "A new computer shows a code to scan. Point your phone's camera at it, check that four pictures match and tap Approve. The phone also gets a notification when a device asks.",
      },
      {
        kind: "new",
        area: "settings",
        text: "On a Mac, Gryt keeps your key in iCloud Keychain, so a Mac on the same Apple ID as your iPhone gets it when you install Gryt.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your devices has its own page in Settings. Your 24 words can be saved as a file or shown as a code to scan, and a device set up from them can bring your messages over from another of your devices.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When someone's key changes and you've checked it's really them, you can send them your copy of your conversation. Their app shows those messages as shared by you. A changed key also has \"It's not them\", and you can undo trusting one.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The message password is gone. Gryt no longer keeps a password-locked copy of your key on your account, since anyone who got hold of the server's database could keep guessing that password. A device that has your key removes the old copy by itself.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Only one of your own devices can change the key your account uses on a server. \"Start fresh\" is now \"Lost everything?\". Your new key takes over after 30 days, and until then any of your devices can stop it.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A device of yours joins an encrypted DM by itself, even with your other devices closed, and a DM takes up to 100 of your devices instead of 5. A message you write before it's in waits and sends itself.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Click the server's name to open its menu, with invites, notifications, channels, settings and leaving in groups of their own.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "In a narrow window the member list folds to small faces, the channel list folds to icons, and below 820px the call is either full or hidden.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Pictures in a message are a square grid again, and the lightbox shows them at their own size.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Encrypted DMs that got stuck after a device was removed, or after every device in them was gone, work again.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The buttons for reacting and replying sit above a message again, so they don't cover its text or links.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "You stay signed in if the sign-in service is down when Gryt starts, and the Microsoft Store version no longer offers betas it can't install.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Error toasts say what happened in plain words, and joining tries once more by itself when the server's join challenge has gone stale.",
      },
    ],
  },
  {
    version: "1.15.0-beta.19",
    date: "2026-10-31",
    channel: "beta",
    line: "Beta: bring your Discord DMs over. Your side of a chat comes across encrypted, with its files and original dates, from Discord's own data package.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Import from Discord in a DM's side panel. Ask Discord for your data, drop the .zip in, and pick the chat. It's still a beta, so please report anything that looks wrong.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Hover the time on an imported message to see when the server received it. Its date is what your package says.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "When an import finishes, a receipt lists any files that didn't come over and why, and you can try those again.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Old unencrypted DM messages no longer move onto encryption by themselves. It's off until we're sure it's safe. Anything already moved stays as it is.",
      },
    ],
  },
  {
    version: "1.15.0-beta.18",
    date: "2026-10-31",
    channel: "beta",
    line: "Beta: your old unencrypted DM messages now move onto encryption by themselves, once the DM's key has shown it works.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Once a message from the other person has opened on your device, your old text messages in that DM get sent again encrypted, and the unencrypted copies come off the server. Whoever runs the server may already have read or backed up the old ones. Messages with files, polls or pins stay as they are.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Hover the time on a moved message to see when it says it was sent and when the server received this copy.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Hovering the red dot on an unencrypted message now shows what it means.",
      },
    ],
  },
  {
    version: "1.15.0-beta.17",
    date: "2026-10-30",
    channel: "beta",
    line: "Beta: a DM's side panel shows the person's own card behind them, and you stay signed in if auth is down when Gryt starts.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "In a DM, the side panel uses the card the other person made as its background, and their avatar moves if it's animated.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The card editor can suggest colours from your avatar, and its pattern tiles have names.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Icons on cards and in the Mention menu are rounder and match the voice controls.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "You stay signed in if the sign-in service is down when Gryt starts.",
      },
    ],
  },
  {
    version: "1.15.0-beta.16",
    date: "2026-10-29",
    channel: "beta",
    line: "Beta: the server's name opens its menu, and a DM's side panel shows the person in one row with search right under it.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Click the server's name to open its menu. Invites, notifications, creating channels and settings, and leaving are in groups of their own, and the + and ⋮ next to the name are gone.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "In a DM, the side panel shows the other person in one row, with Full card for the rest. Search in this chat sits right under it.",
      },
    ],
  },
  {
    version: "1.15.0-beta.15",
    date: "2026-10-28",
    channel: "beta",
    line: "Beta: a picture opens out of its thumbnail again, instead of flying in from the bottom of the screen.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Opening a picture in chat showed it huge and low on the screen, then shrank it into place. It opens out of its thumbnail again.",
      },
    ],
  },
  {
    version: "1.15.0-beta.14",
    date: "2026-10-27",
    channel: "beta",
    line: "Beta: the pop-out can be moved, and its ✕ puts the call back.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "You can drag the pop-out around by its title bar, and its ✕ closes it and puts the call back.",
      },
    ],
  },
  {
    version: "1.15.0-beta.13",
    date: "2026-10-27",
    channel: "beta",
    line: "Beta: unread counts survive a restart, and a round of fixes for sharing windows and the camera.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The server remembers how far you've read in each channel, so unread counts survive a restart and follow you to another device. It needs server 1.12.2-beta.8 or newer.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Camera quality has two more choices: Native sends what your camera gives, and Custom lets you pick the size and frame rate yourself.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Tiles stay between 16:9 and 9:16, so a share or camera isn't stretched into a thin strip. The grip settles on the nearest size when you let go of it.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Face centering glides to your face instead of jumping.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "The last line of the mic and headset menus is now Open audio settings, and it looks like a link.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A shared window only ever sends its own sound, never the rest of your computer's, and Gryt's own windows share with no sound so they don't echo.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Stopping your first shared window keeps the others running, and you can turn sound on for a window you shared without it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The quality you pick for one shared window no longer changes your default, and the sound badge on your share follows the sound switch.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The share picker names each screen with its number and size, instead of the same name for all of them.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The camera you picked is still picked after a restart, and the camera list shows one you plug in while it's open.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The camera preview and menu open above the camera button, and the preview runs at the frame rate you'll send.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A mic, speaker or camera with no name shows as Microphone 1, Speaker 1 or Camera 1 instead of a string of letters and numbers.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Linking a new device shows one New device linked notice, however many servers you're on.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When a voice channel's chat can't be reached, you get one notice about it instead of three.",
      },
    ],
  },
  {
    version: "1.15.0-beta.12",
    date: "2026-10-27",
    channel: "beta",
    line: "Beta: the new voice view. The call sits beside the chat, you size it with a grip, and you can share several windows at once.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "Clicking a voice channel opens the call beside the chat you were reading, so joining never takes you away from it. A grip between them sizes the call: one camera wide, about two thirds, the whole middle, or hidden. Click it to step through, or drag it, and it snaps to each size.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Tiles fill the call with no empty space. Screen shares get the most room, then cameras, then everyone else.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Mic, headset and camera have a small arrow beside them. The mic's picks your microphone and noise suppression, the headset's picks your speakers, and the camera's picks the camera, quality and centering. The camera shows you a preview before anyone else sees you.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Share several windows at once. The picker shows every window, and each one you pick gets its own quality and sound. While you share, the share button opens a list where you can change or stop each window, or add another.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Someone else's share shows up as a Watch tile with the window's name, and nothing is sent to you until you press Watch. A share you watch has its own volume, Stop watching and fullscreen.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Messages in the call's chat pop up as bubbles on the sender's tile. Hover one to reply, react or open it in the chat. With the call hidden, they peek out from the person's row in the channel list instead.",
      },
      {
        kind: "new",
        area: "voice",
        text: "With the call hidden, people's cameras show as small live dots in the channel list. Hover one for a bigger look.",
      },
      {
        kind: "new",
        area: "voice",
        text: "A fullscreen button in the corner of the call, and a pop-out that puts the call in a small window of its own, which can stay on top of a game.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "With the call hidden, its controls sit in the rail on the left as plain toggles. The voice channel you're in gets a tinted card, and the chat you're reading keeps the accent.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "In a narrow window the member list folds to small faces, then the channel list folds to icons, and below 820px the call is either full or hidden. Widen the window and everything comes back.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Screen share quality, frame rate, codec and bitrate are in Settings, and the picker remembers the quality you chose for each app.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Your camera centers your face when it starts, and checks every few seconds after that.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Your own mirrored camera tile is framed on the right side.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Error toasts say what happened in plain words, and joining tries once more by itself when the server's join challenge has gone stale.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Pictures in a message are a square grid again, and the lightbox shows them at their own size.",
      },
    ],
  },
  {
    version: "1.15.0-beta.11",
    date: "2026-10-26",
    channel: "beta",
    line: "Beta: the Microsoft Store version stops offering betas, and the key warning says what's actually going on.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "The Microsoft Store version could say a new beta was out, which the Store can't install. Store versions now only hear about stable releases.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The warning about a server having a different key for you no longer says each device makes its own key, which stopped being true. It says to approve this device from one that has your key.",
      },
    ],
  },
  {
    version: "1.15.0-beta.10",
    date: "2026-10-25",
    channel: "beta",
    line: "Beta: approve a new device with one scan from your phone, and only your own devices can change your key.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "A new computer shows a code to scan. Point your phone's camera at it, Gryt opens and asks \"Is this your computer?\", and you check four pictures match before you tap Approve. The phone also gets a notification when a device asks, so you don't have to go looking.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Only one of your own devices can change the key your account uses on a server. If a server still has an older key for you, the device that holds it is asked to hand over to the key your other servers use. Someone who only has your password can't swap your key anymore.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "\"Start fresh\" is now \"Lost everything?\", for when you've lost every device and your 24 words. Your new key takes over after 30 days, and until then any of your devices is asked \"Was this you?\" and can stop it. The people you message see that your key is being reset.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your devices has its own page in Settings, with the device list, Link a device and your 24 words. The device that makes your key asks you once to save the 24 words.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message you write in a DM before this device has been added to it now waits and sends itself once it's in, instead of failing. The lines above the message box say what's going on and what to do, rather than just that something isn't set up.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Clicking a friend request notification opens their card, with Accept and Decline right there.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Linking a fresh install no longer warns that you've already used Gryt on this device.",
      },
    ],
  },
  {
    version: "1.15.0-beta.9",
    date: "2026-10-24",
    channel: "beta",
    line: "Beta: a Mac gets your key from iCloud Keychain, like your iPhone does.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "On a Mac, Gryt keeps your key in iCloud Keychain, the same place the iPhone app keeps it. So a Mac signed in to the same Apple ID as your iPhone gets your key when you install Gryt, without approving it from another device or typing your 24 words.",
      },
    ],
  },
  {
    version: "1.15.0-beta.8",
    date: "2026-10-24",
    channel: "beta",
    line: "Beta: no more message password, your 24 words as a file or a code, and old messages can come back.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "The message password is gone. Gryt no longer keeps a password-locked copy of your key on your account, since anyone who got hold of the server's database could keep guessing that password. A device that has your key removes the old copy by itself. Your devices and your 24 words are how a new device gets your key now.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your 24 words can be saved as a file, or shown as a code you scan with the phone when you set it up.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When someone's key changes and you've checked it's really them, you can send them your copy of your conversation. Their app shows those messages as shared by you.",
      },
      {
        kind: "new",
        area: "settings",
        text: "A device you set up from your 24 words can bring your messages over from one of your other devices, under Settings.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A changed key on someone's card now has \"It's not them\" as well, and you can undo trusting a new key.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "New devices are named after the computer they're on, so your device list says \"Sivert's MacBook Pro\" instead of \"Mac\".",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "An encrypted DM where every device that was in it is gone gets started over, so it works again instead of waiting for someone who'll never come back.",
      },
    ],
  },
  {
    version: "1.15.0-beta.7",
    date: "2026-10-24",
    channel: "beta",
    line: "Beta: encrypted DMs that got stuck work again, and a new device asks once to be approved.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "An encrypted DM could get stuck for everyone in it when somebody's new device joined after all their other devices had been removed from it. Sending then failed for good. That device now asks to be added instead. And a device whose copy of a DM got stuck drops it and joins again, so DMs that broke this way start working.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Some encrypted DMs turned away every new device after one of your old devices had been removed from them. New devices get in now.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A new device whose key isn't your account's asks once, in one window, to be approved from another of your devices. Before, every encrypted DM showed its own notice about it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Setting up a message password now says what the password is for. It no longer says your messages are locked for good.",
      },
    ],
  },
  {
    version: "1.15.0-beta.6",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: a device of yours gets into an encrypted DM by itself, even with your other devices closed.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A device that isn't in one of your encrypted DMs yet now joins it by itself, using what your other devices left on the server for that. Before, it had to wait until you or the other person opened Gryt on a device that was already in. It only asks to be added if it can't join this way.",
      },
    ],
  },
  {
    version: "1.15.0-beta.5",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: encrypted DMs say when one of your devices is left out, and how to fix it.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A device that isn't in an encrypted DM yet asks the other side's apps to add it, and says so above the message box with an Ask again button. Before, its messages failed and the other person's never showed up.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device that made its own encryption key, instead of being linked to your other devices, now says so in every encrypted DM. It offers Link this device, or Use this device's key instead if you can't link it. Before, people's apps could trust one of your devices and quietly turn away the rest.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Encrypted DMs take up to 100 of your devices instead of 5. If you ever reach the limit, the DM tells you to remove an old device in Settings.",
      },
    ],
  },
  {
    version: "1.15.0-beta.4",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: the picture gallery in messages runs on the same code as Gryt's lightbox.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "The gallery you swipe through in a message with several pictures now uses the lightbox package's own gallery, instead of a copy of it inside Gryt. It should look and feel the same. If swiping feels off, tell us.",
      },
    ],
  },
  {
    version: "1.15.0-beta.3",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: the experimental voice connection switch works right away, no restart needed.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "Turning the experimental voice connection on or off in Advanced settings takes effect straight away. If you're in a call, Gryt rejoins it on the new connection, with a short drop like a reconnect.",
      },
    ],
  },
  {
    version: "1.15.0-beta.2",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: the experimental voice connection stops sending your voice twice when everyone in the call is on it.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "On the experimental voice connection, your voice also went out over WebRTC so people without it could hear you. Now that copy only goes while someone in the call needs it, so your voice goes up once instead of twice. It needs a server on 1.12.2-beta.1 or newer.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "A channel's max bitrate now caps the experimental voice connection too. You send whichever is lower, your voice quality setting or the channel's limit, but never below 96 kbps.",
      },
    ],
  },
  {
    version: "1.15.0-beta.1",
    date: "2026-10-23",
    channel: "beta",
    line: "Beta: formatting shows in the message box as you type, and Gryt asks before you ping everyone.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Bold, italics, headings, lists, quotes and code look the way they'll be sent while you're still typing them. Select some text and a format bar comes up with a button for each, plus links.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Before a message with @everyone or @here goes out, Gryt tells you how many people it'll notify and waits for you to confirm.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Web and email addresses turn into links as you type them.",
      },
      {
        kind: "new",
        area: "voice",
        text: "With the experimental voice connection on, Advanced settings has a voice quality slider from 96 to 192 kbps. Turn it down on phone data or weak Wi-Fi.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The buttons for reacting and replying sit above a message again, so they don't cover its text or links. They only show while you're pointing at the message.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "In a message with several pictures, the ones peeking in at the sides stay filled while a picture slides across.",
      },
    ],
  },
  {
    version: "1.14.0",
    date: "2026-10-23",
    line: "Direct messages get their own space, and Ctrl+K searches your messages and files.",
    post: "direct-messages-redrawn",
    changes: [
      {
        kind: "security",
        area: "settings",
        text: "A server you host from the desktop app now runs server 1.12.1, which refuses Brotli when it fetches link previews. Electron doesn't have Node's October Brotli fix yet, and this keeps that bug out of reach.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Messages sits above your servers and holds every conversation from every server in one list, newest first. Pin the people you talk to most and drag them into order. Pins stay on this device.",
      },
      {
        kind: "new",
        area: "chat",
        text: "The panel beside a conversation shows the person's own card, with what's pinned and shared underneath. Groups show their members there, and New message and New group share one dialog.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Ctrl+K, or the magnifier in a channel's header, searches messages and file names beside the chat. Type from:, in:, has:, before: or after: to narrow it down. It needs the server on 1.12 or newer.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Two or more pictures in a message sit in a small gallery. The picture viewer is new too: it opens out of the picture you clicked, and you can swipe, zoom, copy or save, and swipe down to close it.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Each channel and DM keeps its own unsent message, pictures included. Channel drafts also survive closing the app.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Link previews show their picture and site icon even with automatic link embeds turned off. Your server fetches them, so the linked site never sees your IP address. This needs the server on 1.12 or newer.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When someone adds a person to a group, everyone in it sees who added whom, and what the new person can read from before.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message that went out unencrypted gets a small red dot. Click Not encrypted in the header to see why and what you can do.",
      },
      {
        kind: "security",
        area: "chat",
        text: "When someone's key changes, their card shows the new code, and you're asked to check it before sending. Compare it with them somewhere other than Gryt, and if it matches, trust it and the conversation is encrypted again.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Who can send you messages is Friends by default now, like calls. Until you have a friend on a server, anyone you've written to one-to-one there still counts. If you already picked something in Settings › Privacy, it stays.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "New message and a group's Add people leave out anyone who wouldn't take a direct message from you.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "New icons, messages fade in as they arrive, and a line break leaves a small gap so short lines don't run together.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Search in Messages finds what this device has opened in groups and older direct messages, and a message deleted while Gryt was closed leaves search the next time you open its conversation.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Pinned messages no longer says Loading… forever on a server that doesn't answer, and typing @ shows someone's owl instead of a broken picture.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Server settings has everything for running a server, under General, People, Channels, Moderation, Integrations and Hosting. Reports moved in from their own window.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A server that can't be reached keeps its header and says Can't reach it, with Try now and Check the connection.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The question about whether you used to be a guest on a server only comes up after you've actually joined as one.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "The server menu has the same Notifications choices as a server's right-click, and Settings › Notifications lists every channel and folder you've set differently.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Settings › Audio starts with a voice preset: Best quality, Low latency or eSports, each with what it costs in delay. With every voice effect off, your microphone skips the audio processing, which is about 15 ms quicker.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "eSports mode really turns the compressor, limiter and clipper off now, and sends voice in 10 ms pieces. That's about 30 ms quicker.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "After a reconnect your voice no longer reaches everyone 5 to 40 ms later than before.",
      },
      {
        kind: "new",
        area: "voice",
        text: "Settings › General › Advanced has a switch for Gryt's new voice connection, which skips WebRTC and on a Mac uses the phone's voice engine. It's experimental and off by default, and the connection part needs a server that supports it.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "In a call with someone, your chat with them stays open beside the call. Open another conversation and the call moves to the green button in the rail.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Settings is grouped under You, App and Servers. The profile menu shows which account you're signed in with and has Use another account, and settings search copes with words like ptt and small typos.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your devices have names and say when they were last used, and \"Remove devices not used in 30 days\" clears out old ones on every server at once.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your name and picture follow the first server in your sidebar, so every server you join starts out with the same profile.",
      },
      {
        kind: "new",
        area: "settings",
        text: "What's new can show a picture of what a release changed, you can take the welcome tour again from Settings › About, and the Microsoft Store version says when there's an update.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Addons load from manifest.json, as the docs say, and dialogs and menus keep clear of the desktop title bar.",
      },
    ],
  },
  {
    version: "1.14.0-beta.17",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: swipe down to close the picture viewer.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Swipe a picture down to close the viewer, the way you would on a phone. Its buttons and keys also wait until a picture has finished opening or closing.",
      },
    ],
  },
  {
    version: "1.14.0-beta.16",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: a picture in a message gallery opens out of the message into the viewer.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Pictures in a message gallery now fill their box, and clicking one opens the viewer out of exactly what you clicked. Before, a picture of a different shape sat between empty bands and the viewer seemed to appear from nowhere.",
      },
    ],
  },
  {
    version: "1.14.0-beta.15",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: several pictures in a message show one at a time, and each channel keeps what you were typing.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Two or more pictures in a message now sit in a small gallery instead of a grid. Swipe or use the arrows to move through them, and click one to open it full size.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Each channel and DM keeps its own unsent message, pictures included. Switch away and it's still there when you come back. Channel drafts also survive closing the app.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The picture viewer is new. It opens out of the picture you clicked, and you can swipe, zoom with the wheel or two fingers, and copy or save with the buttons at the top.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Link previews now show their picture and site icon even with automatic link embeds turned off. Your server fetches them, so the linked site never sees your IP address. This needs a server on 1.12.0-beta.7 or newer.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your name and picture follow the first server in your sidebar, so every server you join starts out with the same profile.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A line break in a message leaves a small gap, so short lines don't run together.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Typing @ no longer shows a broken image for someone whose picture won't load. You see their owl instead.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The question about whether you used to be a guest on a server only comes up after you've actually joined as one.",
      },
    ],
  },
  {
    version: "1.14.0-beta.14",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: on a Mac, voice runs on the phone's engine, and calls show measured round trips.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "On a Mac, voice now runs in a small program of its own, on the same engine as the phone, instead of inside the app's browser engine. Your audio skips Chromium completely, and Mac speakers get Apple's echo cancellation. Windows and Linux still use the browser path for now.",
      },
      {
        kind: "new",
        area: "voice",
        text: "On the new voice connection, each person's tile shows the round trip to them through the server, measured by a tiny ping inside the voice stream. Hover it to see how much of their audio is waiting to play on your side.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Beta now defaults to the Low latency voice preset, with noise reduction, the compressor and the gate off. If you've never changed those settings, that includes you. Pick Best quality in Sound & video if background noise gets through.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The profile menu shows which account you're signed in with, and has Use another account. It signs you out and asks for a login, even when your browser is still signed in.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Settings search finds things by the words people actually type, like keycloak, ptt or dark mode, and copes with small typos.",
      },
    ],
  },
  {
    version: "1.14.0-beta.13",
    date: "2026-10-20",
    channel: "beta",
    line: "Beta: the new voice connection works where WebTransport doesn't.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "If your browser doesn't have WebTransport, or your network blocks the UDP it needs, voice now goes over a normal web connection to the server instead of falling back to WebRTC. It can add a little delay on a bad network, but you stay on the same voice as everyone else.",
      },
    ],
  },
  {
    version: "1.14.0-beta.12",
    date: "2026-10-20",
    channel: "beta",
    line: "Beta: voice goes over Gryt's own connection instead of WebRTC, and gets there sooner.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "When the server supports it, your voice now travels over Gryt's own voice connection instead of WebRTC. In our tests it reached the other person 20 to 30 ms sooner, and it sounds clearer: 192 kbps, or 256 in stereo when your mic really is stereo. It's experimental. Where the server doesn't offer it, the call stays on WebRTC like before.",
      },
      {
        kind: "new",
        area: "voice",
        text: "People still on WebRTC keep hearing you, and you keep hearing them.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "People on the new connection get the speaking ring and the glow behind their picture, and the volume you set for someone applies to them too.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Settings › Audio starts with a voice preset: Best quality, Low latency or eSports, each with what it costs in delay. The compressor, auto gain, the limiter and the volume slider say what they cost too.",
      },
    ],
  },
  {
    version: "1.14.0-beta.11",
    date: "2026-10-20",
    channel: "beta",
    line: "Beta: with every voice effect off, your voice skips the audio processing entirely.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "If noise suppression, auto gain and the compressor are off, the gate is at 0 or you use push-to-talk, and mic volume is at 100%, your microphone goes out as it is. That's about 15 ms quicker. Turn any of them back on and they work as before.",
      },
    ],
  },
  {
    version: "1.14.0-beta.10",
    date: "2026-10-20",
    channel: "beta",
    line: "Beta: voice no longer gets slower after a reconnect.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "After a reconnect, from a server restart, a network blip or a laptop waking up, your voice reached everyone 5 to 40 ms later than before, and stayed that way until you left the call. Each connection now starts fresh.",
      },
    ],
  },
  {
    version: "1.14.0-beta.9",
    date: "2026-10-20",
    channel: "beta",
    line: "Beta: eSports mode gets about 30 ms quicker.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "eSports mode said it turned off all audio processing, but the compressor, limiter and clipper kept running and added about 20 ms. They're off now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "eSports mode now sends voice in 10 ms pieces instead of 20, as it was meant to. That's about 9 ms less delay, for a bit more bandwidth.",
      },
    ],
  },
  {
    version: "1.14.0-beta.8",
    date: "2026-10-19",
    channel: "beta",
    line: "Beta: only friends can start a direct message with you, and pickers skip people who'd say no.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Who can send you messages is Friends by default now, like calls. Until you have a friend on a server, anyone you've written to one-to-one there still counts. If you already picked something in Settings › Privacy, it stays.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "New message and a group's Add people leave out anyone who wouldn't take a direct message from you, so you don't find out after picking them. It needs the server on 1.12.0-beta.4 or newer.",
      },
    ],
  },
  {
    version: "1.14.0-beta.7",
    date: "2026-10-16",
    channel: "beta",
    line: "Beta: server admin in one place, Settings in three groups, and new icons.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Server settings has everything for running a server: its pages sit under General, People, Channels, Moderation, Integrations and Hosting. Reports moved in from their own window, and a server this app runs gets a Hosting page with its start, stop and address controls. The server menu shows the waiting reports on Server settings.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Settings is grouped under You, App and Servers, and Profile opens on your name and picture again.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Channels have a search button in their header, like direct messages. It starts in that channel, and removing the chip searches the whole server.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "The server menu has the same Notifications choices as a server's right-click, and Settings › Notifications lists every channel and folder you've set differently.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Hide channels sits next to Hide members in a channel's ⋯ menu, \"What this server runs\" is called Plugins, and a new folder asks for its name before it's made.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "New icons: a teardrop for chats and direct messages, its own icon for pinned messages, and a dozen others. Leaving a voice channel looks like leaving, and only a call shows a phone to hang up.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Every message fades in as it arrives, your own included, and yours no longer dims while it sends.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A direct message to somebody whose key changed failed with \"Their keys couldn't be checked\". You're now told their key changed, and asked to check it on their card before sending.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Pinned messages no longer says Loading… forever on a server that doesn't answer.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Addons load from manifest.json, as the docs and examples say. They only loaded from addon.json before, which still works.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Dialogs, tooltips and menus keep clear of the desktop title bar, and text on purple buttons is dark enough to read.",
      },
      {
        kind: "new",
        area: "settings",
        text: "You can take the welcome tour again from Settings › About, and it ends on our official server.",
      },
    ],
  },
  {
    version: "1.14.0-beta.6",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: your devices have names, and the Microsoft Store version says when there's an update.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "A new device names itself, like \"Gryt beta on Windows PC\" or \"Chrome on macOS\", and on a server running 1.12.0-beta.3 or newer the others show their names too. One install on three servers is one \"New device linked\", not three.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Each device says when it was last used, and \"Remove devices not used in 30 days\" clears out old ones on every server at once.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The Microsoft Store version tells you when an update is out, with a button that opens Gryt in the Store. The Store can take a day or two to have it.",
      },
    ],
  },
  {
    version: "1.14.0-beta.5",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: search finds messages in every conversation you've read, not only the newest kind of direct message.",
    image: "/whats-new/dm-space.webp",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Search in Messages found nothing in groups, or in a direct message that isn't on the newest encryption yet. It now finds what this device has opened there, kept encrypted on the device.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message deleted while Gryt was closed leaves search and the list's preview the next time you open its conversation.",
      },
    ],
  },
  {
    version: "1.14.0-beta.4",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: What's new lays out its list properly again, and the hide buttons in Messages work.",
    image: "/whats-new/dm-space.webp",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "In beta.3 every change in What's new sat in a tall box of its own. They're plain rows again.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The button beside Messages hides the list straight away, even with the pointer still on it. Hide channels in a server does too.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The panel beside a conversation slides shut and open instead of vanishing, and Hide conversation asks first.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message you open from search, a pin or a reply keeps a steady outline for five seconds instead of flashing. Opening the next one moves it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "In a call with someone, your chat with them stays open beside the call. The info panel steps aside while the call lasts.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Open another conversation during a call and the call moves to the green button in the rail. Open its conversation again to bring it back.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Leave group asks first, and Pinned only shows in a conversation that has pins.",
      },
    ],
  },
  {
    version: "1.14.0-beta.3",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: What's new shows a picture of what a release changed.",
    image: "/whats-new/dm-space.webp",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "When a release has a picture, What's new shows it under the greeting. Click it to read the blog post, if the release has one.",
      },
    ],
  },
  {
    version: "1.14.0-beta.2",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: direct messages get their own space, redrawn from top to bottom.",
    image: "/whats-new/dm-space.webp",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Messages sits above your servers and holds every conversation from every server in one list, newest first. Pin the people you talk to most and drag them into order. Pins stay on this device.",
      },
      {
        kind: "new",
        area: "chat",
        text: "The panel beside a conversation shows the person's own card, with what's pinned and shared underneath. Groups show their members there, and New message and New group share one dialog.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message that went out unencrypted gets a small red dot. Click Not encrypted in the header to see why and what you can do, ask them to update, or stop marking messages in that conversation.",
      },
      {
        kind: "security",
        area: "chat",
        text: "When someone's key changes, their card shows the new code. Compare it with them somewhere other than Gryt, and if it matches, trust it and the conversation is encrypted again.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When someone adds a person to a group, everyone in it sees who added whom, and what the new person can read from before. It needs the server on 1.12.0-beta.2 or newer.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A server that can't be reached keeps its header and says Can't reach it, with Try now and Check the connection. It opens anyway, and short drops no longer pop up a message each time.",
      },
    ],
  },
  {
    version: "1.14.0-beta.1",
    date: "2026-10-14",
    channel: "beta",
    line: "Beta: search messages and file names with Ctrl+K.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Ctrl+K, or the magnifier in the channel header, opens search beside the chat. Pick a result and the chat opens at that message, and the results stay open so you can go through several.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Type from:, in:, has:, before: or after: to narrow it down, and switch between Messages and Files. It needs the server to be on 1.12 or newer.",
      },
    ],
  },  {
    version: "1.13.36",
    date: "2026-10-14",
    line: "Pointing at a reaction shows who reacted straight away.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Pointing at the emoji in a reaction showed only the emoji's name, and who reacted turned up only once you moved off it a little. It shows who reacted right away now, under the emoji itself instead of its :code: name.",
      },
    ],
  },
  {
    version: "1.13.35",
    date: "2026-10-14",
    line: "Compact in the mini window gives the text the whole width, and join lines line up with the messages.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "In the mini window, Compact puts the time and name at the start of the first line and lets the text wrap back under them, so a long message no longer runs down a narrow column on the right. A bigger window keeps the column of times.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "In Compact, a line like \"joined the server\" lines up with the messages around it, with its time in the same column, and it no longer wraps onto two lines in a narrow window.",
      },
    ],
  },
  {
    version: "1.13.34",
    date: "2026-10-13",
    line: "In Compact, the time in front of each message is always shown.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Compact kept a column in front of each name for a time you only saw when you pointed at the message. The time now always shows there, and the column is only as wide as your clock needs.",
      },
    ],
  },
  {
    version: "1.13.33",
    date: "2026-10-13",
    line: "The reaction bar and the right-click menu offer the same emojis.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "The bar you get when pointing at a message and the menu you get from right-clicking it both show the four reactions you use most, in the same order. The menu used to show the four you used last.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The menu from the bar's ... button skips the row of emojis, since the bar already showed them.",
      },
    ],
  },
  {
    version: "1.13.32",
    date: "2026-10-13",
    line: "A message's corners follow the picture or card inside it, with the same edge all the way round.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "The background behind a message has the same padding on every side, and its corners are rounded to match whatever sits in them, so a picture or card gets an even edge.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A webhook card no longer has extra space on its right, and a message that starts with a picture has no gap above it.",
      },
    ],
  },
  {
    version: "1.13.31",
    date: "2026-10-13",
    line: "The reaction bar sits right above the message you point at, in every style.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "In Lines and Compact the bar for reacting and replying sat at the far edge of the chat, a long way from a short message. It now sits just above the message's end, like it does in Bubbles.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message with one big picture lights up only as wide as the picture, and messages get the same padding on every side.",
      },
    ],
  },
  {
    version: "1.13.30",
    date: "2026-10-13",
    line: "Click a picture and the lightbox opens on it with the rest of that message beside it, with zoom and a darker backdrop.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "The lightbox shows every picture and video in the message. The arrows, the left and right keys, or the strip of thumbnails along the bottom move between them, and the top bar says who sent it and when.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Zoom a picture up to 800% with the buttons, the + and - keys, the scroll wheel or a double click, and drag to look around. 0 fits it back.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The backdrop behind the lightbox is darker and blurred, so the chat gets out of the way.",
      },
    ],
  },
  {
    version: "1.13.29",
    date: "2026-10-13",
    line: "Webhook cards read properly in Compact, and the reaction bar opens only from the message itself.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "In Compact, a webhook card like Gryt Git's squeezed down to a few letters wide. It gets its full width again.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The bar for reacting and replying opens when you point at the message itself, not at the empty space beside it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Opening a channel with lots of reactions no longer leaves you just above the bottom.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message this version can't show, like something a newer Gryt or a plugin sent, says so instead of showing nothing.",
      },
    ],
  },
  {
    version: "1.13.28",
    date: "2026-10-13",
    line: "Pictures sit in squares that fill the width, and the reaction bar stays in one place.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Two or more pictures show as equal squares, as many across as there's room for, each cropped to fill. Three pictures no longer come out at three different sizes.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "In Cozy and Compact, the bar for reacting and replying always sits just above the message at the edge of the chat, instead of moving beside short messages.",
      },
    ],
  },
  {
    version: "1.13.27",
    date: "2026-10-13",
    line: "Polls, made from the + next to the message box.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Make a poll from + then Poll: up to ten options you can drag into order, one answer or several, anonymous or not, which roles can answer, and when it ends. Click an option to vote or change your vote, and point at one to see who picked it. Needs a server on 1.11.0.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "With Rich Presence on, a game Gryt has no name for gets one the next day. Gryt sends us only its app number, and the game list picks the name up from there.",
      },
    ],
  },
  {
    version: "1.13.27-beta.1",
    date: "2026-10-13",
    channel: "beta",
    line: "Beta: polls, made from the + next to the message box.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Make a poll from + then Poll: up to ten options you can drag into order, one answer or several, anonymous or not, which roles can answer, and when it ends. Click an option to vote or change your vote, and point at one to see who picked it. Needs a server on 1.11.0, which is on the beta channel.",
      },
    ],
  },
  {
    version: "1.13.26",
    date: "2026-10-13",
    line: "Pictures go out as a grid, and you can drag files into order before sending.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Two or more pictures in a message show as a grid, with a +N tile when there are more than four. Files sit two to a row underneath.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Drag the files waiting in the message box left and right to change the order they're sent in.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The message box has a round + button with one Attach files item, and the emoji button sits on the right.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "In Cozy the hover bar sits at the top right of a message instead of covering the text or a link preview. Compact puts it in the corner too, and only shows the time while you point at the message.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A reply's quote shows emoji, custom emoji and smileys like :D the way the message does.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When a picture or file can't be uploaded, the unsent message goes away instead of hanging around, and the error says what to tell whoever runs the server.",
      },
    ],
  },
  {
    version: "1.13.25",
    date: "2026-10-13",
    line: "Pointing at someone in the member list shows their card behind their name.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Hovering someone in the member list fills their row with their card, its banner, colours and pattern, in place of the grey highlight. The list itself stays plain.",
      },
    ],
  },
  {
    version: "1.13.24",
    date: "2026-10-13",
    line: "A bigger emoji picker with proper category icons, and a hover bar that's easier to hit.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "The emoji picker is bigger, with larger emoji, a row of category icons down the side, and the name of whatever you're pointing at along the bottom. Press Enter in the search to pick the first match.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "The emoji picker's categories showed as dots. They show icons now.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The bar that shows up when you hover a message has bigger buttons, and the highlight behind a message is only as wide as its text.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Messages sat right against the scrollbar, and on a short bubble the hover bar ran off the left of the chat. Both have room now.",
      },
    ],
  },
  {
    version: "1.13.23",
    date: "2026-10-13",
    line: "Messages come in three styles now, and yours can sit on the right.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "You can pick how messages look under Appearance → Messages in settings. Cozy is how they've always looked, Compact puts each one on a single line, and Bubbles gives each its own bubble.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Your own messages can sit on the right, like they do in most phone chat apps.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "The bar that shows up when you hover a message sits at its top corner and stays off the text. It has four quick reactions, more reactions, reply and a ⋯ button. Threads, pin, edit, copy, report and delete moved into the ⋯ menu, the same one a right-click opens.",
      },
    ],
  },
  {
    version: "1.13.22",
    date: "2026-10-08",
    line: "The quote above a reply shows names instead of the code behind a mention.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A reply to a message that mentioned someone quoted it as [@Name](mention:…). It reads @Name now, and a channel link reads #channel.",
      },
    ],
  },
  {
    version: "1.13.21",
    date: "2026-10-08",
    line: "Channels show what they're for next to their name, and editing a channel no longer deletes its description.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "A channel's description shows beside its name at the top of the chat. Server admins can write or change it in the channel's settings.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Saving a channel's settings, even just renaming it, deleted the description it was created with.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server that comes with the desktop app is now 1.10.58, so a server hosted from the app can wake phones too.",
      },
    ],
  },
  {
    version: "1.13.20",
    date: "2026-10-07",
    line: "An open desktop no longer keeps your phone quiet once you've stepped away, and new devices pick from 668 names instead of 152.",
    changes: [
      {
        kind: "fixed",
        area: "notifications",
        text: "Leaving the desktop app open kept your phone from getting notifications, all day. Now the phone gets them once the Gryt window has been in the background for a minute, or you haven't touched it for five.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "A new device picks its starting name from 668 instead of 152, so two people on one server rarely end up with the same one.",
      },
    ],
  },
  {
    version: "1.13.19",
    date: "2026-10-07",
    line: "Jump to present from wherever you've scrolled, with a count of what's new and a line showing where it starts.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Scroll more than two screens up and a Jump to present button floats over the chat. If messages come in while you're up there, it shows how many.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Messages that arrive while you're scrolled up get a New line above them. It goes a few seconds after you're back at the bottom.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Scrolling far back keeps 300 messages loaded at most, so getting back to the present loads one page instead of everything in between.",
      },
    ],
  },
  {
    version: "1.13.18",
    date: "2026-10-07",
    line: "Pin messages and jump to any old one, screen shares wait for a click, a loud mic can't clip, and the chat glides down to new messages.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Pin a message from its right-click menu, and open a conversation's pins from the button in its header. In a channel you need Manage messages; in a DM either of you can.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Clicking a pin or a reply's quote takes you to that message, however far back it is. Scroll down to read on, or press Jump to present.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "When someone shares their screen, you see a tile with a Watch stream button instead of the stream. Hover a stream to stop watching it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A hot mic, like one coming through a mixer, could clip on loud words. Your mic now always stays below full scale, and auto gain is off unless you turned it on yourself.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A long message or a picture arriving could leave the chat short of the bottom. The chat now glides down to new messages, and your own message no longer flickers as it sends.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The owl designer has a Copy link button, and the link previews as your owl when you paste it into a chat.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Bug reports with logs included now carry a call's connection numbers, so lag that has already passed still shows up.",
      },
    ],
  },
  {
    version: "1.13.18-beta.4",
    date: "2026-10-07",
    channel: "beta",
    line: "Beta: the chat glides down to new messages, and your own message no longer flickers as it sends.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "When a new message arrives while you're at the bottom, the chat slides down to it instead of jumping a whole line at once.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Your own message faded in twice and the chat wobbled slightly as it went from sending to sent.",
      },
    ],
  },
  {
    version: "1.13.18-beta.3",
    date: "2026-10-06",
    channel: "beta",
    line: "Beta: jump straight to any old pin or reply, and new messages keep you at the bottom.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Clicking an old pin or reply opens the history right at that message, however far back it is. Scroll down to read on, or press Jump to present. It needs server 1.10.57-beta.1. Older servers still search back up to 1,000 messages.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A long message or a picture arriving could leave the chat short of the bottom. It now keeps you there whenever you were at, or just above, the bottom.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "New messages slide in quicker and more smoothly.",
      },
    ],
  },
  {
    version: "1.13.18-beta.2",
    date: "2026-10-06",
    channel: "beta",
    line: "Beta: clicking an old pin or reply now takes you to it, even when it's far up the history.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Clicking a pin, or the quote on a reply, did nothing when the message was older than what had loaded. The app now loads older messages until it finds it, up to 1,000 back.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Loading older messages while you were at the bottom of a channel could pull the view back down.",
      },
    ],
  },
  {
    version: "1.13.18-beta.1",
    date: "2026-10-06",
    channel: "beta",
    line: "Beta: screen shares wait until you click Watch, a loud mic no longer clips, and you can pin messages.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "When someone shares their screen, you see a tile with a Watch stream button instead of the stream. Hover a stream you're watching to stop watching it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A hot mic, like one coming through a mixer, could clip on loud words. Your mic now always stays below full scale, and auto gain is off unless you turned it on yourself.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Pin and unpin a message from its right-click menu, and open the pinned list from the header. It needs server 1.10.56-beta.2.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The owl designer has a Copy link button, and the link previews as your owl when you paste it into a chat.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Bug reports with logs included now carry a call's connection numbers, one line a second, so lag that has passed still shows up.",
      },
    ],
  },
  {
    version: "1.13.17",
    date: "2026-10-06",
    line: "Member cards show a shared name's number, and a card's emoji pattern no longer leaves the banner empty.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "When someone shares a name with another member, their card shows the number beside it too, like Gold #2.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A card whose emoji pattern used an emoji this server doesn't have showed an empty banner. It shows ✨ instead now.",
      },
    ],
  },
  {
    version: "1.13.16",
    date: "2026-10-06",
    line: "Deleting one custom emoji asks first, like deleting them all already did.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "In Server settings, the trash button on a single emoji deleted it right away, with no undo. It asks first now.",
      },
    ],
  },
  {
    version: "1.13.15",
    date: "2026-10-06",
    line: "Members who share a name are numbered by who joined first, and a game's card no longer drops when the presence helper starts late.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "When two members on a server share a name, each gets a number after it by who joined first, so the original is Gold #1 and the next is Gold #2. It shows in the member list, the @ picker, mentions and message headers, and @ pings the one you picked.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "With the presence helper on, a game that started alongside Gryt could lose its connection, and its card never came back. Gryt waits for the helper now.",
      },
    ],
  },
  {
    version: "1.13.14",
    date: "2026-10-05",
    line: "Pictures linked from other sites wait until you load them, one message key warning instead of a stack, and Gryt can open at login on a Mac.",
    changes: [
      {
        kind: "security",
        area: "chat",
        text: "Pictures, videos and audio linked from other sites, and the pictures on link previews, wait for you to press Load, like players already did. Always load from a site trusts it on this device, and Settings → Chat lists the sites you trust.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Signing in on another device showed a message key warning for every server you're on. It's one warning now, naming the servers, with Don't warn me again if your direct messages don't need to be private from the server.",
      },
      {
        kind: "new",
        area: "settings",
        text: "On a Mac, Desktop settings have Open at login.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "A card's status line no longer sits in a coloured band. Only a game gets one.",
      },
    ],
  },
  {
    version: "1.13.13",
    date: "2026-10-05",
    line: "Pictures in messages only load from the server you're on, and you can tell Gryt when it spotted the wrong game.",
    changes: [
      {
        kind: "security",
        area: "chat",
        text: "A picture in a message only loads if it comes from the server you're on. One linked from anywhere else shows as a link, so that site can't see who read the message.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Server owners can let members use custom emoji from their other servers. It's off unless the owner turns it on, and needs a server that has the setting.",
      },
      {
        kind: "new",
        area: "settings",
        text: "When Gryt asks whether to show a game it spotted, Wrong game? hides it and opens the feedback form so you can say what you're actually playing.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Signing back in no longer asks to move a guest to your account on servers where it's already been moved.",
      },
    ],
  },
  {
    version: "1.13.12",
    date: "2026-10-05",
    line: "Frame a banner before it goes up, get old cards back with their banners, and make a banner short.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Picking a picture for your card's banner opens a crop box. Drag and zoom it, and what's in the box is what your card shows.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The cards under Used before keep the banner they had, on this device, and picking one brings both back.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The card editor has a Banner height choice. A short banner stays short even with a picture or a pattern. Your server needs 1.10.55 to keep it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Copying a video avatar to your other servers sends the video to the ones that take it, instead of a still.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Pictures and videos in a thread panel swap in once the server has checked them, like they do in the channel.",
      },
    ],
  },
  {
    version: "1.13.11",
    date: "2026-10-05",
    line: "Pictures and videos in chat show a loader while the server checks them, and hovering a server shows who's in voice.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "A picture or video the server is still checking shows a loader in its place, and swaps in when it's ready. If it can't be used, the message says so instead.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Hovering a server in the sidebar lists who's in its voice channels. Calls in direct messages aren't shown.",
      },
      {
        kind: "security",
        area: "self-hosting",
        text: "On a server hosted from the app, chat videos are converted inside its sandbox too, keeping their sound.",
      },
    ],
  },
  {
    version: "1.13.10",
    date: "2026-10-05",
    line: "Server owners can see how uploads are handled and switch video avatars off, and you're told when an avatar couldn't be used.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Server settings have an Uploads section. It says whether new pictures and videos are checked in a sandbox on this server, and has a switch for video avatars and banners, greyed out with the reason where the server can't convert video.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The avatar and banner pickers only offer video where one of your servers takes it, and a video only goes to those servers. The others keep what you had.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "If an avatar or banner can't be processed, you're told, and your old one stays. Before, it just never showed up.",
      },
    ],
  },
  {
    version: "1.13.9",
    date: "2026-10-05",
    line: "A server you host from the app checks uploads in a sandbox before anyone sees them, and the Microsoft Store version no longer offers a beta switch it can't use.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "On a server hosted from the app, new avatars, banners and chat pictures are decoded and written out fresh inside a locked-down window with no network or file access, and only that copy is served. Banner and avatar videos become short silent clips there too. Chat-video previews are made the same way, rather than with a video tool installed on your computer.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "In the Microsoft Store version, turning on beta releases restarted Gryt and did nothing. The Store keeps it up to date, so the switch is gone, and Settings says how to get betas instead.",
      },
    ],
  },
  {
    version: "1.13.8",
    date: "2026-10-05",
    line: "You can pick a short video as your avatar, on servers that convert video.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "The avatar picker in your profile takes MP4, WebM and MOV. The server turns the video into a silent clip of up to ten seconds, and it plays on your card. A server that can't convert video says so, and you can pick a picture instead.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Each start now writes which copy of Gryt started to the log file, so it's easier to tell a Store copy and a downloaded copy apart.",
      },
    ],
  },
  {
    version: "1.13.7",
    date: "2026-10-05",
    line: "A new emoji picker in chat that lists the server's own emoji first, and cards can play a video banner or avatar.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Chat uses the same emoji picker as the card editor now. It's quicker to scroll, jumps between categories, and lists this server's own emoji first, then the ones you've used lately.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "With more than one server open, the picker could offer another server's custom emoji. Each server keeps its own list now.",
      },
      {
        kind: "new",
        area: "chat",
        text: "If a member has a video banner or avatar, it plays on their card, muted and on a loop. The member list and voice tiles show a still frame from it.",
      },
    ],
  },
  {
    version: "1.13.6",
    date: "2026-10-05",
    line: "The card editor is smooth again, and small text on a light card can be read.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "The card editor kept redrawing its pattern previews over and over, which made it slow to use. It only redraws when something changes now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "On a card coloured all over, \"Playing\" and other small text are drawn in the card's own ink again. On a light card they had nearly disappeared.",
      },
    ],
  },
  {
    version: "1.13.5",
    date: "2026-10-02",
    line: "Member cards can use any Phosphor icon, Unicode emoji, or emoji from the current server as a pattern.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "The card editor can search every Phosphor icon and choose Unicode or current-server emoji for scattered patterns.",
      },
    ],
  },
  {
    version: "1.13.4",
    date: "2026-10-01",
    line: "Thick card outlines follow the card colour cleanly, and banner-only colours can use every fade.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Thick outlines use the card colour, stay rounded, and keep a faint inner highlight.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The banner fade control stays available when colour fills only the banner, and copied links remember the choice.",
      },
    ],
  },
  {
    version: "1.13.3",
    date: "2026-09-30",
    line: "Thick card outlines keep banners rounded, and running games stay on your profile when Gryt restarts.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Card banners follow the rounded corners inside thick outlines.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A game that is already running stays on your profile after Gryt restarts.",
      },
    ],
  },
  {
    version: "1.13.2",
    date: "2026-09-30",
    line: "Banner changes preview on your card and wait for Save, and server roles can control who may upload one.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Choosing or removing a banner updates the card preview first. The file is sent to your servers only when you save the card.",
      },
      {
        kind: "new",
        area: "servers",
        text: "The role editor has a separate permission for uploading member-card banners.",
      },
    ],
  },
  {
    version: "1.13.1",
    date: "2026-09-30",
    line: "Member cards get a cleaner game activity section and steadier controls, and the card builder starts with a new design on every visit.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Game activity no longer has its own background on member cards.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The card builder opens with a random design, and its colour choices now use sliding tabs without moving the Surprise me button.",
      },
    ],
  },
  {
    version: "1.13.0-beta.14",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: the card's banner can have no fade, and a thick outline no longer leaves a gap at the corners.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "\"No fade\" is a third choice for the banner on your card, for a hard edge. It needs server 1.10.47.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A thick outline on your card no longer leaves a gap at the banner's top corners.",
      },
    ],
  },
  {
    version: "1.13.0-beta.13",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: click somebody to open their card, everyone has a card from the start, and cards and owls can be shared by link.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Clicking a member, or an avatar in chat, opens their card. Message is a button on the card, and clicking their picture opens it large.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Everyone has a card from the start: until you make your own, it's worked out from your name, like your owl.",
      },
      {
        kind: "new",
        area: "settings",
        text: "The card editor can paste a card link, keeps the cards you used before on this device, and has Surprise me on every tab. The Styles tab is gone.",
      },
      {
        kind: "new",
        area: "settings",
        text: "\"Use in Gryt\" on the card builder opens the card in the app, where you see it before you save it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A portrait photo as your avatar stays round on your card. It used to stretch into an oval.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Support Gryt in settings links to GitHub Sponsors.",
      },
    ],
  },
  {
    version: "1.13.0-beta.12",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: the card editor offers colours from your banner, and a pattern can sit over the banner, with its own line weight and an outline for the card.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "With a banner, the card editor offers the banner's colours for the card, the bottom edge first, so the picture runs into the card.",
      },
      {
        kind: "new",
        area: "settings",
        text: "A pattern can sit in front of your banner picture or behind it, and still cover the whole card.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Line patterns have a line weight, and the card has an outline you can make thicker or remove. These need server 1.10.45.",
      },
    ],
  },
  {
    version: "1.13.0-beta.11",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: Surprise me rolls every part of a card, game art is gone from cards, and \"Online\" stays readable on a coloured card.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Surprise me in the card editor rolls every field, including where the colour fills, the fades, and the pattern's colour and strength.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Cards no longer draw game art behind the band, and the server setting for clearing cached art is gone with it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The status word on a card coloured in the banner and band takes the card's text colour, so \"Online\" can be read on a green or teal card.",
      },
    ],
  },
  {
    version: "1.13.0-beta.10",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: newly added games and apps get their name the same day, so Modrinth no longer shows as \"A game\".",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "A newly added game or app could show its icon with \"A game\" under it for up to a day. Gryt now reads the game list from GitHub first, so the name arrives with the icon.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The game list that ships with the app is refreshed, so a fresh install knows Modrinth and the other recently added apps straight away.",
      },
    ],
  },
  {
    version: "1.13.0-beta.9",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: the card editor has tabs and a Save button, everyone starts with a random card, and server owners can clear cached game art.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "The card editor is in tabs with your card beside it, so there's little to scroll. Changes wait for Save, and Undo changes puts back what you had.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Copy link in the card editor copies a link to the card builder on ui.gryt.chat. The style-code box is gone.",
      },
      {
        kind: "new",
        area: "settings",
        text: "If you haven't styled your card, you get a random style once. A card you've already picked is left alone.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A pattern set to cover the whole card now shows on a solid colour.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Server settings show how much game art the server keeps, with a button to clear it.",
      },
    ],
  },
  {
    version: "1.13.0-beta.8",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: the game list comes in Gryt's own format, and spotted games can be removed.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "The game list comes in one file in Gryt's own format, with names and program names together, so it downloads once.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Remove a game from the list of games Gryt has spotted. Gryt asks again the next time it sees it.",
      },
    ],
  },
  {
    version: "1.13.0-beta.7",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: Gryt can spot games and apps you're running, asking once for each, and member cards come from Gryt UI with a card builder you can share from.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Spot games and apps: Gryt recognises about 10,000 games and some apps by their program and asks once before showing each, with a toast that waits for your answer. Apps read \"Using Figma\". A game that reports through Rich Presence still wins.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Name a game that no list knows, like a private Minecraft server, and suggest it for everyone.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Member cards show the game's art faintly behind the game band, served by your server so nobody's address goes to Steam or Discord.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Edit my card opens in its own window with your card beside the controls, has Surprise me, and takes card links from the new builder at ui.gryt.chat/card.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A card with no picture and no pattern has a shorter banner, so there's no empty block above the name.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Addons can ask to see what's playing and to put a card on your profile, and every addon now shows how risky its permissions are. The first one is Now Playing.",
      },
    ],
  },
  {
    version: "1.13.0-beta.6",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: Settings shows what games send to Gryt, so you can tell whether Rich Presence is working.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "\"What Gryt receives\" under Rich Presence lists what games have sent, live, and says when a game like CS2 doesn't use Rich Presence at all.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The long explanations under Rich Presence, the Gryt helper and Programs you add are folded away under \"How this works\".",
      },
    ],
  },
  {
    version: "1.13.0-beta.5",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: Rich Presence and the programs you add now sit together under one heading in Settings.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Settings → Profile has one \"What you're playing\" heading, with Rich Presence first and \"Programs you add\" under it.",
      },
    ],
  },
  {
    version: "1.13.0-beta.4",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: member cards are redone in your own colours, with hundreds of patterns to make one yours, and Rich Presence recognizes far more games.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Member cards are redesigned in the member's own colours, with a banner, a game band, and actions like message, add friend, mention, report and block.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Edit my card in Settings: colour, pattern, banner, pronouns, bio and a status line, with a live preview. It saves itself and reaches every server you're on.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Hundreds of patterns for a card, from tile designs to scattered owls and icons, each tunable for size, rotation, strength, fade and colour.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A member's Rich Presence card shows the game's icon, when the game reports one.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Rich Presence now names games from Discord's full detectable-apps list, not just the smaller list Gryt curated itself.",
      },
    ],
  },
  {
    version: "1.13.0-beta.3",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: an optional helper can hold Discord's Rich Presence connection so Gryt and Discord both get to show what you're playing.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Turn on the Gryt helper in Settings and it holds the Rich Presence connection games talk to, starting at login. It's off by default. If Discord already has that connection, the warning now offers a \"Turn on the Gryt helper\" button instead of asking you to quit Discord.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Gryt falls back to its own Rich Presence listener whenever the helper isn't running, so turning it off doesn't lose game activity. Uninstalling Gryt removes the helper too.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The helper ships built, signed and notarized into the Mac, Windows and Linux packages. It isn't in the Mac App Store, Microsoft Store or portable Windows build.",
      },
    ],
  },
  {
    version: "1.13.0-beta.2",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: games that talk to Discord can show what you're playing in Gryt instead, and links to pictures and files no longer carry a long-lived key.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Game activity: turn it on in Settings and games that report to Discord report to Gryt instead, with details like the mode, a timer and party size. Gryt only listens on that connection, it doesn't read your running programs. If Discord already holds it, Settings says so and Gryt takes over a few seconds after Discord quits.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A member's card shows the game they're playing, with what they're doing and for how long.",
      },
      {
        kind: "security",
        area: "servers",
        text: "Links to pictures and files are signed for one file and last a few minutes, instead of carrying a token that could open everything you can see for 12 hours.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "The Linux AppImage builds again.",
      },
    ],
  },
  {
    version: "1.13.0-beta.1",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: link a new device from one you already use, by QR code or a short code, and it gets your keys, your servers and your encrypted DM history.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Link a device: the new device shows a QR code and a short code. Scan it with your phone or type the code on a signed-in computer, check the emoji match, and approve. The new device signs in with the same keys, joins your servers and gets your encrypted DM history.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Your other devices tell you when a new one is linked, with Remove right there. Linking warns you first if a server already has five of your devices.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Settings > Security lists your devices for encrypted DMs on each server. A device you remove stays removed.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "An encrypted DM sent while the server restarts waits and goes out once, instead of failing or arriving twice.",
      },
    ],
  },
  {
    version: "1.12.1",
    date: "2026-09-28",
    line: "Reactions work in encrypted DMs, a screen share freezes far less on a slow upload, and the friend button says what it does.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "You can react to messages in end-to-end encrypted DMs. Reactions are encrypted like the messages they're on.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "With your camera and a screen share both on, the app now splits your upload between them. On a slow connection the share froze about three times less often in our tests. Your camera may drop to a lower quality for a while to make room.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The friend button says Add friend, Requested or Accept instead of showing only an icon. Cancelling a request asks first, and you can decline a request as well as accept it.",
      },
      {
        kind: "new",
        area: "settings",
        text: "What's New links to the blog post when a release has one.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "In the reports panel, a report on an encrypted DM says Close report rather than Delete, because the server has no copy of that message to delete.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The card that pops up when you hover a server icon no longer blocks clicks on the channel list under it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The default light appearance has enough contrast on its accent colour.",
      },
    ],
  },
  {
    version: "1.12.0",
    date: "2026-09-28",
    line: "Direct messages on the desktop and the web now use MLS, so a key that leaks later can't open messages from before it leaked. On a reconnect, the app also waits for the server to prove who it is before sending your sign-in token.",
    changes: [
      {
        kind: "security",
        area: "servers",
        text: "When the app reconnected to a server, it sent your sign-in token, and anything you'd sent while offline, before the server had proved who it is. Uploads, avatars, emoji and other requests with the token didn't wait at all. Only the first connection waited. Now every connection and every request with your token waits for the proof.",
      },
      {
        kind: "new",
        area: "chat",
        text: "One-to-one DMs are end-to-end encrypted with MLS once the other person has an app that can do it. Every message gets its own key, and your device deletes it after use, so a key stolen later can't open what came before. It needs a server on 1.10.35 or later. DMs from before keep opening the way they did.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Your MLS messages are kept on the device that read them. On the web that's this browser, and clearing its site data deletes them. A new device starts with nothing from before it joined, and your 24 words don't bring that history back.",
      },
      {
        kind: "new",
        area: "settings",
        text: "If your keychain won't let Gryt open the messages it keeps on this device, the DM and Settings > Security say so, with Try again. There's also Clear local history on this device, which starts this device over with new keys.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Someone on an older app sees \"Update Gryt to read it\" in place of each MLS message. Once a DM has moved to MLS it stays there.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Reactions, reports and link previews are off for MLS messages for now. The server has no copy of the message to attach them to, and making a preview would show it the link.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A server that restarted within five seconds of you connecting got refused as if it had stopped proving who it is, and Gryt stopped reconnecting to it for the rest of the session. That's fixed. The blocked entries it left under Server identity in Settings are cleared once when you update.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.37, which passes MLS messages between devices.",
      },
    ],
    post: "direct-messages-now-run-on-mls",
  },
  {
    version: "1.11.46",
    date: "2026-09-25",
    line: "Friends are here, updating on Windows no longer leaves you staring at nothing, and you can now see your 24 words to save them in a password manager.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Add friends on a server, accept or decline requests, and remove friends. Your friends list lives only on your devices, and calls from friends now means real friends.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "On Windows, updating closed Gryt and showed nothing for up to a minute and a half. A small window now says Gryt is updating and will open again by itself, and the full build is back in about 15 seconds. Opening Gryt during an update no longer starts a second copy. Updates also download only what changed again, often about 25 MB instead of 130. The first update to this version still installs the old way.",
      },
      {
        kind: "new",
        area: "settings",
        text: "If you're signed in, you can now see your 24 words under Settings, Security, and save them in a password manager. They're the way back to your direct messages if you lose every device. If your message backup still uses the older, weaker lock, Gryt offers once to upgrade it.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Forgotten your message password? If this device still has your key, you can now set a new one without losing anything.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "If a channel's camera, screen sharing or speaking permission is taken away while you're in its call, your camera or share turns off, or you're muted, with a note saying why.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "When a server refuses a voice room, Gryt now says why once and stops, instead of retrying six times and blaming your network.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.34.",
      },
    ],
  },
  {
    version: "1.11.45",
    date: "2026-09-25",
    line: "You can choose who may message you and who may call you, messages sent while a server restarts now go out once it's back, and your message password is much harder to crack.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Privacy settings have Who can send me messages and Who can call me, with a default for everywhere and an override per server. The app also checks every incoming message and call against them itself, so a server that ignores your choice can't get through. Anything it holds back goes in a quiet Filtered list you can open.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "By default only people you've written to in a one-to-one can ring you.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Messages sent while a server was restarting, or cut off on the way, stayed grey until you reloaded, and some never arrived. They show as waiting for the server now, then go out once it's back, in order and only once, in channels, DMs and threads. After five minutes the app gives up and hands the text back.",
      },
      {
        kind: "security",
        area: "settings",
        text: "The locked copy of your 24 words is now sealed with Argon2id, which makes guessing your message password far slower. A new password needs at least 12 characters, and you can save a recovery key when you set it. Your existing copy moves over the next time you unlock it, and the old one stays until the new one reads back. An older Gryt app on another device can't open the new format until it updates.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.32.",
      },
    ],
  },
  {
    version: "1.11.44",
    date: "2026-09-25",
    line: "Muted channels are silent now, direct messages show who's online, and blocking someone also stops their calls. Editing a message keeps its mentions, and server owners get a spam filter setting.",
    changes: [
      {
        kind: "changed",
        area: "notifications",
        text: "A muted channel, folder or server is completely silent: no unread count, no mention badge, no bold name, and nothing added to the server icon, the window title or the taskbar badge. Channels set to Only mentions work as before.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Direct messages show whether the other person is online, away or offline, with a dot on each conversation and a word in the header. Group chats show how many people are online.",
      },
      {
        kind: "security",
        area: "voice",
        text: "Blocking someone also stops their calls now. Their ring never reaches you, neither of you can join a one-to-one call with the other, and their typing indicator doesn't show. The caller's app stops trying straight away instead of retrying for half a minute.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Editing a message showed its mentions as raw link code. They show as names again, and saving without changes keeps the message exactly as it was.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Server settings have a spam filter switch and a sensitivity setting.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.31, with the spam filter and the blocking changes.",
      },
    ],
  },
  {
    version: "1.11.43",
    date: "2026-09-24",
    line: "You can mention @everyone, @here, a role or a #channel now, and notifications show names instead of the raw mention code. There's also a Flatpak for Linux.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Type @everyone to ping everyone who can read the channel, @here for just the people online, or @ and a role name for everyone with that role. It needs the new Mention everyone permission, which owners and admins have by default. Without it the text goes out as plain text and pings nobody.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Type # to link a channel. Clicking the link opens it. Someone who can't see that channel gets a grey #private-channel instead, and never learns its name.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Each server has a Suppress @everyone and @here setting, if you'd rather not be pinged by those. Channels set to Only mentions count them as mentions otherwise.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "A notification for someone joining showed the raw mention code instead of their name, and other notifications showed markdown symbols. They read as plain text now.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Linux has a Flatpak now, on the download page and on every release. Install it with flatpak install --user and the file name, and do the same with the next release's file to update.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.29, which handles the new mentions.",
      },
    ],
  },
  {
    version: "1.11.42",
    date: "2026-09-24",
    line: "Your camera and screen share now send only as much as the people watching actually see, and pause while nobody can see them, which saves your upload for everything else. On a phone-width window the call sheet shows the video tiles again instead of a thin strip.",
    changes: [
      {
        kind: "new",
        area: "voice",
        text: "The app tells the voice server how big it draws each video. Your camera and screen share send at the largest size anyone is watching them at, and pause while nobody can see them, for example when everyone has the call minimized. The quality you pick in the camera and share menus is still the most they'll ever send. It needs a server on 1.10.27 or later; on older servers video works as before.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "In a narrow window the call sheet squeezed the video tiles into a strip about 30 pixels tall. They fill the sheet now.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.28, which no longer crashes when a file download fails partway through.",
      },
    ],
  },
  {
    version: "1.11.41",
    date: "2026-09-24",
    line: "The call bar shows what's on at a glance, and your camera and screen share each open a menu while they're live, so you can change the quality, switch source or stop. Channels only show the buttons their rules let you use, and muted channels can be hidden from the sidebar.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "The call bar's buttons change color and icon with what's on: red and crossed out when you're muted or deafened, green while your camera or screen share is live. A lock shows when a moderator muted you.",
      },
      {
        kind: "new",
        area: "voice",
        text: "While your camera or screen share is on, its button opens a menu. You can change the quality without stopping, switch to another camera or window, or stop. The people watching keep seeing you the whole time.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Cancelling the picker while switching to another window marked your share as stopped but left the capture running. The share you had keeps going now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "In a very narrow window the mic and leave buttons were cut off. The call bar wraps onto two rows now.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "If a channel's rules don't let you do something, its button is gone in that channel: reactions, attachments, editing, deleting, reporting, threads, new topics, camera and screen share. A channel you can read but not post in says so where the message box would be. A camera or share you already had on keeps its button so you can turn it off.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Muted channels can be hidden from the sidebar, from the server's right-click menu. The channel you're in, your voice channel and any channel with a mention stay. A Hidden row at the bottom of the list brings them back.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A thread reply deleted while the thread was loading could come back. It stays gone now, and a burst of thread replies over the send limit no longer leaves some of them stuck pending.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.26, which tells the app what you may do in each channel.",
      },
    ],
  },
  {
    version: "1.11.40",
    date: "2026-09-24",
    line: "A thread reply that arrived while you were loading the thread no longer goes missing, and a burst of refused messages no longer leaves the rest of your queue stuck. Speaking rings and latency badges now survive a server restart, and a video in chat has its real shape before it loads instead of jumping around.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "After a server restart, the speaking ring and the latency badge on someone's tile could stay blank for several seconds even though their tile came back right away. Both come back with it now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Turning your camera off right as you joined a call could leave a screen share you started afterward showing the camera's video instead of its own, and turning the camera back on could then bump the share off screen. Camera and screen share each keep their own video now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A reply that arrived in a thread while its first page was still loading could vanish once the page came in, whether it was someone else's message or your own. It stays now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A refused message didn't say which one it was, so a burst of refusals settled the wrong rows in your retry queue and left the rest stuck pending until you reloaded. Each refusal now clears the right one.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A video in chat guessed its shape, then jumped once it started loading and again once you pressed play. It has its real shape from the start now.",
      },
      {
        kind: "new",
        area: "settings",
        text: "In Server settings, the version chip next to a server's version now opens that server's release notes, listing what's changed since you're on it and how to update.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Check for Updates never answered on the Microsoft Store build, so pressing it sat on Checking forever. It now says the Store keeps you up to date.",
      },
    ],
  },
  {
    version: "1.11.39",
    date: "2026-09-24",
    line: "A muted member now sees it in the chat box, with when the mute lifts, and keeps what they typed. Removing a server while its call is reconnecting now lets go of your microphone, and What's New keeps each section's heading in view.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Sending a message while muted only showed a generic error toast. The chat box now says you're muted and, if there's an end time, when it lifts, and keeps what you typed instead of clearing it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A call still reconnecting when you removed its server kept your microphone open. Removing the server now ends the call and releases the mic.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The What's New list keeps each section's heading pinned at the top while you're reading it, with a small icon next to the name.",
      },
    ],
  },
  {
    version: "1.11.38",
    date: "2026-09-23",
    line: "The thread panel sits beside your conversation on a wide window instead of covering it, and you can reach the messages behind it again. Threads stop offering buttons the server turns down, you can close one rather than only reopen it, and a message that fails twice hands your text back instead of sitting there.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Mark solved and the tag chips showed up for everyone, even though only the thread's author or a moderator can use either. Both are gated to those two now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A closed thread still drew a live composer, and sending into it failed with a toast. It shows a line saying the thread is closed instead.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Deleting a message deletes its thread's replies too, and the confirm didn't say so. It now counts them: \"This deletes the message and the 2 replies in its thread.\"",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A thread whose root message was gone left the panel blank. It says the message it started from is gone now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Starting a thread or a forum topic with no connection sent into a dead socket, and the composer sat disabled waiting on a reply that couldn't come. Both check the connection first now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A closed forum topic had no way to reach it, because the topic list filtered it out. There's a Closed filter now, and a closed topic carries a chip in the list.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "From 1164px wide, the thread panel sits beside the conversation instead of covering it, and the conversation keeps its own width instead of losing it to the panel. Below that width the panel still takes the whole screen, and a half-written reply survives moving between the two.",
      },
      {
        kind: "new",
        area: "chat",
        text: "You can close a thread from the panel's menu now, not only reopen one. A closed thread says what closing means, since it isn't deleting anything and it can be undone.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message refused twice sat pending forever, with its spinner never going away. It fails now and hands the text back to the composer.",
      },
      {
        kind: "security",
        area: "self-hosting",
        text: "The image worker your desktop app runs for you answered on every address on your network instead of just your own machine. It answers on loopback only now.",
      },
    ],
  },
  {
    version: "1.11.37",
    date: "2026-09-23",
    line: "Threads keep their reply counts across a reload, and five things that were wrong with the thread panel are fixed. Hiding a conversation happens on your device now, and the server stops storing it. Messages get real headings and room to breathe, and unread and mention badges count what you'd count.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Headings in a message render as real headings now, and the space between blocks scales with your chat text size instead of being fixed pixels, so a heavily formatted message doesn't turn into a grey wall. Long messages fold by line count instead of pixel height, and lists show their bullets again.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Unread and mention counts were wrong after a reload: mentions could sit unseen with no badge to show it, and a reply inside a thread never added to its channel's count. The badge also showed whichever of the two numbers was bigger instead of the right one. All three are fixed.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A channel's reply counts now survive a reload. Before, every thread reset to \"0 replies\" until you reopened it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Five bugs in the thread panel: deleting any thread in the channel closed whatever thread you had open, a thread you weren't allowed to read loaded forever instead of saying so, Escape inside the composer closed the whole panel instead of just the mention list or emoji picker, a thread opened at its oldest reply instead of its newest, and a failed reply lost its text. All five are fixed, and a failed reply now retries once before handing the text back to you.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Hiding a conversation now happens on your device instead of the server, which no longer stores it. A Hidden section under Messages lists what you've hidden, with an Undo right after you hide something.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A failed message send now puts your text back in the composer. Before, it only moved focus there and dropped what you'd written.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Someone's camera could get stuck showing \"Connecting video\u2026\" after their camera restarted mid-call, even though their video was already playing. It shows the video now.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Group settings save as you go now, the same as everywhere else in Gryt. No more Save button for the picture, the name, or adding a member.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The Audio and Notifications settings pages scrolled sideways at narrow widths. Fixed down to the 300px minimum Gryt supports.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The settings window could push its title and close button off screen on a short display. It fits the window you have now.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The add-server and settings buttons in the server rail had no name for a screen reader. They're named now.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "If your connection gave up retrying after fifteen attempts, it stayed down for the rest of the session. Bringing the app back to the front retries it now.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A new channel briefly showed up twice in the sidebar before settling down. That flash is gone.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.21, which binds to your whole network by default in self-hosted bundles and includes a handful of smaller security fixes.",
      },
    ],
  },
  {
    version: "1.11.36",
    date: "2026-09-22",
    line: "Video stays up when the server restarts, and your camera stays on when a call has to rebuild itself. Channels in a folder show that they follow it, and dragging a folder takes its channels with it. Thanks to Carlo, who sponsored Gryt back in March.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "When the server restarted during a call, every video tile went blank for three to six seconds, even though the call kept going. Your own tile was drawn as somebody else's until the server knew your new connection. The tiles stay up now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "If the connection to the server dropped and the call had to be rebuilt from scratch, your camera and screen share got switched off. They stay on now.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "For a channel in a folder, Who can use this channel starts with Follow the folder, and that's picked while the channel follows it. Before, it showed the folder's own setting, so a channel in an Everyone folder looked like it was set to Everyone.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Dragging a channel into a folder makes it follow the folder. If the channel has permissions of its own, you're asked first whether to replace them.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "When you drag a folder, its channels now move with it on screen. Before, they only caught up once you let go.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.20, which closes connections properly when it stops.",
      },
    ],
  },
  {
    version: "1.11.35",
    date: "2026-09-21",
    line: "Cameras and screen shares come back when a call reconnects on its own.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "When a call reconnected on its own, it came back with audio only. Every camera and screen share had been switched off, and everyone's tiles waited for video that never came. They come back with the call now, and leaving a call still turns your camera off.",
      },
    ],
  },
  {
    version: "1.11.34",
    date: "2026-09-21",
    line: "Calls through Cloudflare no longer end when Cloudflare restarts its proxy.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "When Cloudflare restarted the proxy between you and a server's voice server, Gryt took it as the call ending on purpose. Nothing reconnected, and you dropped out of the call. It reconnects now, the same way it already did when the connection broke.",
      },
    ],
  },
  {
    version: "1.11.33",
    date: "2026-09-21",
    line: "Turning your camera off and on no longer stops your screen share reaching anyone, and the camera holds up a lot better on a slow upload. The + next to Messages starts a conversation or a group, and folders can have their own permissions.",
    changes: [
      {
        kind: "security",
        area: "servers",
        text: "Closing a channel's settings before its permissions had loaded set the channel to Everyone. On a slow connection, that could open a private channel up to the whole server. Closing only saves changes you made now.",
      },
      {
        kind: "security",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.19. It checks a channel's Join voice permission before letting anyone into its call, which only the app did before. And members no longer get the names of folders they can't see into. Update if you host a server from the app.",
      },
      {
        kind: "new",
        area: "chat",
        text: "The + next to Messages starts a direct message or a group. It lists the people on your servers you can message. If you're on more than one server, each row says which one the conversation will be on. It replaces New group in a conversation's header.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A + next to the server menu creates a channel or a folder. Right-click a folder for Create channel in this folder, or a channel for Create channel below. The create dialog lets you pick the folder too.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Folders can have permissions. Set them under Who can use this folder, in the folder's settings. A channel in the folder follows them until you give it its own, and Follow folder hands it back. It needs a server on 1.10.19 or newer.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Servers on 1.10.19 or newer give roles a Create groups permission. Without it you can still message people, but you can't start a group or add anyone to one.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Create channel and Create folder left the server menu for the +, and Pin sidebar moved into the server menu. Anyone with Manage channels gets the +. The old menu items were only there for owners and admins.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "If a channel doesn't set its own bitrate, your microphone gets up to 64 kbps. It was 510, and on a slow upload that could leave your camera almost nothing. A channel's own bitrate still applies, and eSports mode stays at 128.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "On a good connection your camera may start at a lower resolution than before, and go up from there. It used to go out at 1080p straight away.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Opening a direct message no longer lights up its server in the server list, as if you'd opened the server. The conversation's header names the server instead.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "What's new starts each release with its one-line summary. Security fixes come next, in a red block of their own, and the rest sit under headings like Voice & video and Chat.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "If you turned your camera off and on and then shared your screen, everyone else was told your screen wasn't coming through. Sharing first and then turning the camera off and on meant the camera never came back. Both work now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Gryt re-added your camera about four times a second during a call. On a slow upload each re-add cost a keyframe, and the camera could drop to a few frames a second. It only does that when the camera changes now, and the same goes for a screen share.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A call that reconnected on its own lost the channel's bitrate and eSports mode. It keeps them now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The video debug overlay's report count always showed a dash. It counts round-trip samples now, next to the remote RTT. The RTT itself shows too once the server's voice server is on 1.0.69 or newer.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "New group made a group nobody could see. Messages only listed a conversation once somebody had written in it, and nothing opened the new group. Groups show up as soon as they're made now, and the new one opens for whoever made it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "There was no way to open a group's settings, so nobody could rename a group, add people or leave it. A group's header has a Group settings button now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A renamed group kept its old name in Messages, and direct message errors showed up twice.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "In a very narrow window, direct messages had no conversation list, and a long name could push Call off the edge. A conversation there has a back button to the list now, and long names get cut short. On a phone and in small windows, the list's right edge isn't cut off any more.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Editing a folder said Spacer settings. It says Folder settings now, and a folder's right-click menu shows its name instead of \"folder\".",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "The voice server built into the desktop app is updated to 1.0.69. On a server you host, a camera that got off to a slow start no longer stays stuck at a low bitrate for the rest of the call.",
      },
    ],
  },
  {
    version: "1.11.32",
    date: "2026-09-21",
    line: "Muted channels stay quiet on the server you have open, and clicking a notification takes you to its channel. You can also share an open server with just its address.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "On an open server, anyone can copy an invite link from the server menu. The link only has the server's address in it, no code, so the server needs a public address. Opening it or pasting it into Add a server brings up that server's join dialog.",
      },
      {
        kind: "new",
        area: "servers",
        text: "If a server only takes accounts and you're signed out, the invite dialog has Sign in to join, and the invite comes back once you've signed in.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Clicking a notification for a channel message opens that server and channel. It used to just bring Gryt to the front.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "Admins can set a channel's default notifications when they create or edit it. Automated channels default to Nothing, existing ones included. A channel's Notifications menu shows what its Default works out to. It needs a server on 1.10.18 or newer.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Settings are regrouped by what you're trying to change. My servers, Adding servers and Server identities sit together under Servers. AFK timeout moved to Voice, and keeping server sign-in tokens between launches moved to Security.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Starting a screen share shows a loading message, and other people see whose share is on its way instead of Connecting screen.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "With your camera and a screen share both on, the screen share gets your upload first. When bandwidth is short, it's the camera that drops in quality.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Pasting more than 4,000 characters attaches the text as pasted-text.txt. That much text in the message box could freeze Gryt. Where you can't attach files, Gryt says it's too long and leaves the box alone.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Webhook cards have their own background now, so a hovered message doesn't show through. Clicking anywhere on one opens its link.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "The video debug overlay, under App > Advanced, shows a lot more about the video you send and receive, like target bitrate, dropped frames, packet loss and the connection path.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "With Gryt in the background, the server you had open notified you about every message, muted channels included. It follows your notification settings now. At Only mentions, being mentioned raises a desktop notification, in a thread too.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Everyone else could be stuck on a waiting tile after your camera restarted. And if you focused a tile during your second screen share in a call, the share could go blank for them. Both come through now.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A dropped connection that's back within three seconds no longer greys out the server or says Reconnecting.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A call that dropped while you were looking at another server tried to reconnect through that server. It reconnects to the call's own server now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "After Gryt gave up on reconnecting a call, it could put you back in that call later, microphone on, when the server came back. A call it gives up on stays ended now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Picking another microphone while the first was still starting could get you the old one anyway. Leaving a call at that moment could keep the microphone open with nothing using it.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Switching servers could open the first text channel instead of the one you last had open there.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A folder whose channels are all hidden from you no longer shows up as an empty heading.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "When a file failed to upload, the message stayed pending and what you'd typed was gone. It's marked failed now, and your text and files go back in the box. Cancelling \"Send this without encryption?\" puts them back too.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Tall dialogs, Add a server included, scroll inside a short window instead of running off it. An open group in the settings list no longer cuts off its last pages either.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.18. On a server you host, people stay in the channel through a brief drop mid-call, and switching voice channels doesn't hang anyone up.",
      },
    ],
  },
  {
    version: "1.11.31-beta.1",
    date: "2026-09-20",
    channel: "beta",
    line: "Settings category menus expand to their full height instead of clipping pages in the navigation rail.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Expanded settings categories, including Voice & video, no longer hide their last pages when the settings rail is short. The category keeps its full height and the rail scrolls instead.",
      },
    ],
  },
  {
    version: "1.11.30-beta.1",
    date: "2026-09-20",
    channel: "beta",
    line: "Screen sharing gets priority over webcam video, muted channels stay quiet, notification clicks open the right channel, and video debug makes dropped frames easier to diagnose.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "When webcam and screen share are both on, Gryt now gives the screen share higher WebRTC priority so desktop video holds up better when upload bandwidth is tight.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "Muted channels on the server you are currently viewing no longer play the message sound, raise an OS notification or increment the notification badge. Messages still stay unread in the sidebar.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "Clicking a desktop notification now opens the server and channel that message came from instead of only focusing the Gryt window.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Video Debug now shows recent inbound frame-drop and packet-loss rates, decode and processing timing, jitter-buffer and frame-assembly timing, freezes, and average encode time per frame.",
      },
    ],
  },
  {
    version: "1.11.29-beta.1",
    date: "2026-09-19",
    channel: "beta",
    line: "Settings are grouped around what you are trying to change, so server, chat, voice, appearance and app controls are easier to find.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "User settings is reorganized into clearer sections: Account & security, Servers, Chat & notifications, Voice & video, Appearance, App and About.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "My servers, adding-server preferences and server identities now live together under Servers. Manage server and settings search open the new locations.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Chat and notifications now share a section, AFK timeout sits with Voice, and keeping server sign-in tokens between launches sits under Security.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Support Gryt stays pinned at the bottom of settings and uses Gryt's accent across the row, so it reads as a support action rather than a warning.",
      },
    ],
  },
  {
    version: "1.11.28-beta.1",
    date: "2026-09-19",
    channel: "beta",
    line: "Webcams recover without leaving a waiting tile, huge chat pastes become text files, screen shares show when they are starting, and voice recovers more cleanly after a brief disconnect.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "A camera could be publishing normally while everyone else stayed on a waiting tile after Gryt reacquired the device. Gryt keeps advertising the WebRTC stream ID the call is actually sending now.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Pasting more than 4,000 characters into chat could freeze or crash the client before you could remove it. Gryt keeps the paste out of the editor and attaches the full text as pasted-text.txt instead.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Starting a screen share now shows a loading state, and other people see who is starting a share instead of a generic connecting message. If it still has not arrived after 15 seconds, the tile says whose screen is not coming through.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "A call recovering from a brief disconnect keeps using the server the call is actually on, even if you are browsing another server, and the server gives reconnecting voice time to reappear before removing it.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Changing microphones while one is still opening no longer lets the old request win, and the native app starts the platform default microphone correctly again.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Tall dialogs stay inside a short browser window and scroll vertically instead of putting controls outside the viewport.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "The video debug overlay shows more bandwidth, sender, candidate-path and RTCP details, making camera and screen-share problems easier to diagnose.",
      },
    ],
  },
  {
    version: "1.11.27",
    date: "2026-09-18",
    line: "Camera and screen shares no longer get stranded when voice signaling blips, and menus and pickers stay inside small windows.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "Starting a camera or screen share while the voice signaling connection was briefly unavailable could leave the video missing for other people until you toggled it or rejoined. Gryt keeps that publish request and sends it as soon as signaling is ready.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Selects, menus, context menus, comboboxes and autocomplete lists could run past the edge of a short or narrow window. They stay on screen and scroll now.",
      },
    ],
  },
  {
    version: "1.11.26",
    date: "2026-09-16",
    line: "Gryt asks you to agree to its terms before your first message, and joining voice no longer sometimes waits 20 seconds to connect.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The first time you send a message, Gryt asks you to agree to the Terms of Use and the Community Guidelines. Not now keeps your draft, and you're only asked again if the terms change.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Joining voice could sit on connecting for about 20 seconds when the voice server's connection details arrived before its call setup. Gryt holds them until the call is ready now.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "The activity field in your profile asks \"What are you up to?\" instead of showing an example status.",
      },
    ],
  },
  {
    version: "1.11.25",
    date: "2026-09-15",
    line: "The server built into the desktop app gets this week's security fixes, owners are told when a server needs a security update, and files saved from encrypted messages come out readable.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.15, which keeps channel messages and sign-in tokens from reaching people who should not have them. Update if you host a server from the app.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Owners and admins see a notice when the server they are on has a known security issue, with the version that fixes it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Save As, Copy Image and Download on a file in an encrypted conversation saved the encrypted copy. They save the real file now.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "With Automatic updates off, Check for Updates and starting at login still downloaded updates. They only tell you about them now.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Moving a guest to your account works when your account is already on the server, and saying no switches this device to your account there.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Messages that arrived before a conversation was opened showed above the older ones.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Adding a server you were already in from another address added it a second time.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "User settings cut off its pages in a narrow window, and a server you start from the app reconnects as soon as it is running.",
      },
    ],
  },
  {
    version: "1.11.24",
    date: "2026-09-15",
    line: "A server you host from the desktop app only accepts voice server registration from the same computer.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The voice server built into the desktop app took server registrations from anyone on your network. It only listens for them on the computer itself now, and calls from your network work as before.",
      },
    ],
  },
  {
    version: "1.11.23",
    date: "2026-09-15",
    line: "The desktop app clears out old copies of its built-in server, updates land on the newest release, Enter sends on the first press, and servers you host get a Manage server item.",
    changes: [
      {
        kind: "fixed",
        area: "self-hosting",
        text: "The desktop app kept a full copy of its built-in server for every version it had ever run, which could add up to several gigabytes. It removes the old ones now and keeps the current one and the two before it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "If a newer release came out while an update was waiting, pressing update installed the older one and then offered the newer one. It checks first and installs the newest.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "After pasting a link with a port, such as http://192.168.50.196:3000, the first Enter added a new line instead of sending. Times like 12:30 are no longer turned into emoji either.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "A server this app hosts has Manage server in its menu, which opens its card in My servers with Start and Stop.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "Two Gryt apps hosting servers on one computer could end up sharing one voice server. Each gets its own ports now.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Dialogs ran off narrow windows and pushed their buttons out of view. The prompt about moving a guest to your account is also clearer about what each choice does.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "Deleting a server you host left its entry in the server list when you had joined it by a LAN address or a .local name.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "What's new shows a label on every change instead of one per group.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "A long selected option no longer stretches a dropdown past its space, and About Gryt gives the copyright as 2022 to 2026.",
      },
    ],
  },
  {
    version: "1.11.22",
    date: "2026-09-15",
    line: "Encrypted videos wait for you to press play, Check for updates says when GitHub did not answer, a server you host shows as starting during a call, and webhook avatars are resized.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.14, which stops link previews and webhook pictures from reaching addresses inside your network. Update if you host a server from the app.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "When GitHub did not answer a check for updates, Gryt said there were no published versions. It says GitHub could not be reached now, and when to try again if GitHub gave a time.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A server you host from the app showed as reconnecting while it started if you were in a call anywhere. It shows as starting.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The Linux packages listed the gryt:// link type up to five times in their desktop entry. They list it once.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A webhook's avatar is resized when you pick it, like a member avatar. On a server that has not updated yet, Gryt says the server needs an update first.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Videos in encrypted direct messages download and decrypt when you press play, instead of when the conversation opens.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A video in the reports panel no longer restarts when Gryt renews its sign-in token, and the moderation buttons stay inside the dialog.",
      },
    ],
  },
  {
    version: "1.11.21",
    date: "2026-09-15",
    line: "On a narrow window, Server settings shows the server, voice and image versions under the page picker again.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "The server, voice server and image worker versions went missing from Server settings on narrow windows. They sit under the page picker now.",
      },
    ],
  },
  {
    version: "1.11.20",
    date: "2026-09-15",
    line: "Server settings fit the window at every width, and on a phone you pick a settings page from a list instead of a squeezed sidebar.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "Webhook rows ran past the edge of Server settings and cut off Create webhook. Every settings page now fits the dialog.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "On a narrow window, Server settings shows a list to pick the page from instead of a sidebar that left almost no room for the page itself.",
      },
    ],
  },
  {
    version: "1.11.19",
    date: "2026-09-15",
    line: "Webhooks can post cards, and pictures load on a server you joined from Add a server without joining again.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Messages from a webhook can carry cards with a title, description, fields, images, an author and a footer.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Joining a server from Add a server did not keep the key pictures need, so every picture on it failed to load until you joined again.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A webhook posting under a different name was grouped under the name above it.",
      },
    ],
  },
  {
    version: "1.11.18",
    date: "2026-09-15",
    line: "A webhook's avatar saves when you pick one, instead of the settings saying it was updated when nothing changed.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "Picking an avatar for a webhook said Avatar updated and never saved it. It saves now, and the message only shows once it has.",
      },
    ],
  },
  {
    version: "1.11.17",
    date: "2026-09-15",
    line: "Picking a picture for a group no longer changes your own avatar to it.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Choosing a picture for a group also made it your avatar on that server. The group gets the picture now and your avatar stays as it was. On a server that has not updated yet, Gryt says the server needs an update instead.",
      },
    ],
  },
  {
    version: "1.11.16",
    date: "2026-09-14",
    line: "If Gryt could not reach accounts when it started, it signs you back in once they answer again, without a restart.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The server built into the desktop app is updated to 1.10.8, so a file posted in a private channel or a direct message only opens for people who can see that conversation. Update if you host a server from the app.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Opening Gryt while accounts were down left you signed out until you restarted it. Gryt now tries again in the background and signs you back in once accounts answer, on the desktop app and in the browser.",
      },
    ],
  },
  {
    version: "1.11.15",
    date: "2026-09-14",
    line: "Videos in chat play in Gryt's own player, and Gryt tells you when it cannot reach accounts instead of only saying it is taking a while.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Videos in chat and in link previews play in Gryt's own player, with the file name, size and time on top and volume that follows your chat media setting.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "If a video's link has gone stale, the player picks up a fresh one and carries on from the same spot instead of showing an error.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Opening Gryt while accounts were down only said it was taking longer than it should. It now says it cannot reach Gryt accounts, or that you are offline, and a banner stays up until accounts answer again.",
      },
    ],
  },
  {
    version: "1.11.14",
    date: "2026-09-14",
    line: "Videos in chat wait for you to press play, the members list drops its grey boxes, and Check for updates stops calling being up to date an error.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Videos in chat and in link previews show their thumbnail and a play button. Nothing downloads until you press it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A playing video no longer starts loading again when Gryt renews its sign-in token in the background.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Names in the members list sit straight on the sidebar. A row turns grey only when you hover it or focus it with the keyboard.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "On the beta channel, Check for updates said there were no published versions when you were already on the newest one. It says Gryt is up to date now.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Each server renews its token on its own schedule, instead of every server renewing at the same moment every four minutes.",
      },
    ],
  },
  {
    version: "1.11.13",
    date: "2026-09-14",
    line: "If the sound for a screen share stops being captured partway through, Gryt drops the audio track, so the people watching are not left with a silent one.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "When the sound for a screen share stopped being captured, the people watching kept getting a silent audio track. Gryt drops that track now.",
      },
    ],
  },
  {
    version: "1.11.12",
    date: "2026-09-14",
    line: "What's new now covers every release since the version you last used, screen sharing on macOS sends its sound, and Show me around starts the tour.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "What's new lists every release since the version you last used, newest first. Before, it only showed the version you were on.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Sharing your screen on macOS sent no sound, even with something playing. It does now, and if the sound cannot be captured, Gryt tells you.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Show me around on the welcome screen did nothing. It starts the tour now.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "The addresses in the advanced latency panel stay hidden until you choose to show them.",
      },
    ],
  },
  {
    version: "1.11.11",
    date: "2026-09-14",
    line: "Direct messages keep the newest conversation at the top and show each server's own icon. Hovering a server or your voice tile no longer shows an address.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A conversation moves to the top of the list whenever a new message arrives. Before, only its first message did that.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Each conversation shows its server's own icon instead of a generic planet.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "An empty conversation you had open drops out of the list when you open another one.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Hovering a server in the sidebar, or the latency on your own voice tile, no longer shows the server's address.",
      },
    ],
  },
  {
    version: "1.11.10",
    date: "2026-09-14",
    line: "Link previews and X posts that fail to load try again instead of disappearing.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A link preview that ran into the server's limit stayed hidden until you restarted Gryt. It now waits and then loads.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A link preview or an X post that failed because of a hiccup on the server's side disappeared. It now tries again a couple of times first.",
      },
    ],
  },
  {
    version: "1.11.9",
    date: "2026-09-10",
    line: "The messages button now takes you back to where you were, so you can check your direct messages and come straight back.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Clicking the messages button while you are in your direct messages takes you back to the server and channel you came from.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "If you opened a conversation with no messages in it, going back to your direct messages later showed it again, even though it was gone from the list. Your most recent conversation opens instead.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "The Servers on your network button did nothing while your direct messages were open.",
      },
    ],
  },
  {
    version: "1.11.8",
    date: "2026-09-10",
    line: "Direct messages and servers each keep to their own view now, and opening direct messages takes you straight to your latest conversation.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "Direct messages no longer show a server's channel, and a server no longer shows your direct messages. On 1.11.7 one could turn up in the other's place, so a conversation looked like it belonged to a server.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Opening direct messages opens your most recent conversation, instead of an empty view.",
      },
    ],
  },
  {
    version: "1.11.7",
    date: "2026-09-10",
    line: "Direct messages work like a place of their own now, and Gryt opens back up on the page you left it on.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Direct messages are a place you go, like a server. The button beside the servers opens them, and picking a server takes you back.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Clicking somebody in the member list takes you to your conversation with them in direct messages.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A conversation nobody has written in only shows in the list while you are looking at it. Click somebody else, or go anywhere else, and it drops out until one of you writes.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Gryt remembers where you were. Moving between a server and your direct messages puts you back where you left each one.",
      },
      {
        kind: "new",
        area: "settings",
        text: "Gryt opens on the page you closed it on, instead of the top server in the list.",
      },
    ],
  },
  {
    version: "1.11.6",
    date: "2026-09-10",
    line: "The note you are reading this in scrolls now, and closes when you click away. A direct message marks one badge instead of two, and on a phone the direct messages redesign finally arrives.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "This note scrolls when it is longer than your screen. It used to grow past the top and the bottom of the window, taking the greeting and the Done button with it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Clicking outside this note closes it, and you can open it again from Settings under About.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "A direct message marks one badge instead of two. It counted on the direct messages button and on the server icon it arrived at, so reading it changed both.",
      },
      {
        kind: "changed",
        area: "phone",
        text: "On a phone, tapping somebody in the member list opens your conversation with them, and direct messages have their own space reached from the channels panel. The desktop got this last release and the phone did not.",
      },
    ],
  },
  {
    version: "1.11.5",
    date: "2026-09-09",
    line: "Direct messages have a space of their own, reached from a button above the servers. Gryt always says when you are in a voice call, and it stops retrying a server that is never going to answer.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Direct messages have a space of their own, on a button above the servers. It holds every conversation you have, across every server you are on, and unread ones count on that button.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "Clicking somebody in the member list opens your conversation with them. Direct messages are no longer a category in the channel list, and one you have not read shows on that person's row.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "The app always says when you are in a voice call. A call could get stuck reading as still connecting, and while that lasted the microphone mark on the server and the controls above your picture were both hidden. The call was up and your microphone was open the whole time.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "The microphone mark on a server says whether sound is leaving your machine, and appears for a call that is still connecting rather than only one that is up.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Gryt gives up on a server that is not answering after about two minutes and says it is unreachable, with a button to try again. It used to retry for as long as the app was open.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The notice that Gryt is reconnecting to a server can be dismissed, and goes on its own after six seconds.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "Menus open where they should when the interface is scaled. The desktop app scales with Chromium's own zoom now rather than with CSS.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A server you create keeps the name you gave it.",
      },
      {
        kind: "security",
        area: "chat",
        text: "Gryt warns you before a second device breaks encryption with the people you talk to, and offers to carry your message key across instead.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A message with a link no longer loads the preview until you ask for it. Reading a channel used to fetch pages from whatever sites had been linked in it.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A direct conversation with nothing in it no longer says the server can read it, directly under a banner saying it cannot.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A message arriving in a direct conversation no longer makes it jump, or turns the messages already on screen back into unreadable text.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Gryt says when the other person's app is sending in the clear.",
      },
      {
        kind: "changed",
        area: "notifications",
        text: "A channel with something unread is visible in the sidebar, on a colour of its own rather than the red Gryt uses for deleting things.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "Gryt stops announcing the servers on your network as new every time it starts. Which ones this machine has already looked at is remembered on the device now, rather than against whoever was signed in at the moment you looked.",
      },
    ],
  },
  {
    version: "1.11.4",
    date: "2026-09-09",
    line: "Gryt no longer pulls its window in front of a game to show you something, and the notice about what changed tries again when the first answer is empty.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "Gryt no longer puts its window above everything else when it has something to show you. An update notice while you were in a game pulled the app in front of it.",
      },
      {
        kind: "fixed",
        area: "settings",
        text: "The notice about what changed asks the site again when the first answer has nothing in it, and asks for a fresh copy rather than the one it already had. On 1.11.3 an app that updated before the site had rebuilt saw nothing.",
      },
    ],
  },
  {
    version: "1.11.3",
    date: "2026-09-09",
    line: "The login service going down no longer signs you out, because a refresh that cannot reach it now waits and tries again.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "The login service going down no longer signs you out. A refresh that cannot reach it waits and tries again, and only a token the service has actually turned down ends your session.",
      },
    ],
  },
  {
    version: "1.11.2",
    date: "2026-09-09",
    line: "The notice about what changed now appears, instead of reading your settings too early and deciding every time that you were a new install.",
    changes: [
      {
        kind: "fixed",
        area: "settings",
        text: "The notice about what changed now appears. It had been reading your settings before they had loaded, so every launch decided you were a new install and said nothing.",
      },
    ],
  },
  {
    version: "1.11.1",
    date: "2026-09-09",
    line: "Nothing changed in the app. We bumped the version to test the notice you are reading this in.",
  },
  {
    version: "1.11.0",
    date: "2026-09-09",
    line: "Gryt says what changed the first time you open a new version. Voice no longer sends your microphone twice when a connection rebuilds, and messages in a thread sit in from the panel edge. Links are underlined wherever they appear.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "Gryt says what changed the first time you open a new version, sorted into what is new, what is fixed and anything about security.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "Voice no longer sends your microphone twice when a connection rebuilds.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Messages in a thread sit in from the panel edge instead of against it.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "Links are underlined wherever they appear, rather than only under the pointer.",
      },
    ],
    post: "gryt-tells-you-what-changed",
  },
  {
    version: "1.10.3",
    date: "2026-09-08",
    line: "Joining voice waits for a slow microphone instead of giving up after six seconds and telling you it is unavailable. A role on the hover card shows its name rather than its id, and the role everybody starts with no longer takes a pill of its own.",
    changes: [
      {
        kind: "fixed",
        text: "Joining voice waits for a slow microphone instead of giving up after six seconds and telling you it is unavailable.",
      },
      {
        kind: "fixed",
        text: "A role on the hover card shows its name rather than its id, and the role everybody starts with no longer takes a pill of its own.",
      },
    ],
  },
  {
    version: "1.10.2",
    date: "2026-09-08",
    line: "A message Gryt cannot encrypt is no longer sent in the clear. Gryt asks before reading your process list now, and on a tiling window manager it draws no titlebar at all.",
    changes: [
      {
        kind: "security",
        text: "A message Gryt cannot encrypt is no longer sent in the clear.",
      },
      { kind: "security", text: "Gryt asks before reading your process list now." },
      {
        kind: "fixed",
        text: "On a tiling window manager it draws no titlebar at all.",
      },
    ],
  },
  {
    version: "1.10.1",
    date: "2026-09-08",
    line: "Reply and edit inside a thread, scroll back through a long one, and see what it has unread without opening it. Mark a channel, a folder or a whole server as read, and install on an Intel Mac or from an RPM.",
    changes: [
      {
        kind: "new",
        text: "Reply and edit inside a thread, scroll back through a long one, and see what it has unread without opening it.",
      },
      { kind: "new", text: "Mark a channel, a folder or a whole server as read." },
      { kind: "new", text: "Install on an Intel Mac or from an RPM." },
    ],
  },
  {
    version: "1.10.0-beta.1",
    date: "2026-09-08",
    channel: "beta",
    line: "The first build with mark-as-read, the Intel Mac download and the RPM in it.",
    changes: [
      { kind: "new", text: "Mark a channel, a folder or a whole server as read." },
      { kind: "new", text: "Install on an Intel Mac or from an RPM." },
    ],
  },
  {
    version: "1.9.24",
    date: "2026-09-07",
    line: "Servers can run plugins, and you can see what a server runs before you join.",
  },
  {
    version: "1.9.22-beta.1",
    date: "2026-09-07",
    channel: "beta",
    line: "Packaging only. Nothing changed in the app.",
  },
  {
    version: "1.9.21",
    date: "2026-09-06",
    line: "Your most-used reactions sit on the hover bar, and names in chat are coloured by role the way the member list already was.",
  },
  {
    version: "1.9.20",
    date: "2026-09-06",
    line: "Signing in through a browser comes back to the app on the Linux AppImage. It had nowhere to return to.",
  },
  {
    version: "1.9.19",
    date: "2026-09-05",
    line: "A sidebar folder reads as a heading instead of looking like another channel.",
  },
  {
    version: "1.9.18",
    date: "2026-09-05",
    line: "Folders in the sidebar, with channels you drag into them. Muting somebody now stops them typing as well as talking.",
  },
  {
    version: "1.9.17",
    date: "2026-09-05",
    line: "Styling the release before this one dropped is back, and switching identity says what happens to the old one first.",
  },
  {
    version: "1.9.16",
    date: "2026-09-04",
    line: "Packaging only. Nothing changed in the app.",
  },
  {
    version: "1.9.15",
    date: "2026-09-04",
    line: "22MB of unused WASM out of the download, and the owner can give the owner role a colour.",
  },
  {
    version: "1.9.14",
    date: "2026-09-04",
    line: "An invite code can carry a role, so somebody arrives already holding it.",
  },
  {
    version: "1.9.12",
    date: "2026-09-03",
    line: "Packaging only. Nothing changed in the app.",
  },
  {
    version: "1.9.11",
    date: "2026-09-03",
    line: "A voice room you cannot enter looks like one, and the reports list stops spinning when the answer is never coming.",
  },
  {
    version: "1.9.10",
    date: "2026-09-03",
    line: "Mentions are kept on the server, so they follow you between devices. A member can hold more than one role.",
  },
  {
    version: "1.9.9",
    date: "2026-09-03",
    line: "A channel badges you when you are named in it, and roles are ordered by dragging rather than by typing a number.",
  },
  {
    version: "1.9.8",
    date: "2026-09-02",
    line: "The owl you designed on one server can be the one you have on all of them.",
  },
  {
    version: "1.9.7",
    date: "2026-09-02",
    line: "An avatar copied from one server to another is re-encoded rather than passed along as it was.",
  },
  {
    version: "1.9.6",
    date: "2026-09-02",
    line: "One server's owl can be your owl everywhere, and the Windows tiles, signing check and updater work.",
  },
  {
    version: "1.9.5",
    date: "2026-09-02",
    line: "The member list groups by role and colours names by it. The Windows binaries are signed.",
  },
  {
    version: "1.9.2",
    date: "2026-09-02",
    line: "You can report a person from the member list, not only a message.",
  },
  {
    version: "1.9.1",
    date: "2026-09-02",
    line: "You can block somebody, and a voice token that does not grant speak is refused the microphone rather than muted after the fact.",
  },
  {
    version: "1.9.0",
    date: "2026-09-01",
    line: "Your messages can follow you to a second device, and denying a permission on a channel finally does something.",
  },
  {
    version: "1.7.3",
    date: "2026-08-31",
    line: "A channel you cannot see stops lighting up, and the direct-message key warning stops crying wolf.",
  },
  {
    version: "1.7.2",
    date: "2026-08-31",
    line: "Direct messages and their attachments are encrypted before they leave, so a server stores what it cannot read.",
  },
  {
    version: "1.6.52",
    date: "2026-08-29",
    line: "Voice stops announcing a failure it is still recovering from, and Gryt behind a proxy works again.",
  },
  {
    version: "1.6.51",
    date: "2026-08-27",
    line: "The update you were told about downloads itself, and voice comes back properly after a reconnect.",
  },
  {
    version: "1.6.43",
    date: "2026-08-26",
    line: "Push to talk works again, and a screen share sends only the audio you meant to send.",
  },
  {
    version: "1.6.42",
    date: "2026-08-25",
    line: "A voice tile takes its colour from the owl on it rather than from a picture of one.",
  },
  {
    version: "1.6.41",
    date: "2026-08-25",
    line: "Gryt learns a server's scheme once instead of guessing it every time.",
  },
  {
    version: "1.6.40",
    date: "2026-08-25",
    line: "The UI scale reaches dialogs, menus and tooltips, which it had been leaving behind.",
  },
  {
    version: "1.6.39",
    date: "2026-08-25",
    line: "The new Gryt mark, and an owl you can save to a file.",
  },
  {
    version: "1.6.38",
    date: "2026-08-25",
    line: "The owl somebody designed is drawn as itself rather than as a picture of one.",
  },
  {
    version: "1.6.37",
    date: "2026-08-25",
    line: "You choose what kind of avatar you want, and design the owl when that is the one.",
  },
  {
    version: "1.6.36",
    date: "2026-08-24",
    line: "People are drawn as owls, and the renderer stops throttling itself while a call is running.",
  },
  {
    version: "1.6.34",
    date: "2026-08-23",
    line: "A screen share can send audio from the applications you pick, and a hotkey can be a mouse button.",
  },
  {
    version: "1.6.33",
    date: "2026-08-23",
    line: "A wrong clock on your machine stops making a server unjoinable, and says that is what happened.",
  },
  {
    version: "1.6.32",
    date: "2026-08-23",
    line: "The confirmation after sending a report waits to be dismissed instead of vanishing.",
  },
  {
    version: "1.6.31",
    date: "2026-08-22",
    line: "A report sends your log only when you ask it to, and shows you what it is sending.",
  },
  {
    version: "1.6.30",
    date: "2026-08-22",
    line: "The report form matches the one on the phone.",
  },
  {
    version: "1.6.29",
    date: "2026-08-22",
    line: "Give feedback and Report a bug open the form. They had been doing nothing.",
  },
  {
    version: "1.6.28",
    date: "2026-08-22",
    line: "A session that has expired says so instead of loading forever.",
  },
  {
    version: "1.6.27",
    date: "2026-08-22",
    line: "A video tile that failed says so instead of connecting forever.",
  },
  {
    version: "1.6.26",
    date: "2026-08-22",
    line: "Clicking a stream focuses it without taking over the app, and the camera preview shows the resolution actually being sent.",
  },
  {
    version: "1.6.25",
    date: "2026-08-21",
    line: "A Doctor that places a real call and tells you which hop is broken.",
  },
  {
    version: "1.6.24",
    date: "2026-08-21",
    line: "Packaging only. Nothing changed in the app.",
  },
  {
    version: "1.6.23",
    date: "2026-08-21",
    line: "A Bots tab, a BOT tag nobody can fake, and a switch for whether bots may knock.",
  },
  {
    version: "1.6.22",
    date: "2026-08-21",
    line: "Roles and permissions, with an editor. Voice moved to one UDP port for media instead of a range.",
  },
  {
    version: "1.6.19",
    date: "2026-08-18",
    line: "Channel rows have room to scale into.",
  },
  {
    version: "1.6.18",
    date: "2026-08-17",
    line: "Popups draw above dialogs, and the camera stops on every way out of a call.",
  },
  {
    version: "1.6.17",
    date: "2026-08-17",
    line: "A server you have asked to join is kept while you wait for the answer.",
  },
  {
    version: "1.6.14",
    date: "2026-08-16",
    line: "The uninstaller 1.5.10 shipped broken is fixed.",
  },
  {
    version: "1.6.10",
    date: "2026-08-15",
    line: "The themed titlebar and identity settings work again.",
  },
  {
    version: "1.6.9",
    date: "2026-08-14",
    line: "The empty channel state is redrawn, and older desktop updaters can cross to the new one.",
  },
  {
    version: "1.6.7",
    date: "2026-08-14",
    line: "The desktop update handoff does the same thing every time.",
  },
  {
    version: "1.6.5",
    date: "2026-08-14",
    line: "Gryt says which clock is wrong and links to how to fix it, and stops guessing https from the shape of an address.",
  },
  {
    version: "1.5.10",
    date: "2026-08-13",
    line: "Gryt can wear a theme you paste in, and leaving a server actually forgets it.",
  },
  {
    version: "1.5.8",
    date: "2026-08-13",
    line: "Fixes for what a right-click, a look and a message turned up.",
  },
  {
    version: "1.5.7",
    date: "2026-08-13",
    line: "Import a theme from a link, and the library's own presets are offered as built-in ones.",
  },
  {
    version: "1.5.6",
    date: "2026-08-13",
    line: "Leaving a server forgets it.",
  },
  {
    version: "1.5.5",
    date: "2026-08-13",
    line: "More than one server from inside the app, a reworked way of adding one, and discovery with a home of its own.",
  },
  {
    version: "1.3.1",
    date: "2026-08-05",
    line: "The volume sliders stop lying about what they do, and the noise gate keeps working when you look away.",
  },
  {
    version: "1.2.12",
    date: "2026-05-28",
    line: "The app can run a server itself, and reaches it on your own machine.",
  },
  {
    version: "1.1.24",
    date: "2026-03-10",
    line: "Screen sharing connects, and hardware screen capture works.",
  },
  {
    version: "1.1.20",
    date: "2026-03-09",
    line: "Camera settings gain a frame rate and a codec to pick.",
  },
  {
    version: "1.1.17",
    date: "2026-03-09",
    line: "Nothing you can see. An import order fix.",
  },
  {
    version: "1.1.16",
    date: "2026-03-09",
    line: "Gryt finds servers running on your own network.",
  },
  {
    version: "1.1.15",
    date: "2026-03-09",
    line: "A server says when there is an update to take.",
  },
  {
    version: "1.1.14",
    date: "2026-03-09",
    line: "Addons can be managed, and the tray icon shows up on macOS.",
  },
  {
    version: "1.1.12",
    date: "2026-03-08",
    line: "The microphone and camera work on macOS, and server settings are checked before they save.",
  },
  {
    version: "1.1.11",
    date: "2026-03-08",
    line: "You can cancel a sign-in part way through, and the noise gate has a release control.",
  },
  {
    version: "1.1.9",
    date: "2026-03-05",
    line: "The sign-in button stops taking a second press while it is already working.",
  },
  {
    version: "1.1.8",
    date: "2026-03-03",
    line: "Native screen capture, and webhooks in a server's settings.",
  },
  {
    version: "1.1.7",
    date: "2026-03-03",
    line: "A stream cleans itself up when the call ends.",
  },
  {
    version: "1.1.5",
    date: "2026-03-03",
    line: "A Support tab in settings, and the typing indicator stops getting stuck.",
  },
  {
    version: "1.1.4",
    date: "2026-03-02",
    line: "Voice recovers on its own, and always-on-top knows which window it means.",
  },
  {
    version: "1.1.1",
    date: "2026-03-02",
    line: "Screen sharing stops leaving a track behind when it ends.",
  },
  {
    version: "1.1.0",
    date: "2026-03-02",
    line: "Audio capture reports what it is doing, and the splash screen behaves in development.",
  },
  {
    version: "1.0.138",
    date: "2026-03-01",
    line: "The loopback test in audio settings works, and the sidebar responds properly.",
  },
  {
    version: "1.0.137",
    date: "2026-03-01",
    line: "The oldest release still published. There is no earlier tag to compare it against, so this is what it is rather than what it changed.",
  },
];

/**
 * The server: what somebody runs to host a Gryt server.
 *
 * The app's version and the server's are unrelated — the app you install ships
 * with a server embedded, and a server you join was released on its own clock.
 * So a reader here is usually somebody deciding whether to pull a new image.
 */
export const server: ReleaseLine[] = [
  {
    version: "1.13.10",
    date: "2026-12-23",
    line: "Lines like \"Al changed the theme\" show up right away when you open the chat. Upgrading needs no config changes.",
    changes: [
      { kind: "fixed", area: "chat", text: "If you opened a chat just after someone joined, was added or changed the theme, the line saying so could be missing for a while." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.9",
    date: "2026-12-22",
    line: "DMs can have their own theme, and a voice channel's chat follows its Text in voice setting. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "chat", text: "The server stores a theme for each DM, so both people see it. Setting one needs app 1.16.10." },
      { kind: "fixed", area: "voice", text: "With Text in voice off, a voice channel's chat is closed for reading and writing. With it on, you have to be in the call to write there." },
      { kind: "fixed", area: "voice", text: "Leaving a voice channel always works, even right after joining and leaving many times." },
      { kind: "fixed", area: "chat", text: "Uploaded files keep letters like å and ø in their names." },
      { kind: "fixed", area: "chat", text: "The profanity filter also runs when you edit a message." },
      { kind: "fixed", area: "chat", text: "Search results and their total leave out people you've blocked." },
      { kind: "fixed", area: "servers", text: "An invite typed with other capital letters gives you the invite's role." },
      { kind: "fixed", area: "servers", text: "Pending reports stay on the list until someone handles them, even with more than 100 newer ones." },
      { kind: "fixed", area: "servers", text: "If replacing an emoji fails, the old picture stays." },
      { kind: "fixed", area: "servers", text: "Changing only a bot's rank keeps its permissions." },
      { kind: "fixed", area: "self-hosting", text: "SERVER_DISCOVERABLE=false also works on a server that already has a database." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.8",
    date: "2026-12-21",
    line: "Webhooks, bots and channel rules follow your rank and the channels you can see, and files with an emoji in the name download fine. Upgrading needs no config changes.",
    changes: [
      { kind: "fixed", area: "servers", text: "Reading, changing or deleting a webhook needs you to see its channel, and creating or moving one needs Send messages there." },
      { kind: "fixed", area: "servers", text: "A wrong webhook token doesn't count against the webhook's rate limit anymore. Webhook requests are limited to 120 a minute per address." },
      { kind: "fixed", area: "servers", text: "Changing or removing a bot, and replacing a member's identity, needs a rank above theirs." },
      { kind: "fixed", area: "servers", text: "Editing channel or folder rules can't touch a role at or above yours, or allow a permission you don't have." },
      { kind: "changed", area: "servers", text: "With bot joins set to request, up to 50 bots can wait for approval. A new one is turned away after that." },
      { kind: "fixed", area: "servers", text: "Fetching the member list leaves out voice channels you can't see, the same as the live list." },
      { kind: "fixed", area: "chat", text: "Files with an emoji or a line break in the name download, and names outside ASCII keep their letters." },
      { kind: "fixed", area: "chat", text: "New forum topics go through the profanity filter, and the filter leaves mentions, roles and channel links alone." },
      { kind: "fixed", area: "self-hosting", text: "Metrics labels for unmatched routes no longer include the request path." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.7",
    date: "2026-12-19",
    line: "Pasting an emoji.gg creator link brings in all of their emoji again, not just the first page. Upgrading needs no config changes.",
    changes: [
      { kind: "fixed", area: "chat", text: "Importing from an emoji.gg creator link lists every emoji they've uploaded. It had stopped after the first 24." },
      { kind: "fixed", area: "servers", text: "Deleting a role only moves its members to a role ranked below yours." },
      { kind: "fixed", area: "servers", text: "A channel can't take an id that belongs to a direct message, and search keeps the two apart." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.6",
    date: "2026-12-15",
    line: "Emoji from other servers, bridged Discord pictures and game icons load through your own server, so nobody else learns your address. Upgrading needs no config changes.",
    sponsor: "Tom Gullberg",
    changes: [
      { kind: "changed", area: "chat", text: "Emoji from other servers load through your server. The server they came from no longer sees who is reading." },
      { kind: "changed", area: "servers", text: "Discord pictures in bridged channels and game icons on member cards load through your server, not from Discord or a public CDN." },
      { kind: "fixed", area: "chat", text: "A file the server couldn't make a preview of is offered as a download instead of failing." },
      { kind: "changed", area: "chat", text: "Direct message keys are checked against the member they claim to belong to before the server stores them." },
      { kind: "fixed", area: "voice", text: "A member only shows as connected to voice when someone in the same call reports seeing them." },
      { kind: "fixed", area: "servers", text: "Server settings only take a server icon made by the icon upload or the Discord bridge." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.6-beta.1",
    date: "2026-12-14",
    channel: "beta",
    line: "Beta: emoji from other servers, bridged Discord pictures and game icons now load through your own server, so nobody else learns your address.",
    sponsor: "Tom Gullberg",
    changes: [
      { kind: "changed", area: "chat", text: "Emoji from other servers load through your server. The server they came from no longer sees who is reading." },
      { kind: "changed", area: "servers", text: "Discord pictures in bridged channels and game icons on member cards load through your server, not from Discord or a public CDN." },
      { kind: "fixed", area: "chat", text: "A file the server couldn't make a preview of is offered as a download instead of failing." },
      { kind: "changed", area: "chat", text: "Direct message keys are checked against the member they claim to belong to before the server stores them." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.5",
    date: "2026-12-11",
    line: "Calls keep going when the voice server restarts, voice is steadier, and you can choose which roles use emojis from other servers. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "servers", text: "A new role permission, Use emojis from other servers. Every role that can post gets it when you upgrade, so nothing changes until you take it away." },
      { kind: "fixed", area: "voice", text: "Calls keep going when the voice server restarts. Everyone used to be dropped from voice and had to join again." },
      { kind: "changed", area: "voice", text: "Video and screen shares follow each member's permissions and deafen, and calls are steadier. This comes with voice server 1.1.2." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade. The bundles carry voice server 1.1.2." },
    ],
  },
  {
    version: "1.13.5-beta.1",
    date: "2026-12-05",
    channel: "beta",
    line: "Beta: you can choose which roles get to use emojis from other servers. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "servers", text: "A new role permission, Use emojis from other servers. Every role that can post gets it when you upgrade, so nothing changes until you take it away." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.4",
    date: "2026-12-03",
    line: "Calls keep ringing until someone answers, and linking a new device to lots of DMs works. Upgrading needs no config changes.",
    changes: [
      { kind: "fixed", area: "voice", text: "The person you call keeps ringing until they answer. It used to stop about a second after the call started." },
      { kind: "fixed", area: "chat", text: "Linking a new device adds it to all your DMs at once. The rate limits used to refuse it after about eight." },
      { kind: "fixed", area: "servers", text: "Someone held back by a rate limit gets back in once they've waited, instead of being refused again every try." },
      { kind: "security", area: "servers", text: "Identity certificates are checked more strictly when someone joins." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade." },
    ],
  },
  {
    version: "1.13.3",
    date: "2026-11-30",
    line: "Channels can carry a poster and a colour, and the Discord bridge's voice is steadier. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "chat", text: "The server stores a poster and a colour for each channel. It needs app 1.16.6 to set and show them." },
      { kind: "fixed", area: "voice", text: "Voice from a linked Discord channel comes through in smaller packets, and a packet the bridge can't decode is dropped instead of stopping the bridge." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade. The bundles carry Media Worker 1.6.1." },
    ],
  },
  {
    version: "1.13.2",
    date: "2026-11-24",
    line: "Phone notifications for direct messages can show the message's first line. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "notifications", text: "The server passes on a direct message's first line to the other person's phone, so the notification can show it. The sender's app seals it to that phone, and the server can't read it. It needs app 1.16.3, in beta now, on the sending side and the newest Gryt on the phone." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade. The database only gains three columns." },
    ],
  },
  {
    version: "1.13.1",
    date: "2026-11-24",
    line: "A direct message nobody could write in any more can start over. Upgrading needs no config changes.",
    changes: [
      { kind: "fixed", area: "chat", text: "When every device that was in a direct message had been removed, nobody could add a new one, so the DM was stuck for good. The server now lets the app start it over, including DMs from before mid-November. It needs app 1.16.2." },
    ],
  },
  {
    version: "1.13.0",
    date: "2026-11-23",
    line: "The server can copy a Discord server over and keep both sides in step, owners can see what takes space and delete files, and chat videos keep their quality. Upgrading needs no config changes.",
    changes: [
      { kind: "new", area: "servers", text: "A Discord bridge. Link a Discord app and the server copies its channels, history, threads, roles and emoji, then keeps both sides in step: messages, edits, deletes, pins and reactions go both ways. People in a linked Discord voice channel and a Gryt voice channel can hear each other, which needs voice server 1.1.0. One Discord app links to one Gryt server." },
      { kind: "new", area: "servers", text: "Owners choose which channels and people sync. Members connect their own Discord account with /link on the bot, and /forget-me takes it back." },
      { kind: "new", area: "servers", text: "Owners can see what takes space: the biggest channels and files, and every file posted. They can delete one or many, or free up space in one go. The owner also sees how many messages the channels hold." },
      { kind: "changed", area: "chat", text: "Videos posted in chat aren't shrunk to 720p any more. A video everyone's devices can play is kept as sent, and others are converted at full size. Owners can pick 1080p at 60 fps or 720p at 30 fps instead. It needs Media Worker 1.6.0." },
      { kind: "new", area: "chat", text: "Emoji import takes a Twitch channel and brings in its BetterTTV emotes." },
      { kind: "fixed", area: "chat", text: "Deleting a channel deletes its messages, threads and read markers too. Before, they stayed behind, and the old messages came back if every channel was deleted." },
      { kind: "fixed", area: "notifications", text: "A new device asking to open your messages stays waiting for ten minutes, and tapping its notification on the phone opens the request instead of your DMs." },
      { kind: "new", area: "self-hosting", text: "A host can export a whole server (database, identity key and uploads) to one file and import it into an empty data folder, to move it or bring one in." },
      { kind: "changed", area: "self-hosting", text: "Nothing to change when you upgrade. The database only gains new tables and columns, nothing is removed, and no new setting is required." },
    ],
  },
  {
    version: "1.13.0-beta.8",
    date: "2026-11-19",
    channel: "beta",
    line: "Beta: a Gryt Cloud server starts with the picture its owner picked.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A Gryt Cloud server starts with the picture picked at checkout, so it isn't the generated one on day one. You can still change it in Server settings.",
      },
    ],
  },
  {
    version: "1.13.0-beta.7",
    date: "2026-11-19",
    channel: "beta",
    line: "Beta: Gryt Cloud servers start with the name their owner picked, and the owner sees how many messages the server holds.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A Gryt Cloud server starts with the name picked at checkout instead of \"Unknown Server\". You can still rename it in Server settings.",
      },
      {
        kind: "new",
        area: "servers",
        text: "The new Server settings Overview shows the owner how many messages the server's channels hold. Direct messages aren't counted.",
      },
      {
        kind: "new",
        area: "servers",
        text: "When a Gryt Cloud plan lapses, the server knows when it turns read-only, pauses and is deleted, so the app can show members those dates.",
      },
    ],
  },
  {
    version: "1.13.0-beta.3",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: videos posted in chat keep their quality, and a new device's request to open your messages waits for you.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Videos posted in chat aren't shrunk to 720p any more. By default a video everyone's devices can play is kept as sent, and others are converted at full size. Owners can pick 1080p at 60 fps or 720p at 30 fps instead. It needs Media Worker 1.6.0-beta.1.",
      },
      {
        kind: "fixed",
        area: "notifications",
        text: "A new device asking to open your messages stays waiting for ten minutes, and tapping its notification on the phone opens the request instead of your DMs.",
      },
    ],
  },
  {
    version: "1.13.0-beta.2",
    date: "2026-11-17",
    channel: "beta",
    line: "Beta: choose what the Discord bridge syncs, and keep each Discord app to one Gryt server.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The Discord bridge syncs only the channels you pick, can pick up new Discord channels by itself, and can be switched off per person.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "A Discord app can be bridged to one Gryt server at a time. Unlinking it frees it for another.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Messages the bridge posts in Discord show the sender's Gryt picture.",
      },
    ],
  },
  {
    version: "1.12.18",
    date: "2026-11-17",
    line: "The per-server key handover and reset are gone, and banners keep their shape.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A device that proves your account key moves a server to it. The per-server handover asks and the 30-day per-server reset are gone, since approving and resetting now happen once for your account.",
      },
      {
        kind: "changed",
        area: "settings",
        text: "A banner keeps its shape. It's fitted inside 960×1260 instead of being cut to 960×492.",
      },
    ],
  },
  {
    version: "1.12.17",
    date: "2026-11-16",
    line: "A device waiting to be added to a DM is added as soon as someone in it opens Gryt.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "When a device asks to be added to a DM, the server keeps the ask and hands it to the next app in that DM that connects, so it no longer waits for the device to ask again.",
      },
    ],
  },
  {
    version: "1.12.16",
    date: "2026-11-16",
    line: "A server moves your DM key to your account's key by itself, with no old device asked to hand it over.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "A device that proves it has your account's key takes over your DM key on a server. If that changes your key there, your contacts compare codes with you once.",
      },
      {
        kind: "new",
        area: "chat",
        text: "A device that's missing some DM history can ask your other devices for it, not only the other person.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "When a new device asks to be approved, all your other devices hear about it, and the ask names the one that can approve it.",
      },
    ],
  },
  {
    version: "1.12.14",
    date: "2026-11-14",
    line: "A device that can't open some DM messages can ask the other person for their copy.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The server passes \"send me your copy\" between the people in a DM while they're online. It keeps nothing, and the other person's app decides whether to offer it.",
      },
    ],
  },
  {
    version: "1.12.13",
    date: "2026-11-14",
    line: "Contacts can follow a key change your old device signed, without comparing codes.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "The server keeps the note your old key signed when it handed over to a new one, and passes it to your contacts' apps so they can check it themselves.",
      },
    ],
  },
  {
    version: "1.12.12",
    date: "2026-11-14",
    line: "Server owners can clear a member's DM key when none of their devices has it any more.",
    changes: [
      {
        kind: "new",
        area: "self-hosting",
        text: "admin-resetDmKey.js clears one member's DM key, so the next device of theirs that connects sets a new one. Their contacts see the key change, like after a new phone.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device waiting for its key to be approved gets its request back after a reload, with the device to approve it on.",
      },
    ],
  },
  {
    version: "1.12.11",
    date: "2026-11-14",
    line: "Pictures you paste or upload are ready several times faster.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Comes with media worker 1.5.2, which gets a pasted screenshot ready in a fraction of the time it used to take.",
      },
    ],
  },
  {
    version: "1.12.10",
    date: "2026-11-13",
    line: "Someone whose connection to the server drops mid-call keeps their name in the call.",
    changes: [
      {
        kind: "fixed",
        area: "voice",
        text: "If your connection to the server dropped while your call kept going, everyone else still heard you, but the server forgot who you were. The phone showed you as \"Someone\". You now stay in the call under your own name until the call itself ends.",
      },
    ],
  },
  {
    version: "1.12.9",
    date: "2026-11-09",
    line: "When you link a new device, your old messages come across through your own server, never through Gryt.",
    changes: [
      {
        kind: "new",
        area: "self-hosting",
        text: "A server now holds a linked device's message history while it moves across, locked so the server can't read it. It's kept for up to an hour, and each part is deleted once the new device has it. Before, that history went through Gryt's own relay.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Server settings has a switch for it under Linking a new device. Turn it off and members' old messages stay on the device they link from, unless another of their servers carries them.",
      },
    ],
  },
  {
    version: "1.12.8",
    date: "2026-11-09",
    line: "Mentions show as names in forum previews and search, and a device asking for your DM key survives a server restart.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A mention in a forum topic's preview or a search result showed up as a string of code instead of the person's name. Now it shows @name.",
        thanks: "Thanks to Leo from the community server for finding it!",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A device asking for your DM key is kept in the server's database, so a restart doesn't lose the request. Saying no reaches only the device that asked.",
      },
    ],
  },
  {
    version: "1.12.7",
    date: "2026-11-03",
    line: "Owners can see voice diagnostics, thread replies reach the people in the thread, and a bot can ask for more.",
    changes: [
      {
        kind: "new",
        area: "self-hosting",
        text: "A new owner-only permission, See diagnostics, shows who's in each voice channel, whether they're muted, their latency and jitter, and the voice server's live numbers. Owners can give it to a bot, which is how gryt-mcp lets an AI help debug a server.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "SFU_METRICS_URL tells the server where the voice server's metrics are. Without it, the server looks on port 9091 of the host in SFU_WS_HOST, so a normal Docker setup needs no extra config.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "A reply in a thread wakes the phones of everyone who wrote in that thread, and nobody else.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A bot that's already in can ask for more permissions. It keeps what it has, and the new ones wait in Server settings \u2192 Bots until an admin answers.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "A server with EXTERNAL_HOST set tells its members that address, so the app can offer it when someone saved the server by its LAN address and is away from home.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A device asking for your DM key is remembered even when it goes offline. If none of your devices with the key has been on the server for 30 days, the new one takes over right away.",
      },
    ],
  },
  {
    version: "1.12.7-beta.1",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: thread replies reach the people in the thread, and a bot can ask for more.",
    changes: [
      {
        kind: "new",
        area: "notifications",
        text: "A reply in a thread wakes the phones of everyone who wrote in that thread, and nobody else, so starting a support thread doesn't ping the whole server.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A bot that's already in can ask for more permissions. It keeps what it has, and the new ones wait in Server settings → Bots until an admin answers.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Without SFU_METRICS_URL, the server looks for the voice server's numbers on port 9091 of the host in SFU_WS_HOST, so a normal Docker setup needs no extra config.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "A server with EXTERNAL_HOST set tells its members that address, so the app can offer it when someone saved the server by its LAN address and is away from home.",
      },
    ],
  },
  {
    version: "1.12.6-beta.1",
    date: "2026-11-03",
    channel: "beta",
    line: "Beta: owners can see who's in voice, their latency and the voice server's numbers, and let an AI read them.",
    changes: [
      {
        kind: "new",
        area: "self-hosting",
        text: "A new owner-only permission, See diagnostics, shows who's in each voice channel, whether they're muted, their latency and jitter, and the voice server's live numbers. Owners can give it to a bot, which is how gryt-mcp lets an AI help debug a server.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "SFU_METRICS_URL tells the server where the voice server's metrics are. The self-hosted bundle sets it for you.",
      },
    ],
  },
  {
    version: "1.12.5",
    date: "2026-11-02",
    line: "The server keeps running when mDNS can't send.",
    changes: [
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A failed mDNS send used to crash the server. Now it stays up.",
      },
    ],
  },
  {
    version: "1.12.4",
    date: "2026-11-01",
    line: "The friend list now includes each person's picture.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Friends and friend requests come with the person's picture, so the phone can show it for someone on another server.",
      },
    ],
  },
  {
    version: "1.12.3",
    date: "2026-11-01",
    line: "Join lines no longer count as unread.",
    changes: [
      {
        kind: "fixed",
        area: "self-hosting",
        text: "Since 1.12.2, a channel showed an unread badge for \"joined the server\" lines, including your own, even when nobody had written anything.",
      },
    ],
  },
  {
    version: "1.12.2",
    date: "2026-10-31",
    line: "The server remembers where you've read up to, new voice channels get their own chat, and the device and key rules the 1.15 app needs are in.",
    changes: [
      {
        kind: "new",
        area: "self-hosting",
        text: "The server remembers how far each person has read in a conversation, and counts unread in channels they haven't opened from when they joined.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "New voice channels get their own text chat by default, and a voice client can announce several shared windows, each with its name.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Threads say who replied last and which reply solved a topic.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Encrypted DMs take up to 100 devices per person. Devices not seen within the retention window expire, and a DM with nobody left in it starts over.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Only your current key can move a server to another key. Resetting a key with no device and no words takes 30 days, and a phone gets a push when a device asks to be approved.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Chat uploads go up to 300 a minute per person, so a big Discord import doesn't sit waiting on the limit.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Avatars are encoded at AVIF quality 75 instead of 50, and the encrypted preview in a push says which conversation and message it's for.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "The member list goes out again when someone's voice stream changes.",
      },
    ],
  },
  {
    version: "1.12.1",
    date: "2026-10-23",
    line: "Link previews refuse Brotli, so Node's October Brotli bug can't reach a server hosted from the desktop app.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "When it fetches a link preview, a picture or webhook media, the server only accepts gzip or deflate and refuses a Brotli body. Node's October security release fixed a way to run code through Brotli decompression, and a server hosted from the desktop app runs on Electron's Node, which doesn't have that fix yet.",
      },
    ],
  },
  {
    version: "1.12.0",
    date: "2026-10-23",
    line: "The October Node.js security fixes, plus search, friends-only direct messages and link preview pictures from your server.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The Docker image runs on Node.js 22.23.4, which fixes the ten issues in Node's October security release, one of them a way to run code on the server through Brotli decompression. Pull the new image and restart.",
      },
      {
        kind: "new",
        text: "The server can search the messages in every text channel you can read, with or without accents, so skal finds skål. It also searches file names, and narrows results by who sent them, the channel, the date, or whether they have a picture, a link or a file.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The first start after updating builds a search index over every message once, so a big server takes a little longer to come up that one time.",
      },
      {
        kind: "changed",
        text: "Who can start a direct message with you is Friends by default now, like calls. Until you have a friend on a server, anyone you've written to one-to-one there still counts. If you already picked something in Settings › Privacy, it stays.",
      },
      {
        kind: "new",
        text: "The server fetches a link preview's picture and the site's icon itself and hands them to the app, so the linked site only ever sees the server.",
      },
      {
        kind: "new",
        text: "Adding someone to a group posts a line everyone in it can see, naming who added whom.",
      },
      {
        kind: "changed",
        text: "A message can carry up to 50 files, up from 10. Each file still has its own size limit.",
      },
      {
        kind: "fixed",
        text: "A HEIC photo from an iPhone is refused with \"HEIC photos aren't supported yet. Send it as a JPEG or PNG.\" instead of being called corrupt.",
      },
      {
        kind: "fixed",
        text: "Coming back to the phone app could show \"You do not have permission to read this channel\" when you had it. The server now tells the app to try again a moment later.",
      },
    ],
  },
  {
    version: "1.12.0-beta.8",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: a message can carry 50 files, and an iPhone photo gets a clear answer.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A message can carry up to 50 files, up from 10. Each file still has its own size limit.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A HEIC photo from an iPhone is refused with \"HEIC photos aren't supported yet. Send it as a JPEG or PNG.\" instead of being called corrupt. The phone app now sends library photos as JPEG anyway.",
      },
      {
        kind: "fixed",
        area: "phone",
        text: "Coming back to the phone app could show \"You do not have permission to read this channel\" when you had it. The server now tells the app to try again a moment later, and the app does.",
      },
    ],
  },
  {
    version: "1.12.0-beta.7",
    date: "2026-10-21",
    channel: "beta",
    line: "Beta: link previews get their picture and icon from your server.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The server now fetches a link preview's picture and the site's icon itself and hands them to the app. The linked site only ever sees the server, so the app shows them without asking, and nobody can collect your IP address by posting a link to a site they run. Players like YouTube and Spotify still load from their own sites, behind Load link embeds automatically.",
      },
    ],
  },
  {
    version: "1.12.0-beta.4",
    date: "2026-10-19",
    channel: "beta",
    line: "Beta: only friends can start a direct message with you, unless you change it.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "Who can start a direct message with you is Friends by default now, like calls. Until you have a friend on a server, anyone you've written to one-to-one there still counts. If you already picked something in Settings › Privacy, it stays. An app from before this sends its own old default, so it lets anyone through until it updates.",
      },
      {
        kind: "new",
        area: "chat",
        text: "The server tells the app who'd take a new direct message or group add from you, so it can leave everybody else out of the list when you pick people.",
      },
    ],
  },
  {
    version: "1.12.0-beta.2",
    date: "2026-10-15",
    channel: "beta",
    line: "Beta: a group says who added whom.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Adding someone to a group posts a line everyone in it can see, naming who added whom.",
      },
    ],
  },
  {
    version: "1.12.0-beta.1",
    date: "2026-10-14",
    channel: "beta",
    line: "Beta: channel messages and file names can be searched.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "The server can search the messages in every text channel you can read, with or without accents, so skal finds skål. Direct messages and voice-channel text aren't searched.",
      },
      {
        kind: "new",
        area: "chat",
        text: "It also searches file names, and narrows results by who sent them, the channel, the date, or whether they have a picture, a link or a file.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "The first start after updating builds a search index over every message once, so a big server takes a little longer to come up that one time.",
      },
    ],
  },  {
    version: "1.11.2",
    date: "2026-10-14",
    line: "The last S3 leftovers are gone from how the server stores uploads.",
    changes: [
      {
        kind: "changed",
        area: "self-hosting",
        text: "Uploads, emoji and the server icon all use one folder under DATA_DIR, called gryt unless S3_BUCKET names it. A server that came over from S3 keeps its old bucket's name as the folder, so nothing moves.",
      },
    ],
  },
  {
    version: "1.11.2-beta.1",
    date: "2026-10-14",
    channel: "beta",
    line: "Beta: the last S3 leftovers are gone from how the server stores uploads.",
    changes: [
      {
        kind: "changed",
        area: "self-hosting",
        text: "Uploads, emoji and the server icon all use one folder under DATA_DIR, called gryt unless S3_BUCKET names it. A server that came over from S3 keeps its old bucket's name as the folder, so nothing moves.",
      },
    ],
  },
  {
    version: "1.11.1",
    date: "2026-10-13",
    line: "Older apps now show a poll's question and a line asking to update Gryt.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "On a desktop app from 1.11.19 to 1.13.26, or a phone build from before polls, a poll showed up as an empty message. Those apps now get the question and a line saying to update Gryt to see it and vote, and that includes polls that are already saved.",
      },
    ],
  },
  {
    version: "1.11.0",
    date: "2026-10-13",
    line: "Polls, and uploads kept on the server's own disk with no S3 or MinIO left.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Polls in channels: a question with up to ten options, one answer or several, anonymous or not, an end time, and optionally only some roles allowed to answer. Totals update live, and you can change or take back your vote.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Uploads are stored on disk under DATA_DIR and nowhere else. A server still set up for S3 or MinIO copies its bucket over on its first start, checks every file, and leaves the bucket as it was. If the copy fails, it doesn't start.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A server with no storage settings at all takes uploads on disk instead of refusing them, and a failed upload says what to tell whoever runs the server.",
      },
    ],
  },
  {
    version: "1.11.0-beta.1",
    date: "2026-10-13",
    channel: "beta",
    line: "Beta: polls, and uploads stored on the server's own disk with no S3 or MinIO left.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Polls in channels: a question with up to ten options, one answer or several, anonymous or not, an end time, and optionally only some roles allowed to answer. Totals update live, and you can change or take back your vote.",
      },
      {
        kind: "changed",
        area: "self-hosting",
        text: "Uploads are stored on disk under DATA_DIR and nowhere else. A server that was still set up for S3 or MinIO copies its bucket over on its first start, checks every file, and leaves the bucket as it was. If the copy fails, it doesn't start.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A server with no storage settings at all takes uploads on disk instead of refusing them, and a failed upload says what to tell whoever runs the server.",
      },
    ],
  },
  {
    version: "1.10.59",
    date: "2026-10-13",
    line: "A bot's messages show the BOT tag as soon as they arrive, not only after a reload.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "A bot's new messages, edits and forum posts arrived without the BOT tag next to its name. The tag only showed after a reload.",
      },
    ],
  },
  {
    version: "1.10.58",
    date: "2026-10-08",
    line: "Servers can wake phones, following each person's notification settings, and the notification shows who wrote and the first line without the push service seeing it.",
    post: "seven-weeks-of-gryt-on-a-phone",
    changes: [
      {
        kind: "new",
        area: "notifications",
        text: "If you turned on notifications for a server in the phone app, it wakes your phone the way the desktop would notify you: every message in channels at All messages, mentions in channels at Only mentions, and direct messages. @everyone and @here count unless you suppressed them. Nothing comes while you're active at a screen.",
      },
      {
        kind: "new",
        area: "notifications",
        text: "On iPhone, the notification shows who wrote, where, and the first line. The server locks that text with a key only your phone has, so the push service, Apple and Google can't read it. Encrypted direct messages still say New direct message, because the server can't read those either.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Pushes go through push.gryt.chat, which sees a random ID per phone and the locked preview, never who sent it or what it says. Set GRYT_PUSH_RELAY_URL=off to turn pushes off.",
      },
    ],
  },
  {
    version: "1.10.58-beta.2",
    date: "2026-10-07",
    channel: "beta",
    line: "Beta: phone notifications follow your notification settings, so a channel set to All messages wakes your phone for every message.",
    changes: [
      {
        kind: "changed",
        area: "notifications",
        text: "A channel you have at All messages on the phone now wakes it for every message, as the desktop notifies. @everyone and @here wake it too, unless you suppress them for that server. Channels at Only mentions still wake it for mentions only.",
      },
    ],
  },
  {
    version: "1.10.58-beta.1",
    date: "2026-10-07",
    channel: "beta",
    line: "Servers can wake phones for mentions and direct messages.",
    changes: [
      {
        kind: "new",
        area: "notifications",
        text: "If you turned notifications on for a server in the phone app, it can wake your phone when someone mentions you or sends you a direct message, unless you're at a screen. Channels you muted on the phone are skipped.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Pushes go through push.gryt.chat, which gets a random ID and the word mention or dm, never who sent it or what it says. Set GRYT_PUSH_RELAY_URL=off to turn them off.",
      },
    ],
  },
  {
    version: "1.10.57",
    date: "2026-10-07",
    line: "The apps can open a conversation's history at any message, so an old pin or reply opens right where it is.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "History can be fetched around a message and paged towards the present, so clicking an old pin or reply opens right there instead of loading everything in between.",
      },
    ],
  },
  {
    version: "1.10.56",
    date: "2026-10-06",
    line: "Messages can be pinned, and owners can let members use custom emoji from their other servers.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Pin messages in a channel, or in a DM. In a channel you need Manage messages. In a DM either of you can. The app lists a conversation's pins from a button in its header.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A server setting, off by default, that lets messages here show custom emoji from members' other Gryt servers. Those load from the other server, which sees who read them.",
      },
    ],
  },
  {
    version: "1.10.56-beta.1",
    date: "2026-10-05",
    channel: "beta",
    line: "Beta: owners can let members use custom emoji from their other servers.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A server setting, off by default, that lets messages here show custom emoji from members' other Gryt servers. Those load from the other server, which sees who read them.",
      },
    ],
  },
  {
    version: "1.10.55",
    date: "2026-10-05",
    line: "Cards keep the short banner choice.",
    changes: [
      {
        kind: "new",
        area: "settings",
        text: "A card set to a short banner in app 1.13.12 stays that way when it's saved.",
      },
    ],
  },
  {
    version: "1.10.54",
    date: "2026-10-05",
    line: "Emoji, server and group icons, and pictures sent by webhooks are checked by the image worker too, so the server never decodes an upload itself.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "Emoji, server icons, group pictures, webhook avatars and pictures webhooks link to now go through the image worker's locked-down process, like every other upload. Link previews read a picture's size from its first bytes instead of opening it. Servers without the image worker work as before. Needs image worker 1.4.1.",
      },
    ],
  },
  {
    version: "1.10.53",
    date: "2026-10-05",
    line: "Every picture and video sent in chat is checked and written out again before anyone sees it.",
    changes: [
      {
        kind: "security",
        area: "chat",
        text: "Chat videos now go through the image worker like pictures do, and come out as a fresh file with their sound kept. A picture or video sent with the wrong file type is recognised by its contents and checked too. Other files are still downloads, as before. Needs image worker 1.4.0.",
      },
    ],
  },
  {
    version: "1.10.52",
    date: "2026-10-05",
    line: "A new avatar or banner only replaces your old one once it has been checked, so a file that fails the check no longer leaves you with a broken picture.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "If an uploaded avatar or banner couldn't be processed, it still became yours and showed as broken, and the old one was gone. Now you keep the old one until the new one is ready, and a file that fails is thrown away.",
      },
      {
        kind: "new",
        area: "servers",
        text: "When an avatar or banner can't be processed, the person who uploaded it is told, with app 1.13.10 or later.",
      },
      {
        kind: "new",
        area: "self-hosting",
        text: "Server settings say whether uploads are checked in a sandbox on this server, and have a switch for video avatars and banners. It's on by default, and greyed out with the reason where the server can't convert video.",
      },
    ],
  },
  {
    version: "1.10.51",
    date: "2026-10-05",
    line: "The server half of video banners and avatars. Nothing changes until a new image worker is out.",
    changes: [
      {
        kind: "changed",
        area: "self-hosting",
        text: "Once the image worker supports it, new avatars, banners and chat images are held back until the worker has redrawn them, and only the redrawn copy is ever served. The image worker you're running now doesn't, so uploads work as before.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Once the image worker can convert video, members can use a short video as their banner or avatar. The worker turns it into a silent clip of up to ten seconds, at a fixed size, before anyone sees it.",
      },
    ],
  },
  {
    version: "1.10.50",
    date: "2026-10-05",
    line: "A card's banner is stored in the card's own shape, so it looks the same after saving as it did in the editor.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "Banners were stored wider than the card shows them, so the card cropped and enlarged them a second time. New banners are stored at 960 by 492, the card's own shape. Banners already uploaded change when they're uploaded again.",
      },
    ],
  },
  {
    version: "1.10.49",
    date: "2026-10-02",
    line: "Member cards can remember a chosen Unicode or server emoji as their pattern.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Card styles keep the selected emoji while filtering invalid or oversized identifiers.",
      },
    ],
  },
  {
    version: "1.10.48",
    date: "2026-09-30",
    line: "Roles can allow member-card banner uploads separately from avatar-image uploads.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Banner uploads have their own role permission. Existing roles keep the access they had until an admin changes it.",
      },
    ],
  },
  {
    version: "1.10.47",
    date: "2026-09-30",
    line: "The banner on a member card can have no fade.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A card style can ask for no fade between the banner and the card. Older apps draw the usual fade.",
      },
    ],
  },
  {
    version: "1.10.46",
    date: "2026-09-30",
    line: "A member can keep the plain card as a choice, now that apps draw a generated card for anyone without one.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The plain card can be stored as a choice. With no style at all, newer apps draw a card worked out from the member's name.",
      },
    ],
  },
  {
    version: "1.10.45",
    date: "2026-09-30",
    line: "Member cards can carry a line weight, an outline and a pattern over the banner, and the server no longer fetches game art.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A card style can set a line pattern's weight, the card's outline, and whether the pattern sits in front of a banner picture. Older apps draw the card as before.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "The server no longer fetches or serves game art. The app stopped drawing it, and the art an earlier version cached is cleared on start.",
      },
    ],
  },
  {
    version: "1.10.44",
    date: "2026-09-30",
    line: "Member cards can show the game's art behind the band, and a card can say \"Using\" for an app like Figma.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The server fetches a game's art from Steam once, keeps it on disk and serves it for member cards, so nobody's app loads it from Steam directly.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Cached art is checked for a newer picture once a day, and people who manage the server can see how much is cached and clear it.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Rich Presence cards can be of the \"using\" kind, for apps rather than games. Older apps show them as playing.",
      },
    ],
  },
  {
    version: "1.10.44-beta.4",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: game art is checked for a newer picture once a day, and server owners can clear it.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Cached game art is checked against Steam once a day and replaced when there's a newer picture. A check with no change downloads nothing.",
      },
      {
        kind: "new",
        area: "servers",
        text: "People who manage the server can see how much game art is cached and clear it.",
      },
    ],
  },
  {
    version: "1.10.44-beta.3",
    date: "2026-09-30",
    channel: "beta",
    line: "Beta: game art comes from Steam only.",
    changes: [
      {
        kind: "changed",
        area: "servers",
        text: "Game art for member cards comes from Steam only. Gryt servers don't contact Discord, so a game with no Steam page has no art.",
      },
    ],
  },
  {
    version: "1.10.44-beta.2",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: the server fetches each game's art once and serves it for member cards.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Game art for member cards comes from the server, fetched once from Steam or Discord and kept on disk, so members' viewers never load it from either.",
      },
    ],
  },
  {
    version: "1.10.44-beta.1",
    date: "2026-09-29",
    channel: "beta",
    line: "Beta: a card can say \"Using Figma\" for an app, rather than \"Playing\".",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Rich Presence cards can be of the \"using\" kind, for apps like Figma or VS Code that Gryt spots running. Older apps show them as playing.",
      },
    ],
  },
  {
    version: "1.10.43",
    date: "2026-09-29",
    line: "A server owner can import a Discord server's history from a DiscordChatExporter export.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The owner can import a DiscordChatExporter export: channels, threads, forum posts, replies, reactions, emoji and files, with the original dates and who wrote each message on Discord.",
      },
      {
        kind: "new",
        area: "servers",
        text: "Running the same export again adds nothing, and an import cut off by a restart starts over.",
      },
    ],
  },
  {
    version: "1.10.42",
    date: "2026-09-29",
    line: "Members can style their card and add a bio, pronouns, a status line and, if they're allowed to upload, a banner.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Members can add a card style, a bio, pronouns and a status line, checked the same way as the rest of their profile.",
      },
      {
        kind: "new",
        area: "servers",
        text: "A member who may upload can add a banner to their card.",
      },
    ],
  },
  {
    version: "1.10.41",
    date: "2026-09-29",
    line: "A Rich Presence card can now carry the game's Discord application id, so other members can show its icon.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Rich Presence activities accept an optional application id, checked the same way as the rest of the card, so an app that sends one can show a game icon on other members' cards.",
      },
    ],
  },
  {
    version: "1.10.40",
    date: "2026-09-29",
    line: "The server can carry what game someone is playing in more detail: what they're doing, a timer and party size, for apps that send it.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A member's activity can now carry details, a state line, elapsed time, party size and up to two link buttons, with length limits and the same checks links in messages get. Older apps keep seeing the plain status line.",
      },
    ],
  },
  {
    version: "1.10.39",
    date: "2026-09-29",
    line: "Links to pictures and files no longer carry a long-lived key, and it ships SFU 1.0.75, which fixes a screen share that could freeze for good after your upload slowed down. Update if you run a server.",
    changes: [
      {
        kind: "security",
        area: "servers",
        text: "Every link to a picture or file used to carry a token that could open any upload you can see, DMs included, for 12 hours. Links are now signed for one file and last a few minutes, and the key to sign them only reaches an app after the server has proved who it is. Older apps keep working.",
      },
    ],
  },
  {
    version: "1.10.38",
    date: "2026-09-28",
    line: "Removing one of your devices from encrypted DMs now sticks, encrypted messages can be reported, and the health check notices a database it can't write. It also ships SFU 1.0.74.",
    changes: [
      {
        kind: "security",
        area: "servers",
        text: "A device you remove from encrypted DMs stays removed. Before, a removed device that was still signed in registered again the next time it connected and got added back to your DMs. Now the server refuses it for good, and the app on that device wipes its encrypted messages for this server.",
      },
      {
        kind: "new",
        area: "servers",
        text: "People can report a message from an end-to-end encrypted DM. The server can't read it, so the report carries the reporter's copy, marked unverified for moderators.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "/health said healthy when the server couldn't write its database. It now answers 503, so Docker and the gryt CLI see the problem.",
      },
    ],
  },
  {
    version: "1.10.37",
    date: "2026-09-28",
    line: "Files in end-to-end encrypted DMs are kept like any other attachment, and the server no longer sends more at once than a connection can take.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Files sent in an end-to-end encrypted DM stay on the server as long as the message does. The server only learns which uploads a message holds, and the files themselves stay encrypted.",
      },
      {
        kind: "fixed",
        area: "servers",
        text: "A device with lots of waiting encrypted-DM updates no longer gets disconnected when it catches up. The server sends them in smaller batches.",
      },
    ],
  },
  {
    version: "1.10.36",
    date: "2026-09-28",
    line: "More groundwork for end-to-end encrypted DMs. The server now checks the keys devices upload and lets people publish the key that ties their devices together. When someone sends an encrypted DM, people on older apps see a line asking them to update instead of nothing.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Members can publish the key that vouches for all their devices, and it shows up in the member list so other people's apps can check it.",
      },
      {
        kind: "new",
        area: "chat",
        text: "When a DM goes end-to-end encrypted, people on an app from before that see \"sent an end-to-end encrypted message. Update Gryt to read it.\" in place of each message.",
      },
      {
        kind: "security",
        area: "servers",
        text: "The server refuses device keys that aren't signed properly or that don't match the device uploading them. Keys last 30 days, and expired ones are never handed out.",
      },
    ],
  },
  {
    version: "1.10.35",
    date: "2026-09-28",
    line: "Groundwork for end-to-end encrypted DMs: the server can now store and pass along MLS messages between people's devices. Nothing uses it until an app update turns it on, so there's no rush to update.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The server can hold each device's MLS key packages and pass encrypted group changes and messages between the devices in a DM. It can't read any of it. It only checks that people added to a DM are really in it and that blocks still apply.",
      },
    ],
  },
  {
    version: "1.10.34",
    date: "2026-09-25",
    line: "Friends: members can send, accept and remove friend requests on your server, and \"calls from friends\" now means real friends. It also ships SFU 1.0.73, which applies permission changes to calls already in progress, and image worker 1.2.9, which runs the video decoder locked away. Update if you run a server.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "Members can send friend requests to each other, accept or decline them, and remove friends. Friends are per server, and your full list lives only on your devices; the server keeps only the pairs between its own members, so it can enforce \"calls from friends\". Requests are rate-limited and blocked people can't send them. Until someone adds their first friend on a server, people they've written to still count as friends for calls.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Taking away camera, screen sharing or speaking in a channel now stops those streams on the SFU itself for people already in the call, not only in their app.",
      },
      {
        kind: "security",
        area: "self-hosting",
        text: "The image worker's video decoder runs as its own user with no network, no environment and no access to the rest of the worker. If your compose file sets a user: for the image worker, remove it, or videos won't get posters.",
      },
    ],
  },
  {
    version: "1.10.33",
    date: "2026-09-25",
    line: "Blocking someone ends your one-to-one call with them, and a channel permission taken away mid-call now takes effect straight away. It also ships SFU 1.0.72. Update if you run a server.",
    changes: [
      {
        kind: "security",
        area: "voice",
        text: "Blocking someone during a one-to-one call ends it for both of you and cancels any ring between you. In a group call, the SFU stops sending you their audio and video.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Taking away camera, screen sharing or speaking in a channel now applies to people already in its call: their camera or share turns off, or they're muted. Before, it only applied once they rejoined. The SFU side of this comes in a later SFU release; until then the server and the app do it on their own.",
      },
    ],
  },
  {
    version: "1.10.32",
    date: "2026-09-25",
    line: "Members can choose who may message them and who may call them, and the server enforces it. Update before the app, so the new settings take effect.",
    changes: [
      {
        kind: "new",
        area: "chat",
        text: "Each member has a Who can send me messages setting and a Who can call me setting, as a default with an optional override per server. The server refuses DMs, group adds, rings and call joins that the setting doesn't allow, and nobody gets past it, owners and moderators included. A stricter setting also applies to conversations that are already open.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "By default only people you've written to in a one-to-one can ring you. Until friends exist, that's what \"friends\" means in the call setting.",
      },
    ],
  },
  {
    version: "1.10.31",
    date: "2026-09-25",
    line: "A spam filter now times out members who flood channels or DMs, on its own, and blocking someone now covers calls and typing too. The filter is on by default at normal sensitivity. Update if you run a server.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "The spam filter scores repeated messages, the same text in several channels, bursts of links, invites and mentions, walls of one character, and new members messaging many people at once. DMs are judged only on how many people and conversations are involved, never on what they say. A member who trips it is timed out for 1 minute, then 10 minutes, an hour and a day for repeats in the same week. The owner, moderators and bots are never scored. It can be switched off or made more or less sensitive in server settings.",
      },
      {
        kind: "security",
        area: "voice",
        text: "Blocking someone didn't stop them ringing you, joining a one-to-one call with you, or showing you their typing indicator. The server refuses all three now.",
      },
      {
        kind: "fixed",
        area: "voice",
        text: "When a timeout ran out, voice stayed muted until the member reconnected. It lifts straight away now, for moderator timeouts too.",
      },
    ],
  },
  {
    version: "1.10.30",
    date: "2026-09-24",
    line: "A message sent again after a restart no longer posts twice, and history loads in full straight after a restart. Update before the app, so resends after a restart are safe.",
    changes: [
      {
        kind: "fixed",
        area: "chat",
        text: "The server forgot which messages it had already received whenever it restarted, so a resend could post a second copy. A message's id now comes from its sender, conversation and send id, so a resend can never write it twice.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "Right after a restart, opening a conversation could show history starting from the first message sent since the restart. It loads in full now.",
      },
    ],
  },
  {
    version: "1.10.29",
    date: "2026-09-24",
    line: "@everyone, @here, role and #channel mentions, with a new Mention everyone permission that owners and admins get by default. Update before the app so the new pings work.",
    changes: [
      {
        kind: "new",
        area: "servers",
        text: "A new Mention everyone permission decides who can ping @everyone, @here and roles. It can be set per channel, and each role has an Anyone can mention this role switch. The server checks it, so a mention from someone without it is stored as plain text and pings nobody.",
      },
      {
        kind: "new",
        area: "chat",
        text: "#channel links only ever carry the channel id, so a member who can't see a channel never receives its name.",
      },
    ],
  },
  {
    version: "1.10.28",
    date: "2026-09-24",
    line: "A storage error partway through a download no longer crashes the server, filesystem storage works without a bucket name, and video poster frames come from the image worker instead of an unchecked ffmpeg call. Update the server and the image worker together.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The server no longer runs ffmpeg itself to make video poster frames. Image worker 1.2.8 makes them in its sandbox, so a server without an up-to-date worker simply shows videos without a poster.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "A server using filesystem storage with no S3_BUCKET set failed every upload. It uses a folder called gryt now.",
      },
      {
        kind: "fixed",
        area: "self-hosting",
        text: "If storage failed in the middle of sending a file, emoji or server icon, the error had nowhere to go and took the server process down with it. Only that download is cut short now, and the error is logged.",
      },
    ],
  },
  {
    version: "1.10.27",
    date: "2026-09-24",
    line: "Someone whose membership moves to another identity, or who signs in as someone else on the same connection, now leaves the voice call. Before, they stayed in it and could still be heard. It also ships SFU 1.0.71. Update if you run a server.",
    changes: [
      {
        kind: "security",
        area: "voice",
        text: "Replacing or merging a member's identity took away their access but left their connection in the voice call, where they could still be heard. They're taken out of the call now.",
      },
      {
        kind: "changed",
        area: "voice",
        text: "Ships SFU 1.0.71, which stops sending video to viewers who can't see it and tells the sender, so newer apps can send less.",
      },
    ],
  },
  {
    version: "1.10.26",
    date: "2026-09-24",
    line: "Members now get what they may do in each channel, so the app can hide what a channel doesn't allow. And a channel that allows sending messages or joining voice now lets in a role that can't do that elsewhere on the server, which it didn't before. Update if you run a server.",
    changes: [
      {
        kind: "fixed",
        area: "servers",
        text: "Allowing Send messages or Join voice on a channel did nothing for a role that didn't have it server-wide, because the server-wide check came first. The channel's rule decides now.",
      },
      {
        kind: "changed",
        area: "servers",
        text: "Each channel in the server's details now lists what the member may do there, which app 1.11.41 uses to hide the rest. Older apps ignore it.",
      },
    ],
  },
  {
    version: "1.10.25",
    date: "2026-09-24",
    line: "The server now tells the SFU whether each member may share a camera or screen in the room they join, so SFU 1.0.70 can refuse video a channel doesn't allow. Update both if you run a server.",
    changes: [
      {
        kind: "security",
        area: "voice",
        text: "A channel's camera and screen sharing permissions are now enforced by the SFU too. Before, a modified app could skip the server's check and send video anyway.",
      },
    ],
  },
  {
    version: "1.10.24",
    date: "2026-09-24",
    line: "Rules you set on a channel now also cover attachments, reactions, editing and deleting messages, reports, and camera and screen sharing, so some that did nothing before take effect now. Update if you run a server.",
    changes: [
      {
        kind: "changed",
        area: "voice",
        text: "A channel's camera and screen sharing permissions are now checked against the room itself, not just the whole server. Switching into a room that denies one turns it off without an error, so an open camera or share just stops reaching anyone there.",
      },
      {
        kind: "changed",
        area: "chat",
        text: "A channel's permission rules now cover attachments, reactions, editing and deleting your own messages, managing other people's messages, and reports, not only reading and sending. Rules an owner set in a channel months ago that did nothing back then can take effect for the first time now, including for moderators, and an allow can open something a role lacks everywhere else.",
      },
      {
        kind: "fixed",
        area: "chat",
        text: "A refused message didn't say which one it was, so a burst of refusals settled the wrong rows in the client's retry queue and left the rest stuck pending until a reload. A refusal now carries which send it was about.",
      },
      {
        kind: "new",
        area: "chat",
        text: "Uploaded videos now get a stored width and height, the same as images already did. Chat can show a video's real shape before it loads instead of guessing 16:9.",
      },
    ],
  },
  {
    version: "1.10.23",
    date: "2026-09-24",
    line: "Switching between two voice channels on the same server moves you properly now. The channel you left sees you go, and the new one hears you.",
    changes: [
      {
        kind: "fixed",
        text: "Switching from one voice channel to another on the same server left your socket in the old channel's room. The old channel kept hearing you and the new one didn't, even though the member list showed you in the right place. You're moved into the right room now.",
      },
    ],
  },
  {
    version: "1.10.22",
    date: "2026-09-23",
    line: "A forum topic arrives with its tags again. Before, a new one turned up without them until something else refreshed the list.",
    changes: [
      {
        kind: "fixed",
        text: "A thread created inside a forum arrived without its tags. thread:create and forum:topic:create each built the thread:created object by hand, and both were missing the tags field. Both call the shared builder now.",
      },
    ],
  },
  {
    version: "1.10.21",
    date: "2026-09-23",
    line: "A self-hosted bundle binds to your whole network by default instead of only to itself, so people can actually reach it. A replaced member's old connection is cut off straight away, the server's version stays hidden until somebody joins, and the app can show a channel's reply counts without opening every thread. Update if you run a server.",
    changes: [
      {
        kind: "new",
        text: "A channel's history now carries its threads' reply counts, so the app can show them without opening each thread. An app on an older server keeps the old behaviour until the server updates.",
      },
      {
        kind: "changed",
        text: "The server no longer stores which conversations somebody has hidden. Hiding is a per-device thing in the app now, and the stored rows are cleared when this release starts.",
      },
      {
        kind: "fixed",
        text: "A self-hosted bundle's server bound to localhost only, so nothing else on your network could reach it. It binds to every interface by default now.",
      },
      {
        kind: "fixed",
        text: "The Add a server preview counted everyone who had ever joined a server, including people who left. It counts active members only now.",
      },
      {
        kind: "fixed",
        text: "Blocking a guest, then having them sign into an account, used to lose the block \u2014 it stayed on the guest's temporary id instead of following them to the account. Blocks carry over either way now.",
      },
      {
        kind: "security",
        text: "Replacing a member's identity left their old connection acting as them until it reconnected on its own. That connection is cut immediately now.",
      },
      {
        kind: "changed",
        text: "How often someone can change their status is rate limited now, so a script can't make the server broadcast the member list to everyone over and over.",
      },
      {
        kind: "fixed",
        text: "A file loaded without an Origin header, such as an image or video tag, could get cached by the browser with no `Vary: Origin`. A later request for the same file could then get wrongly refused off that cached response. Every response carries `Vary: Origin` now, not just the ones that had one.",
      },
      {
        kind: "security",
        text: "Anyone connecting to a server's socket could read its version before joining, and a version number is enough to go looking for known holes. The version stays hidden until you've actually joined.",
      },
    ],
  },
  {
    version: "1.10.20",
    date: "2026-09-22",
    line: "When the server stops or restarts, it closes every connection properly first, so the apps know it's a restart. The log also says which app each connection came from.",
    changes: [
      {
        kind: "changed",
        text: "Stopping the server closes every connection before it exits, taking up to 3 seconds. Apps reconnect on their own like before, and the log shows each one leaving with \"server shutting down\". Before, it logged nothing.",
      },
      {
        kind: "changed",
        text: "The server log's connect and disconnect lines say which app it was: desktop, web, iOS, Android or other. It's worked out from the app's user agent, which itself isn't logged.",
      },
    ],
  },
  {
    version: "1.10.19",
    date: "2026-09-21",
    line: "The server now checks a channel's Join voice permission before letting anyone into its call, where only the app did before. Members also stop getting the names of folders they can't see into, and folders can have permissions of their own. Update if you run a server.",
    changes: [
      {
        kind: "security",
        text: "The server refuses a voice join when the channel's permissions take away Join voice. Before, only the app checked. Somebody who could see the channel could still join it by sending the request themselves, and hear everyone in it.",
      },
      {
        kind: "security",
        text: "The server only sends a folder, name and all, to people who can see a channel in it. Before, every member got every folder's name. Any member who asked for the sidebar's rows also got all of them, hidden channels' ids included.",
      },
      {
        kind: "new",
        text: "Folders can have permissions, with the same choices as a channel: Everyone, a template, or rules of their own. A channel in a folder follows it until somebody gives it its own. If it's dragged out to the top level, or the folder is deleted, it keeps the folder's permissions. Moving a channel into a folder with different permissions also needs Manage channels, since that changes who can see it.",
      },
      {
        kind: "new",
        text: "Starting a group, or adding somebody to one, needs the new Create groups permission. Every role that can send direct messages gets it when the server updates, so nobody loses anything.",
      },
      {
        kind: "changed",
        text: "Apps can see that a server has direct messages turned off before trying one, so New message leaves that server's people out.",
      },
      {
        kind: "fixed",
        text: "Somebody you'd blocked could still put you in a group. The server refuses that now, as it already did for a direct message.",
      },
    ],
  },
  {
    version: "1.10.18",
    date: "2026-09-21",
    line: "Behind a trusted proxy, the webhook URLs the server hands out start https://, so their tokens aren't sent unencrypted. People whose connection blips mid-call stay in the channel while they reconnect, and Automated channels default to Nothing.",
    changes: [
      {
        kind: "security",
        text: "Behind a proxy or tunnel, the webhook URL the server hands out started http://, so a service posting to it sent the webhook's token unencrypted. With GRYT_TRUSTED_PROXY_HOPS set, the URL starts https:// now.",
      },
      {
        kind: "new",
        text: "Each channel has a default notification level that members get until they pick their own. Automated channels default to Nothing, existing ones included, and admins can change it. An app too old to know about it carries on as before.",
      },
      {
        kind: "fixed",
        text: "Somebody whose connection blipped mid-call could be taken out of the channel while their app was still reconnecting. The server waits for them now.",
      },
      {
        kind: "fixed",
        text: "Switching voice channels on the same server could hang you up once you'd been in the first one for ten seconds.",
      },
      {
        kind: "fixed",
        text: "When a server's voice seats were full, somebody already in voice couldn't switch channels or reconnect, because their own seat was counted against them.",
      },
    ],
  },
  {
    version: "1.10.16",
    date: "2026-09-16",
    line: "The Windows and Linux server bundles keep their voice server's registration and metrics ports to the machine they run on, where anyone on the same network could reach them before.",
    changes: [
      {
        kind: "security",
        text: "The self-hosted bundles set SFU_CONTROL_HOST and SFU_METRICS_HOST to 127.0.0.1, so other machines on your network can't register a server with your voice server or read its metrics. They also set METRICS_PORT=0, so the server's own metrics can't take that port instead. A config.env you copy over from an older bundle needs those three lines added.",
      },
    ],
  },
  {
    version: "1.10.15",
    date: "2026-09-15",
    line: "Security release: channel messages only reach members who can read the channel, no member's sign-in token is sent to other members, and sign-in tokens issued before this version stop working once so clients sign in again by themselves. Update every server you run.",
    changes: [
      {
        kind: "security",
        text: "New channel messages, edits and reactions only reach people who can read the channel. Before, a connection that had not joined the server got them too, and so did members without permission to see the channel.",
      },
      {
        kind: "security",
        text: "Members no longer receive each other's sign-in tokens with the list of who is connected. Before, any member could use one to act as another member who was online, the owner included.",
      },
      {
        kind: "changed",
        text: "Sign-in tokens issued before this version stop working the first time it starts, so a copied one is useless. Apps get a new token by themselves, and people may see one reconnect.",
      },
      {
        kind: "fixed",
        text: "Saying yes to moving a guest to your account works when your account is already a member of the server. It used to move nothing.",
      },
    ],
  },
  {
    version: "1.10.14",
    date: "2026-09-15",
    line: "Link previews, image measuring and webhook pictures refuse every address inside the server's own network, however the address is written or wherever a redirect points, and webhook avatars are resized like member avatars. Update if you run a server.",
    changes: [
      {
        kind: "security",
        text: "Link previews, image measuring and webhook pictures refuse every address inside the server's own network, however the address is written or wherever a redirect points. Before, some of those addresses got through.",
      },
      {
        kind: "fixed",
        text: "Webhook avatars are resized like member avatars. They used to be stored at full size.",
      },
    ],
  },
  {
    version: "1.10.13",
    date: "2026-09-15",
    line: "Renaming an emoji, importing from BTTV and creating or editing a webhook accept request bodies up to 100 KB, the limit those routes always meant to have.",
  },
  {
    version: "1.10.12",
    date: "2026-09-15",
    line: "A request with broken JSON gets a 400 and one that is too big gets a 413, where both used to get a 500, and webhook messages are held to their 256 KB limit.",
  },
  {
    version: "1.10.11",
    date: "2026-09-15",
    line: "Webhooks can post up to 10 cards, with their pictures fetched once and stored on the server, and a webhook message keeps its name and avatar after a reload.",
  },
  {
    version: "1.10.10",
    date: "2026-09-15",
    line: "The media cleanup keeps webhook avatars. It used to delete them about half an hour after upload.",
  },
  {
    version: "1.10.9",
    date: "2026-09-15",
    line: "Group pictures get their own upload, so setting one no longer replaces the uploader's avatar, and the media cleanup keeps them.",
  },
  {
    version: "1.10.8",
    date: "2026-09-14",
    line: "A file posted in a private channel or a direct message can only be opened by people who can see that conversation. Before, any member with the file's link could open it.",
    changes: [
      {
        kind: "security",
        text: "A file posted in a private channel or a direct message only opens for people who can see that conversation. Before, any member with the file's link could open it.",
      },
    ],
  },
  {
    version: "1.10.7",
    date: "2026-09-14",
    line: "Asking for part of an uploaded file past its end gets the part that exists, so videos no longer fail to play when a browser asks for more than the file holds.",
  },
  {
    version: "1.10.6",
    date: "2026-09-14",
    line: "Renewing a sign-in token no longer makes the server check the member again and reload the whole member list, unless something about that member changed.",
  },
  {
    version: "1.10.5",
    date: "2026-09-14",
    line: "A client held back by a rate limit is told the real wait before it can try again. The self-hosted downloads report the SFU and image worker versions they contain.",
  },
  {
    version: "1.10.4",
    date: "2026-09-14",
    line: "MakerWorld links get a preview again, and a preview that failed is tried again after a few minutes instead of an hour. A client that hits a rate limit is told how long it really has to wait.",
  },
  {
    version: "1.10.3",
    date: "2026-09-14",
    line: "Opening a channel full of links no longer uses up your link preview limit, because previews the server already has do not count. A slow site no longer makes its preview fail outright. When a site stops answering, you get the last preview it gave.",
  },
  {
    version: "1.10.2",
    date: "2026-09-10",
    line: "Nothing changed that you would notice. It brings the image worker it ships with up to date.",
  },
  {
    version: "1.10.1",
    date: "2026-09-10",
    line: "Opening somebody's conversation no longer puts an empty one in their list. It waits until somebody writes in it.",
  },
  {
    version: "1.10.0",
    date: "2026-09-09",
    line: "The name you give a server when you create it saves properly now, and after an SFU upgrade the server works out where to register on its own instead of needing a config change.",
  },
  {
    version: "1.9.0",
    date: "2026-09-08",
    line: "Sign out of your other devices without signing out of the one in your hand. A thread keeps its own typing line, its own mentions and its whole history, and leaving a server takes your picture with it.",
  },
  {
    version: "1.8.16-beta.1",
    date: "2026-09-08",
    channel: "beta",
    line: "The first build with per-device sign-out in it.",
  },
  {
    version: "1.8.15",
    date: "2026-09-07",
    line: "Packaging only.",
  },
  {
    version: "1.8.14",
    date: "2026-09-07",
    line: "Threads and forum channels, server side. A server can also load plugins, and every member can see which ones it runs.",
  },
  {
    version: "1.8.13",
    date: "2026-09-06",
    line: "An emoji import stops hiding every other emoji, and one request answers how each member got in.",
  },
  {
    version: "1.8.12",
    date: "2026-09-05",
    line: "A sidebar row can be a folder holding other rows.",
  },
  {
    version: "1.8.11",
    date: "2026-09-05",
    line: "A mute stops somebody typing as well as talking, and link previews follow every redirect hop before fetching.",
  },
  {
    version: "1.8.10",
    date: "2026-09-04",
    line: "The owner can set the owner role's colour.",
  },
  {
    version: "1.8.9",
    date: "2026-09-03",
    line: "An invite code can carry a role, and callers' addresses are no longer written to the log.",
  },
  {
    version: "1.8.8",
    date: "2026-09-03",
    line: "Packaging only.",
  },
  {
    version: "1.8.7",
    date: "2026-09-03",
    line: "The server says which voice rooms a member may enter, and which channel templates exist.",
  },
  {
    version: "1.8.6",
    date: "2026-09-03",
    line: "The server says which channels a member may post in.",
  },
  {
    version: "1.8.5",
    date: "2026-09-03",
    line: "Mentions are stored server-side, a member can hold more than one role, and reading an upload needs a token.",
  },
  {
    version: "1.8.4-beta.1",
    date: "2026-09-02",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.8.3",
    date: "2026-09-02",
    line: "A person can be reported, not only a message, and the SFU signing key is generated instead of left empty.",
  },
  {
    version: "1.8.2",
    date: "2026-09-02",
    line: "One member can block another.",
  },
  {
    version: "1.8.1-beta.1",
    date: "2026-09-01",
    channel: "beta",
    line: "The voice token carries whether you may speak, so the SFU can refuse a microphone.",
  },
  {
    version: "1.8.0",
    date: "2026-09-01",
    line: "Per-channel permissions, by role, with templates.",
  },
  {
    version: "1.7.0",
    date: "2026-08-31",
    line: "A server can be set to admit people by request, and an upload's token is checked before anything is buffered.",
  },
  {
    version: "1.6.21",
    date: "2026-08-31",
    line: "A busy metrics port no longer stops the server starting.",
  },
  {
    version: "1.6.20-beta.1",
    date: "2026-08-31",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.6.19",
    date: "2026-08-31",
    line: "The HTTP surface is rate-limited, metrics move to a port the world cannot reach, and an attachment travels with its message.",
  },
  {
    version: "1.6.18-beta.1",
    date: "2026-08-31",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.6.17",
    date: "2026-08-31",
    line: "A channel can require a rank to post in, and the SFU's shared secret stops being handed to every browser.",
  },
  {
    version: "1.6.16-beta.1",
    date: "2026-08-30",
    channel: "beta",
    line: "A direct message and an upload are both stored without the server being able to read either, and it ships the certificate authority's keys instead of fetching them.",
  },
  {
    version: "1.6.15-beta.1",
    date: "2026-08-29",
    channel: "beta",
    line: "Starting a call is its own permission.",
  },
  {
    version: "1.6.14-beta.1",
    date: "2026-08-29",
    channel: "beta",
    line: "Group direct messages, and you can ring somebody in one. SVG is skipped when an emoji ZIP is imported.",
  },
  {
    version: "1.6.13-beta.1",
    date: "2026-08-29",
    channel: "beta",
    line: "Direct messages, server side, with a cap on how long a message can be.",
  },
  {
    version: "1.6.12",
    date: "2026-08-27",
    line: "A reconnecting socket is told to retry rather than that it is forbidden.",
  },
  {
    version: "1.6.11",
    date: "2026-08-27",
    line: "The log says who dropped and from where.",
  },
  {
    version: "1.6.10",
    date: "2026-08-25",
    line: "The SFU decides who is in voice.",
  },
  {
    version: "1.6.9",
    date: "2026-08-25",
    line: "The stuck-updater reminder points at a download rather than at GitHub.",
  },
  {
    version: "1.6.8",
    date: "2026-08-25",
    line: "A member's designed look is kept beside their nickname.",
  },
  {
    version: "1.6.7",
    date: "2026-08-24",
    line: "Packaging only.",
  },
  {
    version: "1.6.6",
    date: "2026-08-23",
    line: "Packaging only.",
  },
  {
    version: "1.6.5",
    date: "2026-08-23",
    line: "A wrong clock on somebody's machine no longer makes the server unjoinable.",
  },
  {
    version: "1.6.4",
    date: "2026-08-22",
    line: "Stranded clients are sent to the release download rather than to a pending folder.",
  },
  {
    version: "1.6.3",
    date: "2026-08-22",
    line: "An animated server icon has its frames capped, and every upload decode carries a pixel ceiling.",
  },
  {
    version: "1.6.2",
    date: "2026-08-21",
    line: "The update reminder names the version, because the pattern it used matched a broken one.",
  },
  {
    version: "1.6.1",
    date: "2026-08-21",
    line: "The server says which addresses it answers on, and can hold a room of one so the Doctor can prove voice works.",
  },
  {
    version: "1.6.0-beta.1",
    date: "2026-08-21",
    channel: "beta",
    line: "Roles carry permissions rather than a rung on a ladder, and some grant themselves over time. Bots are their own tier and knock before they are let in.",
  },
  {
    version: "1.5.1",
    date: "2026-08-21",
    line: "A proxy's address stops counting as proof of being on the LAN, and voice seats stop being derived from a port range.",
  },
  {
    version: "1.5.0",
    date: "2026-08-21",
    line: "A local management API for the settings that live in the database, and a native client's own-host origin gets through CORS.",
  },
  {
    version: "1.4.6",
    date: "2026-08-18",
    line: "A version it cannot parse is refused rather than compared.",
  },
  {
    version: "1.4.5",
    date: "2026-08-17",
    line: "A purged user's files are deleted at the moment they are purged.",
  },
  {
    version: "1.4.3",
    date: "2026-08-16",
    line: "First-time setup is only required of a new owner, not of everybody joining.",
  },
  {
    version: "1.4.2",
    date: "2026-08-14",
    line: "Packaging only.",
  },
  {
    version: "1.4.2-beta.1",
    date: "2026-08-14",
    channel: "beta",
    line: "GRYT_AUTH_MODE is renamed to what it actually does.",
  },
  {
    version: "1.4.1-beta.1",
    date: "2026-08-14",
    channel: "beta",
    line: "A user id is qualified by the certificate authority that issued it.",
  },
  {
    version: "1.4.0",
    date: "2026-08-13",
    line: "Packaging only.",
  },
  {
    version: "1.4.0-beta.1",
    date: "2026-08-12",
    channel: "beta",
    line: "A server can admit people by request, cap how many one invite brings in per hour, and close the door a banned user came through. One key can speak for several devices.",
  },
  {
    version: "1.3.1-beta.1",
    date: "2026-08-10",
    channel: "beta",
    line: "Kick, ban, mute and permissions do what they say.",
  },
  {
    version: "1.3.0-beta.5",
    date: "2026-08-10",
    channel: "beta",
    line: "The server relays where a speaker's face is in their camera frame.",
  },
  {
    version: "1.3.0-beta.4",
    date: "2026-08-09",
    channel: "beta",
    line: "Uploads stream to disk, and the cap that was never the operator's is gone.",
  },
  {
    version: "1.3.0-beta.3",
    date: "2026-08-08",
    channel: "beta",
    line: "Emoji import from emoji.gg, SVG accepted again for avatars, icons and chat, and clearing a server icon actually clears it.",
  },
  {
    version: "1.3.0-beta.2",
    date: "2026-08-08",
    channel: "beta",
    line: "better-sqlite3 is replaced by node:sqlite, so there is no native rebuild on Windows.",
  },
  {
    version: "1.3.0-beta.1",
    date: "2026-08-07",
    channel: "beta",
    line: "SVG uploads are refused. An SVG can carry scripts, and the server was serving them from its own address. The server also has an identity key now, and proves it on connect rather than on join.",
  },
  {
    version: "1.2.0-beta.1",
    date: "2026-08-05",
    channel: "beta",
    line: "A hand-started server is reachable from the dev client, and warns when it binds to loopback.",
  },
  {
    version: "1.1.5",
    date: "2026-05-28",
    line: "Packaging only.",
  },
  {
    version: "1.1.5-beta.2",
    date: "2026-05-28",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.1.5-beta.1",
    date: "2026-05-28",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.0.76",
    date: "2026-05-27",
    line: "Packaging only. The release workflow was being sorted out.",
  },
  {
    version: "1.0.75",
    date: "2026-05-25",
    line: "LAN discovery works better, and the embedded server starts.",
  },
  {
    version: "1.0.73",
    date: "2026-03-10",
    line: "An invite can have a code you choose.",
  },
  {
    version: "1.0.72",
    date: "2026-03-09",
    line: "mDNS advertising through an avahi service file.",
  },
  {
    version: "1.0.71",
    date: "2026-03-09",
    line: "mDNS can bind to a named network interface.",
  },
  {
    version: "1.0.70",
    date: "2026-03-09",
    line: "mDNS advertising can pick which interface it uses.",
  },
  {
    version: "1.0.69",
    date: "2026-03-03",
    line: "Webhooks.",
  },
  {
    version: "1.0.68",
    date: "2026-03-03",
    line: "A server can be set discoverable, and it relays who is typing.",
  },
  {
    version: "1.0.66",
    date: "2026-03-02",
    line: "Voice survives a brief disconnect instead of dropping you, and link previews can match a theme.",
  },
  {
    version: "1.0.65",
    date: "2026-03-01",
    line: "A server can be opened to the LAN.",
  },
  {
    version: "1.0.63",
    date: "2026-03-01",
    line: "Packaging only.",
  },
  {
    version: "1.0.62",
    date: "2026-03-01",
    line: "Packaging only.",
  },
  {
    version: "1.0.61",
    date: "2026-03-01",
    line: "Packaging only.",
  },
];

/**
 * Voice: the SFU, which every call goes through.
 *
 * It is the one component with no user interface at all, so a line here is
 * about calls connecting, staying up, or costing less to carry.
 */
export const voice: ReleaseLine[] = [
  {
    version: "1.1.3",
    date: "2026-12-22",
    line: "Sitting alone in a voice channel no longer drops you, and people from a linked Discord channel keep their names when the server reconnects.",
    changes: [
      { kind: "fixed", area: "voice", text: "Someone alone or muted in a voice channel stays connected in the apps with Gryt's own voice engine." },
      { kind: "fixed", area: "voice", text: "People from a linked Discord voice channel keep their names when the Gryt server reconnects to the voice server." },
    ],
  },
  {
    version: "1.1.2",
    date: "2026-12-11",
    line: "Calls are steadier, and video and screen shares follow permissions and deafen.",
    changes: [
      { kind: "changed", area: "voice", text: "Video and screen shares only go out when the member is allowed to share, and someone who can't speak isn't heard." },
      { kind: "changed", area: "voice", text: "Someone who is deafened or hidden gets nothing from the room, a share's sound included." },
      { kind: "changed", area: "voice", text: "A new network address has to answer a ping before the voice server sends it anything." },
      { kind: "fixed", area: "voice", text: "A slow reply to a ping no longer makes the check start over, and the number of pings and resends is capped, so a call on a slow connection holds up better." },
      { kind: "fixed", area: "voice", text: "A 4K screen share at 240 fps was cut off at the top frame rates. It now goes through." },
      { kind: "fixed", area: "voice", text: "A call that runs long enough to use up its packet counter ends cleanly and the app joins again, instead of going silent." },
    ],
  },
  {
    version: "1.1.1",
    date: "2026-11-23",
    line: "Watching a screen share no longer crashes the voice server built into the Windows desktop app.",
    changes: [
      { kind: "fixed", area: "voice", text: "The voice server is built with Go 1.26.1. The copy inside the Windows desktop app was built with 1.26.0, which crashed it as soon as someone started watching a screen share." },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-11-23",
    line: "The voice server can carry people from a linked Discord voice channel and takes screen shares up to 4K at 240 fps. Every new option is off unless you set it, so upgrading changes nothing for you.",
    changes: [
      { kind: "new", area: "voice", text: "The Gryt server can add voice members it speaks for, such as people in a linked Discord voice channel. They hear the room, and the people on Discord don't hear each other." },
      { kind: "changed", area: "voice", text: "Video caps are raised for screen shares up to 4K at 240 fps, and the UDP socket has room for a whole keyframe, which stops lost pieces on Windows." },
      { kind: "new", area: "self-hosting", text: "VIDEO_TRANSPORT=true turns on an experimental video connection of Gryt's own, next to the voice one. It's off by default." },
      { kind: "new", area: "self-hosting", text: "SFU_SERVERS_FILE names a file of server IDs and secrets. When it's set, only those servers may register, which helps an SFU shared by several servers. Unset, any server can register as before." },
      { kind: "new", area: "self-hosting", text: "Two metrics count the media in and out per server, for sharing one SFU between several." },
      { kind: "fixed", area: "voice", text: "A viewer who never got the offer for a share, because it came right after a renegotiation, gets it again after five seconds instead of never seeing the share." },
      { kind: "fixed", area: "self-hosting", text: "With ICE_ADVERTISE_IP set, an SFU in a container on several Docker networks answers on one socket, so calls connect there." },
    ],
  },
  {
    version: "1.1.0-beta.1",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: the voice server can carry people from a linked Discord voice channel and takes screen shares up to 4K at 240 fps. It also has an experimental video connection of its own, which stays off unless VIDEO_TRANSPORT=true is set.",
  },
  {
    version: "1.0.77",
    date: "2026-10-27",
    line: "Someone sharing several windows at once gets a separate screen stream for each, so the people watching can pick which ones to watch.",
  },
  {
    version: "1.0.76",
    date: "2026-10-23",
    line: "The voice server can offer Gryt's experimental new voice connection, which skips WebRTC for voice. Apps with it switched on use it, over UDP or over a WebSocket when UDP doesn't get through, and everyone else stays on WebRTC. If you host your own, it needs ICE_ADVERTISE_IP, and UDP 4433 open for the fast path; with the port closed it uses the WebSocket. AUDIO_TRANSPORT_PORT changes the port, and 0 turns it off.",
  },
  {
    version: "1.0.75",
    date: "2026-09-29",
    line: "A screen share that started while your upload was fast and then slowed down could stay frozen for good. The SFU was throwing away resent video packets as if they were replays. It keeps them now, so the share recovers.",
  },
  {
    version: "1.0.74",
    date: "2026-09-28",
    line: "The SFU tells apps how much upload it accepts per person, if whoever runs it has set a cap, so the camera and screen share can split what's there instead of freezing.",
  },
  {
    version: "1.0.73",
    date: "2026-09-25",
    line: "When a channel's camera, screen sharing or speaking permission is taken away during a call, the SFU stops forwarding that stream within half a second, and lets it through again when it's given back, without anyone rejoining.",
  },
  {
    version: "1.0.72",
    date: "2026-09-25",
    line: "In a group call, you no longer hear or see someone you've blocked. They stay in the room, and everyone else hears them as before.",
  },
  {
    version: "1.0.71",
    date: "2026-09-24",
    line: "The SFU now listens to how big each viewer draws a video, stops sending it to anyone who can't see it, and tells the sender, so an app that supports it can send less or pause video nobody is watching. Apps that don't say anything get video exactly as before.",
  },
  {
    version: "1.0.70",
    date: "2026-09-24",
    line: "The SFU now turns away camera and screen video from anyone a channel doesn't allow to share it. Until now only the server checked, so a modified app could still send video into a room that had it turned off. It needs server 1.10.25 to know who's allowed, and with an older server it lets video through like before.",
  },
  {
    version: "1.0.69",
    date: "2026-09-21",
    line: "After a slow start, a camera could stay stuck at a low bitrate for the rest of the call, even once the connection had room again. The SFU used to ask every camera and screen share for a keyframe every two seconds. Now it only passes on the requests viewers make. Its receiver reports also let the sender measure the round-trip time, which it uses to decide how much to send.",
  },
  {
    version: "1.0.68",
    date: "2026-09-15",
    line: "SFU_METRICS_HOST sets the address the metrics port listens on, the same way SFU_CONTROL_HOST does for registration. It listens on every address when unset, as before.",
  },
  {
    version: "1.0.67",
    date: "2026-09-15",
    line: "SFU_CONTROL_HOST sets the address the registration port listens on. It listens on every address when unset, as before.",
  },
  {
    version: "1.0.66",
    date: "2026-09-15",
    line: "An SFU that cannot bind its control port refuses to start, instead of running and sending the servers it turns away to whatever else holds that port.",
  },
  {
    version: "1.0.65",
    date: "2026-09-09",
    line: "Registration moves off the SFU's public port, so a stranger can no longer point their own server at yours and use it to carry their calls, and the servers already using it keep working without a config change.",
  },
  {
    version: "1.0.64",
    date: "2026-09-06",
    line: "Housekeeping only. Nothing changed in how voice works.",
  },
  {
    version: "1.0.63",
    date: "2026-09-03",
    line: "Addresses nobody advertised are no longer offered while a call is being set up.",
  },
  {
    version: "1.0.62",
    date: "2026-09-02",
    channel: "beta",
    line: "Packaging only.",
  },
  {
    version: "1.0.61",
    date: "2026-09-02",
    line: "An empty signing secret is refused at startup.",
  },
  {
    version: "1.0.60",
    date: "2026-09-01",
    channel: "beta",
    line: "A token that does not grant speak is refused the microphone, rather than muted after the fact.",
  },
  {
    version: "1.0.59",
    date: "2026-08-31",
    line: "Metrics move to a port the internet cannot reach.",
  },
  {
    version: "1.0.58",
    date: "2026-08-31",
    line: "Each person gets their own voice token instead of the password every browser had. A call somebody has been sitting in alone ends itself.",
  },
  {
    version: "1.0.57",
    date: "2026-08-29",
    channel: "beta",
    line: "Patched pion and x/crypto releases.",
  },
  {
    version: "1.0.56",
    date: "2026-08-25",
    line: "A connection that stops answering is dropped instead of held open.",
  },
  {
    version: "1.0.55",
    date: "2026-08-24",
    line: "It says why before hanging up, instead of dropping the connection without a word.",
  },
  {
    version: "1.0.54",
    date: "2026-08-23",
    line: "Link-local addresses are left out of what gets offered for a call.",
  },
  {
    version: "1.0.53",
    date: "2026-08-23",
    line: "A track whose sender has gone stops being forwarded.",
  },
  {
    version: "1.0.52",
    date: "2026-08-22",
    line: "A renegotiation request is never dropped, so turning a camera on mid-call arrives.",
  },
  {
    version: "1.0.51",
    date: "2026-08-21",
    line: "The log says which addresses each listener answers on.",
  },
  {
    version: "1.0.50",
    date: "2026-08-21",
    line: "Media takes one UDP port instead of a range, so the firewall rule is one line.",
  },
  {
    version: "1.0.49",
    date: "2026-08-13",
    line: "Packaging only.",
  },
  {
    version: "1.0.48",
    date: "2026-08-08",
    channel: "beta",
    line: "Release plumbing only.",
  },
  {
    version: "1.0.47",
    date: "2026-05-28",
    line: "Packaging only.",
  },
  {
    version: "1.0.46",
    date: "2026-05-25",
    channel: "beta",
    line: "A frozen picture recovers sooner.",
  },
  {
    version: "1.0.45",
    date: "2026-03-09",
    channel: "beta",
    line: "The health check tests UDP, not only that the process is up.",
  },
  {
    version: "1.0.44",
    date: "2026-03-05",
    channel: "beta",
    line: "The log names the codec on each track.",
  },
  {
    version: "1.0.43",
    date: "2026-03-03",
    channel: "beta",
    line: "Housekeeping only.",
  },
  {
    version: "1.0.42",
    date: "2026-03-03",
    channel: "beta",
    line: "H.264 is preferred over the other codecs.",
  },
  {
    version: "1.0.41",
    date: "2026-03-03",
    channel: "beta",
    line: "Video is forwarded a layer at a time, so a slow connection gets a smaller picture.",
  },
  {
    version: "1.0.40",
    date: "2026-03-01",
    line: "A connection caught mid-negotiation no longer wedges.",
  },
  {
    version: "1.0.39",
    date: "2026-03-01",
    line: "Documentation only.",
  },
  {
    version: "1.0.38",
    date: "2026-03-01",
    line: "Configuration loading is fixed.",
  },
  {
    version: "1.0.37",
    date: "2026-03-01",
    line: "A stale connection is evicted when the same person joins again.",
  },
];

/**
 * Images: the worker that resizes an upload and makes its thumbnail.
 *
 * It is also the thing that decodes files strangers uploaded, which is why a
 * dependency bump gets a line here and would not elsewhere.
 */
export const images: ReleaseLine[] = [
  {
    version: "1.6.2",
    date: "2026-12-26",
    line: "Video uploads in Original quality work again.",
    changes: [
      { kind: "fixed", area: "chat", text: "With Video uploads set to Original, the media worker refused every video. It now takes them. Until you update, Balanced and Small work." },
    ],
  },
  {
    version: "1.6.1",
    date: "2026-11-30",
    line: "The media worker leaves uploads that are still being checked alone until they pass.",
    changes: [
      { kind: "security", area: "self-hosting", text: "The background job that picks a picture's main colour skipped no files, so it also opened uploads still held for checking. It now waits until they've passed. Update the media worker along with the server." },
    ],
  },
  {
    version: "1.6.0",
    date: "2026-11-23",
    line: "Chat videos follow the server's Video uploads setting instead of always being shrunk to 720p at 30 fps.",
    changes: [
      { kind: "changed", area: "chat", text: "A chat video your viewers can play is kept as sent, with its location and other hidden data removed. Others are converted to AV1 at up to 2560 px and 60 fps, or smaller if the owner picks it. It needs server 1.13.0." },
    ],
  },
  {
    version: "1.6.0-beta.1",
    date: "2026-11-18",
    channel: "beta",
    line: "Beta: chat videos follow the server's Video uploads setting instead of always being shrunk to 720p at 30 fps.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A chat video your viewers can play is kept as sent, with its location and other hidden data removed. Others are converted to AV1 at up to 2560 px and 60 fps, or smaller if the owner picks it.",
      },
    ],
  },
  {
    version: "1.5.3",
    date: "2026-11-17",
    line: "A banner keeps its shape instead of being cut to a strip.",
    changes: [
      {
        kind: "changed",
        area: "settings",
        text: "Banners are fitted inside 960×1260 and never enlarged, instead of being cut to 960×492.",
      },
    ],
  },
  {
    version: "1.5.2",
    date: "2026-11-14",
    line: "Pictures you paste or upload are ready several times faster.",
    changes: [
      {
        kind: "changed",
        area: "chat",
        text: "A pasted screenshot could take ten seconds or more before it showed. The worker now spends far less effort squeezing each picture, so it's ready in a fraction of the time. Files come out about 7% bigger.",
      },
    ],
  },
  {
    version: "1.5.1",
    date: "2026-10-23",
    line: "The media worker runs on Node.js 22.23.4, with the October security fixes.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "The Docker image runs on Node.js 22.23.4, which fixes the ten issues in Node's October security release. Pull the new image and restart.",
      },
    ],
  },
  {
    version: "1.5.0",
    date: "2026-10-13",
    line: "The media worker reads and writes uploads on disk only, like the server.",
    changes: [
      {
        kind: "changed",
        text: "S3 support is gone. A worker that still has S3 settings ignores them and uses the server's data folder, where server 1.11.0 copies the old bucket.",
      },
    ],
  },
  {
    version: "1.5.0-beta.1",
    date: "2026-10-13",
    channel: "beta",
    line: "Beta: the media worker reads and writes uploads on disk only, like the server.",
    changes: [
      {
        kind: "changed",
        text: "S3 support is gone. A worker that still has S3 settings ignores them and uses the server's data folder, where server 1.11.0 copies the old bucket.",
      },
    ],
  },
  {
    version: "1.4.1",
    date: "2026-10-05",
    line: "Emoji keep their shape when the worker draws them: 128 pixels tall, up to 512 wide.",
    changes: [
      {
        kind: "changed",
        text: "A wide emoji stays wide. It's drawn 128 pixels tall at any width up to 512, the same as the server drew it before emoji moved to the worker.",
      },
    ],
  },
  {
    version: "1.4.0",
    date: "2026-10-05",
    line: "Chat videos are converted to a fresh file with their sound kept, and nothing else from the upload.",
    changes: [
      {
        kind: "security",
        text: "A video sent in chat is decoded in the locked-down ffmpeg and written out again: AV1 with AAC sound, at most 1280 pixels on the long side and 30 frames a second. Only the picture and the first sound track are kept. Needs server 1.10.53.",
      },
    ],
  },
  {
    version: "1.3.1",
    date: "2026-10-05",
    line: "Outside Docker, the worker no longer runs whatever ffmpeg it finds on your machine.",
    changes: [
      {
        kind: "security",
        area: "self-hosting",
        text: "Run in production without Docker, the worker used the system's ffmpeg to make chat-video previews, as your own user. It doesn't anymore, so those videos get no preview. They still play. Set GRYT_ALLOW_HOST_FFMPEG=1 if you want the old behaviour back. Docker and servers hosted from the app are unchanged.",
      },
    ],
  },
  {
    version: "1.3.0",
    date: "2026-10-05",
    line: "Avatars, banners and chat pictures are redrawn before anyone sees them, banners and avatars can be short videos, and video posters work again.",
    changes: [
      {
        kind: "security",
        text: "A new avatar, banner, emoji or chat picture is held back until the worker has decoded it and written a fresh copy, and only that copy is ever served. The decoding happens in its own locked-down process with no access to the server's files or keys. Needs server 1.10.51 or later.",
      },
      {
        kind: "new",
        text: "A banner or avatar can be a video. The worker turns it into a silent AV1 clip of at most ten seconds, at the card's own size, with a still frame for places that show a picture.",
      },
      {
        kind: "fixed",
        text: "Since 1.2.9 the locked-down ffmpeg couldn't start on some Linux hosts, so uploaded videos got no poster frame. It starts everywhere now, and the worker checks it at startup and logs the result.",
      },
      {
        kind: "changed",
        text: "Animated pictures keep their first 300 frames. A very long GIF used to come out as an avatar of several megabytes that every member had to download.",
      },
    ],
  },
  {
    version: "1.2.9",
    date: "2026-09-25",
    line: "The video decoder that makes poster frames now runs locked away from everything else, and the image is less than half the size.",
    changes: [
      {
        kind: "security",
        text: "ffmpeg now runs as its own user in an empty folder, with no environment, no network and no way to touch other processes. It only gets the one file it's decoding and a pipe for its output. A decoder bug in a stranger's upload can no longer reach the worker's storage or credentials.",
      },
      {
        kind: "changed",
        text: "ffmpeg is now a small build with only the formats Gryt reads, pinned and signature-checked, so the image went from about 270 MB to about 103 MB. If you set a user: for the worker in your compose file, remove it, or videos won't get posters.",
      },
    ],
  },
  {
    version: "1.2.8",
    date: "2026-09-24",
    line: "The image worker now makes the poster frame for uploaded videos, with ffmpeg locked to a short list of formats and codecs, a memory cap and a time limit. It also stores files in the right folder when the server uses filesystem storage.",
    changes: [
      {
        kind: "security",
        text: "Video poster frames used to come from whatever ffmpeg the server found on its PATH, run on a stranger's upload with no limits. The worker makes them now, and only reads mp4, webm, mkv and mov with h264, hevc, vp8, vp9 or AV1, under a 1 GiB memory cap and a time limit. Anything else gets no poster. The image is larger because it now includes ffmpeg.",
      },
      {
        kind: "fixed",
        text: "With filesystem storage and no bucket name set, thumbnails went into a folder the server never read. The worker uses the same default folder as the server now.",
      },
    ],
  },
  {
    version: "1.2.7",
    date: "2026-09-23",
    line: "The health endpoint answers on loopback only by default now, instead of on every interface.",
    changes: [
      {
        kind: "security",
        text: "The health endpoint answered on every network interface, handing anyone on the same network the worker's version and its processing counters. It binds to 127.0.0.1 by default now. The Docker image still binds every interface, since Compose publishes the port and the server dials the worker from a second container.",
      },
    ],
  },
  {
    version: "1.2.6",
    date: "2026-09-10",
    line: "Housekeeping only.",
  },
  {
    version: "1.2.5",
    date: "2026-09-04",
    line: "Packaging only.",
  },
  {
    version: "1.2.4",
    date: "2026-09-04",
    channel: "beta",
    line: "Housekeeping only.",
  },
  {
    version: "1.2.3",
    date: "2026-08-29",
    channel: "beta",
    line: "sharp 0.35, and one fewer dependency parsing files strangers uploaded.",
  },
  {
    version: "1.2.2",
    date: "2026-08-13",
    line: "Packaging only.",
  },
  {
    version: "1.2.1",
    date: "2026-08-08",
    channel: "beta",
    line: "It says which version it is, so the server can tell.",
  },
  {
    version: "1.2.0",
    date: "2026-08-08",
    channel: "beta",
    line: "node:sqlite instead of better-sqlite3, so there is no native rebuild.",
  },
  {
    version: "1.1.0",
    date: "2026-08-07",
    channel: "beta",
    line: "Every upload has its dominant colour worked out while the thumbnail is made, and avatar thumbnails that came out too small are rebuilt.",
  },
  {
    version: "1.0.6",
    date: "2026-03-09",
    channel: "beta",
    line: "A smaller image, with the native build toolchain taken out of it.",
  },
  {
    version: "1.0.5",
    date: "2026-03-01",
    line: "Object storage is set up asynchronously, and its errors are reported.",
  },
  {
    version: "1.0.4",
    date: "2026-02-28",
    line: "Release plumbing only.",
  },
  {
    version: "1.0.3",
    date: "2026-02-28",
    line: "The health check works, and the data directory is created with the permissions it needs.",
  },
  {
    version: "1.0.2",
    date: "2026-02-28",
    line: "The first build: thumbnails and avatar compression, on amd64 and arm64.",
  },
];

/**
 * GrytRS, the native desktop app. It has version numbers of its own, so its
 * What's new reads this list rather than app.
 */
export const grytrs: ReleaseLine[] = [
  {
    version: "1.1.35",
    date: "2027-01-02",
    line: "With Gryt laying out shared pages itself, more of what moves and shines on a page is there.",
    changes: [
      { kind: "fixed", area: "voice", text: "With Lay out shared pages in Gryt turned on, things that a site's own code moves now move, such as on Stripe and GitHub." },
      { kind: "fixed", area: "voice", text: "Pictures that are too wide for their place shrink without being stretched, and pie charts and colour wheels show up." },
      { kind: "fixed", area: "voice", text: "Headings that a site wants evenly broken are, and text cut off after a few lines ends with …" },
      { kind: "fixed", area: "voice", text: "Patterns in a box with round corners are only round at the corners." },
    ],
  },
  {
    version: "1.1.34",
    date: "2027-01-02",
    line: "You can talk on servers that haven't moved to the Rust version, and their owners see that it's time to upgrade.",
    changes: [
      { kind: "fixed", area: "voice", text: "Voice works on most servers that still run the older version. Camera and screen sharing need the new one, and Gryt says so when you try." },
      { kind: "new", area: "servers", text: "If you run a server on a version that's no longer supported, a bar says so and links to the upgrade guide." },
      { kind: "fixed", area: "voice", text: "A DM call says why when it can't start on a server." },
      { kind: "fixed", area: "voice", text: "With Lay out shared pages in Gryt turned on, text cut off after a few lines and boxes with a set shape get the right height." },
    ],
  },
  {
    version: "1.1.33",
    date: "2027-01-02",
    line: "Pages in the shared browser use their own fonts, and removing a device can't remove the wrong one.",
    changes: [
      { kind: "fixed", area: "voice", text: "Sites that use Google Fonts show them in the shared browser. Many came with a stand-in font." },
      { kind: "changed", area: "voice", text: "With Lay out shared pages in Gryt turned on, letters show at once in fields with several lines too, and more sites look as they should. It's in Settings, under Advanced." },
      { kind: "fixed", area: "chat", text: "If you remove a device that's already gone, this one keeps its encrypted chats." },
    ],
  },
  {
    version: "1.1.32",
    date: "2027-01-02",
    line: "A first try at shared pages that feel local, and encrypted messages that wait until they can go out.",
    changes: [
      { kind: "new", area: "voice", text: "Gryt can lay out the shared browser's pages itself, so pointing and scrolling don't wait for the server. Some sites still look a bit off, so it's off until you turn on Lay out shared pages in Gryt in Settings, under Advanced." },
      { kind: "new", area: "voice", text: "When the window is too narrow for both the call and the chat, a button switches between them." },
      { kind: "new", area: "chat", text: "A new device asks the other person for the messages it missed in an encrypted chat. Those say who shared them." },
      { kind: "fixed", area: "chat", text: "Encrypted messages wait and go out when they can, also after a restart. So do edits, deletes, reactions and files." },
      { kind: "fixed", area: "voice", text: "A screen share you start watching right after you join a call shows its picture sooner, and no longer stays empty." },
      { kind: "fixed", area: "voice", text: "If voice can't start, the call says so and lets you try again. It used to say Connecting forever." },
      { kind: "changed", area: "servers", text: "Point at somebody in the collapsed member list to see their name and status." },
      { kind: "changed", area: "servers", text: "An open drawer darkens what's behind it, and a click there closes it." },
    ],
  },
  {
    version: "1.1.31",
    date: "2027-01-01",
    line: "Typing in the shared browser keeps up, and films go on when you come back to their tab.",
    changes: [
      { kind: "fixed", area: "voice", text: "What you type in the shared browser stays on the screen when the server is slow. It used to disappear and come back. Fields with several lines still wait for the server." },
      { kind: "fixed", area: "voice", text: "A video in the shared browser no longer stands still when you come back to its tab." },
      { kind: "fixed", area: "voice", text: "Somebody who joins a screen share sees it at once, also when nothing on that screen moves. On Windows and Mac they could look at an empty tile until something changed." },
      { kind: "fixed", area: "voice", text: "A voice channel without a text chat no longer opens an empty page when you put the call away." },
      { kind: "fixed", area: "voice", text: "The edge of the call follows your mouse when you drag it." },
      { kind: "fixed", area: "voice", text: "The letters in the shared browser's address field keep their size when you click it." },
    ],
  },
  {
    version: "1.1.30",
    date: "2027-01-01",
    line: "The shared browser scrolls, types and reacts on your own computer.",
    changes: [
      { kind: "changed", area: "voice", text: "Update the app to use the shared browser on a server with the newest version. Older apps draw some pages wrong there." },
      { kind: "new", area: "voice", text: "You can add, change and remove the shortcuts on the shared browser's new tab. The star in the address bar saves a page there." },
      { kind: "new", area: "voice", text: "Roles decide who can click, go to addresses, change tabs, edit favorites and clear data in a public browser. In your own private browser you choose that for the people you let in." },
      { kind: "changed", area: "voice", text: "Cards, pictures and buttons in the shared browser react as soon as you point at them, and their fades are smooth. Pages that scroll in a box no longer wait for the server." },
      { kind: "changed", area: "voice", text: "The shared browser's menu is much shorter, and minimize, fullscreen and close are on the tab row." },
      { kind: "changed", area: "voice", text: "Choose how large everyone's cursors are on your screen, and whether they have names. Click your own picture in the shared browser to find it." },
      { kind: "changed", area: "voice", text: "The history of a private browser is only shown to the one who opened it." },
      { kind: "fixed", area: "voice", text: "Letters no longer flash while you type in the shared browser, and a new tab no longer flashes white." },
      { kind: "fixed", area: "voice", text: "A page that asks for a passkey no longer freezes in the shared browser. Pick another way to sign in there." },
      { kind: "fixed", area: "voice", text: "Opening a voice channel without a text chat no longer shows an error." },
      { kind: "fixed", area: "settings", text: "Gryt asks before it links a Mac to another identity than the one in your iCloud Keychain." },
    ],
  },
  {
    version: "1.1.29",
    date: "2027-01-01",
    line: "A newly linked computer keeps its private messages.",
    changes: [
      { kind: "fixed", area: "chat", text: "A computer you've just linked keeps its private messages when you restart Gryt. If it had no servers from before, the first restart used to clear them there. Your other devices kept theirs." },
      { kind: "changed", area: "voice", text: "The shared browser takes much less of the server's processor while a page stands still." },
      { kind: "fixed", area: "voice", text: "What you do right after opening the shared browser isn't lost any more." },
      { kind: "fixed", area: "voice", text: "Drawings with another site's picture in them no longer stay black in a shared browser tab that's in the background." },
    ],
  },
  {
    version: "1.1.28",
    date: "2027-01-01",
    line: "The shared browser reacts at once, and you can keep favorite gifs.",
    changes: [
      { kind: "new", area: "chat", text: "Right-click a gif to add it to your favorites. They come first in the picker, and follow you between your devices on that server." },
      { kind: "new", area: "voice", text: "A tab in the shared browser shows a spinner while its page loads." },
      { kind: "changed", area: "voice", text: "Buttons and links in the shared browser react the moment you or somebody else points at them or presses them, and letters show as you type." },
      { kind: "changed", area: "voice", text: "Pages in the shared browser fill the window whatever its shape, without grey bars. With several people in a tab, the lowest window decides." },
      { kind: "changed", area: "voice", text: "The channel list marks the browser tab when that's what you're looking at, and not the chat behind it." },
      { kind: "fixed", area: "voice", text: "Icons, buttons, headings and shadows on YouTube and other sites look right in the shared browser." },
      { kind: "fixed", area: "voice", text: "What you do in the shared browser right after joining the call no longer gets lost." },
      { kind: "fixed", area: "voice", text: "Opening the shared browser no longer says that text chat is disabled." },
      { kind: "fixed", area: "chat", text: "A gif shows as soon as you post it, and the gifs in the picker load evenly." },
      { kind: "changed", area: "chat", text: "Bold, links, code and lists look finished while you write the message." },
      { kind: "changed", area: "self-hosting", text: "A new server prints a setup code in its log. Join with it as the invite code to become the owner, or join from the same machine." },
      { kind: "changed", area: "self-hosting", text: "Update the app before the server. On a 1.1.25 server, app 1.1.27 and older gets signed out after about half an hour." },
    ],
  },
  {
    version: "1.1.27",
    date: "2026-12-31",
    line: "Gifs in chat, and background packs that add in seconds.",
    changes: [
      { kind: "new", area: "chat", text: "Search for gifs in the emoji picker and post one with a click. Whoever runs the server pastes a GIPHY key under Chat in the server settings first. The searches go through the server, so GIPHY doesn't see who is searching." },
      { kind: "new", area: "chat", text: "A link to a gif on Tenor, GIPHY or KLIPY shows up as the gif." },
      { kind: "new", area: "voice", text: "A voice channel shows how long its call has been going." },
      { kind: "new", area: "voice", text: "Pages in the shared browser show checkboxes, sliders, progress bars, the choice in a drop-down and struck-through text." },
      { kind: "fixed", area: "voice", text: "Background packs for the shared browser add in seconds. On a small server they could stop halfway, and the message didn't say why." },
      { kind: "fixed", area: "voice", text: "Browsing pages full of photos uses much less memory." },
      { kind: "fixed", area: "chat", text: "The member list shows AFK right away." },
      { kind: "changed", area: "settings", text: "Text fields have an edge you can see." },
      { kind: "changed", area: "settings", text: "The console looks like a window, and stays at the latest line until you scroll up." },
      { kind: "fixed", area: "settings", text: "The buttons to minimise, maximise and close no longer show as empty boxes on older versions of Windows." },
    ],
  },
  {
    version: "1.1.26",
    date: "2026-12-31",
    line: "Gryt draws the shared browser's pages itself, for everyone.",
    changes: [
      { kind: "changed", area: "voice", text: "You don't have to turn on a setting to get sharp shared pages any more. Text is sharp at any size, and you can each be in a tab of your own. If a page looks wrong, turn off Draw shared pages in Gryt under Advanced to get a video of it instead. The server needs an update for this." },
      { kind: "new", area: "voice", text: "Pick the pictures behind a new tab. Whoever runs the server can add their own, or download packs like Gryt City, Pirates and Nordic Fantasy, under Browser in the server settings." },
      { kind: "new", area: "voice", text: "Boxes and frames that scroll on a page have scrollbars, and you can see what's selected inside frames." },
      { kind: "fixed", area: "voice", text: "Pictures on rounded cards and round profile pictures keep their shape." },
      { kind: "fixed", area: "voice", text: "Drawings a site won't let others copy now show up on the page." },
      { kind: "fixed", area: "voice", text: "Long videos on YouTube's dark page no longer switch the whole page to video." },
      { kind: "fixed", area: "voice", text: "If the server stops sending a page, the video takes over. Before, an old page stayed on screen." },
      { kind: "fixed", area: "voice", text: "Password fields always show dots." },
    ],
  },
  {
    version: "1.1.25",
    date: "2026-12-31",
    line: "Private browsers stay private until you share them.",
    changes: [
      { kind: "changed", area: "voice", text: "Nobody sees your private browser until you show it. Pick No, Watch or Use for each person, or for everyone in the call. Others can ask to watch. The server needs an update for this." },
      { kind: "new", area: "voice", text: "Open a browser in incognito. It starts empty, and everything in it is deleted when it closes." },
      { kind: "new", area: "voice", text: "A public browser keeps its tabs, bookmarks and history for next time. Sign-ins are still deleted. What it keeps isn't encrypted on the server, so use incognito for anything you don't want kept." },
      { kind: "changed", area: "voice", text: "On pages Gryt draws itself, things that move glide instead of jumping, and spinners spin." },
      { kind: "changed", area: "voice", text: "Those pages also have Gryt's own scrollbar, and use much less data. The video of the page is only fetched when something on it needs it." },
      { kind: "fixed", area: "voice", text: "Opening and closing browsers many times in a row no longer locks everyone out for a minute." },
      { kind: "fixed", area: "voice", text: "A browser you open again right after closing it comes back as you left it." },
    ],
  },
  {
    version: "1.1.24",
    date: "2026-12-31",
    line: "Tab groups, several browsers at once, and livelier cursors.",
    changes: [
      { kind: "new", area: "voice", text: "These are for shared pages that Gryt draws itself. Turn on Draw shared pages in Gryt under Advanced. The server needs an update too." },
      { kind: "new", area: "voice", text: "Put tabs in groups, name them, and open a closed group again later." },
      { kind: "new", area: "voice", text: "Closing a tab closes it for you. It stays for the others until everyone has closed it, or you can close it for everyone." },
      { kind: "new", area: "voice", text: "A private browser remembers its groups and tabs. When you open it again they're back, and only the tab you're in is loaded." },
      { kind: "new", area: "voice", text: "A server can have several shared browsers open at once." },
      { kind: "new", area: "voice", text: "Find words on a page, zoom, save bookmarks and look through the history." },
      { kind: "new", area: "voice", text: "Other people's cursors turn into a hand over buttons and links, and a click gives off sparks. You see them on the new tab too." },
      { kind: "new", area: "voice", text: "Pages use the site's own fonts, and cookie boxes, maps and other parts from another site are shown." },
      { kind: "changed", area: "voice", text: "Sound and AV1 videos come straight from the site." },
      { kind: "changed", area: "voice", text: "A shared page is the same size for everyone, 1920 wide, and your window only scales it. It used to change with whoever was using it, and could turn into the phone version of a site." },
      { kind: "changed", area: "voice", text: "Charts, maps and 3D graphics on a page are sharp, in every tab." },
      { kind: "fixed", area: "voice", text: "Videos no longer stop after two seconds when nothing else in the window moves." },
      { kind: "fixed", area: "voice", text: "Clicks land where you point when the page has another shape than your window." },
    ],
  },
  {
    version: "1.1.23",
    date: "2026-12-31",
    line: "The shared browser draws pages itself, and everybody gets their own tab.",
    changes: [
      { kind: "new", area: "voice", text: "Gryt can draw the shared browser's pages itself, so text is sharp at any size. Turn on Draw shared pages in Gryt under Advanced. It's still being built, so some pages look wrong. The server needs an update for this." },
      { kind: "new", area: "voice", text: "With that on, you can be in one tab while someone else is in another, and you each scroll on your own. The tabs show who is where." },
      { kind: "new", area: "voice", text: "Everybody can hover the page at the same time." },
      { kind: "new", area: "voice", text: "Videos play from the site's own data, up to 1080p, and several can play at once. You hear every tab, and muting one is only for you." },
      { kind: "new", area: "voice", text: "Someone further up or down the page shows as their picture at the edge. Click it to go to where they are." },
      { kind: "new", area: "voice", text: "Hide everybody's cursors from the shared browser's menu, for when you watch a video." },
      { kind: "changed", area: "voice", text: "Your cursor takes its color from your profile picture, or you pick your own." },
      { kind: "changed", area: "voice", text: "Cursors lean and swing a little as they move." },
    ],
  },
  {
    version: "1.1.22",
    date: "2026-12-31",
    line: "Gryt in your language, and a better shared browser.",
    changes: [
      { kind: "new", area: "settings", text: "Gryt can speak your language. Pick one under Settings → Appearance → Display, and the app downloads it and switches right away. Norwegian is first, and you can help add yours at github.com/Gryt-chat/languages." },
      { kind: "new", area: "settings", text: "On the very first launch the app opens in your computer's language, if Gryt has it." },
      { kind: "new", area: "settings", text: "Languages that aren't finished show how far they are, and you can help translate them right from the app." },
      { kind: "new", area: "voice", text: "Right-click a tab in the shared browser to reload it, duplicate it, copy its link, bring back a closed tab or close the others. The server needs an update for this." },
      { kind: "new", area: "voice", text: "Drag tabs in the shared browser into another order, and click the speaker on a tab to mute only that one. The server needs an update for this." },
      { kind: "changed", area: "voice", text: "The open tab in the shared browser shows the faces of everybody in it." },
      { kind: "fixed", area: "voice", text: "The shared browser played at full volume when the slider said 50%. Half is half now, so it's quieter until you turn it up." },
      { kind: "fixed", area: "voice", text: "Videos in the shared browser stutter less on servers without a graphics card. The server needs an update for this." },
      { kind: "changed", area: "voice", text: "Preset 3 now stops where the member list turns into faces, so the chat keeps its width." },
      { kind: "fixed", area: "chat", text: "GIFs in chat play again, in the message and when you open them." },
      { kind: "changed", area: "chat", text: "Opening a picture lifts it out of the chat, and closing it sets it back down in its spot." },
      { kind: "fixed", area: "chat", text: "Emoji that wrapped to a new line are drawn again." },
      { kind: "fixed", area: "chat", text: "Scrolling past a server's video banner is smooth again." },
      { kind: "changed", area: "settings", text: "The F2 console is a window you can move and resize. The latest line is at the bottom, and arrow up finds the commands you sent before." },
      { kind: "new", area: "settings", text: "A debug panel for the shared browser shows what holds the picture up. Turn it on under Advanced." },
    ],
  },
  {
    version: "1.1.21",
    date: "2026-12-30",
    line: "Clearer voices and steadier screen shares.",
    changes: [
      { kind: "fixed", area: "voice", text: "Voices stay clear when the network delivers them unevenly. They could sound watery even when nothing was lost." },
      { kind: "fixed", area: "voice", text: "Screen shares try every address a server has, so two people on the same network no longer go the long way round. Their sound is steadier and the picture drops to a low quality less often." },
      { kind: "fixed", area: "voice", text: "If the way to the server stops working in the middle of a call, voices and shares find another one." },
      { kind: "fixed", area: "voice", text: "The volume you set on someone's share stays when they or you reconnect." },
      { kind: "new", area: "voice", text: "The shared browser has a right-click menu and the usual mouse pointers, and shows where a link goes. The server needs an update for this." },
      { kind: "new", area: "voice", text: "The shared browser has its own volume, 50% until you change it." },
      { kind: "new", area: "voice", text: "The browser button in the call bar has a menu, where you can stop watching or change the volume." },
      { kind: "changed", area: "voice", text: "The shared browser has a new tab page with a search field, and more room for the page." },
      { kind: "new", area: "voice", text: "Tabs in the shared browser open and close with an animation. Pick another one under Animations in its menu, or turn them off." },
      { kind: "changed", area: "voice", text: "The voice panel's presets have new widths, and there's a third one." },
      { kind: "fixed", area: "voice", text: "A hidden call comes back as wide as it was." },
      { kind: "fixed", area: "chat", text: "Looping pictures and chat videos no longer flicker on Windows." },
      { kind: "changed", area: "settings", text: "The debug panels are solid and stay where you drop them." },
      { kind: "new", area: "settings", text: "Type connection in the F2 console to see which address your call uses and how fast it answers." },
    ],
  },
  {
    version: "1.1.20",
    date: "2026-12-30",
    line: "Gryt City moves in behind the shared browser's new tab page.",
    changes: [
      { kind: "new", area: "voice", text: "New tabs in the shared browser show a picture from Gryt City. There are ten of them." },
      { kind: "changed", area: "voice", text: "The shared browser's address bar searches with Google when you don't type an address. Click outside it to stop typing in it." },
      { kind: "changed", area: "voice", text: "Closing the shared browser's last tab closes the browser, and it has an exit button. If other people are using it, it stays open for them." },
      { kind: "fixed", area: "voice", text: "Resizing the shared browser could leave the page blank. The server needs an update for this." },
      { kind: "fixed", area: "chat", text: "Errors say what went wrong when the server gives a reason, where some used to say only \"Something went wrong\"." },
    ],
  },
  {
    version: "1.1.19",
    date: "2026-12-30",
    line: "The shared browser is one of the people in the call, and a server can have several owners.",
    changes: [
      { kind: "changed", area: "voice", text: "The shared browser sits in the call and in the channel list, with the site's icon and title. Make it small and you still hear it, without the picture. It has its own volume." },
      { kind: "changed", area: "voice", text: "New tabs and address bar for the shared browser, with the rest in one menu. An empty tab shows the last sites you had open." },
      { kind: "new", area: "voice", text: "The shared browser's page is as big as your window, and you can pick a sharp or a smooth picture. You also see who's watching and who only listens. The server needs an update for this." },
      { kind: "fixed", area: "voice", text: "On Windows, the shared browser fills the screen in fullscreen. It kept its old size, with the desktop showing around it." },
      { kind: "fixed", area: "voice", text: "In a narrow window, the call's buttons no longer sit on top of each other." },
      { kind: "new", area: "servers", text: "The main owner can make other people owners too. Permissions shows what only owners can do. The server needs an update for this." },
      { kind: "fixed", area: "chat", text: "Clicking beside a picture no longer opens it." },
      { kind: "fixed", area: "servers", text: "Moving banners and avatars no longer blink or start over, like when a call changes size." },
    ],
  },
  {
    version: "1.1.18",
    date: "2026-12-30",
    line: "Push-to-mute no longer leaves you muted, and voice messages work in channels.",
    changes: [
      { kind: "fixed", area: "voice", text: "Tapping push-to-mute while Gryt was in the background could leave you muted. A tap on push-to-talk could leave you talking." },
      { kind: "fixed", area: "voice", text: "On Windows, voice keeps going when a speaker or microphone comes or goes, like when a monitor switches input." },
      { kind: "fixed", area: "voice", text: "The ring around someone talking stays lit until they stop. It used to blink." },
      { kind: "new", area: "voice", text: "Gryt tells you when it deafens you for being away, and you can turn that off in Voice settings. On Windows, using a controller no longer counts as being away." },
      { kind: "new", area: "chat", text: "Send voice messages in a server's channels. The server needs an update too." },
      { kind: "new", area: "voice", text: "Open a browser in a voice channel and use it together, on servers that have turned it on. Roles decide who can open or join one." },
      { kind: "changed", area: "chat", text: "A channel's banner shows its colours while it loads, and a video banner no longer starts over when you scroll." },
      { kind: "changed", area: "servers", text: "In a phone-sized window, a server's header is the same height with or without a banner." },
      { kind: "fixed", area: "servers", text: "Servers no longer look offline when your network has IPv6 that doesn't work." },
      { kind: "fixed", area: "chat", text: "An emoji that's still loading shows a faint circle again." },
    ],
  },
  {
    version: "1.1.17",
    date: "2026-12-30",
    line: "Record voice messages on Windows, and pages with big pictures open without a hitch.",
    changes: [
      { kind: "new", area: "chat", text: "On Windows, record a voice message with the microphone button in a chat with one person." },
      { kind: "fixed", area: "settings", text: "On Windows, opening a page with big pictures, like About, no longer freezes the app for a moment. A picture drawn small can show up a moment late the first time." },
      { kind: "fixed", area: "chat", text: "The search window says System for the server's own messages. It said Someone." },
    ],
  },
  {
    version: "1.1.16",
    date: "2026-12-29",
    line: "A chat you hide is gone from the list, and emoji are smoother on Windows.",
    changes: [
      { kind: "changed", area: "chat", text: "The Hidden section in the message list is gone. If you hide a chat with a friend, they're under Friends. A new message or a search brings the chat back." },
      { kind: "fixed", area: "chat", text: "On Windows, scrolling no longer stutters when emoji show up for the first time. A new one can be blank for a moment." },
    ],
  },
  {
    version: "1.1.15",
    date: "2026-12-29",
    line: "Your friends are in the message list, and a small window behaves more like the phone app.",
    changes: [
      { kind: "changed", area: "chat", text: "Friends you haven't written to are listed under your chats. The Friends button is gone, and friend requests have their own row." },
      { kind: "new", area: "chat", text: "Add somebody as a friend from the panel beside your chat with them." },
      { kind: "new", area: "servers", text: "In a small window, the server page shows the server's banner, and a click on its name opens the server menu." },
      { kind: "changed", area: "settings", text: "In a small window, the tabs at the bottom slide from one to the next." },
      { kind: "changed", area: "chat", text: "The reaction bar shows when you point at the message itself, not at the picture or name beside it." },
      { kind: "new", area: "settings", text: "The log you open with F2 is ready to type in, and shows its commands in a menu. Arrow keys, Enter and Tab work." },
      { kind: "fixed", area: "chat", text: "Message on somebody's card opens the chat when you've never written to them. Before, nothing happened." },
      { kind: "fixed", area: "chat", text: "Pictures, videos, invites and the reaction bar no longer run off the edge of a small window." },
      { kind: "fixed", area: "chat", text: "Going back to the message list in a small window no longer keeps the last chat's theme." },
    ],
  },
  {
    version: "1.1.14",
    date: "2026-12-29",
    line: "Record voice messages on a Mac, and a fix for a window that stayed dimmed.",
    changes: [
      { kind: "new", area: "chat", text: "On a Mac, record a voice message with the microphone button in a chat with one person." },
      { kind: "new", area: "voice", text: "In a small window, a call has a button that opens the voice channel's text chat." },
      { kind: "changed", area: "servers", text: "Server settings are a page with a list in a small window." },
      { kind: "fixed", area: "settings", text: "The app no longer stays half dimmed after you make a wide window small." },
      { kind: "fixed", area: "chat", text: "The sound wave in a sent voice message shows as bars instead of a solid block." },
      { kind: "fixed", area: "voice", text: "Clicking in the call sheet in a small window no longer clicks the channels behind it." },
      { kind: "fixed", area: "servers", text: "The page for a server that doesn't answer fits in a small window." },
    ],
  },
  {
    version: "1.1.13",
    date: "2026-12-29",
    line: "More of the phone app in a small window, and a list of who you've blocked.",
    changes: [
      { kind: "new", area: "settings", text: "A small window has the phone's Notifications tab and its You page, with your settings in groups." },
      { kind: "new", area: "chat", text: "In a small window, click a channel's name to search it, see what's pinned, set its notifications or mark it as read." },
      { kind: "new", area: "chat", text: "Right-click a chat to mark it as unread." },
      { kind: "new", area: "settings", text: "Privacy settings list everybody you've blocked, on every server, and you can unblock them there." },
      { kind: "changed", area: "settings", text: "In a small window, dialogs come up from the bottom like on the phone. Drag one down to close it." },
      { kind: "changed", area: "chat", text: "Chat info, search and threads open as pages in a small window. You couldn't open chat info or search there before." },
      { kind: "changed", area: "settings", text: "The Appearance page is faster to draw." },
      { kind: "fixed", area: "chat", text: "Pressing Escape while replying keeps what you've written." },
      { kind: "fixed", area: "chat", text: "With a picture theme in light mode, the top of the chat is the same colour as the chat under it." },
      { kind: "fixed", area: "chat", text: "The emoji picker fits in a small window." },
    ],
  },
  {
    version: "1.1.12",
    date: "2026-12-29",
    line: "A small window looks and works like the phone app.",
    changes: [
      { kind: "new", area: "settings", text: "A phone-sized window has the phone's tab bar, server page and drawers. Pages slide in, and you can drag them back." },
      { kind: "changed", area: "settings", text: "In a narrow window, point at either edge to open the sidebar or a chat's info. Call buttons are in the sidebar." },
      { kind: "changed", area: "chat", text: "A chat's name, picture and buttons at the top look like the phone's, and messages scroll behind them." },
      { kind: "changed", area: "chat", text: "Messages pass behind the message box, and a chat theme's picture fits between it and the header." },
      { kind: "changed", area: "settings", text: "Panels grow and shrink instead of popping in and out." },
      { kind: "fixed", area: "voice", text: "A call fits in a small window, and closes its sheet when you make the window bigger." },
      { kind: "fixed", area: "settings", text: "Clicking behind an open window like New message no longer opens what's under it." },
      { kind: "fixed", area: "chat", text: "Search and New message no longer skip a server after you've been in a call." },
    ],
  },
  {
    version: "1.1.11",
    date: "2026-12-29",
    line: "Messages open on your last chat, and one search finds everything.",
    changes: [
      { kind: "new", area: "chat", text: "Search finds your chats, people and messages on every server you're connected to. Open it with Ctrl K, or ⌘K on a Mac." },
      { kind: "changed", area: "chat", text: "The messages page opens on your last chat, and the list shows the last message in each one." },
      { kind: "changed", area: "chat", text: "Friends, message requests and a chat's themes slide in as pages, like on the phone." },
      { kind: "fixed", area: "voice", text: "A call with a friend fits in the window. In a narrow window, you can mute and leave a call without opening the drawer." },
    ],
  },
  {
    version: "1.1.10",
    date: "2026-12-29",
    line: "In a narrow window, your servers and channels share one drawer.",
    changes: [
      { kind: "changed", area: "servers", text: "When the window is narrow, the server list hides too, so the chat gets the whole width. Open both from the button by the channel name, or from the left edge." },
      { kind: "changed", area: "servers", text: "The channel list always shows names. The version with only icons is gone." },
    ],
  },
  {
    version: "1.1.9",
    date: "2026-12-29",
    line: "The chat grows and shrinks smoothly between mini mode and the full window.",
    changes: [
      { kind: "changed", area: "chat", text: "Going between mini mode and the full window is one smooth movement." },
    ],
  },
  {
    version: "1.1.8",
    date: "2026-12-29",
    line: "Sharing your screen works again.",
    changes: [
      { kind: "new", area: "servers", text: "In a narrow window, the drawer on the left has your servers in it too." },
      { kind: "new", area: "settings", text: "The tray menu has Restart Gryt, for when something breaks. It asks what went wrong when it's back." },
      { kind: "changed", area: "voice", text: "The list of windows you can share updates as you open and close them." },
      { kind: "fixed", area: "voice", text: "The Share button sat outside the window picker, so clicking it closed the picker and shared nothing." },
      { kind: "fixed", area: "voice", text: "A share stays within the server's video limit. Going over it made the picture stop for everyone watching." },
      { kind: "fixed", area: "voice", text: "People in the call see your share even when you're looking at another server." },
      { kind: "fixed", area: "voice", text: "Voices catch up when the sound falls behind, instead of staying late and garbled." },
    ],
  },
  {
    version: "1.1.7",
    date: "2026-12-29",
    line: "Message requests, a much smaller download, and noise suppression you install when you want it.",
    changes: [
      { kind: "new", area: "chat", text: "Somebody who isn't your friend can send you one message. You decide if you accept it, delete it or block them. The server needs this version too." },
      { kind: "new", area: "chat", text: "Add or remove files when you edit a message in an encrypted chat." },
      { kind: "new", area: "chat", text: "Lines like \"joined the server\" show the time." },
      { kind: "changed", area: "settings", text: "The download is a lot smaller. On a Mac it goes from 134 MB to 22 MB." },
      { kind: "changed", area: "voice", text: "Noise suppression isn't in the download any more. You install it in Voice settings, and it's 12 MB." },
      { kind: "changed", area: "servers", text: "Servers you host on your computer run in a program of their own. Gryt downloads it the first time." },
      { kind: "changed", area: "chat", text: "Theme pictures are downloaded when you use them, and 19 themes have a new picture." },
      { kind: "changed", area: "chat", text: "The side panels leave the chat its width. When there's no room, they open on top of it." },
      { kind: "changed", area: "servers", text: "The pages in a page channel only show in the channel list while you're in it." },
      { kind: "changed", area: "settings", text: "The window can be as narrow as a phone." },
      { kind: "changed", area: "chat", text: "Pins in a direct message are in its info panel. The button at the top is gone." },
      { kind: "changed", area: "chat", text: "The notice about encryption only shows in a direct message when the other person doesn't encrypt." },
      { kind: "fixed", area: "voice", text: "On a Mac, sharing a Safari window keeps its sound. So does an app that starts playing after you shared it." },
      { kind: "fixed", area: "chat", text: "Older messages keep loading when you've blocked somebody. The server needs this version too." },
      { kind: "fixed", area: "chat", text: "A new message no longer shows as unread in the encrypted direct message or group you have open." },
      { kind: "fixed", area: "chat", text: "Closing the info panel in a direct message no longer leaves a thin strip beside the chat." },
      { kind: "fixed", area: "chat", text: "The message behind the plus menu no longer lights up when you point at the menu." },
      { kind: "fixed", area: "chat", text: "Pressing the plus button again closes its menu." },
      { kind: "fixed", area: "settings", text: "The taskbar and Alt-Tab previews on Windows keep the window's shape after you resize it." },
    ],
  },
  {
    version: "1.1.6",
    date: "2026-12-27",
    line: "100 painted backgrounds, themes from your own pictures, and new chat bubbles.",
    changes: [
      { kind: "new", area: "chat", text: "Make a theme from your own picture. Add a light one, a dark one or both, and Gryt picks colours that go with them. If you only add one, it makes the other. The server needs this version too." },
      { kind: "new", area: "servers", text: "Give your whole server a theme made from pictures, under Server settings. Members are asked if they want to see it." },
      { kind: "new", area: "chat", text: "Copy a prompt for an image generator that gives you a matching day and night picture for a theme." },
      { kind: "new", area: "chat", text: "55 more painted backgrounds, so there are 100 to pick from. All of them are a lot sharper." },
      { kind: "new", area: "chat", text: "Add or remove attachments when you edit a message. The server needs this version too." },
      { kind: "changed", area: "chat", text: "Bubbles have a new look, in channels as well as in direct messages." },
      { kind: "changed", area: "chat", text: "The background fills the whole chat, behind the message box too." },
      { kind: "changed", area: "chat", text: "Lines like \"joined the server\" are small and centred in every layout." },
      { kind: "changed", area: "chat", text: "Direct messages in the list show only the face and the name." },
      { kind: "changed", area: "chat", text: "Shared pictures in a direct message open inside Gryt, and other shared files take you to their message." },
      { kind: "fixed", area: "chat", text: "Links, grey text and buttons are easier to read in chats with a theme." },
      { kind: "fixed", area: "chat", text: "The direct messages button shows how many messages and friend requests are waiting." },
      { kind: "fixed", area: "chat", text: "Conversations from your other servers show their unread count in the list." },
      { kind: "fixed", area: "servers", text: "A server's icon shows new messages while you're in your direct messages." },
      { kind: "fixed", area: "chat", text: "The bar with reactions and replies shows up on every message you point at, not only the last one." },
      { kind: "fixed", area: "chat", text: "Emoji no longer show a brown dot while they load." },
    ],
  },
  {
    version: "1.1.5",
    date: "2026-12-27",
    line: "45 painted backgrounds for your chats, and linking a device shows every step.",
    changes: [
      { kind: "new", area: "chat", text: "Pick one of 45 painted backgrounds for a direct message. The whole app takes its colours while that chat is open. They're made with AI for now, and we're working with an artist to replace them. The server needs this version too." },
      { kind: "changed", area: "chat", text: "The theme picker shows the pictures at a proper size, and colour themes show a small chat." },
      { kind: "changed", area: "chat", text: "When somebody changes the theme, the chat says which one they picked." },
      { kind: "changed", area: "settings", text: "Linking a device shows what's done, what's happening and what's left, on both devices. It asks before you quit halfway." },
      { kind: "changed", area: "chat", text: "Link cards lose the coloured line on their left side." },
      { kind: "fixed", area: "servers", text: "The tour of your server isn't offered again on your other devices once you've seen it. The server needs this version too." },
      { kind: "fixed", area: "chat", text: "A © or ™ in a message stays a letter instead of turning into an emoji." },
      { kind: "fixed", area: "settings", text: "Settings and Server settings close when you click outside them." },
      { kind: "fixed", area: "servers", text: "Closing Server settings no longer asks about unsaved changes you didn't make." },
    ],
  },
  {
    version: "1.1.4",
    date: "2026-12-27",
    line: "Twitch cards get a proper loading state, and bios drop Twitch's tagline.",
    changes: [
      { kind: "changed", area: "chat", text: "While a Twitch card loads, it shows a shimmering placeholder instead of looking like an offline channel." },
      { kind: "fixed", area: "chat", text: "Twitch bios no longer end with \"streams live on Twitch! Check out their videos…\"." },
    ],
  },
  {
    version: "1.1.3",
    date: "2026-12-27",
    line: "Twitch cards show the channel's banner and keep up with the stream, and linking a new device works again.",
    changes: [
      { kind: "changed", area: "chat", text: "Twitch cards show more. An offline channel shows its banner, bio, followers and when it last streamed. A live one shows how long it's been on. The server needs this version too." },
      { kind: "changed", area: "chat", text: "A Twitch card catches a stream going live or offline within a couple of minutes." },
      { kind: "new", area: "chat", text: "A link to a Twitch channel that doesn't exist gets a card saying so." },
      { kind: "fixed", area: "settings", text: "Linking a new device no longer stops with a message that the sign-in is too old." },
      { kind: "fixed", area: "settings", text: "When you open Link a new device, you can type the code straight away. Escape closes it instead of Settings." },
    ],
  },
  {
    version: "1.1.2",
    date: "2026-12-27",
    line: "See readme pages as they'll look while you edit them, and Twitch links get a card of their own.",
    changes: [
      { kind: "new", area: "chat", text: "The page editor has a Live view. Headings, bold, lists, quotes and code look like they will on the page, and the markdown marks only show on the line you're on. Switch to Markdown next to the title for the plain text with the preview beside it." },
      { kind: "changed", area: "chat", text: "People editing a page with you show as their avatars, ringed in their cursor colour. Name tags on light cursor colours use dark text." },
      { kind: "new", area: "chat", text: "Twitch channel links get their own card. A live channel shows the stream picture, viewer count, title and game. An offline one is a single row. Click to watch in the card." },
      { kind: "fixed", area: "chat", text: "Links you click inside an embedded player open in your browser instead of a folder window." },
    ],
  },
  {
    version: "1.1.1",
    date: "2026-12-27",
    line: "Edit a readme page together, and build a DM theme from a picture.",
    changes: [
      { kind: "new", area: "chat", text: "Several people can edit a readme page at once. You see where the others are typing, and Publish saves the page as it is right then. The server needs this version too. On older servers the editor works like before." },
      { kind: "new", area: "chat", text: "Ctrl+Z in the page editor only undoes your own typing, never somebody else's." },
      { kind: "new", area: "chat", text: "Closing the editor keeps unpublished changes for whoever opens it next. The page says Unpublished changes until somebody publishes, and Discard changes puts the published page back." },
      { kind: "new", area: "chat", text: "DM themes can be built from a picture. Gryt picks the bubble colours from it and fades it in behind the messages, in light and dark mode." },
      { kind: "fixed", area: "voice", text: "When you're deafened, the server stops passing on your mic too." },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-12-27",
    line: "Readme channels get a proper editor, servers can share a theme, and Gryt deafens you when you step away.",
    changes: [
      { kind: "new", area: "servers", text: "Owners can pick a theme in Server settings › Overview. Members are asked once whether to wear it, and only its colours change. Your fonts, corners and light or dark mode stay yours." },
      { kind: "new", area: "settings", text: "Settings › Theme has a Server themes section: ask for each server, always use them, or never. Right-click a server to turn its theme on or off." },
      { kind: "new", area: "voice", text: "In a call, Gryt deafens you and marks you AFK after 30 minutes with no input and a quiet mic. On Windows it also does it when the computer locks or goes to sleep. Your next click or key brings you back." },
      { kind: "new", area: "servers", text: "Pick a colour for the server banner and the invite background when there's no picture." },
      { kind: "new", area: "chat", text: "Nine new DM themes in three sets: couples, friends and games." },
      { kind: "new", area: "chat", text: "Drag readme pages to reorder them, or pull one sideways to put it under the page above." },
      { kind: "changed", area: "chat", text: "The readme front page shows its pages as cards, two to a row. Rule cards get a number badge." },
      { kind: "changed", area: "chat", text: "Rules pages are a list now: one row per rule, with its description, and an Add rule button." },
      { kind: "changed", area: "chat", text: "The page editor has the same format buttons as chat, plus code block, table and divider." },
      { kind: "fixed", area: "chat", text: "Up, Down, Tab and the bold, italic and strikethrough shortcuts work in the page editor." },
      { kind: "new", area: "chat", text: "Readme banners can be videos, and show a placeholder while they load." },
      { kind: "fixed", area: "servers", text: "A new server banner shows straight away instead of after a restart." },
      { kind: "fixed", area: "servers", text: "The banner in the channel list lines up with the channels and plays its video." },
      { kind: "new", area: "chat", text: "Pictures and videos under Shared files in a DM open in the viewer." },
      { kind: "fixed", area: "chat", text: "Embedded players show up when they're partly on screen, not only when all of it is." },
      { kind: "fixed", area: "chat", text: "Dragging a file over a readme page no longer shows the chat's drop zone." },
      { kind: "fixed", area: "chat", text: "In the Bubbles style, DM themes with a gradient show a bubble behind your own messages." },
      { kind: "changed", area: "servers", text: "Right-clicking the channel list only offers adding channels, folders, separators and spacers." },
    ],
  },
  {
    version: "1.0.46",
    date: "2026-12-26",
    line: "Animated avatars play while people talk, and the server list scrolls.",
    changes: [
      { kind: "new", area: "voice", text: "An animated avatar plays in the voice view and the channel list while that person is talking." },
      { kind: "fixed", area: "servers", text: "With lots of servers, the list on the left scrolls instead of running under the call controls." },
    ],
  },
  {
    version: "1.0.45",
    date: "2026-12-26",
    line: "The server banner shows in the channel list, and the voice view slides smoothly again.",
    changes: [
      { kind: "new", area: "servers", text: "A server's banner shows behind its name at the top of the channel list." },
      { kind: "fixed", area: "voice", text: "Opening and closing the voice view no longer stutters next to a busy chat." },
      { kind: "changed", area: "voice", text: "Dragging the voice view's handle follows your mouse straight away instead of catching up." },
      { kind: "fixed", area: "servers", text: "Clicking the server name again closes its menu." },
      { kind: "fixed", area: "chat", text: "A readme channel with one rules page shows that page in the channel list, with the badge asking new members to agree." },
      { kind: "fixed", area: "settings", text: "Readme and forum channels no longer offer a poster, since neither shows one." },
    ],
  },
  {
    version: "1.0.44",
    date: "2026-12-26",
    line: "Server settings, roles and your profile wait for Save.",
    changes: [
      { kind: "changed", area: "settings", text: "Uploads, Chat and Joining in server settings wait for Save too. One Save sends all four Settings pages." },
      { kind: "changed", area: "settings", text: "The role editor has Save and Revert. Permissions, name, colour and new-member defaults change all at once when you press Save." },
      { kind: "changed", area: "settings", text: "A new role is made when you press Save instead of when you click out of its name." },
      { kind: "changed", area: "settings", text: "Your profile has Save and Revert for your nickname and activity." },
      { kind: "changed", area: "settings", text: "Settings no longer closes when you click outside it, and asks first if your profile has changes you haven't saved." },
    ],
  },
  {
    version: "1.0.43",
    date: "2026-12-26",
    line: "Server details get Save and Revert, and the emoji picker stays on top.",
    changes: [
      { kind: "fixed", area: "chat", text: "The emoji picker no longer has the voice panel's handle showing through it." },
      { kind: "changed", area: "chat", text: "Server emoji that are still loading show a circle in the picker, in reactions and in messages instead of an empty space." },
      { kind: "new", area: "settings", text: "Server settings > Details has Save and Revert. Nothing you change there is sent until you press Save." },
      { kind: "fixed", area: "settings", text: "Picking a banner colour no longer deletes the banner picture straight away." },
      { kind: "changed", area: "settings", text: "The banner colour sits next to the chat banner instead of at the top of the page." },
      { kind: "changed", area: "settings", text: "Server settings no longer closes when you click outside it, and asks first if Details has changes you haven't saved." },
    ],
  },
  {
    version: "1.0.42",
    date: "2026-12-26",
    line: "Sign out is back, and the reaction picker opens where you click.",
    changes: [
      { kind: "changed", area: "settings", text: "The menu on your profile picture always shows Switch account, even with one account on your PC." },
      { kind: "fixed", area: "settings", text: "Sign out is back in the menu on your profile picture. With one account on your PC there was no way to sign out." },
      { kind: "fixed", area: "chat", text: "The reaction picker opens next to the button you clicked. On a tall message it used to end up at the top of the window." },
      { kind: "fixed", area: "chat", text: "The bar that shows when you hover a message is no longer hidden under link cards." },
    ],
  },
  {
    version: "1.0.41",
    date: "2026-12-26",
    line: "One way out of a server, and who reacted to a message.",
    changes: [
      { kind: "new", area: "chat", text: "Hovering a reaction shows the emoji's name and a list of who reacted." },
      { kind: "new", area: "servers", text: "Leaving a server warns you about the private messages you have there." },
      { kind: "new", area: "settings", text: "Custom app icons have Apple's smoothed corners, and a Corners slider sets how round they are." },
      { kind: "changed", area: "servers", text: "The server menu has one way out instead of two. Leaving a server that's offline takes it off your sidebar right away." },
      { kind: "changed", area: "settings", text: "With only one account on your PC, the menu on your profile picture shows Add account instead of Switch account." },
      { kind: "fixed", area: "settings", text: "The first account you add is no longer listed twice." },
    ],
  },
  {
    version: "1.0.40",
    date: "2026-12-26",
    line: "Switch between several accounts on one PC.",
    changes: [
      { kind: "new", area: "settings", text: "Have more than one account and switch between them from the menu on your profile picture. Each has its own servers and messages, and only the one you're using is online." },
      { kind: "changed", area: "settings", text: "What's new opens by itself the first time a new version starts. It waits until a crash report is closed, and it's still in the menu on your profile picture." },
      { kind: "changed", area: "chat", text: "Mentions in messages have a bit more room around them." },
    ],
  },
  {
    version: "1.0.39",
    date: "2026-12-26",
    line: "Back in your call after an update or a crash.",
    changes: [
      { kind: "new", area: "voice", text: "If GrytRS updates, restarts or crashes while you're in a call, it puts you back in it when it opens, muted or not as you were. Quitting the app yourself doesn't." },
      { kind: "new", area: "settings", text: "After a crash, the bug report opens with the crash log filled in. You choose whether to send it." },
      { kind: "new", area: "chat", text: "The row of reactions on a message ends with a + to add another." },
      { kind: "changed", area: "settings", text: "What's new is in the menu on your profile picture, with a dot when there's something you haven't read. It no longer pops up after an update." },
      { kind: "changed", area: "settings", text: "The tray always shows the app icon, and custom app icons fill the square on Windows and Linux." },
      { kind: "fixed", area: "chat", text: "Clicking in the chat closes the emoji picker." },
    ],
  },
  {
    version: "1.0.38",
    date: "2026-12-26",
    line: "See which servers have people in voice.",
    changes: [
      { kind: "new", area: "voice", text: "A server icon gets a small people badge while somebody is in one of its voice channels." },
      { kind: "fixed", area: "voice", text: "Clicking the server icon in the call controls takes you to the call, also when you have another server open." },
      { kind: "fixed", area: "chat", text: "Pointing at a channel no longer leaves a stray dot or line by its icon and name." },
    ],
  },
  {
    version: "1.0.37",
    date: "2026-12-26",
    line: "Try a shared theme straight from chat.",
    changes: [
      { kind: "new", area: "settings", text: "A theme link in chat shows a card with a picture of the theme. Preview puts it on the whole app, and you can save it or go back." },
      { kind: "fixed", area: "servers", text: "Looping MP4 icons and banners could blink the first time they started over on Windows." },
    ],
  },
  {
    version: "1.0.36",
    date: "2026-12-26",
    line: "A new channel type for pages you read, like rules or a guide.",
    changes: [
      { kind: "new", area: "servers", text: "Readme channels hold pages instead of chat, with a front page, a contents list and banners. Needs Rust server 1.0.10." },
      { kind: "new", area: "servers", text: "Pages are written like chat messages, with a live view beside them. Links, files, polls, mentions and emoji all work." },
      { kind: "new", area: "servers", text: "A rules page can ask new members to agree before they write or join voice." },
      { kind: "fixed", area: "servers", text: "An MP4 server icon could blink instead of playing on Windows." },
    ],
  },
  {
    version: "1.0.35",
    date: "2026-12-26",
    line: "Server banners and invite backgrounds can be a video, and you edit them right on the invite.",
    changes: [
      { kind: "new", area: "servers", text: "Upload an MP4 or WebM as the server banner or the invite background. Needs Rust server 1.0.9." },
      { kind: "changed", area: "servers", text: "Server settings, Details: change the name, icon, description, banner and background on the invite itself, with recommended sizes." },
      { kind: "new", area: "servers", text: "A channel banner can hide its text and shade, and you can set the shade and a gradient's angle. Needs Rust server 1.0.9." },
      { kind: "changed", area: "servers", text: "Opening an invite shows the same card as in chat. If you're already a member, you go straight to the server." },
      { kind: "fixed", area: "servers", text: "GIF and WebP server icons move in the server list, and so do server emojis in the open channel's name." },
    ],
  },
  {
    version: "1.0.34",
    date: "2026-12-25",
    line: "People who leave voice are gone at once, and field text no longer shakes.",
    changes: [
      { kind: "fixed", area: "voice", text: "Someone who left a voice channel could still show in it for a while, if they had another device online." },
      { kind: "fixed", area: "settings", text: "Text in input fields shook when Windows is set to 150% scale." },
      { kind: "fixed", area: "chat", text: "Go to Server is the main button on an invite card, and an invite that no longer works says so in red." },
      { kind: "fixed", area: "servers", text: "A channel's Look tab has a button to upload a picture or video for its banner." },
    ],
  },
  {
    version: "1.0.33",
    date: "2026-12-25",
    line: "Invites get their own card in chat, and a server can have a banner and an invite background.",
    changes: [
      { kind: "new", area: "chat", text: "An invite link in a message shows as a card with the server's banner, name, who invited you and an Accept button." },
      { kind: "new", area: "servers", text: "Server settings has a banner: upload a picture or pick a colour. With neither, the colour comes from the server icon. Needs Rust server 1.0.8." },
      { kind: "new", area: "servers", text: "Pick one of six backgrounds for your invite page on gryt.chat, or upload your own. They follow the banner colour." },
    ],
  },
  {
    version: "1.0.32",
    date: "2026-12-25",
    line: "An encrypted DM that stayed empty on a new device gets its messages, and shows when they're on the way.",
    changes: [
      { kind: "fixed", area: "chat", text: "If GrytRS had tried to open an encrypted DM before 1.0.30, it could stay empty for good, even after updating. Now it gets into the chat by itself." },
      { kind: "new", area: "chat", text: "A new device shows when it's getting a DM's messages from your other devices. If none of them is online, it says so and tries again on its own." },
    ],
  },
  {
    version: "1.0.31",
    date: "2026-12-25",
    line: "GrytRS is readable in light mode, plays video in more places and has a simpler sign-in screen.",
    changes: [
      { kind: "fixed", area: "settings", text: "Light mode had grey text, icons and cards you could hardly read. Every screen has been measured and fixed, and a dark card now works in a light app." },
      { kind: "fixed", area: "chat", text: "WebM videos and channel banners play on a Mac, and a video in chat shows a picture before you press play." },
      { kind: "fixed", area: "settings", text: "Editing your card with a pattern no longer slows down or fills up memory, and the pattern list scrolls in its own box again." },
      { kind: "changed", area: "settings", text: "Signing in from another device shows the code with a Copy code button and where to paste it. The other ways in are one press away." },
    ],
  },
  {
    version: "1.0.30",
    date: "2026-12-25",
    line: "GrytRS can open encrypted DMs older than a month on a new device, and moving avatars move.",
    changes: [
      { kind: "fixed", area: "chat", text: "On a new device, an encrypted DM older than about 30 days stayed empty and wouldn't send. It told you to compare codes, even when you already had. Your old messages come from your other devices, so have Gryt open on one of them." },
      { kind: "changed", area: "chat", text: "GIF and WebP avatars move while you point at a message or at someone in the member list. On the profile card and next to a DM they always move. Video avatars do the same." },
    ],
  },
  {
    version: "1.0.29",
    date: "2026-12-24",
    line: "Moving emojis move everywhere, channels get their own icon and picture, and dragging things around feels right.",
    changes: [
      { kind: "new", area: "chat", text: "Upload a WebM or MP4 as an emoji. It keeps its own speed, for up to 10 seconds. The server has to be a GrytRS server on 1.0.6." },
      { kind: "new", area: "servers", text: "Put one of the server's emojis in a channel's name by writing :name:. A moving one plays while you point at the channel or have it open." },
      { kind: "new", area: "servers", text: "A channel's Look tab lets you pick an icon and put a picture or a video on the banner. The tab now has Save and Cancel. The server has to be a GrytRS server on 1.0.6." },
      { kind: "changed", area: "servers", text: "Channels and servers stay in line while you drag them, and the others move out of the way. Pull a channel sideways to move it in or out of a folder." },
      { kind: "changed", area: "servers", text: "Click the server's icon in server settings to change it. That page is called Details now." },
      { kind: "changed", area: "servers", text: "A channel's banner is as slim as the plain header once you scroll, and its patterns no longer slow the editor down." },
      { kind: "changed", area: "servers", text: "A video as a server icon only plays while you point at the server or have it open." },
      { kind: "changed", area: "chat", text: "A picture you send shows its colours while the server checks it. The server has to be a GrytRS server on 1.0.6." },
      { kind: "changed", area: "settings", text: "The cropper shows a circle where the picture is round, and has no empty space around it." },
      { kind: "fixed", area: "chat", text: "GIF and WebP emojis move in messages, the input field, the picker and reactions. An emoji you pick shows as a picture in the input field." },
      { kind: "fixed", area: "chat", text: "The pill for new messages, mentions of people the app hadn't loaded and the names on system messages in search show what they should." },
      { kind: "fixed", area: "servers", text: "A server with a video as its icon no longer stops you from clicking the other servers." },
      { kind: "fixed", area: "settings", text: "On Windows, picking a colour from the screen no longer freezes the desktop. It also shows a magnified view under the pointer." },
    ],
  },
  {
    version: "1.0.28",
    date: "2026-12-23",
    line: "Owners of a GrytRS server no longer see security notices that aren't about it.",
    changes: [
      { kind: "fixed", area: "servers", text: "Owners of a GrytRS server no longer see security notices meant for the regular Gryt server. The server has to be on 1.0.5." },
      { kind: "changed", area: "settings", text: "What's new has more space above the line that thanks a sponsor, and the sponsor's name is bold." },
    ],
  },
  {
    version: "1.0.27",
    date: "2026-12-23",
    line: "A DM from a new friend shows up right away, and a server can keep its emoji to itself.",
    changes: [
      { kind: "fixed", area: "chat", text: "If a DM was held in Filtered because you weren't friends, it moves to Chats when you accept the friend request. It used to stay hidden until you restarted." },
      { kind: "new", area: "servers", text: "Settings > Uploads has \"Keep this server's custom emoji here\". Other Gryt servers won't load the pictures. People can still save one and upload it somewhere else. The server has to be a GrytRS server." },
    ],
  },
  {
    version: "1.0.26",
    date: "2026-12-23",
    line: "Use emoji from your other servers in GrytRS, where the server allows it.",
    changes: [
      { kind: "new", area: "chat", text: "The emoji picker and the : list have emoji from your other servers, when the server you're writing on allows it. The pictures load through that server." },
      { kind: "changed", area: "chat", text: "A reaction with an emoji that's been deleted from the server shows a red cross instead of the emoji's name. So does another server's emoji in a message, when this server doesn't allow them." },
      { kind: "changed", area: "servers", text: "Importing an emoji whose name is taken no longer gives it a new name. Tick it to replace the old one, or leave it to skip." },
      { kind: "fixed", area: "chat", text: "In a one-line text field, long text scrolls so you can see where you're typing." },
    ],
  },
  {
    version: "1.0.25",
    date: "2026-12-22",
    line: "A DM theme change doesn't notify you anymore, and a server's own emoji show as pictures in reactions.",
    changes: [
      { kind: "changed", area: "chat", text: "When someone changes a DM's theme, the chat says so. It doesn't send a notification, play a sound or mark the chat unread." },
      { kind: "fixed", area: "chat", text: "A server's own emoji show as pictures in reactions, in the buttons over a message and in its right-click menu. They used to show as :name:." },
      { kind: "fixed", area: "chat", text: "The typing line shows the person's own picture." },
      { kind: "fixed", area: "chat", text: "Typing in a search box or a settings field doesn't tell others you're typing." },
      { kind: "fixed", area: "servers", text: "Importing an emoji whose name is taken gives it a free name, like christmas_2. \"Replaces old\" updates as you rename." },
    ],
  },
  {
    version: "1.0.24",
    date: "2026-12-22",
    line: "On Windows, other people's voices no longer break up when only Exclusive mic is on.",
    changes: [
      { kind: "fixed", area: "voice", text: "With Exclusive mic on and Exclusive output off, some mics made the sound in your speakers break up during a call on Windows." },
    ],
  },
  {
    version: "1.0.23",
    date: "2026-12-22",
    line: "On Windows you can now choose whether calls take your mic, your output or both for themselves. Every call also saves a report you can look at afterwards.",
    changes: [
      { kind: "changed", area: "voice", text: "On Windows, exclusive mode is now two switches in Settings → Audio: Exclusive output and Exclusive mic. Keep the mic shared if you also talk in a game's own voice chat." },
      { kind: "changed", area: "voice", text: "If you already had exclusive mode on, only the output stays exclusive. Turn on Exclusive mic if you want the mic too." },
      { kind: "new", area: "voice", text: "GrytRS saves a report on your computer when a call ends and keeps the newest 30. Open call reports in the latency panel takes you to the folder." },
      { kind: "new", area: "voice", text: "The latency panel estimates how long your voice takes to reach the other person. On a Mac with its built-in speakers, the estimate leaves out the mic and speaker." },
    ],
  },
  {
    version: "1.0.22",
    date: "2026-12-22",
    line: "Encrypted DMs no longer fill up with \"Update Gryt to read it\", and in a call you can see who's connected and who's speaking.",
    changes: [
      { kind: "fixed", area: "chat", text: "In 1.0.21, encrypted DMs showed \"sent an end-to-end encrypted message. Update Gryt to read it\" for every message. Those lines are gone." },
      { kind: "fixed", area: "chat", text: "The reaction bar stays put when you move the pointer up to it." },
      { kind: "fixed", area: "chat", text: "The message sound no longer plays twice for one channel message." },
      { kind: "fixed", area: "chat", text: "Friend requests show the person's picture and the server's icon. A person whose picture isn't known yet still gets an owl." },
      { kind: "fixed", area: "voice", text: "Other people in a call no longer look stuck connecting, and the ring lights up when they speak." },
      { kind: "fixed", area: "voice", text: "The mini voice controls show the server's own picture. A server without an icon used to get a random owl." },
      { kind: "fixed", area: "voice", text: "The handle for resizing the call no longer shows on top of menus and dialogs." },
      { kind: "changed", area: "voice", text: "A bug report from a call now says how much audio was late or missing." },
      { kind: "changed", area: "voice", text: "New installs start with the mic volume at 100%, up from 50%. If you already have a mic volume saved, it stays as it is." },
      { kind: "fixed", area: "settings", text: "On Windows, hover follows the pointer while the page is still scrolling." },
    ],
  },
  {
    version: "1.0.21",
    date: "2026-12-22",
    line: "Give a DM its own theme, and the whole app wears it while you're in that chat.",
    changes: [
      { kind: "new", area: "chat", text: "A DM's info panel has a Theme row, with colours, patterns and the app's own themes. Everyone in the chat sees the theme you pick, and it follows your light or dark mode. The server needs 1.13.9." },
      { kind: "new", area: "chat", text: "The Custom theme has its own editor for bubble colours, background and pattern, with a light and dark preview." },
      { kind: "new", area: "settings", text: "Settings > Chat has \"Show conversation themes\". Turn it off and every chat uses your own colours." },
      { kind: "new", area: "self-hosting", text: "A GrytRS server stores DM themes too." },
    ],
  },
  {
    version: "1.0.20",
    date: "2026-12-22",
    line: "Pictures and videos open in a separate process, so a broken file doesn't close the app. Your call layout and smiley settings are still there after a restart.",
    changes: [
      { kind: "changed", area: "chat", text: "Pictures, videos and audio from a server open in a separate process. A file that can't be read shows as broken and the app keeps running." },
      { kind: "fixed", area: "chat", text: "Jumping to a message in a group DM goes to that message, and Delete removes one that failed to send." },
      { kind: "fixed", area: "chat", text: "In mini mode, clicking the sender's name opens their member card." },
      { kind: "new", area: "chat", text: "The member card names the voice channel someone is in." },
      { kind: "fixed", area: "notifications", text: "Direct messages you missed while offline count as unread, but they don't each notify you when you reconnect." },
      { kind: "new", area: "voice", text: "When the window is too narrow for the call and the chat, a button in the voice header opens the channel's text chat." },
      { kind: "fixed", area: "voice", text: "The tile layout and the two-person layout you pick are kept after a restart and when you switch servers." },
      { kind: "fixed", area: "voice", text: "Hotkeys for mute, deafen and disconnect don't fire while you're typing a message." },
      { kind: "fixed", area: "voice", text: "When the server ends your call, the app stops there and doesn't show \"reconnecting\"." },
      { kind: "fixed", area: "voice", text: "eSports mode turns the noise gate off too, and your own gate is back when you turn eSports off." },
      { kind: "new", area: "servers", text: "Servers with a certificate from your own certificate authority work once your computer trusts it." },
      { kind: "fixed", area: "servers", text: "If the app can't read your saved sign-in, it doesn't join as a guest on a server that takes accounts." },
      { kind: "changed", area: "servers", text: "The message box says so when a server is read-only." },
      { kind: "fixed", area: "settings", text: "Smiley settings are kept after a restart." },
      { kind: "fixed", area: "settings", text: "On Linux, glass themes draw solid dialogs and sheets instead of see-through ones." },
      { kind: "fixed", area: "settings", text: "On Windows, opening the app twice at the same moment gives you one window." },
      { kind: "fixed", area: "settings", text: "An add-on that was stopped for using too much time stays off." },
      { kind: "changed", area: "self-hosting", text: "On a GrytRS server, a voice channel's text chat is for the people in the call, and it stays closed when text in voice is off." },
      { kind: "fixed", area: "self-hosting", text: "On a GrytRS server, long videos no longer hold up avatars, emoji and pictures waiting behind them." },
      { kind: "fixed", area: "self-hosting", text: "On a GrytRS server, SERVER_DISCOVERABLE=false always keeps the server off the local network list." },
    ],
  },
  {
    version: "1.0.19",
    date: "2026-12-21",
    line: "On a GrytRS server, metrics labels for unmatched routes no longer include the request path.",
    changes: [
      { kind: "fixed", area: "self-hosting", text: "On a GrytRS server, metrics labels for unmatched routes no longer include the request path." },
    ],
  },
  {
    version: "1.0.18",
    date: "2026-12-20",
    line: "The server emoji page is a grid you can select across, replies show who and what you answered, and macOS installs a downloaded update when you quit.",
    changes: [
      { kind: "new", area: "servers", text: "Server emoji are a grid with the name under each picture. Click or drag to select, Shift-click for a range, rename from the name, and delete with Undo." },
      { kind: "changed", area: "servers", text: "Uploading emoji opens the same window as importing them from a link." },
      { kind: "new", area: "chat", text: "A reply shows a line above it with who and what it answers. Click it to glide to that message. Names open the member card." },
      { kind: "changed", area: "chat", text: "Hovering a message highlights the whole row, and its buttons sit at the top right so they don't cover the reply line." },
      { kind: "fixed", area: "chat", text: "The emoji picker scrolls smoothly." },
      { kind: "fixed", area: "chat", text: "The autocomplete list follows the highlighted row and shows a scrollbar." },
      { kind: "fixed", area: "chat", text: "Emoji sent one after another sit next to each other." },
      { kind: "changed", area: "voice", text: "Hovering the call bubble in the left rail shows its card, and clicking it takes you back to the call." },
      { kind: "changed", area: "voice", text: "Dragging the voice panel is smooth and snaps into place, and the panels around it follow." },
      { kind: "fixed", area: "voice", text: "A voice channel's bitrate limit now applies to you too." },
      { kind: "fixed", area: "voice", text: "Joining voice too quickly ends right away and tells you how long to wait." },
      { kind: "fixed", area: "voice", text: "On Windows, sounds play while the mic is in exclusive mode, and a pinned call window stays on top." },
      { kind: "new", area: "settings", text: "On macOS, a downloaded update installs when you quit." },
      { kind: "fixed", area: "settings", text: "The Linux AppImage updates itself again." },
      { kind: "fixed", area: "settings", text: "Windows opened on top of each other stack in the order you opened them, and buttons that delete something are red." },
      { kind: "fixed", area: "notifications", text: "A plain @name mention notifies that person, the same way the server pings them." },
      { kind: "fixed", area: "servers", text: "Refreshing no longer undoes a sign-out or a newer sign-in." },
    ],
  },
  {
    version: "1.0.17",
    date: "2026-12-20",
    line: "Emote and file uploads work again, and a window opened on top of another no longer makes the background flash.",
    changes: [
      { kind: "fixed", area: "servers", text: "Importing emotes and uploading bigger files no longer fails after 15 seconds with \"connection forcibly closed\". The app now sends the whole file." },
      { kind: "fixed", area: "settings", text: "With one window open on top of another, moving the mouse no longer makes the dimmed background flash." },
      { kind: "fixed", area: "voice", text: "On a GrytRS server, a member who's deafened by the server can't hear anything from the moment they join voice." },
      { kind: "fixed", area: "chat", text: "On a GrytRS server, mentioning a role in a DM no longer notifies people outside the DM." },
    ],
  },
  {
    version: "1.0.16",
    date: "2026-12-20",
    line: "Emote import copes with big packs, windows that scroll show a scrollbar, and leaving voice no longer leaves an empty seat behind.",
    changes: [
      { kind: "fixed", area: "servers", text: "Emote import stays smooth with big packs. A link shows up to 300 emotes you don't have yet and skips names the server already has, so you can import a big pack in rounds." },
      { kind: "changed", area: "servers", text: "Closing the emote import window while a link is loading cancels it. An import that has started keeps going." },
      { kind: "fixed", area: "servers", text: "On Windows, when a server turns down an emote upload, you see the server's reason instead of \"connection forcibly closed\"." },
      { kind: "new", area: "settings", text: "Windows, dropdowns and lists that scroll show a scrollbar, and it stays inside rounded corners." },
      { kind: "fixed", area: "settings", text: "The update bar moves smoothly while a download runs." },
      { kind: "fixed", area: "voice", text: "Leaving voice is never turned down for being too fast, and a join that's turned down no longer leaves an empty seat behind." },
    ],
  },
  {
    version: "1.0.15",
    date: "2026-12-20",
    line: "New messages glide in smoothly, the send button counts down while you're slowed down, and Windows no longer stutters when a message arrives.",
    changes: [
      { kind: "fixed", area: "chat", text: "New messages glide in smoothly, including your own, and fade in once instead of twice." },
      { kind: "new", area: "chat", text: "While you're slowed down for sending too fast, the send button shows the seconds left." },
      { kind: "fixed", area: "settings", text: "On Windows, the window no longer freezes for a moment when a message arrives in the background." },
      { kind: "fixed", area: "voice", text: "On Windows, Exclusive mode works with mics that have more than two inputs, and falls back to normal mode if it can't." },
    ],
  },
  {
    version: "1.0.14",
    date: "2026-12-20",
    line: "Voice has much less delay, Windows gets an exclusive mode for headsets, new messages fade in, and unsent channel messages survive a restart.",
    changes: [
      { kind: "changed", area: "voice", text: "Voice has less delay. On a Mac the app now passes audio along in 2.5 ms steps, and 10 ms everywhere else, instead of 20 ms." },
      { kind: "new", area: "voice", text: "On Windows, Exclusive mode in voice settings lets Gryt take the mic and speaker you picked for itself, for the lowest delay. If another app is using them, it stays in normal mode." },
      { kind: "new", area: "chat", text: "New messages fade in, and the chat glides down to them instead of jumping." },
      { kind: "new", area: "chat", text: "Text you've typed in a channel but not sent comes back after a restart." },
      { kind: "fixed", area: "settings", text: "When a server turns down an upload, like an emoji import, the app shows the server's reason instead of \"connection forcibly closed\" on Windows, and stops retrying it." },
      { kind: "fixed", area: "settings", text: "The app uses less memory over time, since pictures you haven't seen in a while are dropped from the cache." },
      { kind: "changed", area: "settings", text: "The app checks for updates when you come back to its window, at most every five minutes." },
      { kind: "fixed", area: "settings", text: "On Windows, updates now update the launcher too, and opening a gryt: link just after an update no longer rolls it back." },
      { kind: "fixed", area: "settings", text: "Turning off an add-on permission also stops what the add-on was already listening to." },
      { kind: "fixed", area: "settings", text: "Pictures you pick for your profile, banner or background are checked before they open, so a broken file can't freeze the app." },
    ],
  },
  {
    version: "1.0.13",
    date: "2026-12-20",
    line: "Voice stays at full volume on a Mac with headphones or a display, emote import gets its own window, and the Mac app comes as a DMG.",
    changes: [
      { kind: "fixed", area: "voice", text: "On a Mac, voice plays at full volume through headphones, a display or anything other than the built-in speakers, and doesn't fade away when another app starts a call." },
      { kind: "fixed", area: "voice", text: "When someone's audio stalls for a moment, the gap is filled in instead of cutting out." },
      { kind: "changed", area: "voice", text: "The voice channel you're in lights up in the card's accent colour when you hover it." },
      { kind: "new", area: "servers", text: "Importing emotes opens its own window, and the grid shows how far each one has got and why any failed." },
      { kind: "fixed", area: "servers", text: "Imported emotes keep the names they came with, and uploads that drop are tried again." },
      { kind: "fixed", area: "chat", text: "SVG pictures only load images from the web, never files on your computer." },
      { kind: "new", area: "settings", text: "The Mac app installs from a DMG, and the update bar says when the app has to be in Applications to update." },
      { kind: "fixed", area: "settings", text: "The window comes to the front after an update restarts it." },
    ],
  },
  {
    version: "1.0.12",
    date: "2026-12-20",
    line: "After you sign in, the browser tab shows a proper signed-in page.",
    changes: [
      { kind: "changed", area: "settings", text: "After you sign in, the browser tab shows Gryt's signed-in page instead of a plain one on a local address." },
    ],
  },
  {
    version: "1.0.11",
    date: "2026-12-19",
    line: "Test your mic during a call, the call bar shows your mic level, and Add server knows you're signed in.",
    changes: [
      { kind: "new", area: "voice", text: "Test microphone works during a call too, and plays you back so you can hear how you sound." },
      { kind: "new", area: "voice", text: "The call bar shows your mic level and where the noise gate sits, like the meter in Settings." },
      { kind: "fixed", area: "voice", text: "The connect sound plays the instrument you picked instead of marimba." },
      { kind: "fixed", area: "voice", text: "Discord members in a bridged voice channel show their Discord picture." },
      { kind: "new", area: "servers", text: "Signing in adds the Gryt Cloud servers on your account to the sidebar by itself." },
      { kind: "fixed", area: "servers", text: "Add server knows you're signed in, so it doesn't ask you to sign in to join." },
      { kind: "fixed", area: "settings", text: "Clicking Sign in again starts a new sign-in, instead of waiting up to 10 minutes for the one open in your browser." },
      { kind: "changed", area: "settings", text: "Coloured and selected text is readable in every theme, at WCAG AA contrast." },
      { kind: "fixed", area: "settings", text: "On Windows and Linux the tray icon follows the app icon you pick, and picking Gryt puts the default back." },
      { kind: "fixed", area: "settings", text: "Switching tabs in the app icon picker doesn't make the page jump." },
      { kind: "changed", area: "settings", text: "The update bar moves smoothly while it downloads." },
      { kind: "fixed", area: "chat", text: "Glass chat bubbles meet their tail without a seam." },
    ],
  },
  {
    version: "1.0.10",
    date: "2026-12-19",
    line: "Make your own app icon, put a picture behind a glass theme, and glass blurs smoothly.",
    changes: [
      { kind: "new", area: "settings", text: "Pick the app icon under Settings > Display. There are eight styles in every theme's colours, glass owls included, and you can make your own from colours and a background pattern." },
      { kind: "new", area: "settings", text: "Glass themes can show a picture of yours behind the whole window. Messages, link previews and the member list turn to glass over it." },
      { kind: "changed", area: "settings", text: "Glass blurs smoothly instead of looking blocky, and the hover bar on messages, dropdowns, tabs and the chat title are glass too." },
      { kind: "changed", area: "settings", text: "In Cupertino the sidebar runs to the window edge on Windows and Linux too, and What's New opens as a sheet." },
      { kind: "fixed", area: "chat", text: "The mouse wheel scrolls only the box under the pointer, not the page around it as well." },
      { kind: "fixed", area: "chat", text: "Menus stay inside the window, the chat scrollbar stops above the message box, and text sits in the middle of text fields." },
      { kind: "new", area: "self-hosting", text: "The Rust server fetches link previews when a message is sent and keeps them, so YouTube thumbnails and page pictures show up right away. Discord avatars, game icons and emoji from other servers load through your server too." },
      { kind: "changed", area: "self-hosting", text: "The Rust server updates its database when it starts. Going back to an older version after that needs a backup from before the update." },
    ],
  },
  {
    version: "1.0.9",
    date: "2026-12-18",
    line: "Cupertino follows macOS 26 more closely, and its message box floats over the chat.",
    changes: [
      { kind: "changed", area: "settings", text: "Cupertino uses the greys from Apple's Music app, and the open channel gets a grey highlight with bold text, like Apple's sidebars. If you already use it, pick it again to get the new colours." },
      { kind: "changed", area: "settings", text: "Switches in Cupertino are the size of the ones in System Settings, and an off switch shows its track." },
      { kind: "changed", area: "chat", text: "In Cupertino the message box floats on glass, and messages scroll under it." },
      { kind: "changed", area: "settings", text: "Settings and other dialogs in Cupertino are dark panels, not see-through glass." },
      { kind: "new", area: "settings", text: "Themes can set the row height, the highlight on the open channel and the switch size." },
      { kind: "fixed", area: "settings", text: "Glass only catches the light along its top edge, so there's no bright line along the bottom." },
      { kind: "fixed", area: "settings", text: "Cupertino's in-between greys don't have a brown tint anymore." },
    ],
  },
  {
    version: "1.0.8",
    date: "2026-12-18",
    line: "A Cupertino theme makes the app look like macOS, and voice on a Mac uses the mic and speaker you pick.",
    changes: [
      { kind: "new", area: "settings", text: "Cupertino is a theme after Apple's own apps, with Messages-style chat bubbles, a sidebar that runs to the window edge and capsule buttons." },
      { kind: "new", area: "settings", text: "Dialogs, menus and popups are frosted glass on themes that turn glass on." },
      { kind: "changed", area: "settings", text: "Buttons and menu items act when you let go, like the rest of the system, so you can slide off one to cancel." },
      { kind: "changed", area: "chat", text: "Link previews pulse while they load, and their pictures fade in." },
      { kind: "changed", area: "servers", text: "Making a server asks before starting the owner tour, and doesn't open server settings anymore." },
      { kind: "fixed", area: "voice", text: "On a Mac, voice uses the mic and speaker you pick instead of always the system default." },
      { kind: "fixed", area: "voice", text: "Your own avatar lights up when you talk." },
      { kind: "fixed", area: "voice", text: "Picking a sound on either the connect or the disconnect row sets the instrument for both." },
      { kind: "fixed", area: "voice", text: "Voice stops retrying when the server can't offer a UDP connection." },
      { kind: "fixed", area: "chat", text: "Scrolling up in a channel loads older messages." },
    ],
  },
  {
    version: "1.0.7",
    date: "2026-12-18",
    line: "Every channel keeps its own draft, and invites sign you in with your Gryt account.",
    changes: [
      { kind: "new", area: "chat", text: "Each channel and DM keeps its own unsent message while the app is open." },
      { kind: "new", area: "chat", text: "Double-click selects a word and triple-click selects the line, in every text box." },
      { kind: "new", area: "chat", text: "In the message box, Up and Down jump to the start or end, :name: turns into that emoji, and the box folds back down when you click away." },
      { kind: "new", area: "chat", text: "Click a mention to open that person's card. Bots get a tag, and blocking someone hides their messages." },
      { kind: "new", area: "notifications", text: "Answer a friend request right on its toast. The Friends tab counts the requests waiting on you." },
      { kind: "new", area: "servers", text: "Hover a server in the rail to see its card." },
      { kind: "new", area: "voice", text: "A screen share with sound says so on its tile, and a share nobody is watching wears the sharer's colour." },
      { kind: "new", area: "voice", text: "Hover a mic the server muted to see who muted it." },
      { kind: "new", area: "voice", text: "Hide chat and Show chat are in the call bar while you watch a stream." },
      { kind: "changed", area: "chat", text: "Deleting a message asks first, and reactions follow the server's permissions." },
      { kind: "changed", area: "servers", text: "Locked voice channels show a lock, and member cards show the moderation options." },
      { kind: "changed", area: "notifications", text: "Unread badges look like the web app's, and single digits are round." },
      { kind: "changed", area: "settings", text: "An update removes app versions older than the one before it." },
      { kind: "fixed", area: "servers", text: "Joining from an invite signs in with your Gryt account, so a server that needs one lets you in." },
      { kind: "fixed", area: "servers", text: "Retry reconnects after a server turned you away, and right-click works on every server in the rail." },
      { kind: "fixed", area: "servers", text: "Copy invite link says why when the server has no public address." },
      { kind: "fixed", area: "chat", text: "Mark as read clears unread threads too, and the open channel on a hidden server stays unread." },
      { kind: "fixed", area: "voice", text: "The call bubble shows who you're calling, and a camera error offers Try again and Open settings." },
      { kind: "fixed", area: "settings", text: "Middle-click scrolls on Windows, and the mouse wheel stops at the ends of a list." },
    ],
  },
  {
    version: "1.0.6",
    date: "2026-12-17",
    line: "Right-click a conversation to pin, mute or hide it, and member cards show pronouns and bios.",
    changes: [
      { kind: "new", area: "chat", text: "Right-click a conversation in Messages to pin it, mark it read, change its notifications or hide it. Pins stay put after a restart." },
      { kind: "new", area: "chat", text: "Click someone's avatar in the chat to open their card. Cards now show pronouns, bio and status." },
      { kind: "changed", area: "notifications", text: "A muted conversation shows a crossed-out bell and no unread count." },
      { kind: "changed", area: "chat", text: "Leaving a group asks first." },
      { kind: "fixed", area: "chat", text: "When a conversation isn't encrypted, the reason is right when this device has no key yet or two people share one." },
      { kind: "fixed", area: "chat", text: "Read more, under the privacy note in a conversation, opens the security page." },
      { kind: "fixed", area: "voice", text: "If you lose the right to talk, use your camera or share your screen during a call, GrytRS turns it off and tells you. Before, a camera or share kept running." },
      { kind: "fixed", area: "chat", text: "A link preview with a big picture is sized to the picture, and a reply no longer starts a new block of messages." },
      { kind: "fixed", area: "servers", text: "The ring around the selected server has the same rounded corners as in the web app." },
    ],
  },
  {
    version: "1.0.5",
    date: "2026-12-17",
    line: "Text fields get word moves and undo, the chat keeps your place, and invites say who sent them.",
    changes: [
      { kind: "new", area: "chat", text: "Text fields move and delete a word at a time, jump to either end and undo with the keys your system uses. On a Mac that's Option and Command, elsewhere Ctrl." },
      { kind: "fixed", area: "chat", text: "The chat keeps your place. A refresh no longer throws you to the top, and reading older messages no longer pulls you down to the newest." },
      { kind: "fixed", area: "chat", text: "Scrolling down after you jump to an old message loads the newer ones again." },
      { kind: "new", area: "chat", text: "Click the quote on a reply to jump to the message it answers." },
      { kind: "fixed", area: "chat", text: "Link previews keep their size while the picture loads, so the chat doesn't jump, and pictures stop downloading again every five minutes." },
      { kind: "new", area: "servers", text: "An invite says who sent it and when it runs out. A code that doesn't work anymore says why." },
      { kind: "new", area: "servers", text: "A server icon can be a video, like an avatar. Changing the icon in server settings opens the cropper." },
      { kind: "changed", area: "servers", text: "The owner tour only starts by itself on a server you've just created. Show me around in server settings still opens it." },
      { kind: "fixed", area: "settings", text: "The profile button in the corner shows your avatar instead of the owl." },
      { kind: "fixed", area: "settings", text: "Linking a computer from your phone finishes instead of saying it was cancelled. The approval screen has a Copy code button." },
      { kind: "changed", area: "settings", text: "On Windows the mouse wheel glides to a stop instead of jumping a fixed step per notch." },
    ],
  },
  {
    version: "1.0.4",
    date: "2026-12-17",
    line: "Windows can shut down with GrytRS open, and a failed sign-in tells you why.",
    changes: [
      { kind: "fixed", area: "settings", text: "Windows can restart or shut down with GrytRS open. Before, GrytRS could hold it up." },
      { kind: "changed", area: "settings", text: "When sign-in fails, the message says why. Error messages also go to the log you open with F2." },
      { kind: "fixed", area: "settings", text: "Clicking anywhere on your avatar opens the account menu, not just the middle of it." },
      { kind: "changed", area: "settings", text: "The downloads say what they are. The Windows installer ends in -setup.exe, and the Windows zip and Linux tar.gz, which run without installing, end in -portable." },
    ],
  },
  {
    version: "1.0.3",
    date: "2026-12-17",
    line: "A direct message to someone on another of your servers reaches them now, and a Windows update starts the new version.",
    changes: [
      { kind: "fixed", area: "chat", text: "A direct message with someone on another of your servers opens on their server, so what you send reaches them. Before, it went to the server you were looking at." },
      { kind: "changed", area: "chat", text: "When you've sent too much too fast, pressing Enter keeps your text in the box until the countdown ends. Before, it sent a message that failed." },
      { kind: "fixed", area: "settings", text: "Installing an update on Windows closes the running GrytRS first, so the new version is the one that opens." },
      { kind: "changed", area: "settings", text: "What it pays for opens the page about sponsoring, and Show sponsors next to it opens the list of sponsors." },
      { kind: "fixed", area: "servers", text: "The welcome card only shows before you've joined a server." },
      { kind: "fixed", area: "servers", text: "What's new for a server this app hosts says which version it runs. It used to say 0.0.0." },
    ],
  },
  {
    version: "1.0.2",
    date: "2026-12-16",
    line: "Checking for updates works again, and noise suppression goes by its real name.",
    changes: [
      { kind: "fixed", area: "settings", text: "Checking for updates no longer fails. 1.0.0 and 1.0.1 can't update themselves, so download 1.0.2 by hand once, and it updates itself after that." },
      { kind: "new", area: "settings", text: "Press F2 to see the app's log. Copy puts it on your clipboard, so you can paste the exact error into a bug report." },
      { kind: "changed", area: "voice", text: "Settings call it noise suppression instead of RNNoise, since GrytRS uses DeepFilterNet3. The latency panel shows the delay GrytRS really adds, about 40 ms for noise suppression." },
    ],
  },
  {
    version: "1.0.1",
    date: "2026-12-16",
    line: "Linux updates itself now, sliders and meters keep up with your screen, and dropdowns fit the window.",
    changes: [
      { kind: "new", area: "settings", text: "The Linux AppImage updates itself, like Windows and macOS. Download 1.0.1 by hand once, and it updates itself after that." },
      { kind: "new", area: "voice", text: "The microphone list starts with Default, like the speaker list, and both mark the device your system uses." },
      { kind: "changed", area: "voice", text: "Best quality turns auto gain on, and new installs start with it on. If you picked Best quality before, it shows Custom until you pick it again." },
      { kind: "changed", area: "settings", text: "Sliders, audio meters and the ring around whoever's speaking move at your screen's refresh rate." },
      { kind: "changed", area: "settings", text: "The phone sign-in QR code is bigger, and clicking it makes it bigger still." },
      { kind: "new", area: "servers", text: "The invite field on the welcome page has a clear button." },
      { kind: "new", area: "settings", text: "Double-click a field to select everything in it." },
      { kind: "fixed", area: "settings", text: "Dropdowns open upward when there's no room below, and long ones scroll instead of running off the window. That includes the member menu in Roles." },
      { kind: "fixed", area: "settings", text: "Dragging a settings slider doesn't stutter any more, and the handle no longer gets cut off at either end." },
      { kind: "fixed", area: "settings", text: "The theme library shows Gryt and Gryt Rounded in their own colours." },
      { kind: "fixed", area: "chat", text: "The emoji picker opens and scrolls smoothly, and its category bar follows where you are." },
      { kind: "fixed", area: "servers", text: "Roles in server settings and the theme library scroll smoothly." },
      { kind: "fixed", area: "settings", text: "The app opens in front of other windows after an install." },
      { kind: "fixed", area: "settings", text: "Bug reports and feedback from GrytRS are labelled as GrytRS." },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-12-16",
    line: "The first GrytRS release, for Windows, macOS and Linux.",
    changes: [
      { kind: "new", area: "settings", text: "Windows has an installer, macOS on Apple silicon a zip, and Linux an AppImage." },
      { kind: "new", area: "settings", text: "It updates itself on Windows and macOS. On Linux it doesn't yet, so download each new version from GitHub." },
    ],
  },
];

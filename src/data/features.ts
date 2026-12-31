/**
 * What /features lists. Release lines name the minor version only; the dates and the
 * changelog link are read from content/changelog/releases.ts so they can't drift.
 */

export const FEATURE_AREAS = {
  voice: 'Voice and video',
  chat: 'Chat',
  servers: 'Servers',
  privacy: 'Privacy',
  you: 'You and friends',
  hosting: 'Hosting',
  phone: 'Phone',
} as const

export type FeatureArea = keyof typeof FEATURE_AREAS

export interface UpcomingFeature {
  area: FeatureArea
  status: 'In progress' | 'Planned'
  title: string
  text: string
}

export interface Feature {
  area: FeatureArea
  /** When it reached a stable release, as "Oct 2026". */
  month: string
  title: string
  text: string
  /** A blog post slug. Its image is the card's picture unless `image` is set. */
  post?: string
  /** A screenshot under public/features, taken from the app as it is today. */
  image?: string
}

export interface FeatureLine {
  /** The minor line, "1.13". */
  version: string
  features: Feature[]
}

export interface Milestone {
  date: string
  title: string
  text: string
  post?: string
}

/** In progress first, then planned. No dates, on purpose. */
export const upcoming: UpcomingFeature[] = [
  { area: 'phone', status: 'In progress', title: 'Phone apps in the stores', text: 'Public on the App Store and Google Play, not just for testers.' },
  { area: 'you', status: 'In progress', title: 'Gryt in your language', text: 'Pick a language in the app, and it downloads and switches right away. Norwegian comes first, and you can help add yours.' },
  { area: 'privacy', status: 'Planned', title: 'Encrypted private channels', text: 'The same encryption as direct messages, for small private groups.' },
  { area: 'servers', status: 'Planned', title: 'Events', text: 'Schedule a game night and let people say they’re coming.' },
  { area: 'hosting', status: 'Planned', title: 'Gryt Cloud', text: 'Your own server, always online. We run it for you, if you’d rather not run one.' },
  { area: 'servers', status: 'Planned', title: 'A plugin store', text: 'Browse plugins from the app, see what each one asks to do, and install one on your server without a restart.' },
  { area: 'you', status: 'Planned', title: 'Now Playing', text: 'Show what you’re listening to, from your computer or by connecting Spotify.' },
  { area: 'servers', status: 'Planned', title: 'Bots in their own list', text: 'Bots sit in a section of their own at the bottom of the member list, online or offline.' },
]

/** Newest line first. 1.4 and 1.8 never had a stable release, so they aren't here. */
export const featureLines: FeatureLine[] = [
  {
    version: '1.16',
    features: [
      { area: 'chat', month: 'Dec 2026', title: 'A theme for each DM', text: 'Give a DM its own colours and pattern, or build your own. Both of you see it, and the whole app wears it while you’re in that chat.', post: 'a-theme-for-each-dm' },
      { area: 'chat', month: 'Dec 2026', title: 'Emoji that look the same everywhere', text: 'Gryt draws emoji from its own set, flags included, so everyone sees the same picture. Switch back to your system’s emoji in Appearance.' },
      { area: 'voice', month: 'Dec 2026', title: 'Pick the join and leave sounds', text: 'Choose from 24 instruments, from a marimba and a music box to a tuba, for when someone joins or leaves your channel.' },
      { area: 'voice', month: 'Dec 2026', title: 'Choose how sharp your share is', text: 'Pick the resolution and frame rate for your camera and screen share.' },
      { area: 'chat', month: 'Dec 2026', title: 'Copy code with a click', text: 'Click inline code in a message to copy it.' },
      { area: 'servers', month: 'Dec 2026', title: 'Keep other servers’ emojis out', text: 'Turn off Use emojis from other servers for a role.' },
      { area: 'chat', month: 'Dec 2026', title: 'See who was mentioned', text: 'Click an @mention to open that person’s card.' },
      { area: 'chat', month: 'Nov 2026', title: 'Channel posters', text: 'Give a channel a poster and a colour. The poster sits at the top of its history and folds into the header as you scroll.' },
      { area: 'chat', month: 'Nov 2026', title: 'An audio player', text: 'Audio in chat plays in Gryt’s own player, with speed, loop and download.' },
      { area: 'servers', month: 'Nov 2026', title: 'A start screen that gets you in', text: 'With no servers yet, paste an invite, create one, or join the community server right from the start screen.' },
      { area: 'servers', month: 'Nov 2026', title: 'Move from Discord', text: 'Link a Discord server and its channels, history, threads, roles and emoji come over. Both sides keep talking while the community moves, voice included.' },
      { area: 'hosting', month: 'Nov 2026', title: 'A picture for your new server', text: 'Pick and frame a picture while you create a server on your computer, before it starts.' },
      { area: 'hosting', month: 'Nov 2026', title: 'See what takes space', text: 'Owners see the biggest channels and files, sort every file posted, and delete one or many to free up space.' },
      { area: 'hosting', month: 'Nov 2026', title: 'Chat videos at the quality you choose', text: 'A server keeps videos as sent, or holds them to 1080p at 60 fps or 720p at 30 fps.' },
      { area: 'voice', month: 'Nov 2026', title: 'Push to mute', text: 'Hold a key or mouse button and your mic goes quiet until you let go.' },
      { area: 'voice', month: 'Nov 2026', title: 'Sounds for joining and leaving', text: 'A short sound plays when someone joins or leaves your voice channel, and when a call can’t connect.' },
      { area: 'chat', month: 'Nov 2026', title: 'Look before you send', text: 'Click a picture or video waiting in the message box to see it full size, and move between them with the arrow keys.' },
      { area: 'chat', month: 'Nov 2026', title: 'Twitch emotes', text: 'Paste a Twitch channel link into emoji import to get that channel’s BetterTTV emotes.' },
      { area: 'servers', month: 'Nov 2026', title: 'Replace an emoji', text: 'Swap a custom emoji’s picture in place, and old messages and reactions show the new one.' },
    ],
  },
  {
    version: '1.15',
    features: [
      { area: 'chat', month: 'Nov 2026', title: 'Mute a DM', text: 'Right-click a chat or open its panel to silence it. Messages still arrive, with no sound and no badge.' },
      { area: 'you', month: 'Nov 2026', title: 'A banner behind your whole card', text: 'Let your banner fill the card instead of a strip across the top.' },
      { area: 'privacy', month: 'Nov 2026', title: 'One key on every device', text: 'All your devices use the same key. A new one is approved by a device you already have, and they tell you about a key none of them made.' },
      { area: 'you', month: 'Nov 2026', title: 'Frame your picture', text: 'Drag the corners to frame an avatar or banner before it uploads, with your card next to it.' },
      { area: 'you', month: 'Nov 2026', title: 'A tour from the owl', text: 'Gryt’s owl flies over to each thing worth knowing and tells you what it’s for, on your computer and on your phone.' },
      { area: 'voice', month: 'Nov 2026', title: 'Quality on every share', text: 'A share you’re watching shows its resolution and frame rate, and hovering it shows the codec, bitrate and dropped frames.' },
      { area: 'you', month: 'Nov 2026', title: 'Sign in with your phone', text: 'The welcome screen shows a code. Scan it with your phone and your account, servers and messages come across, with every step shown on both screens.' },
      { area: 'servers', month: 'Nov 2026', title: 'Old messages on a new device', text: 'Whoever runs the server decides whether it carries members’ old messages over to a device they link.' },
      { area: 'chat', month: 'Nov 2026', title: 'Thanks in What’s new', text: 'When somebody reported a bug or asked for a change, What’s new names them under it.' },
      { area: 'voice', month: 'Nov 2026', title: 'Calls that ring', text: 'A call plays a ringtone until you answer, flashes the taskbar and shows a notification when Gryt is in the background.' },
      { area: 'you', month: 'Nov 2026', title: 'Your own sounds', text: 'Pick a ringtone and a message sound from the ones Gryt ships, or use your own file.' },
      { area: 'servers', month: 'Nov 2026', title: 'Bots ask before they get more', text: 'A bot that wants more permissions waits in Server settings until an admin approves the new ones.' },
      { area: 'hosting', month: 'Nov 2026', title: 'Diagnostics for owners', text: 'See who’s in voice, their latency and the voice server’s numbers, or hand that to a bot so an AI can help debug.' },
      { area: 'servers', month: 'Nov 2026', title: 'Home server, away from home', text: 'A server saved by its LAN address offers its public one when you’re somewhere else.' },
      { area: 'chat', month: 'Nov 2026', title: 'Thread replies reach the thread', text: 'A reply wakes the phones of the people who wrote in that thread, and nobody else.' },
      { area: 'chat', month: 'Nov 2026', title: 'Threads that fill the chat', text: 'Expand a thread from its panel to the whole chat area. Each channel remembers the one you had open.' },
      { area: 'voice', month: 'Oct 2026', title: 'The call beside your chat', text: 'Clicking a voice channel opens the call next to what you were reading, and a grip sizes it.' },
      { area: 'voice', month: 'Oct 2026', title: 'Share several windows', text: 'Each window gets its own quality, sound and Watch tile.' },
      { area: 'voice', month: 'Oct 2026', title: 'Pop-out and fullscreen', text: 'Put the call in a small window that can stay on top of a game, or fill the screen.' },
      { area: 'voice', month: 'Oct 2026', title: 'Bubbles on the tile', text: 'Messages in the call’s chat pop up on the sender’s tile, ready to reply to.' },
      { area: 'chat', month: 'Oct 2026', title: 'Bring your Discord DMs', text: 'Drop in Discord’s data package and your side of a chat comes across encrypted, with its files and dates.' },
      { area: 'chat', month: 'Nov 2026', title: 'Unread channels off screen', text: 'A pill at the top or bottom of the channel list shows when something new is scrolled out of view, and takes you there.' },
      { area: 'chat', month: 'Oct 2026', title: 'Formatting as you type', text: 'The message box shows bold, lists, quotes and code as they’ll be sent, pasted or typed, with a format bar.' },
      { area: 'chat', month: 'Oct 2026', title: 'A check before @everyone', text: 'Gryt says how many people a ping will notify and waits for you.' },
      { area: 'chat', month: 'Oct 2026', title: 'Unread that follows you', text: 'Unread counts survive a restart and carry over to your other devices.' },
      { area: 'you', month: 'Oct 2026', title: 'Approve a device with a scan', text: 'Point your phone at the code on a new computer, check four pictures match and tap Approve.' },
      { area: 'you', month: 'Oct 2026', title: 'Your key in iCloud Keychain', text: 'A Mac on your Apple ID gets your key from iCloud Keychain, like your iPhone does.' },
      { area: 'privacy', month: 'Oct 2026', title: 'No more message password', text: 'The server no longer keeps a password-locked copy of your key, so nobody can sit and guess it.' },
    ],
  },
  {
    version: '1.14',
    features: [
      { area: 'chat', month: 'Oct 2026', title: 'A space for direct messages', text: 'Every conversation from every server in one list, with the person’s card beside it. Pin the people you talk to most.', post: 'direct-messages-redrawn' },
      { area: 'chat', month: 'Oct 2026', title: 'Message search', text: 'Ctrl+K searches messages and file names across a server, narrowed by who, where, when or what’s in them.' },
      { area: 'chat', month: 'Oct 2026', title: 'Drafts that wait for you', text: 'Each channel and DM keeps what you were typing, pictures included.' },
      { area: 'chat', month: 'Oct 2026', title: 'A picture gallery and viewer', text: 'Several pictures sit in a gallery, and the viewer opens out of the one you clicked.' },
      { area: 'privacy', month: 'Oct 2026', title: 'Previews through your server', text: 'Link previews get their picture from your server, so the linked site never sees your IP address.' },
      { area: 'you', month: 'Oct 2026', title: 'Named devices', text: 'Each device has a name and says when it was last used, and old ones go in one click.' },
      { area: 'you', month: 'Oct 2026', title: 'One profile to start from', text: 'Your name and picture follow the first server in your sidebar, so a server you join starts out with the same profile.' },
    ],
  },
  {
    version: '1.13',
    features: [
      { area: 'chat', month: 'Oct 2026', title: 'Polls', text: 'Ask a question with up to ten answers, one or several, anonymous if you like, and pick which roles can answer.' },
      { area: 'chat', month: 'Oct 2026', title: 'Lines, compact or bubbles', text: 'Pick how messages look, and which side your own sit on.' },
      { area: 'chat', month: 'Oct 2026', title: 'Pictures in a grid', text: 'Several pictures arrive as one grid, and you can drag files into order before sending.' },
      { area: 'chat', month: 'Oct 2026', title: 'Emoji from your other servers', text: 'Use a custom emoji from any server you’re on, where the server allows it.' },
      { area: 'chat', month: 'Oct 2026', title: 'Back to where you were', text: 'Jump to the present from anywhere, with a line marking what came in while you scrolled.' },
      { area: 'chat', month: 'Oct 2026', title: 'Channel descriptions', text: 'A channel says what it’s for, beside its name at the top of the chat.', image: '/features/channel-description.webp' },
      { area: 'chat', month: 'Oct 2026', title: 'Two people, one name', text: 'Members who share a name get a number by who joined first, and @ pings the one you picked.', image: '/features/same-name.webp' },
      { area: 'voice', month: 'Oct 2026', title: 'Who’s talking, from the sidebar', text: 'Point at a server in the sidebar to see who’s in its voice channels.', image: '/features/voice-hover.webp' },
      { area: 'you', month: 'Oct 2026', title: 'Video avatars and banners', text: 'Pick a short video as your avatar or banner. Where it can’t play, a still stands in.' },
      { area: 'privacy', month: 'Oct 2026', title: 'Ask before loading other sites', text: 'Pictures and files from other sites wait for you to say yes, so a link can’t tell anyone you looked.' },
      { area: 'you', month: 'Oct 2026', title: 'Member cards', text: 'Colours, patterns, a banner, a bio and a status line, the same on every server.', image: '/features/member-card.webp' },
      { area: 'you', month: 'Oct 2026', title: 'Game activity', text: 'Games that report to Discord report to Gryt too, and Gryt can spot the rest, and apps like Figma, by their program. It asks before showing each one.', image: '/features/game-activity.webp' },
      { area: 'privacy', month: 'Sep 2026', title: 'Link a new device', text: 'Scan a QR code or type a short code, and your keys move over without a server holding them.', image: '/features/link-device.webp' },
      { area: 'chat', month: 'Oct 2026', title: 'Pinned messages', text: 'Pin from the message menu, and jump to an old pin however far back it is.', image: '/features/pinned-messages.webp' },
      { area: 'voice', month: 'Oct 2026', title: 'Watch when you want to', text: 'A screen share waits until you click Watch, so nobody downloads video they didn’t ask for.', image: '/features/watch.webp' },
      { area: 'phone', month: 'Oct 2026', title: 'Private push notifications', text: 'Previews are encrypted on the server and only your phone can read them.', post: 'seven-weeks-of-gryt-on-a-phone', image: '/features/push.webp' },
    ],
  },
  {
    version: '1.12',
    features: [
      { area: 'phone', month: 'Sep 2026', title: 'Most of the desktop on a phone', text: 'Threads, forums, friends, themes, unread counts and server settings, on iPhone and Android.' },
      { area: 'privacy', month: 'Sep 2026', title: 'One-to-one messages on MLS', text: 'A key that leaks later can’t open messages from before it leaked. Group messages keep the older encryption for now.', post: 'direct-messages-now-run-on-mls' },
      { area: 'phone', month: 'Sep 2026', title: 'Volume and push to talk on the phone', text: 'Turn one person up or down in a call. With push to talk on, you hold the mute button to talk.' },
      { area: 'hosting', month: 'Sep 2026', title: 'Bring your Discord history', text: 'Whoever runs the server can import a DiscordChatExporter export through the server’s API, with channels, threads, replies, reactions, emoji, files and the original dates. There’s no screen for it yet.' },
    ],
  },
  {
    version: '1.11',
    features: [
      { area: 'privacy', month: 'Sep 2026', title: 'Who can message or call you', text: 'Anyone on the server, friends, or nobody, for messages and calls apart, and the server holds to it too.' },
      { area: 'privacy', month: 'Sep 2026', title: 'Your 24 words', text: 'They get you back into your direct messages if you lose every device. Find them under Settings, Account & security, and keep them in a password manager.' },
      { area: 'you', month: 'Sep 2026', title: 'Friends', text: 'Add friends on a server, accept or decline requests, and see who’s online.', image: '/features/friends.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Mentions for everyone, roles and channels', text: 'Ping @everyone, @here, a role or a #channel. A server can turn the big pings off.', image: '/features/mentions.webp' },
      { area: 'servers', month: 'Sep 2026', title: 'Spam filter', text: 'Turn it on and set how sensitive it is.', image: '/features/spam-filter.webp' },
      { area: 'voice', month: 'Sep 2026', title: 'Video at the size you watch it', text: 'Video goes out at the size of the biggest tile anyone has open, and stops when nobody’s looking.', post: 'chasing-dropped-calls-and-a-3-fps-webcam' },
      { area: 'chat', month: 'Sep 2026', title: 'What’s new, in the app', text: 'Gryt tells you what changed the first time you open a new version.', post: 'gryt-tells-you-what-changed' },
      { area: 'chat', month: 'Sep 2026', title: 'Online in DMs', text: 'A dot on each conversation says whether they’re online, away or offline. Groups say how many are on.', image: '/features/online-in-dms.webp' },
      { area: 'voice', month: 'Sep 2026', title: 'Change a share without stopping it', text: 'Switch the quality, the camera or the window while people keep watching.' },
      { area: 'servers', month: 'Sep 2026', title: 'Invite links for open servers', text: 'Anyone can copy a link from the server menu, and opening it brings up the join dialog.', image: '/features/invite-link.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Hide muted channels', text: 'Muted channels can leave the sidebar. One with a mention for you stays.' },
      { area: 'servers', month: 'Sep 2026', title: 'Cards from webhooks', text: 'A webhook message can carry cards with a title, fields, pictures, an author and a footer.', image: '/features/webhook-cards.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'A video player of our own', text: 'Videos in chat and in link previews play in Gryt’s player, with the name, size and length on top.', image: '/features/video-player.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Back where you left off', text: 'Gryt opens where you closed it, and remembers where you were on each server and in your messages.' },
      { area: 'hosting', month: 'Sep 2026', title: 'Security notices', text: 'Owners and admins see when their server has a known security issue, and which version fixes it.', image: '/features/security-notice.webp' },
    ],
  },
  {
    version: '1.10',
    features: [
      { area: 'chat', month: 'Sep 2026', title: 'Mini mode', text: 'Make the window small and it turns into one channel’s chat, to keep beside a game.', image: '/features/mini-mode.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Threads and forums', text: 'Reply in a thread without leaving the channel, or run a channel as a forum of topics.', post: 'threads-plugins-and-forty-seven-themes', image: '/features/threads.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Mark as read', text: 'Mark a channel, a folder or a whole server as read.', image: '/features/mark-as-read.webp' },
    ],
  },
  {
    version: '1.9',
    features: [
      { area: 'chat', month: 'Sep 2026', title: 'Notifications your way', text: 'Desktop notifications, and how loud each server, folder and channel is, down to muted and hidden.' },
      { area: 'servers', month: 'Sep 2026', title: 'Reports to your moderators', text: 'Report a message or a person, and a server’s moderators see it in their own settings.' },
      { area: 'servers', month: 'Sep 2026', title: 'Roles that come with an invite', text: 'Tie a role to an invite link, so whoever uses it starts with that role.' },
      { area: 'servers', month: 'Sep 2026', title: 'Folders and channel permissions', text: 'Group channels in folders, and decide who sees or speaks in each.', post: 'from-four-roles-to-a-permission-system', image: '/features/folders.webp' },
      { area: 'servers', month: 'Sep 2026', title: 'Plugins', text: 'A server can run plugins, and anyone can see what it runs before joining.', image: '/features/plugins.webp' },
      { area: 'privacy', month: 'Sep 2026', title: 'Blocking', text: 'Block someone and their messages and calls stop.', image: '/features/blocking.webp' },
      { area: 'servers', month: 'Sep 2026', title: 'More than one role', text: 'A member can hold several roles, and the member list groups and colours names by them.', image: '/features/more-roles.webp' },
      { area: 'chat', month: 'Sep 2026', title: 'Your reactions to hand', text: 'The reactions you use most sit on the bar that shows when you point at a message.', image: '/features/reactions.webp' },
    ],
  },
  {
    version: '1.7',
    features: [
      { area: 'privacy', month: 'Aug 2026', title: 'Encrypted direct messages', text: 'Messages and their files are encrypted before they leave, so the server stores what it can’t read. If someone in the chat has no key yet, Gryt asks before sending in the clear.', post: 'the-server-cant-read-your-direct-messages', image: '/features/encrypted-dm.webp' },
    ],
  },
  {
    version: '1.6',
    features: [
      { area: 'servers', month: 'Aug 2026', title: 'Roles and permissions', text: 'Each role carries its own permissions, and some are earned over time.', image: '/features/roles.webp' },
      { area: 'servers', month: 'Aug 2026', title: 'Bots', text: 'A Bots tab, a BOT tag nobody can fake, and a switch for whether bots may knock.', image: '/features/bots.webp' },
      { area: 'voice', month: 'Aug 2026', title: 'Share the sound of one app', text: 'A screen share can carry the audio from the apps you pick, and a hotkey can be a mouse button.', image: '/features/hotkeys.webp' },
      { area: 'you', month: 'Aug 2026', title: 'Owls', text: 'Everyone gets an owl from their name, and you can dress yours up.', post: 'designing-your-own-owl' },
      { area: 'privacy', month: 'Aug 2026', title: 'An account is optional', text: 'Join with a guest identity that fits in a password manager.', post: 'your-guest-identity-now-fits-in-a-password-manager' },
      { area: 'you', month: 'Aug 2026', title: 'Group direct messages', text: 'Talk to a few people at once, and call them from there.', image: '/features/group-dms.webp' },
      { area: 'phone', month: 'Aug 2026', title: 'Gryt on a phone', text: 'Chat, voice, video and screen sharing on iPhone and Android, in testing.', post: 'gryt-on-a-phone' },
      { area: 'voice', month: 'Aug 2026', title: 'A doctor for voice', text: 'The Doctor places a real call and tells you which hop is broken.' },
    ],
  },
  {
    version: '1.5',
    features: [
      { area: 'servers', month: 'Aug 2026', title: 'Moderation', text: 'Kick, ban and mute, a mute that stops typing too, and removing everything somebody posted.' },
      { area: 'servers', month: 'Aug 2026', title: 'Who can join', text: 'Open to anyone, by invite, or by asking, with a moderator answering each request.' },
      { area: 'privacy', month: 'Aug 2026', title: 'Servers prove who they are', text: 'Gryt remembers each server’s key and refuses one that changes, so nobody can stand in for it.' },
      { area: 'voice', month: 'Aug 2026', title: 'A camera that follows your face', text: 'Center my face keeps you in the middle of your tile, done on your own computer.' },
      { area: 'servers', month: 'Aug 2026', title: 'Many servers at once', text: 'Join servers from inside the app, and find them on your network.', post: 'download-host-play', image: '/blog/gryt-server-browser.webp' },
      { area: 'you', month: 'Aug 2026', title: 'Themes', text: 'Built-in themes, or build your own at ui.gryt.chat and share it as a link.', post: 'threads-plugins-and-forty-seven-themes' },
    ],
  },
  {
    version: '1.3',
    features: [
      { area: 'chat', month: 'Aug 2026', title: 'Your own emoji', text: 'Upload them, import a ZIP or pull a set from emoji.gg, animated ones too.', image: '/features/custom-emoji.webp' },
    ],
  },
  {
    version: '1.2',
    features: [
      { area: 'hosting', month: 'May 2026', title: 'A server inside the app', text: 'Create a server from the desktop app in one click, with nothing else to install.', post: 'download-host-play' },
    ],
  },
  {
    version: '1.1',
    features: [
      { area: 'voice', month: 'Mar 2026', title: 'Hardware encoding', text: 'NVENC, AMF and QuickSync do the encoding, and video is sent in layers for slow connections.', post: 'hardware-codecs-svc-and-persistent-storage' },
      { area: 'voice', month: 'Mar 2026', title: 'Native screen capture', text: 'Screens and windows captured directly, up to 4K and 240 fps.', image: '/features/native-capture.webp' },
      { area: 'servers', month: 'Mar 2026', title: 'Webhooks', text: 'Post into a channel from anything that can send a web request.', image: '/features/webhooks.webp' },
      { area: 'hosting', month: 'Mar 2026', title: 'LAN party mode', text: 'Find servers on your network and let people in without invite codes.', post: '131-users-and-a-lan-party' },
      { area: 'hosting', month: 'Mar 2026', title: 'Update notices', text: 'A server tells you when there’s an update to take.' },
    ],
  },
  {
    version: '1.0',
    features: [
      { area: 'hosting', month: 'Mar 2026', title: 'The first public release', text: 'Desktop apps for Windows, Mac and Linux, the web client, and a server you can run with Docker or a Windows .exe. The server already capped how fast anyone could send messages.', post: 'windows-server-is-here' },
      { area: 'you', month: 'Mar 2026', title: 'Updates itself', text: 'The desktop app downloads updates in the background and installs them when you quit. You can turn it off in settings.' },
    ],
  },
]

/** Newest first, like the lines above, so the page reads as one story going back. */
export const beforeOne: Milestone[] = [
  { date: '22 Feb 2026', title: 'Open source', text: 'Every repository goes public under the AGPL, with a fresh history.', post: 'a-fresh-start-new-license-clean-history' },
  { date: 'Feb 2026', title: 'Accounts and the desktop app', text: 'Gryt accounts, the desktop app, push to talk, eSports mode and avatars.' },
  { date: '4 Oct 2025', title: 'Noise suppression', text: 'RNNoise takes keyboard and fan noise out of your microphone.' },
  { date: 'Sep 2025', title: 'Reactions and a debug overlay', text: 'Reactions in chat, switching microphones mid-call, and a live view of what the audio is doing.' },
  { date: 'Jun 2025', title: 'It gets the name Gryt', text: 'Along with a Docker setup and AFK detection.' },
  { date: '21 Nov 2024', title: 'Servers and channels', text: 'More than one server, voice channels that show who’s in them, and join sounds.', post: 'from-concept-to-reality' },
  { date: '14 Jul 2024', title: 'Voice works', text: 'The first WebRTC call that connects, and a home-made SFU a month later.', post: 'learning-webrtc-from-the-ground-up' },
  { date: '2023', title: 'Mostly in Figma', text: 'A lot of design work, and a lot of attempts that didn’t work out.', post: 'designing-gryts-identity' },
  { date: 'Dec 2022', title: 'The first login screen', text: 'A proper sign-in, and the first dashboard mock-ups.' },
  { date: '7 May 2022', title: 'Where it started', text: 'The GitHub organisation is created. The first version is a login and a friends list.', post: 'the-story-of-gryt' },
]

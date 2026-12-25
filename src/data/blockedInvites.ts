/* Servers whose invites gryt.chat won't show, after a report. Each entry is the SHA-256 of the address in
   lowercase, so this list doesn't point people at them: printf %s chat.example.com | shasum -a 256 */
export const blockedInvites: readonly string[] = [];

export async function isBlocked(host: string, list = blockedInvites): Promise<boolean> {
  if (list.length === 0) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(host.trim().toLowerCase()));
  return list.includes(Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join(""));
}

import { PageHeader } from "../components/PageHeader";
import { monthDayYear } from "../lib/formatDate";
import { lastUpdated } from "../lib/pages";
import styles from "../styles/document.module.css";

const LAST_UPDATED = monthDayYear(lastUpdated("privacy"));

export function PrivacyPolicy() {
  return (
    <main className={styles.page}>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lede="How Gryt handles your data on the services we run, and what stays on a server we have nothing to do with."
        meta={`Last updated ${LAST_UPDATED}`}
      />

      <div className={styles.prose}>
        <p>
          This Privacy Policy describes how <strong>Gryt Chat</strong> ("we",
          "us", "our") handles data when you use the services we operate:
        </p>
        <ul>
          <li>
            <strong>app.gryt.chat</strong>, the Gryt web client
          </li>
          <li>
            <strong>auth.gryt.chat</strong>, our authentication service
          </li>
          <li>
            <strong>id.gryt.chat</strong>, our identity certificate service
          </li>
          <li>
            <strong>community.gryt.chat</strong>, the Gryt server we run
          </li>
          <li>
            <strong>Gryt Cloud</strong>, the Gryt servers we host for other
            people, at addresses ending in <strong>gryt.host</strong>
          </li>
        </ul>

        <p>
          <strong>Gryt servers:</strong> Gryt is designed for self-hosted and
          third-party servers. When you connect to one, that server is run by its
          own operator, who controls how your data is processed and stored.
          Contact that operator for their privacy practices. This policy does not
          cover them. Servers on Gryt Cloud are different, because we host them:
          see <a href="#gryt-cloud">Gryt Cloud</a> below.
        </p>
        <p>
          <strong>community.gryt.chat</strong> is the exception: we run it, so
          this policy covers it. What that server stores is what any Gryt server
          stores — your membership and role, your nickname and avatar, the
          messages you send, and any files you upload. Messages and uploads are
          kept until you or a moderator delete them; we do not expire them on a
          schedule.
        </p>
        <p>
          <strong>What we can and cannot read there.</strong> Messages in
          channels are not encrypted, and we can read them. Direct messages sent
          by a client that supports encryption are end-to-end encrypted and we
          cannot read their contents — but we can still see who is talking to
          whom and when, that a file was sent, and how large it is. An older
          client that does not support encryption sends a direct message we can
          read. If that matters to you, check that your client is up to date.
        </p>
        <p>
          Server logs on community.gryt.chat do not record IP addresses. A log
          line that has to tell two callers apart — a rate-limit ban, a client
          connecting, a client dropping — carries a short label worked out from
          the address instead. The key that produces it is random, generated
          when the server starts and never written down. The same address gets
          the same label for as long as that process runs, and a different one
          after a restart. The address itself is never written, and none is
          stored in the database.
        </p>
        <p>
          Those logs have a ceiling. Each service on that machine keeps at most
          three log files of 20 MB, and the oldest is deleted when a new one
          starts. That is a limit on size, not on time, so we cannot promise a
          number of days: a quiet week stays on disk longer than a busy one.
          What we can say is that the logs roll over on their own, rather than
          building up for as long as the server has been running.
        </p>

        <h2>What we collect</h2>

        <h3>Account data</h3>
        <p>
          When you create an account or sign in through{" "}
          <strong>auth.gryt.chat</strong>, we process:
        </p>
        <ul>
          <li>Email address</li>
          <li>Password (hashed, never stored in plain text)</li>
          <li>
            Account metadata needed for authentication (internal identifiers,
            email verification status)
          </li>
        </ul>

        <h3>Signing in with Google or Apple</h3>
        <p>
          You can sign in with your Google or Apple account instead of a
          password. When you do, Google or Apple tells{" "}
          <strong>auth.gryt.chat</strong> who you are. We only ask for the
          basics: your name, your email address, whether they&rsquo;ve verified
          it, and an ID for your account with them.
        </p>
        <ul>
          <li>
            We keep your email address and that ID. The ID is how we know
            it&rsquo;s you next time.
          </li>
          <li>
            We don&rsquo;t keep your name. A Gryt account only has a username
            and an email address.
          </li>
          <li>
            We don&rsquo;t ask for anything else, like your contacts, files or
            calendar. We don&rsquo;t keep the tokens Google or Apple give us
            once you&rsquo;re signed in.
          </li>
          <li>
            If you use Apple&rsquo;s Hide My Email, we only see the relay
            address Apple gives us.
          </li>
          <li>
            If a Gryt account already uses the same email, we ask you to
            confirm it&rsquo;s yours, with its password or a link we email you,
            before we link the two.
          </li>
        </ul>
        <p>
          We use this to sign you in and nothing else. We don&rsquo;t sell it
          or use it for ads. Gryt&rsquo;s use of information received from
          Google APIs follows the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. You can remove Gryt&rsquo;s
          access at any time from your Google or Apple account settings.
        </p>

        <h3>Identity certificates</h3>
        <p>
          When you sign in, the Gryt client generates a cryptographic keypair on
          your device and sends the <strong>public key</strong> to{" "}
          <strong>id.gryt.chat</strong> along with your authentication token.
          The identity service verifies your token, issues a short-lived
          certificate binding your identity to that key, and returns it. No user
          data is stored by this service. It processes your public key and
          identity claims only for the duration of the request.
        </p>

        <h3>Bug reports and feedback</h3>
        <p>
          When you send a bug report or feedback from inside a Gryt app, it goes
          to <strong>reports.gryt.chat</strong>, which we run. The report holds
          what you wrote and any contact details you chose to give. We also
          record the app version and build, an install id, your platform,
          operating system version and device model, and your user-agent. The
          install id is a number the app made up about itself the first time it
          ran. Nothing outside our database can turn it into a name or an
          address, but it does link your reports to each other, which is how we
          tell that this one and last week's came from the same copy of the app.
        </p>
        <p>
          Your IP address and, if you signed the report, your identity key are
          recorded too, and both are deleted after two days. They are there to
          stop one person filling the inbox with junk, which happens within a
          day if it happens at all. The report stays; the part that says where
          it came from does not.
        </p>
        <p>
          Two other places hold an address for a little longer. A rate counter
          keeps one for a day, and if somebody is blocked from sending reports,
          the block holds the address it applies to for as long as it lasts,
          which is a week by default. Neither is attached to anything you wrote.
        </p>
        <p>
          If you would rather send none of this, email{" "}
          <a href="mailto:sivert@gryt.chat">sivert@gryt.chat</a> instead of
          using the form.
        </p>

        <h3 id="gryt-cloud">Gryt Cloud</h3>
        <p>
          <strong>If you own a server on Gryt Cloud,</strong> we store your name,
          email address, plan, and the history of your orders and payments.
          Payments go through{" "}
          <a href="https://stripe.com/privacy">Stripe</a>. Stripe handles your
          card details, and we never see the full card number.
        </p>
        <p>
          <strong>If you are a member of one,</strong> the server stores what any
          Gryt server stores: your membership and role, your nickname and avatar,
          the messages you send, and the files you upload. The owner decides who
          can see it and how long it is kept. It is stored on machines we run, and
          backups are kept for 30 days. When a server is cancelled, we delete it
          after 30 days.
        </p>
        <p>
          <strong>What we can read and check.</strong> We can read everything on
          these servers that isn&rsquo;t end-to-end encrypted. We may check channel
          messages and pictures for illegal content, with or without a report. A
          check can use automated tools, including an AI service run by Anthropic,
          which then processes the messages being checked. We log each check. A
          person decides what happens next, and we may give the police what they
          need to investigate a crime. We do not check direct messages.
        </p>

        <h3>The Gryt Cloud waitlist</h3>
        <p>
          If you sign up on <strong>gryt.chat/cloud</strong>, your email address
          goes to <strong>reports.gryt.chat</strong> along with the plan you clicked, if any, whether you also
          want Gryt&rsquo;s news, and the day you signed up. Nothing else is
          stored: not your IP address and not your name. Your IP address is held in
          memory for an hour to limit how often one network can sign up, and
          isn&rsquo;t written down.
        </p>
        <p>
          We use the list to send you one email when you sign up, one when Gryt
          Cloud opens with your discount, and our news only if you ticked the
          box. Every email has a link that takes you off the list, and that
          deletes the address. You can also ask us at{" "}
          <a href="mailto:sivert@gryt.chat">sivert@gryt.chat</a>.
        </p>

        <h3>Operational logs</h3>
        <p>
          Like most web services, our web servers may record minimal operational
          data for security and reliability, for example IP addresses,
          user-agent strings, and request timestamps. The chat server on
          community.gryt.chat is the exception described above, since it writes
          a label rather than an address.
        </p>
        <p>
          Our login service at auth.gryt.chat also records failed sign-in
          attempts, along with the IP address each one came from. We keep these
          so we can tell an account locking itself out from someone working
          through a list of passwords. Successful sign-ins are not recorded this
          way, and failed ones are deleted after 30 days.
        </p>

        <h3>Cloudflare</h3>
        <p>
          Everything we run on gryt.chat sits behind <strong>Cloudflare</strong>:
          the websites, the web client, and the login, bug report and chat
          servers. Every request goes through Cloudflare first, which is how
          those services are kept fast and protected from attacks. To do that,
          Cloudflare handles your IP address and the other details a browser or
          app sends with a request. What Cloudflare does with them is covered by{" "}
          <a href="https://www.cloudflare.com/privacypolicy/">its privacy policy</a>.
        </p>
        <p>
          We also use Cloudflare Web Analytics to see how the sites are doing. It
          runs on most of our web pages, including gryt.chat, docs.gryt.chat and
          the web client at app.gryt.chat. It counts page views and records which
          page was viewed, the site that linked to it, the browser, operating
          system and type of device, the country, and how quickly the page
          loaded. We see totals, not individual visitors. Cloudflare says it uses
          no cookies or local storage for this, and doesn't fingerprint visitors
          by IP address or user agent. It keeps the full data for a week and a
          sample of about a tenth after that, and we can look back six months.
        </p>
        <p>
          We don't use any other analytics, and nothing on our pages tracks you
          across other sites. The Gryt apps for desktop, Android and iOS don't
          include Web Analytics.
        </p>

        <h2>What we do not collect</h2>
        <p>
          The web client at <strong>app.gryt.chat</strong> does not send your
          messages, files, voice data, or server profiles to us. All chat
          content flows directly between your device and the Gryt server you
          connect to.
        </p>

        <h2>Data on your device</h2>
        <p>
          The Gryt client stores data locally in your browser to keep you
          signed in and remember your preferences, for example authentication
          tokens, a cryptographic identity keypair used for server verification,
          identity certificates, and UI settings. Your private key never leaves
          your device. This data stays on your device and is not sent to us.
        </p>

        <h2>Data on servers you connect to</h2>
        <p>
          When you use a Gryt server, the server operator, not Gryt Chat,
          stores and controls the data you send, which typically includes:
        </p>
        <ul>
          <li>Profile information (nickname, avatar)</li>
          <li>Messages, reactions, and file uploads</li>
          <li>Server membership and roles</li>
        </ul>
        <p>
          Voice and video streams may be routed through a media relay operated
          by the server operator. The server operator's own policies govern how
          this data is retained and used.
        </p>

        <h2>Data retention</h2>
        <ul>
          <li>
            <strong>Account data</strong> is retained for as long as your
            account exists.
          </li>
          <li>
            <strong>Operational logs</strong> are kept for security and
            reliability. On community.gryt.chat they are capped by size and roll
            over, as described above. On other servers, the operator decides.
          </li>
          <li>
            <strong>Failed sign-in records</strong> on auth.gryt.chat are
            deleted after 30 days.
          </li>
          <li>
            <strong>Bug reports</strong> are kept until we delete them. The IP
            address and identity key on one are deleted after two days; the rest
            of the report has no schedule.
          </li>
          <li>
            <strong>Server data</strong> is retained according to the policies
            of each server operator.
          </li>
        </ul>

        <h2 id="deleting-your-account">Deleting your account</h2>
        <p>
          This applies to the Gryt account you sign in with, on the Gryt Chat
          apps for Android, iOS, desktop and the web.
        </p>
        <p>
          To delete it, email{" "}
          <a href="mailto:sivert@gryt.chat">sivert@gryt.chat</a> from the address
          the account uses, and ask for the account to be deleted. There is no
          self-service button for this yet. We will confirm by reply once it is
          done.
        </p>
        <p>
          <strong>What deleting the account removes.</strong> The account itself
          and everything held with it on{" "}
          <strong>auth.gryt.chat</strong> — your email address, your display
          name, and your sign-in credentials — along with any identity
          certificates issued to it by <strong>id.gryt.chat</strong>. These are
          removed within 30 days of the request.
        </p>
        <p>
          <strong>What it does not remove.</strong> Messages, files, and profile
          information you sent to a Gryt server are held by that server, and
          those servers are run by other people rather than by us. Deleting your
          Gryt account does not reach them. You can delete your own messages in
          the app, and for the rest you have to ask that server's operator.
          Operational logs, which hold request timestamps and the labels
          described above rather than anything you wrote, are kept until they
          roll over as described under Data retention. A bug report you sent is
          separate. The address on it is gone after two days either way, and we
          will delete the rest of it on request.
        </p>
        <p>
          You do not need an account to use Gryt. If you never made one, there
          is nothing here to delete: the identity you join servers with is a key
          held on your own device, and uninstalling the app — or clearing its
          data from your system settings — removes it.
        </p>

        <h2>Your rights and choices</h2>
        <ul>
          <li>
            <strong>Local data:</strong> clear your browser storage, or the
            app's data from your device settings, at any time to remove tokens,
            keys and preferences.
          </li>
          <li>
            <strong>Server data:</strong> contact the server operator to request
            access to or deletion of data stored on their server.
          </li>
          <li>
            <strong>Account data:</strong> contact us to request information
            about your authentication account, or see{" "}
            <a href="#deleting-your-account">Deleting your account</a> above to
            have it removed.
          </li>
        </ul>

        <h2>Contact</h2>
        <p>
          If you have questions or requests, reach out at{" "}
          <a href="mailto:sivert@gryt.chat">sivert@gryt.chat</a>.
        </p>
      </div>
    </main>
  );
}

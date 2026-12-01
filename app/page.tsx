import { InteractiveWindow } from "@/components/interactive-window";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";

const card = "border border-white/15 rounded-md bg-black/70 backdrop-blur-sm p-6 sm:p-8";
const label = "text-[10px] uppercase tracking-[0.2em] font-bold";

const steps = [
  {
    n: "01",
    title: "Connect your inbox",
    body: "Sign in with Google and allow b2alpha to send mail as you and to read threads with your prospects. Mail goes out from your own address, so replies land in your inbox like any other email.",
  },
  {
    n: "02",
    title: "Build a campaign",
    body: "Bring any CSV with an email column and write one template with {{first_name}} style tags and up to two follow ups. b2alpha checks the list for missing tags, duplicates and people you were told not to contact.",
  },
  {
    n: "03",
    title: "Review, then launch",
    body: "Send a test to yourself and read a sample. A campaign only goes live when a person types its name to confirm. After that it sends within your daily cap and sending window.",
  },
];

const scopes = [
  {
    scope: "gmail.send",
    why: "To send your campaign emails, their follow ups, and the replies you approve, from your own address.",
  },
  {
    scope: "gmail.readonly",
    why: "To find replies and bounces in threads with the people in your campaigns, so follow ups stop when someone answers.",
  },
];

export default function Home() {
  return (
    <div className="fixed inset-0 z-10 flex flex-col">
      <Navbar />

      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        <div className="min-h-full flex flex-col justify-center px-4 sm:px-6 py-8 sm:py-12">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* ─── Hero ─── */}
            <section className={`${card} md:col-span-2 sm:p-10`}>
              <span className={`${label} text-cyan-400`}>b2alpha · outbound for small teams</span>
              <h1 className="mt-4 text-2xl sm:text-4xl font-bold leading-tight text-white max-w-3xl">
                Personal outbound email, sent from your own Gmail.
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/60 max-w-2xl">
                Upload a list and write one template. b2alpha emails each person from your inbox, follows up in the
                same thread until they reply, and stops the moment they do. Every send, reply and bounce is logged, and
                nothing goes to a prospect who replied until a person on your team approves the exact words.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-black"
                >
                  Request access
                </Link>
                <Link
                  href="#google-data"
                  className="inline-flex items-center border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  How we use your Gmail
                </Link>
              </div>
            </section>

            {/* ─── Features ─── */}
            <InteractiveWindow
              label="Send"
              headline="Campaigns from a CSV and a template."
              summary="First emails and up to two follow ups, each one personal, each sent from your address in the original thread."
              details="You set a daily cap and a sending window. New inboxes ramp up slowly. If more than 5% of a campaign's addresses hard bounce, b2alpha pauses it so you can clean the list before it hurts your sender reputation."
              accentColor="text-cyan-400"
              hoverBg="hover:bg-cyan-400"
              hoverBorder="hover:border-cyan-400"
            />
            <InteractiveWindow
              label="Track"
              headline="Every reply and bounce, logged for you."
              summary="b2alpha reads the threads it started, marks who replied or bounced, and stops their follow ups on its own."
              details="Each company you have contacted gets one record: its people, every touch, and how far the deal got. People who reply, unsubscribe or bounce go on a do not contact list that every future campaign checks."
              accentColor="text-fuchsia-400"
              hoverBg="hover:bg-fuchsia-400"
              hoverBorder="hover:border-fuchsia-400"
            />
            <InteractiveWindow
              label="Answer"
              headline="Drafted replies. A person presses send."
              summary="When a prospect writes back, b2alpha drafts an answer and forwards the reply to your team."
              details="Nothing reaches a prospect who replied until someone on your team reads the exact text and approves it. The same goes for calendar invites. Timers and automations can send campaign emails you already approved, never a reply."
              accentColor="text-emerald-400"
              hoverBg="hover:bg-emerald-400"
              hoverBorder="hover:border-emerald-400"
              className="md:col-span-2"
            />

            {/* ─── How it works ─── */}
            <section id="how" className={`${card} md:col-span-2 scroll-mt-6`}>
              <span className={`${label} text-yellow-400`}>How it works</span>
              <h2 className="mt-3 text-lg sm:text-xl font-bold leading-snug text-white">
                Three steps from a list to a running campaign.
              </h2>
              <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {steps.map((s) => (
                  <li key={s.n} className="border-t border-white/10 pt-4">
                    <span className="text-xs font-bold text-yellow-400">{s.n}</span>
                    <h3 className="mt-2 text-sm font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{s.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ─── Google user data ─── */}
            <section id="google-data" className={`${card} md:col-span-2 scroll-mt-6`}>
              <span className={`${label} text-emerald-400`}>Your Google data</span>
              <h2 className="mt-3 text-lg sm:text-xl font-bold leading-snug text-white">
                What b2alpha asks Google for, and why.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/55 max-w-3xl">
                b2alpha uses Google Sign In and the Gmail API. When you connect an inbox, Google asks you to allow two
                permissions:
              </p>
              <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {scopes.map((s) => (
                  <div key={s.scope} className="border border-white/10 rounded p-4">
                    <dt className="text-xs font-bold text-emerald-300">{s.scope}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-white/55">{s.why}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-col gap-2 text-sm leading-relaxed text-white/55 list-disc pl-5">
                <li>We only search for mail to or from people in your campaigns and lists. Other mail is never fetched.</li>
                <li>We never sell your data, never use it for ads, and never use it to train AI models.</li>
                <li>You can disconnect an inbox at any time. We delete its access token and revoke it with Google.</li>
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/40 max-w-3xl">
                b2alpha&apos;s use and transfer to any other app of information received from Google APIs will adhere to
                the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  className="text-white/60 underline underline-offset-2 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements. Full details are in our{" "}
                <Link href="/privacy" className="text-white/60 underline underline-offset-2 hover:text-white">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

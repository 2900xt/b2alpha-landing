import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const linkClass = "text-white/70 hover:text-white underline underline-offset-2 transition-colors";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-10 flex flex-col">
      <Navbar />
      <main className="flex-1 overflow-y-auto no-scrollbar">
        <div className="min-h-full px-4 sm:px-6 py-8 sm:py-12">
          <div className="max-w-2xl mx-auto w-full">
            <article className="border border-white/15 rounded-md bg-black/70 backdrop-blur-sm p-6 sm:p-10 flex flex-col gap-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">Legal</span>
                <h1 className="mt-3 text-lg font-bold text-white">{title}</h1>
                <p className="mt-1 text-xs text-white/40">Last updated: {updated}</p>
              </div>
              {children}
              <p className="text-xs text-white/40">
                Questions: <a href="mailto:privacy@b2alpha.io" className={linkClass}>privacy@b2alpha.io</a> or{" "}
                <Link href="/contact" className={linkClass}>b2alpha.io/contact</Link>
              </p>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-3 scroll-mt-6">
      <h2 className="text-xs uppercase tracking-[0.15em] font-bold text-white/60 border-b border-white/10 pb-2">
        {title}
      </h2>
      <div className="flex flex-col gap-2 text-sm text-white/50 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1 [&_strong]:text-white/70">
        {children}
      </div>
    </section>
  );
}

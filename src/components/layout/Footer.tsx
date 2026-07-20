import StarField from "@/components/layout/StarField";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-navy-deep">
      <StarField density={70} />
      <div className="relative section-padding !py-16 text-center">
        <p className="font-display text-2xl text-ink mb-2">AKIRA'S HOUSE</p>
        <p className="body-text text-sm max-w-md mx-auto">
          Thanks for stopping by. Every memory, every project, every dream —
          this is where they all live.
        </p>
        <p className="font-accent text-xs text-ink-faint mt-8 tracking-wide">
          © {new Date().getFullYear()} Akira. Built with quiet care.
        </p>
      </div>
    </footer>
  );
}

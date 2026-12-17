import { Link } from "@tanstack/react-router";
import banner from "@/assets/gnims-banner.png";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <img
          src={banner}
          alt="Shiromani Gurdwara Parbandhak Committee's Guru Nanak Institute of Management Studies, Nathalal Parekh Marg, Matunga East, Mumbai, Maharashtra 400019"
          width={1125}
          height={242}
          loading="lazy"
          className="h-auto w-full max-w-3xl"
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="font-semibold">CampusHub for GNIMS · demonstration build</span>
          <nav className="flex gap-4 font-semibold">
            <Link to="/privacy" className="hover:underline">Privacy</Link>
            <Link to="/terms" className="hover:underline">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

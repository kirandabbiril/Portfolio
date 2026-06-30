import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-faint">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-text transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

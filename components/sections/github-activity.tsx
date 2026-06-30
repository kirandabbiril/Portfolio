"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, Code2, BookMarked } from "lucide-react";
import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/sections/about";

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
};

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
};

export function GithubActivity() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUsername}`),
          fetch(
            `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

        const userData: GithubUser = await userRes.json();
        const reposData: GithubRepo[] = await reposRes.json();

        if (!cancelled) {
          setUser(userData);
          setRepos(reposData.filter((r) => !r.name.includes(".github.io")).slice(0, 4));
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Live"
          title="GitHub activity."
          subtitle="Pulled live from GitHub's public API — this updates automatically as new work ships."
        />

        {status === "loading" && (
          <div className="mt-12 text-sm text-text-faint">Loading live repository data…</div>
        )}

        {status === "error" && (
          <div className="mt-12 text-sm text-text-faint">
            GitHub activity is temporarily unavailable.{" "}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              View profile directly →
            </a>
          </div>
        )}

        {status === "ready" && user && (
          <div className="mt-12 grid lg:grid-cols-[280px_1fr] gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-6 flex flex-col items-center text-center"
            >
              {user.avatar_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar_url}
                  alt={profile.name}
                  className="h-20 w-20 rounded-full ring-2 ring-accent/40"
                />
              )}
              <div className="mt-4 grid grid-cols-3 gap-2 w-full text-center">
                <Stat icon={<BookMarked size={13} />} value={user.public_repos} label="Repos" />
                <Stat icon={<Star size={13} />} value={user.followers} label="Followers" />
                <Stat icon={<Code2 size={13} />} value={user.following} label="Following" />
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 text-xs text-accent hover:underline"
              >
                @{profile.githubUsername} on GitHub →
              </a>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {repos.map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="glass glass-hover rounded-2xl p-5 block"
                >
                  <div className="text-sm font-semibold truncate">{repo.name}</div>
                  <p className="text-xs text-text-muted mt-1.5 line-clamp-2 min-h-[2.4em]">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[11px] text-text-faint">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={11} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={11} /> {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1 text-accent">{icon}</div>
      <div className="text-sm font-semibold">{value}</div>
      <div className="text-[10px] text-text-faint">{label}</div>
    </div>
  );
}

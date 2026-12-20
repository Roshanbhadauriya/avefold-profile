import { Shortcuts } from "./shortcuts";
import { ResumeSkills } from "./resume-skills";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { AnimationDemo } from "./animation-demo";

export function ProfileCard() {
  return (
    <article
      aria-labelledby="name"
      className="profile w-full max-w-[1040px] grid lg:grid-cols-2 min-w-0"
    >
      <div className="intro min-w-0">
        <header className="flex items-center justify-between">
          <span className="mr-3 text-sm font-medium text-[var(--highlight)]">
            {profile.position}
          </span>
          <ThemeToggle />
        </header>
        <div className="identity">
          <h1 id="name">{profile.name}</h1>
          <p>{profile.role}</p>
          <div className="mt-3 leading-relaxed text-[var(--secondary-ink)]">
            {profile.bio}
          </div>
        </div>
        <ul aria-label="Technical skills" className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md bg-[var(--tint)] px-3 py-2 text-sm font-semibold text-[var(--highlight)]"
            >
              {skill}
            </li>
          ))}
        </ul>
        <ResumeSkills />
        <Button
          asChild
          className="portfolio mt-2 h-14 w-full justify-center rounded-lg px-5 text-base"
        >
          <a href={profile.url}>View portfolio</a>
        </Button>
        <nav
          aria-label="Professional links"
          className="mt-3 flex flex-wrap justify-center gap-x-6 text-sm font-medium"
        >
          {profile.links.map(({ label, url }) => (
            <a
              key={label}
              href={url}
              className="inline-flex min-h-11 items-center gap-1 text-[var(--highlight)] hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <AnimationDemo />
      <Shortcuts />
    </article>
  );
}

import { skills } from "@/data/skills";

export function ResumeSkills() {
  const count = Object.values(skills).flat().length;
  return (
    <details className="group mt-2">
      <summary
        id="skills"
        aria-keyshortcuts="Shift+S"
        className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-[var(--highlight)] [&::-webkit-details-marker]:hidden"
      >
        <span className="group-open:hidden">View all {count} skills</span>
        <span className="hidden group-open:inline">Hide full skills list</span>
      </summary>
      <div className="grid gap-4 border-t border-[var(--divider)] py-4">
        {Object.entries(skills).map(([category, items]) => (
          <section key={category}>
            <h2 className="mb-1 text-sm font-semibold">{category}</h2>
            <ul
              aria-label={category}
              className="flex flex-wrap gap-x-1 text-sm leading-6 text-[var(--secondary-ink)]"
            >
              {items.map((skill) => (
                <li
                  key={skill}
                  className="after:content-[','] last:after:content-none"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
}

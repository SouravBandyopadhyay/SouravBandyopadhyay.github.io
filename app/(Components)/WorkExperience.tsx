import { BriefcaseBusiness, MapPin } from "lucide-react";

const roles = [
  {
    id: "bain",
    company: "Bain & Company",
    location: "Gurugram, Haryana, India · On-site",
    tenure: "Full-time",
    title: "Associate",
    period: "Aug 2026 – Present",
    summary:
      "Collaborating with customer teams on a data product that cleans and transforms information, then makes it usable through chat and downloadable presentations.",
    bullets: [
      "Partner with customer teams to build a tool for data cleaning, transformation, and turning raw inputs into clearer, more meaningful datasets.",
      "Shape the workflow so people can explore prepared data and understand what it is saying, rather than stopping at a cleaned file.",
      "Develop a data chat experience that lets users ask questions about their data in plain language.",
      "Add PowerPoint download so teams can take the generated insights into a presentation they can share.",
    ],
  },
  {
    id: "lead",
    company: "Detroit Software Consultant India Pvt Ltd.",
    location: "Gurugram, Haryana, India · On-site",
    tenure: "Full-time · 4 mos",
    title: "Associate Team Lead",
    period: "Apr 2026 – Aug 2026",
    summary:
      "Led delivery across product and engineering efforts while mentoring developers and keeping execution aligned with client goals.",
    bullets: [
      "Played a pivotal role in delivering scalable software solutions while guiding cross-functional teams through delivery and technical decision-making.",
      "Analyzed client requirements closely to shape solutions that were practical, reliable, and aligned with business objectives.",
      "Mentored developers through code reviews and collaboration, helping raise engineering standards and team consistency.",
      "Tracked progress and resolved blockers to keep projects moving smoothly and maintain strong delivery discipline.",
    ],
  },
  {
    id: "developer",
    company: "Detroit Software Consultant India Pvt Ltd.",
    location: "Gurugram, Haryana, India · On-site",
    tenure: "Full-time · 2 yrs",
    title: "Software Developer",
    period: "Jun 2024 – May 2026",
    summary:
      "Built end-to-end solutions across frontend, backend, and cloud infrastructure for client-facing and internal products.",
    bullets: [
      "Spearheaded client-specific R&D tasks and delivered full-stack solutions spanning product, API layers, and deployment workflows.",
      "Led the development of scalable services for LLM projects using LangChain, FastAPI, and Next.js.",
      "Managed cloud application hosting and deployment on AWS ECS, improving reliability and operational efficiency.",
      "Worked closely with stakeholders to turn requirements into robust technical implementations and polished user experiences.",
    ],
  },
  {
    id: "associate",
    company: "Detroit Software Consultant India Pvt Ltd.",
    location: "Gurugram, Haryana, India · On-site",
    tenure: "Full-time · 1 yr 3 mos",
    title: "Associate Software Developer",
    period: "Apr 2023 – Jun 2024",
    summary:
      "Started by building prototypes, web applications, and proof-of-concepts for both internal and client work.",
    bullets: [
      "Collaborated with a global team to solve technical problems and contribute to project success across multiple initiatives.",
      "Developed web applications from prototyping through design implementation for both internal products and client-facing work.",
      "Built proof-of-concepts and microservices with an emphasis on compatibility, performance, and maintainability.",
      "Gained strong grounding in modern web development while contributing to fast-moving delivery cycles.",
    ],
  },
];

export default function WorkExperienceSection() {
  return (
    <section
      id="work-experience"
      className="w-full bg-[#f7f7f5] py-12 md:py-24 lg:py-32"
      aria-labelledby="work-heading"
    >
      <div className="container flex flex-col gap-8 px-4 md:px-6">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow">Experience</p>
          <h2 id="work-heading" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Building products with a steady hand from prototype to production.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-black/70">
            A closer look at the roles that shaped my approach to building thoughtful software and leading with care.
          </p>
        </div>

        <ol className="relative space-y-6 before:absolute before:bottom-8 before:left-[7px] before:top-8 before:w-px before:bg-[#d9d5ca] sm:space-y-8 sm:before:left-[9px]">
          {roles.map((role, index) => (
            <li key={role.id} className="relative pl-8 sm:pl-12">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-8 z-10 h-4 w-4 rounded-full border-[4px] border-[#f7f7f5] ${
                  index === 0 ? "bg-[#1f4b38]" : "bg-[#9ab29a]"
                } sm:left-[2px]`}
              />
              <article className="overflow-hidden rounded-2xl border border-[#ded9cd] bg-[#fffefa] shadow-[0_3px_10px_rgba(32,29,20,0.04)]">
                <div className="p-5 sm:p-7 lg:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-black sm:text-2xl">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-base font-medium text-black/75">{role.company}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-black/60">
                        <span className="inline-flex items-center gap-1.5">
                          <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                          {role.tenure}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {role.location}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex w-fit shrink-0 rounded-full bg-[#edf0e9] px-3.5 py-1.5 text-sm font-medium text-[#244333]">
                      {role.period}
                    </span>
                  </div>

                  <p className="mt-5 max-w-4xl text-base leading-relaxed text-black/75">{role.summary}</p>
                  <ul className="mt-5 space-y-2.5 text-base leading-relaxed text-black/75">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#91ad91]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

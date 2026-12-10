export default function Certificates() {
  const courses = [
    {
      title: "Develop Your Google Cloud Network",
      date: "Nov 25, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29916739",
    },
    {
      title: "Build Infrastructure with Terraform on Google Cloud",
      date: "Nov 25, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29915768",
    },
    {
      title: "Implementing Cloud Load Balancing for Compute Engine",
      date: "Nov 24, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29889852",
    },
    {
      title: "Getting Started with Terraform for Google Cloud",
      date: "Nov 24, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29888203",
    },
    {
      title: "Observability in Google Cloud",
      date: "Nov 23, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29880458",
    },
    {
      title: "Logging and Monitoring in Google Cloud",
      date: "Nov 23, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29880054",
    },
    {
      title: "Google Cloud Fundamentals: Core Infrastructure",
      date: "Nov 18, 2026 EST",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29736578",
    },
    {
      title: "Evaluate and Improve Agent Development Kit Agents",
      date: "Oct 30, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29264440",
    },
    {
      title: "Deploy an Agent with Agent Development Kit (ADK)",
      date: "Oct 30, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29248643",
    },
    {
      title: "Accelerate Development with Antigravity",
      date: "Oct 29, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/29237772",
    },
    {
      title: "Build Agents with the Agent Development Kit",
      date: "Oct 10, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28782518",
    },
    {
      title: "Introduction to Generative AI",
      date: "Oct 7, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28695871",
    },
    {
      title: "Getting Started with Google Kubernetes Engine",
      date: "Oct 1, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28596775",
    },
    {
      title: "Gen AI Agents: Transform Your Organization",
      date: "Sep 29, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28509107",
    },
    {
      title: "Understand Google Cloud Agents",
      date: "Sep 29, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28508464",
    },
    {
      title: "Create Agents with Generative Playbooks",
      date: "Sep 28, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/28456519",
    },
    {
      title: "Conversational AI on Vertex AI and Dialogflow CX",
      date: "Sep 9, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/27799504",
    },
    {
      title: "Essential Google Cloud Infrastructure: Core Services",
      date: "Aug 26, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/27284446",
    },
    {
      title: "Elastic Google Cloud Infrastructure: Scaling and Automation",
      date: "Aug 26, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/27283899",
    },
    {
      title: "Build agents with CX Agent Studio",
      date: "Jun 17, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/24977547",
    },
    {
      title: "Introduction to Gemini for customer experience",
      date: "Jun 17, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/24970932",
    },
    {
      title: "Build and Deploy Customer Experience Agents",
      date: "Jun 12, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/24862357",
    },
    {
      title: "Customer Experience Agent Studio: Fundamentals",
      date: "Jun 9, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/24791627",
    },
    {
      title: "Select a Google Cloud Database for Your Applications",
      date: "Jun 8, 2026 EDT",
      link: "https://partner.skills.google/public_profiles/9ebd47fd-fd00-4b63-9b05-4dbd362a1ff1/badges/24768714",
    },
  ];

  return (
    <div className="space-y-4">
      <article className="flex flex-col gap-4 rounded-xl border border-[var(--theme-primary)]/30 bg-[var(--theme-bg-secondary)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-2 inline-flex rounded-full border border-[var(--theme-primary)]/30 bg-[var(--theme-primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--theme-primary)]">
            Certification
          </span>
          <h3 className="text-lg font-semibold text-[var(--theme-text)]">
            Associate Cloud Engineer
          </h3>
          <p className="mt-1 text-sm text-[var(--theme-text-muted)]">
            Issued by Google Cloud · December 2026
          </p>
        </div>
        <a
          href="https://www.credly.com/badges/2c4d1704-01b8-4177-8a73-38eadaa20dde/public_url"
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit shrink-0 rounded-md border border-[var(--theme-primary)] px-4 py-2 text-sm font-medium text-[var(--theme-primary)] transition-colors hover:bg-[var(--theme-primary)] hover:text-[var(--theme-bg)]"
        >
          View credential →
        </a>
      </article>

      <details className="group rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-[var(--theme-text)] marker:content-none">
          <span>
            <span className="block font-semibold">Google Cloud Skills Boost Badges</span>
            <span className="mt-1 block text-sm text-[var(--theme-text-muted)]">
              {courses.length} verified badges · Expand to view titles, issue dates, and links
            </span>
          </span>
          <span className="shrink-0 rounded-md border border-[var(--theme-border)] px-3 py-1 font-mono text-sm text-[var(--theme-primary)] group-open:hidden">
            + View
          </span>
          <span className="hidden shrink-0 rounded-md border border-[var(--theme-border)] px-3 py-1 font-mono text-sm text-[var(--theme-primary)] group-open:inline">
            − Hide
          </span>
        </summary>
        <div className="grid gap-3 border-t border-[var(--theme-border)] p-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course.link}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-bg-secondary)] p-4"
            >
              <div>
                <h3 className="font-semibold text-[var(--theme-text)]">{course.title}</h3>
                <p className="mt-2 text-sm text-[var(--theme-text-muted)]">
                  Issued by Google Cloud Skills Boost · {course.date}
                </p>
              </div>
              <a
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-sm font-medium text-[var(--theme-primary)] hover:underline"
              >
                View badge →
              </a>
            </article>
          ))}
        </div>
      </details>
    </div>
  );
}

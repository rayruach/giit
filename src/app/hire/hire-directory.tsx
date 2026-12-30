"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";

const serviceCategories = [
  { id: "technology", label: "Technology & IT" },
  { id: "product", label: "Product, Design & Research" },
  { id: "data", label: "Data & AI" },
  { id: "marketing", label: "Marketing & Growth" },
  { id: "media", label: "Media, Journalism & Communications" },
  { id: "sales", label: "Sales & Customer Experience" },
  { id: "management", label: "Management & Operations" },
  { id: "finance", label: "Finance & Accounting" },
  { id: "people", label: "People & HR" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "wellness", label: "Health & Wellness" },
] as const;

const previewProfiles = [
  {
    id: "software",
    category: "technology",
    name: "Chinedu Okeke",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Full-stack software engineer",
    summary: "Builds web products, backend services and integrations for early-stage teams.",
    skills: ["TypeScript", "React", "Node.js", "APIs", "PostgreSQL"],
  },
  {
    id: "product",
    category: "product",
    name: "Adaeze Nwosu",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Product designer & UX researcher",
    summary: "Turns customer needs into clear product flows, prototypes and design systems.",
    skills: ["Figma", "UX research", "Prototyping", "Design systems"],
  },
  {
    id: "data",
    category: "data",
    name: "Obinna Eze",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Data & AI specialist",
    summary: "Creates analytics pipelines and practical machine-learning features for products.",
    skills: ["Python", "SQL", "Data pipelines", "Machine learning"],
  },
  {
    id: "growth",
    category: "marketing",
    name: "Zainab Musa",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Growth marketer",
    summary: "Plans measurable launches and customer acquisition across search and paid channels.",
    skills: ["SEO", "Growth strategy", "Google Ads", "Analytics"],
  },
  {
    id: "journalism",
    category: "media",
    name: "Amaka Ude",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Journalist & communications specialist",
    summary: "Produces researched stories, clear editorial content and media communications.",
    skills: ["Reporting", "Editing", "Fact-checking", "Public relations"],
  },
  {
    id: "sales",
    category: "sales",
    name: "Tobi Nwankwo",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Business development & customer success lead",
    summary: "Builds partnerships, manages customer relationships and improves retention.",
    skills: ["B2B sales", "Partnerships", "Customer success", "CRM"],
  },
  {
    id: "operations",
    category: "management",
    name: "Ifeoma Nnaji",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Startup operations & project manager",
    summary: "Sets up team processes, coordinates delivery and makes day-to-day operations run smoothly.",
    skills: ["Project management", "Operations", "Process design", "Notion"],
  },
  {
    id: "finance",
    category: "finance",
    name: "Emeka Obi",
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Startup finance & accounting advisor",
    summary: "Supports financial planning, cash-flow visibility, bookkeeping and fundraising preparation.",
    skills: ["Financial modeling", "Bookkeeping", "Budgeting", "Fundraising"],
  },
  {
    id: "hr",
    category: "people",
    name: "Nneka Okoro",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&h=160&q=80",
    role: "People operations & HR partner",
    summary: "Helps growing teams recruit, onboard and build practical people processes.",
    skills: ["Recruitment", "HR operations", "Onboarding", "Learning & development"],
  },
  {
    id: "legal",
    category: "legal",
    name: "Kene Ojukwu",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Startup legal & compliance advisor",
    summary: "Helps founders understand contracts, company governance and compliance needs.",
    skills: ["Commercial contracts", "Governance", "Compliance", "Intellectual property"],
  },
  {
    id: "wellness",
    category: "wellness",
    name: "Amarachi Onu",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&h=160&q=80",
    role: "Workplace wellness professional",
    summary: "Supports healthy, sustainable work practices and employee wellbeing.",
    skills: ["Workplace wellbeing", "Wellness programs", "Team workshops"],
  },
] as const;

export function HireDirectory() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [checkoutRequested, setCheckoutRequested] = useState(false);
  const applicationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (applicationOpen) {
      applicationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [applicationOpen]);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleProfiles = previewProfiles.filter((profile) => {
    const matchesCategory = categoryFilter === "all" || profile.category === categoryFilter;
    const searchableText = [profile.name, profile.role, profile.summary, ...profile.skills].join(" ").toLowerCase();
    return matchesCategory && (!normalizedSearch || searchableText.includes(normalizedSearch));
  });

  function openApplication() {
    setApplicationOpen(true);
    setFormSubmitted(false);
    setCheckoutRequested(false);
  }

  function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSubmitted(true);
  }

  return (
    <main className="w hire-page">
      <section className="page-hero hire-hero">
        <p className="hire-eyebrow">Talent from the GIIT Lab ecosystem</p>
        <h1>Hire talent from the GIIT Lab ecosystem</h1>
        <p>Search profiles by category or skill.</p>
      </section>

      <section className="hire-directory-controls" aria-label="Search and filter talent">
        <label className="hire-control">
          Category
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            <option value="all">All categories</option>
            {serviceCategories.map((category) => (
              <option key={category.id} value={category.id}>{category.label}</option>
            ))}
          </select>
        </label>
        <label className="hire-control">
          Search profiles
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by role or skill"
          />
        </label>
      </section>

      {applicationOpen && (
        <section ref={applicationRef} className="hire-application" aria-labelledby="hire-application-title">
          {!formSubmitted ? (
            <>
              <div className="hire-application-heading">
                <div>
                  <p className="hire-eyebrow">₦1,000 per week after application</p>
                  <h2 id="hire-application-title">Add your profile</h2>
                </div>
                <button className="hire-text-button" type="button" onClick={() => setApplicationOpen(false)}>
                  Cancel
                </button>
              </div>
              <form className="hire-form" onSubmit={submitApplication}>
                <label>
                  Full name
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  Email address
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Phone number
                  <input name="phone" type="tel" autoComplete="tel" />
                </label>
                <label>
                  Location
                  <input name="location" placeholder="City, state or remote" />
                </label>
                <label>
                  Service category
                  <select name="category" defaultValue={categoryFilter === "all" ? "technology" : categoryFilter} required>
                    {serviceCategories.map((category) => (
                      <option key={category.id} value={category.id}>{category.label}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Primary role
                  <input name="role" placeholder="e.g. Frontend developer, HR partner" required />
                </label>
                <label className="hire-form-wide">
                  Skills and services
                  <textarea name="skills" rows={3} placeholder="List your strongest skills and services" required />
                </label>
                <label className="hire-form-wide">
                  Experience summary
                  <textarea name="experience" rows={4} placeholder="Briefly describe your experience and the opportunities you want" required />
                </label>
                <label className="hire-form-wide">
                  Portfolio or professional profile URL
                  <input name="portfolio" type="url" placeholder="https://" />
                </label>
                <p className="hire-preview-note hire-form-wide">
                  Frontend preview only: this form does not send or save your information. The live application and payment connection will be added with the backend.
                </p>
                <div className="hire-form-actions hire-form-wide">
                  <button className="btn" type="submit">
                    Submit application and continue
                  </button>
                  <button className="btn ghost" type="button" onClick={() => setApplicationOpen(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="hire-submission" role="status">
              <p className="hire-eyebrow">Frontend preview</p>
              <h2 id="hire-application-title">Profile application preview</h2>
              <p>
                Your details were not sent or saved. In the live site, this step will submit your application to the GIIT team.
              </p>
              <div className="hire-payment-next">
                <strong>Next step: GIIT profile listing — ₦1,000 per week</strong>
                <p>Payment is due after the application form. Checkout is not connected yet, so no charge has been made.</p>
                <button className="btn" type="button" onClick={() => setCheckoutRequested(true)}>
                  Continue to payment
                </button>
                {checkoutRequested && (
                  <p className="hire-preview-note" role="status">
                    Payment checkout will be connected during backend development. No payment was taken.
                  </p>
                )}
              </div>
              <button className="hire-text-button" type="button" onClick={openApplication}>
                Start another application
              </button>
            </div>
          )}
        </section>
      )}

      <section className="hire-directory" id="talent-directory" aria-labelledby="talent-directory-title">
        <div className="hire-section-heading">
          <h2 id="talent-directory-title">Talent profiles</h2>
          <p>
            Preview profiles are illustrative, not live people.
          </p>
        </div>
        <div className="hire-profile-grid" aria-live="polite">
          <article className="hire-profile-card hire-add-profile-card">
            <div className="hire-add-profile-cover">
              <span className="hire-add-profile-cover-label">Join the talent directory</span>
              <span className="hire-add-profile-plus" aria-hidden="true">+</span>
            </div>
            <div className="hire-add-profile-content">
              <p className="hire-profile-category">For professionals</p>
              <h3>Add your profile</h3>
              <p className="hire-profile-summary">
                Apply to be considered for opportunities across the GIIT Lab ecosystem.
              </p>
              <p className="hire-add-profile-price">₦1,000 per week after your application</p>
              <button className="btn hire-add-profile-button" type="button" onClick={openApplication}>
                Add your profile
              </button>
            </div>
          </article>
          {visibleProfiles.map((profile) => (
            <article className="hire-profile-card" key={profile.id}>
              <div className="hire-profile-heading">
                <Image
                  className="hire-profile-photo"
                  src={profile.image}
                  alt={`${profile.name}, illustrative profile`}
                  width={64}
                  height={64}
                  unoptimized
                />
                <div className="hire-profile-identity">
                  <h3 className="hire-profile-name">{profile.name}</h3>
                  <span className="hire-preview-label">Illustrative profile</span>
                </div>
              </div>
              <p className="hire-profile-category">
                {serviceCategories.find((category) => category.id === profile.category)?.label}
              </p>
              <h3>{profile.role}</h3>
              <p className="hire-profile-summary">{profile.summary}</p>
              <div className="hire-skill-tags" aria-label="Example skills">
                {profile.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
              </div>
              <a
                className="hire-profile-contact"
                href={`mailto:admin@giit.ng?subject=${encodeURIComponent(`Hiring inquiry: ${profile.role}`)}`}
              >
                Email GIIT about this service
              </a>
            </article>
          ))}
          {!visibleProfiles.length && (
            <p className="hire-empty-state" role="status">
              No profiles match your filters.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

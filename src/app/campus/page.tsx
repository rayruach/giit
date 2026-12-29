import Link from "next/link";
import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("campus");
}

const guides = [
  {
    title: "Admission guidelines",
    description:
      "Application steps, eligibility and required documents will be published here after they are confirmed.",
  },
  {
    title: "Campus life",
    description:
      "Learn about the learning environment, community and what to expect during a campus visit.",
  },
  {
    title: "Activities and timings",
    description:
      "The confirmed timetable for classes, workshops and other campus activities will be shared here.",
  },
  {
    title: "GIIT prospectus",
    description:
      "A prospectus with verified information about GIIT programs and campus facilities will be available here.",
  },
];

export default function CampusPage() {
  return (
    <main className="w campus-page">
      <div className="page-hero">
        <h1>Plan your GIIT campus visit</h1>
        <p>
          Find admission information, campus-life guides, activity schedules,
          prospectus materials and directions in one place.
        </p>
      </div>

      <section className="campus-guides" aria-labelledby="campus-guides-title">
        <div className="campus-section-heading">
          <div>
            <h2 id="campus-guides-title">Campus guides</h2>
            <p className="section-summary">
              Guides will be available to read online or download as PDFs once
              the details have been verified.
            </p>
          </div>
          <span className="campus-placeholder-label">Information being prepared</span>
        </div>

        <div className="campus-guide-grid">
          {guides.map((guide) => (
            <article className="campus-guide-card" key={guide.title}>
              <span className="campus-guide-format">PDF guide</span>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <div className="campus-guide-status" aria-label="PDF not yet available">
                PDF coming soon
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="campus-location" aria-labelledby="campus-location-title">
        <div>
          <span className="campus-guide-format">Find us</span>
          <h2 id="campus-location-title">Campus location</h2>
          <p>
            The verified campus address and map will appear here when the
            location details are confirmed.
          </p>
        </div>
        <div className="campus-map-placeholder" role="status">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <strong>Campus map coming soon</strong>
          <span>Address and directions will be added after confirmation.</span>
        </div>
      </section>

      <div className="campus-contact">
        <p>Need information before the guides are ready?</p>
        <Link className="btn" href="/contact">Contact GIIT</Link>
      </div>
    </main>
  );
}

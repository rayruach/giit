import Link from "next/link";
import Image from "next/image";
import { getPageMetadata } from "@/app/seo";

export function generateMetadata() {
  return getPageMetadata("campus");
}

const campusZones = [
  {
    number: "01",
    title: "Administrative building",
    description:
      "The central point for campus administration, student enquiries and operational support.",
    support: "For records, general enquiries and campus administration.",
    mapId: "admin",
    phone: "+234 800 000 0000",
    email: "admin@iresidency.ng",
    direction: "Main reception, ground floor of the administrative building.",
  },
  {
    number: "02",
    title: "Restaurant / eatery",
    description:
      "A dedicated place for meals, refreshments and informal breaks between activities.",
    support: "For meals, refreshments and opening-hour enquiries.",
    mapId: "eatery",
    phone: "+234 800 000 0001",
    email: "eatery@iresidency.ng",
    direction: "Beside the administrative building, opposite the visitor route.",
  },
  {
    number: "03",
    title: "Banks",
    description:
      "Financial service points for students, staff and visitors within the operational headquarters.",
    support: "For banking services and financial-service directions.",
    mapId: "banks",
    phone: "+234 800 000 0002",
    email: "banks@iresidency.ng",
    direction: "Financial services area near the administrative building.",
  },
  {
    number: "04",
    title: "Departments",
    description:
      "iResidency departments are grouped around the headquarters to support programmes, services and operations.",
    support: "For programme, faculty and departmental enquiries.",
    mapId: "departments",
    phone: "+234 800 000 0003",
    email: "departments@iresidency.ng",
    direction: "Department offices in the eastern block.",
  },
  {
    number: "05",
    title: "Reception & visitor services",
    description:
      "A first point of contact for directions, visitor sign-in, enquiries and general campus information.",
    support: "For directions, sign-in and general visitor help.",
    mapId: "support",
    phone: "+234 800 000 0004",
    email: "visitors@iresidency.ng",
    direction: "First point of entry, beside the administrative building reception.",
  },
  {
    number: "06",
    title: "Student support office",
    description:
      "A shared place for academic guidance, student enquiries, records and general support.",
    support: "For academic guidance and student-related enquiries.",
    mapId: "student-support",
    phone: "+234 800 000 0005",
    email: "students@iresidency.ng",
    direction: "Student support office near reception and the department block.",
  },
  {
    number: "07",
    title: "Meeting & conference rooms",
    description:
      "Spaces for interviews, departmental meetings, workshops, presentations and partner visits.",
    support: "For room availability and meeting arrangements.",
    mapId: "rooms",
    phone: "+234 800 000 0006",
    email: "rooms@iresidency.ng",
    direction: "Conference and meeting rooms beside the department offices.",
  },
  {
    number: "08",
    title: "IT & technical support",
    description:
      "A central help point for internet access, devices, systems support and campus technology enquiries.",
    support: "For internet, device and campus-system support.",
    mapId: "it",
    phone: "+234 800 000 0007",
    email: "techsupport@iresidency.ng",
    direction: "Technical support desk in the IT area of the campus.",
  },
  {
    number: "09",
    title: "Security & information desk",
    description:
      "A staffed point for campus safety, visitor assistance, access information and emergency directions.",
    support: "For safety assistance, access information and emergencies.",
    mapId: "security",
    phone: "+234 800 000 0008",
    email: "security@iresidency.ng",
    direction: "Security and information desk at the main entrance.",
  },
  {
    number: "10",
    title: "Library / resource centre",
    description:
      "A quiet shared area for study, reference materials, research support and academic resources.",
    support: "For study space, references and research assistance.",
    mapId: "library",
    phone: "+234 800 000 0009",
    email: "library@iresidency.ng",
    direction: "Quiet resource centre near the department and study spaces.",
  },
  {
    number: "11",
    title: "Restrooms & accessibility facilities",
    description:
      "Clean, accessible restrooms and other facilities that support comfortable movement around the headquarters.",
    support: "For accessible facilities and general comfort needs.",
    mapId: "facilities",
    phone: "+234 800 000 0010",
    email: "facilities@iresidency.ng",
    direction: "Accessible restrooms and facilities throughout the headquarters.",
  },
  {
    number: "12",
    title: "Parking & pickup area",
    description:
      "A clearly marked arrival area for visitors, staff, accessible parking and approved vehicle pickup.",
    support: "For parking directions, accessible access and pickup.",
    mapId: "parking",
    phone: "+234 800 000 0011",
    email: "parking@iresidency.ng",
    direction: "Visitor and staff parking at the front of the headquarters.",
  },
  {
    number: "13",
    title: "Residential & campus incubators",
    description:
      "University-backed incubation space that combines live/work accommodation with desks, mentorship and founder support.",
    support:
      "For residential founder houses, student hostels, shared incubator buildings and accommodation enquiries.",
    mapId: "residential-incubator",
    phone: "+234 800 000 0012",
    email: "hostel@iresidency.ng",
    direction: "Residential block near the campus, with live/work founder accommodation.",
  },
  {
    number: "14",
    title: "Campus admission office",
    description:
      "The office for technology residency program applications, admission requirements, enrolment and campus placement.",
    support:
      "For on-campus technology residency applications, admission guidance and enrolment.",
    mapId: "admission",
    phone: "+234 800 000 0013",
    email: "admission@iresidency.ng",
    direction: "Admission office beside reception, near the main campus entrance.",
  },
];

export default function CampusPage() {
  return (
    <main className="w campus-page">
      <div className="page-hero">
        <h1>Welcome to iResidency campus</h1>
        <p>
          Explore our physical campuses, technology residency facilities,
          learning spaces and student life across iResidency locations.
        </p>
        <div className="campus-hero-actions">
          <Link className="btn" href="/contact?topic=prospectus">Read prospectus</Link>
          <Link className="btn ghost" href="/contact?topic=admission">Admission guidelines</Link>
        </div>
      </div>

      <section className="campus-guides" id="campus-explore" aria-labelledby="campus-overview-title">
        <div className="campus-section-heading">
          <div>
            <span className="campus-guide-format">Explore centers inside campus</span>
            <h2 id="campus-overview-title">Find facilities and campus centers</h2>
            <p className="section-summary">
              Use the campus pills to jump to a place, or select a center on
              the map to view its contact details and directions.
            </p>
          </div>
        </div>

        <nav className="campus-quick-nav" aria-label="Campus places">
          {campusZones.map((zone) => (
            <a href={`#campus-modal-${zone.mapId}`} key={zone.mapId}>
              {zone.title}
            </a>
          ))}
        </nav>

      </section>

      <section className="campus-location" aria-labelledby="campus-location-title">
        <div>
          <span className="campus-guide-format">Suggested site map</span>
          <h2 id="campus-location-title">Technology residency campus layout</h2>
          <p>
            Use this simple map as a build guide. It shows the physical facilities
            that support technology residency programs and campus life.
          </p>
        </div>
        <div className="campus-map" aria-label="Suggested campus headquarters map">
          <div className="campus-map-label">Technology residency campus</div>
          <a className="campus-map-building campus-map-admin" href="#campus-modal-admin">
            <strong>Administrative building</strong>
            <span>Reception &amp; enquiries</span>
          </a>
          <a className="campus-map-building campus-map-eatery" href="#campus-modal-eatery">
            <strong>Restaurant / eatery</strong>
          </a>
          <a className="campus-map-building campus-map-banks" href="#campus-modal-banks">
            <strong>Banks</strong>
          </a>
          <a className="campus-map-building campus-map-departments" href="#campus-modal-departments">
            <strong>Departments</strong>
            <span>Programme &amp; service offices</span>
          </a>
          <a className="campus-map-building campus-map-support" href="#campus-modal-support">
            <strong>Reception &amp; visitor services</strong>
            <span>Information desk</span>
          </a>
          <a className="campus-map-building campus-map-rooms" href="#campus-modal-rooms">
            <strong>Meeting &amp; conference rooms</strong>
          </a>
          <a className="campus-map-building campus-map-it" href="#campus-modal-it">
            <strong>IT &amp; technical support</strong>
          </a>
          <a className="campus-map-building campus-map-library" href="#campus-modal-library">
            <strong>Library / resource centre</strong>
          </a>
          <a className="campus-map-building campus-map-security" href="#campus-modal-security">
            <strong>Security &amp; information</strong>
          </a>
          <a className="campus-map-building campus-map-student-support" href="#campus-modal-student-support">
            <strong>Student support office</strong>
          </a>
          <a className="campus-map-building campus-map-facilities" href="#campus-modal-facilities">
            <strong>Restrooms &amp; accessibility</strong>
          </a>
          <a className="campus-map-building campus-map-parking" href="#campus-modal-parking">
            <strong>Parking &amp; pickup area</strong>
          </a>
          <a
            className="campus-map-building campus-map-residential-incubator"
            href="#campus-modal-residential-incubator"
          >
            <strong>Residential &amp; campus incubators</strong>
            <span>Hostels, shared houses &amp; live/work founder spaces</span>
          </a>
          <a
            className="campus-map-building campus-map-admission"
            href="#campus-modal-admission"
          >
            <strong>Campus admission office</strong>
            <span>Technology residency applications &amp; enrolment</span>
          </a>
          <div className="campus-map-path">Visitor route</div>
        </div>
      </section>

      {campusZones.map((zone) => (
        <div
          className="campus-place-modal"
          id={`campus-modal-${zone.mapId}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`campus-modal-title-${zone.mapId}`}
          key={zone.mapId}
        >
          <div className="campus-place-modal-card">
            <a className="campus-place-modal-close" href="#campus-location-title" aria-label="Close">
              ×
            </a>
            <span className="campus-guide-format">Campus place</span>
            <h2 id={`campus-modal-title-${zone.mapId}`}>{zone.title}</h2>
            <p>{zone.support}</p>
            <div className="campus-place-modal-details">
              <a href={`tel:${zone.phone.replaceAll(" ", "")}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
                </svg>
                {zone.phone}
              </a>
              <a href={`mailto:${zone.email}`}>
                <strong>Email:</strong> {zone.email}
              </a>
            </div>
            <div className="campus-place-modal-direction">
              <strong>Direction</strong>
              <p>{zone.direction}</p>
            </div>
            <a
              className="btn"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${zone.title} iResidency Nigeria`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open map directions
            </a>
          </div>
        </div>
      ))}

      <section className="campus-life" aria-labelledby="campus-life-title">
        <div className="campus-section-heading">
          <div>
            <span className="campus-guide-format">Campus life</span>
            <h2 id="campus-life-title">Learn, live and build together</h2>
            <p className="section-summary">
              Campus life brings learning, collaboration and community into
              shared physical spaces.
            </p>
          </div>
        </div>
        <div className="campus-life-grid">
          <figure className="campus-life-card">
            <Image src="/hero-founders.jpg" alt="Residents collaborating in a campus learning environment" fill sizes="(max-width: 820px) 100vw, 33vw" />
            <figcaption><strong>Collaborative learning</strong><span>Workshops, mentoring and team sessions.</span></figcaption>
          </figure>
          <figure className="campus-life-card">
            <Image src="/hero-founders.jpg" alt="Campus community working together" fill sizes="(max-width: 820px) 100vw, 33vw" />
            <figcaption><strong>Community and networking</strong><span>Build relationships with peers and partners.</span></figcaption>
          </figure>
          <figure className="campus-life-card">
            <Image src="/hero-founders.jpg" alt="Founder activity in a shared campus workspace" fill sizes="(max-width: 820px) 100vw, 33vw" />
            <figcaption><strong>Innovation in action</strong><span>Turn ideas into projects inside shared workspaces.</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="campus-contact">
        <div>
          <h2>Planning a campus visit?</h2>
          <p>Confirm directions, opening hours and department contacts before you arrive.</p>
        </div>
        <Link className="btn" href="/contact">Ask about a visit</Link>
      </div>
    </main>
  );
}

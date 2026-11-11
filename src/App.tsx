import { FormEvent, ReactNode, useEffect, useState } from "react";

type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  includes: string[];
  outcome: string;
  marker: string;
};

const services: Service[] = [
  {
    slug: "warehousing",
    name: "Warehousing",
    short: "Coordinated receiving, storage and dispatch built around your inventory needs.",
    intro:
      "A well-planned warehousing operation helps keep goods protected, organized and ready for the next stage of their journey.",
    includes: [
      "Receiving and dispatch coordination",
      "General storage planning",
      "Inventory handling support",
      "Packing and labelling, where available",
    ],
    outcome: "Create a more orderly flow of goods between arrival, storage and onward delivery.",
    marker: "01",
  },
  {
    slug: "customs-brokerage",
    name: "Customs Brokerage",
    short: "Practical support for documentation, clearance coordination and trade processes.",
    intro:
      "Customs requirements can be complex. We help customers prepare for the process and coordinate with the relevant stakeholders.",
    includes: [
      "Import and export documentation support",
      "Customs entry coordination",
      "Stakeholder liaison",
      "Indicative document guidance",
    ],
    outcome:
      "Move through clearance with better preparation, clearer communication and fewer avoidable surprises.",
    marker: "02",
  },
  {
    slug: "transport-distribution",
    name: "Transport & Distribution",
    short: "Planned road movement and delivery coordination for connected supply chains.",
    intro:
      "From collection planning to final delivery, coordinated transport keeps cargo moving between each link in the supply chain.",
    includes: [
      "Collection and delivery planning",
      "Road transport coordination",
      "Regional distribution, where available",
      "Delivery update support",
    ],
    outcome:
      "Connect freight, storage and destination requirements through one coordinated movement plan.",
    marker: "03",
  },
  {
    slug: "international-freight-forwarding",
    name: "International Freight & Forwarding",
    short: "Air, ocean and cross-border freight coordination shaped around your shipment.",
    intro:
      "International freight involves many moving parts. We coordinate the journey from planning and booking through documentation and arrival.",
    includes: [
      "Air and ocean freight coordination",
      "Import and export support",
      "Carrier and routing planning",
      "Origin and destination coordination",
    ],
    outcome: "Bring the stages of an international shipment into a clearer, more manageable plan.",
    marker: "04",
  },
];

const faqs = [
  [
    "What services does Shipco Global Ltd provide?",
    "Our proposed service portfolio covers warehousing, customs brokerage, transport and distribution, and international freight forwarding. The exact scope for each shipment is confirmed during consultation.",
  ],
  [
    "How do I request a logistics consultation?",
    "Use the Contact Us form and select the service you need. Share the origin, destination, cargo type and expected timing where possible so the team can understand your requirements.",
  ],
  [
    "What information is useful when arranging a shipment?",
    "It is helpful to have the cargo description, dimensions or weight, origin, destination, preferred dates and any known handling or documentation requirements.",
  ],
  [
    "What documents may be needed for customs clearance?",
    "Requirements vary by cargo, route and regulation. Commercial invoices, packing lists and transport documents are often relevant, but our team will provide an indicative checklist for your specific enquiry.",
  ],
  [
    "Can I track my cargo online?",
    "A dedicated tracking interface is prepared, but live tracking is not yet connected. Please contact the team for shipment status support in the meantime.",
  ],
  [
    "Does Shipco serve my location?",
    "Coverage and routing depend on the requested service and shipment. Contact us with your origin and destination so availability can be confirmed.",
  ],
];

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Link({
  to,
  className = "",
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        if (!event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          navigate(to);
          onClick?.();
        }
      }}
    >
      {children}
    </a>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const MenuIcon = ({ close = false }: { close?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {close ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
  </svg>
);

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["/", "Home"],
    ["/about", "About"],
    ["/services", "Services"],
    ["/careers", "Careers"],
    ["/faqs", "FAQs"],
    ["/contact", "Contact"],
  ];
  return (
    <header className="site-header">
      <div className="topline">
        <div className="shell">
          Logistics, thoughtfully coordinated <span>Shipco Global Ltd</span>
        </div>
      </div>
      <div className="nav-shell shell">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span>
          <span>
            SHIPCO<small>GLOBAL LTD</small>
          </span>
        </Link>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link to="/track-cargo" className="track-nav" onClick={() => setOpen(false)}>
            Track cargo <Arrow />
          </Link>
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <MenuIcon close={open} />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="shell footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">S</span>
            <span>
              SHIPCO<small>GLOBAL LTD</small>
            </span>
          </Link>
          <p>
            Coordinating the movement, storage and delivery of goods with care, clarity and
            commercial understanding.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About us</Link>
          <Link to="/services">Our services</Link>
          <Link to="/track-cargo">Track cargo</Link>
          <Link to="/careers">Careers</Link>
        </div>
        <div>
          <h3>Services</h3>
          {services.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`}>
              {service.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Start a conversation</h3>
          <p>Official contact details will be added once confirmed by Shipco.</p>
          <Link to="/contact" className="footer-cta">
            Send an enquiry <Arrow />
          </Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Shipco Global Ltd.</span>
        <span>Company information pending approval.</span>
      </div>
    </footer>
  );
}

function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-title ${light ? "light" : ""}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" />
      <div className="shell page-hero-content">
        <span>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta-section">
      <div className="shell cta-inner">
        <div>
          <span className="eyebrow">LET’S MOVE FORWARD</span>
          <h2>Have a logistics challenge in mind?</h2>
        </div>
        <div>
          <p>
            Tell us what needs to move, where it is going and what matters most. We’ll help you plan
            the next step.
          </p>
          <Link to="/contact" className="button gold">
            Discuss your needs <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <article className={`service-card service-${index + 1}`} key={service.slug}>
          <div className="service-visual">
            <span>{service.marker}</span>
          </div>
          <div className="service-card-body">
            <h3>{service.name}</h3>
            <p>{service.short}</p>
            <Link to={`/services/${service.slug}`}>
              Explore service <Arrow />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function Home() {
  const slides = [
    [
      "CONNECTING CARGO TO OPPORTUNITY",
      "Freight that moves business forward",
      "Coordinated logistics for the journeys that connect your business to customers and markets.",
    ],
    [
      "WAREHOUSING & HANDLING",
      "A considered home for every shipment",
      "Plan receiving, storage and dispatch around the needs of your cargo and operation.",
    ],
    [
      "CUSTOMS COORDINATION",
      "Navigate trade with greater clarity",
      "Practical documentation support and careful coordination through changing requirements.",
    ],
    [
      "TRANSPORT & DISTRIBUTION",
      "From arrival to final destination",
      "Bring every stage together with responsive road movement and delivery planning.",
    ],
  ];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <Layout>
      <section className={`home-hero hero-slide-${slide + 1}`}>
        <div className="hero-image" />
        <div className="shell hero-content">
          <div className="hero-copy" key={slide}>
            <span>{slides[slide][0]}</span>
            <h1>{slides[slide][1]}</h1>
            <p>{slides[slide][2]}</p>
            <div className="hero-actions">
              <Link to="/services" className="button red">
                Explore our services <Arrow />
              </Link>
              <Link to="/contact" className="text-link">
                Speak to our team <Arrow />
              </Link>
            </div>
          </div>
        </div>
        <div className="shell hero-controls">
          <button aria-label="Previous slide" onClick={() => setSlide((slide + 3) % 4)}>
            ←
          </button>
          <div>
            {slides.map((_, i) => (
              <button
                key={i}
                className={i === slide ? "active" : ""}
                onClick={() => setSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </section>

      <section className="intro section">
        <div className="shell intro-grid">
          <div>
            <span className="eyebrow">SHIPCO GLOBAL LTD</span>
            <h2>Logistics is more than movement. It is momentum.</h2>
          </div>
          <div>
            <p className="lead">
              We help businesses coordinate how goods are moved, stored, cleared and
              delivered—bringing the parts of the supply chain into one considered plan.
            </p>
            <p>
              From an international booking to a local delivery, our approach begins by
              understanding what your cargo and your business require.
            </p>
            <Link to="/about" className="line-link">
              Discover our approach <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="services-section section">
        <div className="shell">
          <SectionTitle
            eyebrow="WHAT WE COORDINATE"
            title="One partner. Every important stage."
            text="Explore four connected service areas designed to make complex logistics easier to navigate."
          />
          <ServiceCards />
        </div>
      </section>

      <section className="why-section section">
        <div className="shell why-grid">
          <div className="why-image">
            <div className="image-label">
              PLANNED WITH CARE
              <br />
              MOVED WITH PURPOSE
            </div>
          </div>
          <div className="why-copy">
            <SectionTitle eyebrow="WHY SHIPCO" title="Clear thinking for complex journeys." />
            {[
              [
                "01",
                "One coordinated view",
                "We look across the stages of a shipment so decisions support the wider journey.",
              ],
              [
                "02",
                "Communication that matters",
                "Clear, timely updates help teams plan and respond with confidence.",
              ],
              [
                "03",
                "Care at every handover",
                "We treat each transition as an important part of protecting cargo and schedules.",
              ],
            ].map(([n, title, text]) => (
              <div className="value-row" key={n}>
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process section">
        <div className="shell">
          <SectionTitle
            eyebrow="HOW IT COMES TOGETHER"
            title="A clear route from requirement to delivery."
            text="Every shipment is different. This simple framework illustrates how we approach logistics planning."
          />
          <div className="process-grid">
            {["Understand", "Plan", "Coordinate", "Move", "Update"].map((step, i) => (
              <div key={step}>
                <span>0{i + 1}</span>
                <h3>{step}</h3>
                <p>
                  {
                    [
                      "Listen to your cargo, timing and route needs.",
                      "Shape the appropriate service and movement plan.",
                      "Align documentation, handling and stakeholders.",
                      "Manage each agreed stage of the journey.",
                      "Keep relevant teams informed as work progresses.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="track-band">
        <div className="shell track-band-inner">
          <div>
            <span className="eyebrow">CARGO VISIBILITY</span>
            <h2>Looking for a shipment update?</h2>
            <p>
              Our digital tracking service is being prepared. Use the tracking page to enter your
              reference or reach our support team.
            </p>
          </div>
          <Link to="/track-cargo" className="button gold">
            Track your cargo <Arrow />
          </Link>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="ABOUT SHIPCO"
        title="Built around the journey."
        text="A logistics partner focused on bringing clarity, care and coordination to the movement of goods."
      />
      <section className="section">
        <div className="shell split">
          <SectionTitle eyebrow="WHO WE ARE" title="A connected approach to logistics." />
          <div>
            <p className="lead">
              Shipco Global Ltd is building a service proposition for businesses that need a
              thoughtful partner across freight, customs, warehousing and distribution.
            </p>
            <p>
              We understand that cargo does not move in isolation. Documents, handovers, storage,
              transport and timing all have to work together. Our role is to help customers see and
              coordinate that bigger picture.
            </p>
            <p className="note">
              This company profile is proposed copy and is pending Shipco approval.
            </p>
          </div>
        </div>
      </section>
      <section className="mission-section section">
        <div className="shell mission-grid">
          <div>
            <span className="big-quote">“</span>
            <h2>
              To help businesses move and manage goods through dependable, coordinated logistics
              solutions.
            </h2>
            <p>Proposed mission statement — subject to company approval.</p>
          </div>
          <div className="mission-image" />
        </div>
      </section>
      <section className="section clientele">
        <div className="shell">
          <SectionTitle
            eyebrow="OUR CLIENTELE"
            title="Designed for businesses in motion."
            text="Shipco aims to support organizations that rely on thoughtful supply-chain coordination. Named client relationships and sectors will be published only after confirmation."
          />
          <div className="client-grid">
            {["Importers & exporters", "Manufacturers", "Distributors", "Growing enterprises"].map(
              (item, i) => (
                <div key={item}>
                  <span>0{i + 1}</span>
                  <h3>{item}</h3>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Connected solutions for moving goods."
        text="Explore the core service areas that can be combined around the needs of your cargo and supply chain."
      />
      <section className="section services-page">
        <div className="shell">
          <SectionTitle
            eyebrow="THE PORTFOLIO"
            title="Support at every key handover."
            text="Each requirement begins with a conversation. Service availability, routes and scope are confirmed for every enquiry."
          />
          <ServiceCards />
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function ServiceDetail({ service }: { service: Service }) {
  return (
    <Layout>
      <PageHero eyebrow={`SERVICE ${service.marker}`} title={service.name} text={service.short} />
      <section className="section">
        <div className="shell split">
          <SectionTitle eyebrow="OVERVIEW" title={service.intro} />
          <div>
            <p className="lead">{service.outcome}</p>
            <p>
              Our team starts with the practical details: cargo, route, timing, stakeholders and
              handling needs. From there, we confirm the relevant scope and coordinate an
              appropriate way forward.
            </p>
            <Link to="/contact" className="button red">
              Ask about this service <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="include-section section">
        <div className="shell">
          <SectionTitle
            eyebrow="WHAT IT CAN INCLUDE"
            title="A service shaped around the requirement."
            text="The final scope depends on shipment details, operational availability and applicable regulations."
          />
          <div className="include-grid">
            {service.includes.map((item, i) => (
              <div key={item}>
                <span>0{i + 1}</span>
                <h3>{item}</h3>
                <p>Confirmed with the customer as part of the agreed logistics plan.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="related section">
        <div className="shell">
          <SectionTitle eyebrow="RELATED SERVICES" title="Build a more connected journey." />
          <div className="related-links">
            {services
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`}>
                  {item.name}
                  <Arrow />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function Tracking() {
  const [reference, setReference] = useState("");
  const [state, setState] = useState<"idle" | "error" | "loading" | "unavailable">("idle");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (reference.trim().length < 5) return setState("error");
    setState("loading");
    window.setTimeout(() => setState("unavailable"), 700);
  }
  return (
    <Layout>
      <section className="tracking-page">
        <div className="shell tracking-grid">
          <div className="tracking-copy">
            <span className="eyebrow">CARGO VISIBILITY</span>
            <h1>Track your cargo.</h1>
            <p>
              Enter your shipment reference below. The accepted reference format is pending
              confirmation by Shipco.
            </p>
            <div className="status-pill">
              <i /> Tracking integration in preparation
            </div>
          </div>
          <form className="tracking-card" onSubmit={submit}>
            <label htmlFor="reference">Shipment reference</label>
            <div className="field-row">
              <input
                id="reference"
                value={reference}
                onChange={(e) => {
                  setReference(e.target.value);
                  setState("idle");
                }}
                placeholder="Enter your reference number"
                aria-describedby="track-help"
              />
              <button className="button red" disabled={state === "loading"}>
                {state === "loading" ? "Checking…" : "Track"} <Arrow />
              </button>
            </div>
            <small id="track-help">Use the reference provided with your shipment documents.</small>
            {state === "error" && (
              <div className="form-message error">
                Please enter a valid reference of at least 5 characters.
              </div>
            )}
            {state === "unavailable" && (
              <div className="form-message notice">
                <strong>Live tracking is not connected yet.</strong>
                <span>
                  For a current shipment update, please contact our team and include your reference
                  number.
                </span>
                <Link to="/contact">
                  Contact support <Arrow />
                </Link>
              </div>
            )}
          </form>
        </div>
      </section>
      <section className="section track-help">
        <div className="shell">
          <SectionTitle
            eyebrow="NEED ASSISTANCE?"
            title="We’re here to help you find the next update."
          />
          <div className="help-grid">
            <div>
              <span>01</span>
              <h3>Check the reference</h3>
              <p>Confirm the number against the documents supplied for your shipment.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Contact our team</h3>
              <p>Share your reference and business details so the right team can assist.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Keep information private</h3>
              <p>Do not share sensitive cargo or customer information in public channels.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Careers() {
  const [open, setOpen] = useState(false);
  return (
    <Layout>
      <PageHero
        eyebrow="CAREERS"
        title="Do work that keeps business moving."
        text="Bring your judgement, curiosity and care to a team focused on making complex journeys feel simpler."
      />
      <section className="section">
        <div className="shell split">
          <SectionTitle
            eyebrow="WORKING AT SHIPCO"
            title="A culture of ownership and thoughtful service."
          />
          <div>
            <p className="lead">
              We value people who ask good questions, communicate clearly and follow through on the
              details.
            </p>
            <p>
              Our culture content and employment offering are pending company approval. Confirmed
              information will be published before recruitment opens.
            </p>
          </div>
        </div>
      </section>
      <section className="vacancies section">
        <div className="shell">
          <SectionTitle eyebrow="CURRENT OPPORTUNITIES" title="Find your next role." />
          <div className="empty-state">
            <span>NO OPEN ROLES</span>
            <h3>There are no published vacancies right now.</h3>
            <p>
              Check back for future opportunities. We do not accept or retain unsolicited CVs until
              an approved recruitment and privacy process is in place.
            </p>
            <button className="line-link" onClick={() => setOpen(!open)}>
              Why we don’t accept CVs yet <Arrow />
            </button>
            {open && (
              <p className="privacy-note">
                A secure application workflow, retention period and privacy notice must be approved
                before personal application data is collected.
              </p>
            )}
          </div>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function Faqs() {
  const [active, setActive] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const filtered = faqs.filter(([question, answer]) =>
    `${question} ${answer}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Layout>
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Useful answers, before we begin."
        text="General guidance about our proposed services and how to prepare for a logistics conversation."
      />
      <section className="section faq-section">
        <div className="shell faq-grid">
          <div>
            <SectionTitle eyebrow="FIND AN ANSWER" title="What would you like to know?" />
            <input
              className="faq-search"
              aria-label="Search frequently asked questions"
              placeholder="Search questions…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="accordion">
            {filtered.map(([question, answer], index) => (
              <div className="faq-item" key={question}>
                <button
                  onClick={() => setActive(active === index ? null : index)}
                  aria-expanded={active === index}
                >
                  <span>{question}</span>
                  <b>{active === index ? "−" : "+"}</b>
                </button>
                {active === index && <p>{answer}</p>}
              </div>
            ))}
            {filtered.length === 0 && <p>No questions match your search.</p>}
          </div>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  }
  return (
    <Layout>
      <PageHero
        eyebrow="CONTACT US"
        title="Let’s plan what comes next."
        text="Tell us about your cargo, route or logistics challenge. This prototype demonstrates the enquiry journey."
      />
      <section className="section contact-section">
        <div className="shell contact-grid">
          <div>
            <SectionTitle
              eyebrow="START A CONVERSATION"
              title="The right plan starts with the right details."
              text="Official phone, email, address and office hours are awaiting confirmation."
            />
            <div className="contact-notice">
              <span>CONTACT DETAILS</span>
              <p>To be supplied and approved by Shipco Global Ltd before publication.</p>
            </div>
          </div>
          {sent ? (
            <div className="success-card">
              <span>ENQUIRY PREVIEW COMPLETE</span>
              <h2>Thank you for reaching out.</h2>
              <p>
                This frontend prototype did not send or store your information. A Laravel API must
                be connected before the form goes live.
              </p>
              <button className="button red" onClick={() => setSent(false)}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <div className="two-fields">
                <label>
                  Full name *<input required name="name" autoComplete="name" />
                </label>
                <label>
                  Company name
                  <input name="company" autoComplete="organization" />
                </label>
              </div>
              <div className="two-fields">
                <label>
                  Email address *<input required type="email" name="email" autoComplete="email" />
                </label>
                <label>
                  Phone number
                  <input type="tel" name="phone" autoComplete="tel" />
                </label>
              </div>
              <label>
                Enquiry type *
                <select required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {[
                    ...services.map((s) => s.name),
                    "Cargo / tracking support",
                    "Careers",
                    "General enquiry",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                How can we help? *
                <textarea
                  required
                  rows={5}
                  placeholder="Include the cargo type, origin, destination and timing if known."
                />
              </label>
              <label className="check">
                <input type="checkbox" required />
                <span>
                  I understand this is a prototype form and no personal information will be
                  submitted or stored.
                </span>
              </label>
              <button className="button red" disabled={loading}>
                {loading ? "Preparing…" : "Preview submission"} <Arrow />
              </button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}

function NotFound() {
  return (
    <Layout>
      <section className="not-found">
        <span>404</span>
        <h1>That route has moved on.</h1>
        <p>Return to the Shipco home page to continue exploring.</p>
        <Link to="/" className="button red">
          Back to home <Arrow />
        </Link>
      </section>
    </Layout>
  );
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, "") || "/");
  useEffect(() => {
    const update = () => setPath(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useEffect(() => {
    const title: Record<string, string> = {
      "/": "Shipco Global Ltd | Logistics, Thoughtfully Coordinated",
      "/about": "About Us | Shipco Global Ltd",
      "/services": "Our Services | Shipco Global Ltd",
      "/track-cargo": "Track Cargo | Shipco Global Ltd",
      "/careers": "Careers | Shipco Global Ltd",
      "/faqs": "FAQs | Shipco Global Ltd",
      "/contact": "Contact Us | Shipco Global Ltd",
    };
    const description: Record<string, string> = {
      "/": "Shipco Global Ltd coordinates freight, warehousing, customs and distribution services for connected supply chains.",
      "/about":
        "Learn about Shipco Global Ltd and its proposed approach to thoughtful, coordinated logistics.",
      "/services":
        "Explore warehousing, customs brokerage, transport, distribution and international freight services.",
      "/track-cargo": "Enter a shipment reference or contact Shipco for cargo status support.",
      "/careers": "Learn about future career opportunities with Shipco Global Ltd.",
      "/faqs":
        "Find general guidance about Shipco services, shipment planning, customs and cargo tracking.",
      "/contact": "Contact Shipco Global Ltd to discuss a cargo movement or logistics requirement.",
    };
    document.title = title[path] || "Shipco Global Ltd";
    const pageDescription =
      description[path] ||
      (path.startsWith("/services/")
        ? "Learn how Shipco Global Ltd can help coordinate this part of your cargo journey."
        : "Explore Shipco Global Ltd.");
    const setMeta = (
      selector: string,
      key: "name" | "property",
      value: string,
      content: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(key, value);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta('meta[name="description"]', "name", "description", pageDescription);
    setMeta('meta[property="og:title"]', "property", "og:title", document.title);
    setMeta('meta[property="og:description"]', "property", "og:description", pageDescription);
  }, [path]);
  if (path === "/") return <Home />;
  if (path === "/about") return <About />;
  if (path === "/services") return <Services />;
  if (path === "/track-cargo") return <Tracking />;
  if (path === "/careers") return <Careers />;
  if (path === "/faqs") return <Faqs />;
  if (path === "/contact") return <Contact />;
  const service = services.find((item) => path === `/services/${item.slug}`);
  if (service) return <ServiceDetail service={service} />;
  return <NotFound />;
}

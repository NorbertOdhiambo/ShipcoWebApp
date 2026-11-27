import { FormEvent, lazy, ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { contactPayload, quotePayload } from "./api/publicForms";

const AdminApp = lazy(() =>
  import("./admin/AdminApp").then((module) => ({ default: module.AdminApp })),
);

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

const serviceImages: Record<string, string> = {
  warehousing: "/images/warehouse.webp",
  "customs-brokerage": "/images/customs.webp",
  "transport-distribution": "/images/transport.webp",
  "international-freight-forwarding": "/images/air-freight.webp",
};

const serviceDetails: Record<
  string,
  { process: string[]; benefits: string[]; faq: [string, string][] }
> = {
  warehousing: {
    process: [
      "Receive and inspect",
      "Organise and hold",
      "Prepare for dispatch",
      "Coordinate onward movement",
    ],
    benefits: [
      "More orderly cargo flow",
      "Careful handover planning",
      "Clearer inventory coordination",
    ],
    faq: [
      [
        "What goods can be stored?",
        "Storage suitability depends on the cargo, handling needs and available facilities. Share the details so the appropriate arrangement can be confirmed.",
      ],
      [
        "Do you offer inventory support?",
        "Inventory-related handling and organisation may form part of an agreed warehousing scope. The exact process is confirmed per requirement.",
      ],
    ],
  },
  "customs-brokerage": {
    process: [
      "Review the requirement",
      "Prepare documentation",
      "Coordinate the procedure",
      "Communicate progress",
    ],
    benefits: [
      "Better document readiness",
      "Clear stakeholder coordination",
      "Practical process guidance",
    ],
    faq: [
      [
        "How long does clearance take?",
        "Timelines vary with the cargo, documentation, authorities and other factors. Shipco does not guarantee a clearance time.",
      ],
      [
        "Which documents are required?",
        "Requirements vary. Commercial invoices, packing lists and transport documents are often relevant, but a shipment-specific checklist should be confirmed.",
      ],
    ],
  },
  "transport-distribution": {
    process: [
      "Confirm cargo details",
      "Plan collection and route",
      "Coordinate movement",
      "Support delivery handover",
    ],
    benefits: [
      "Connected delivery planning",
      "Clearer handovers",
      "Responsive movement coordination",
    ],
    faq: [
      [
        "Does Shipco own its vehicles?",
        "No fleet ownership claim is made. Transport arrangements are confirmed according to each requirement.",
      ],
      [
        "Can you coordinate regional delivery?",
        "Availability depends on the route, cargo and timing. Submit the journey details for confirmation.",
      ],
    ],
  },
  "international-freight-forwarding": {
    process: [
      "Define the shipment",
      "Plan mode and routing",
      "Coordinate booking and documents",
      "Manage agreed handovers",
    ],
    benefits: [
      "One coordinated shipment plan",
      "Air and ocean options",
      "Clearer international handovers",
    ],
    faq: [
      [
        "Do you coordinate air and ocean freight?",
        "Air and ocean freight coordination may be available according to cargo, origin, destination and carrier capacity.",
      ],
      [
        "Can you confirm a transit time online?",
        "Transit times depend on routing, capacity, regulation and other conditions, so they are confirmed during a shipment discussion.",
      ],
    ],
  },
};

function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  const hash = path.includes("#") ? path.split("#")[1] : "";
  if (hash) {
    window.setTimeout(
      () => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }),
      20,
    );
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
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
  const [expanded, setExpanded] = useState<"about" | "services" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
  };
  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="topline">
        <div className="shell">
          <span>Logistics, thoughtfully coordinated</span>
          <a href="tel:+254739953074">+254 739 953 074</a>
        </div>
      </div>
      <div className="nav-shell shell">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span>
            SHIPCO<small>GLOBAL LTD</small>
          </span>
        </Link>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <div className={`nav-group ${expanded === "about" ? "active" : ""}`}>
            <button
              aria-expanded={expanded === "about"}
              onClick={() => setExpanded(expanded === "about" ? null : "about")}
            >
              About Us <span>⌄</span>
            </button>
            <div className="dropdown">
              <Link to="/about#who-we-are" onClick={closeMenu}>
                Who We Are
              </Link>
              <Link to="/about#mission-vision" onClick={closeMenu}>
                Our Mission & Vision
              </Link>
              <Link to="/about#core-values" onClick={closeMenu}>
                Core Values
              </Link>
              <Link to="/about#clientele" onClick={closeMenu}>
                Our Clientele
              </Link>
            </div>
          </div>
          <div className={`nav-group ${expanded === "services" ? "active" : ""}`}>
            <button
              aria-expanded={expanded === "services"}
              onClick={() => setExpanded(expanded === "services" ? null : "services")}
            >
              Our Services <span>⌄</span>
            </button>
            <div className="dropdown">
              <Link to="/services" onClick={closeMenu}>
                All Services
              </Link>
              {services.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenu}>
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/track-cargo" onClick={closeMenu}>
            Track Cargo
          </Link>
          <Link to="/careers" onClick={closeMenu}>
            Career
          </Link>
          <Link to="/faqs" onClick={closeMenu}>
            FAQs
          </Link>
          <Link to="/contact" onClick={closeMenu}>
            Contact Us
          </Link>
          <Link to="/request-a-quote" className="quote-nav" onClick={closeMenu}>
            Request a Quote <Arrow />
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
          <Link to="/request-a-quote">Request a quote</Link>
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
          <h3>Contact</h3>
          <p>
            856-00600, Ndemi Road
            <br />
            Nairobi, Kenya
          </p>
          <a href="tel:+254739953074">0739 953 074</a>
          <a href="tel:+254769789074">0769 789 074</a>
          <a href="mailto:info@shipcoltd.com">info@shipcoltd.com</a>
          <Link to="/contact" className="footer-cta">
            Contact our team <Arrow />
          </Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Shipco Global Ltd.</span>
        <span>Stock imagery is illustrative and does not depict confirmed Shipco operations.</span>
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

function PageHero({
  eyebrow,
  title,
  text,
  image = "/images/shipco-port.webp",
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-bg"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5,5,5,.88), rgba(5,5,5,.15)), url(${image})`,
        }}
      />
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
          <Link to="/request-a-quote" className="button gold">
            Request a quote <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal-block ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function WorldMap() {
  return (
    <svg
      className="world-map"
      viewBox="0 0 1000 480"
      role="img"
      aria-label="Illustrative world trade map; routes do not indicate confirmed Shipco operations"
    >
      <g className="land">
        <path d="M72 122l42-47 88-27 77 16 40 52-24 33-57 6-21 42-49 8-43-28-56 2-24-29z" />
        <path d="M242 238l48 18 31 55-16 68-35 60-31-36-13-74-35-57z" />
        <path d="M443 105l53-25 62 13 35-20 118 16 72 47 102 25 34 43-68 22-75-20-50 28-48-19-35 12-37-26-46 8-31-37-66-5-42-28z" />
        <path d="M531 235l71 12 37 49-28 99-45 40-43-56-19-74z" />
        <path d="M805 333l62-28 67 35-17 52-70 12-48-32z" />
      </g>
      <g className="routes">
        <path d="M165 170Q420 16 600 270" />
        <path d="M600 270Q760 130 875 350" />
        <path d="M285 310Q440 205 600 270" />
      </g>
      <g className="map-points">
        <circle cx="165" cy="170" r="6" />
        <circle cx="285" cy="310" r="6" />
        <circle cx="600" cy="270" r="8" />
        <circle cx="875" cy="350" r="6" />
      </g>
    </svg>
  );
}

function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <article className={`service-card service-${index + 1}`} key={service.slug}>
          <div
            className="service-visual"
            style={{
              backgroundImage: `linear-gradient(145deg, rgba(5,5,5,.02), rgba(5,5,5,.68)), url(${serviceImages[service.slug]})`,
            }}
          >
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
      "GLOBAL LOGISTICS",
      "Connecting Businesses to the World.",
      "Coordinated logistics for the journeys that connect your business to customers and markets.",
      "/images/shipco-port.webp",
    ],
    [
      "INTERNATIONAL FREIGHT & FORWARDING",
      "Your Cargo. Our Global Connections.",
      "Bring planning, bookings, documentation and handovers into one considered international movement plan.",
      "/images/air-freight.webp",
    ],
    [
      "WAREHOUSING & DISTRIBUTION",
      "More Than Storage. Complete Cargo Care.",
      "Coordinate receiving, handling, organisation and dispatch around the needs of your goods.",
      "/images/warehouse.webp",
    ],
    [
      "CUSTOMS & TRADE",
      "Simplifying the Journey Across Borders.",
      "Practical documentation support and attentive coordination through changing trade requirements.",
      "/images/customs.webp",
    ],
  ];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <Layout>
      <section
        className={`home-hero hero-slide-${slide + 1}`}
        aria-roledescription="carousel"
        aria-label="Shipco services"
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => {
          if (touchStart === null) return;
          const distance = event.changedTouches[0].clientX - touchStart;
          if (Math.abs(distance) > 50) {
            setSlide(
              (current) => (current + (distance < 0 ? 1 : slides.length - 1)) % slides.length,
            );
          }
          setTouchStart(null);
        }}
      >
        <div
          className="hero-image"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(5,5,5,.9), rgba(5,5,5,.38) 58%, rgba(5,5,5,.08)), url(${slides[slide][3]})`,
          }}
        />
        <div className="shell hero-content">
          <div className="hero-copy" key={slide}>
            <span>{slides[slide][0]}</span>
            <h1>{slides[slide][1]}</h1>
            <p>{slides[slide][2]}</p>
            <div className="hero-actions">
              <Link to="/services" className="button red">
                Explore our services <Arrow />
              </Link>
              <Link to="/request-a-quote" className="text-link">
                Request a quote <Arrow />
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
          <button aria-label="Next slide" onClick={() => setSlide((slide + 1) % 4)}>
            →
          </button>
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
              We help businesses coordinate how goods are moved, stored, cleared and delivered—so
              every handover supports the journey ahead.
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
          <Reveal>
            <ServiceCards />
          </Reveal>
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
              [
                "04",
                "Practical coordination",
                "We focus on useful decisions, clear responsibilities and a workable plan.",
              ],
              [
                "05",
                "Customer-focused service",
                "We begin with the requirement and shape support around what the customer needs.",
              ],
              [
                "06",
                "Professional delivery",
                "We approach each agreed stage with attentiveness, accountability and care.",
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

      <section className="global-section section">
        <div className="shell global-grid">
          <div className="global-copy">
            <span className="eyebrow">INTERNATIONAL PERSPECTIVE</span>
            <h2>Goods move further when every connection is considered.</h2>
            <p>
              International logistics links businesses, markets and people. Shipco coordinates the
              practical steps around cargo movement while confirming the actual scope, route and
              availability for every enquiry.
            </p>
            <p className="map-note">
              Map routes are illustrative only and do not represent confirmed Shipco offices,
              partners or operating lanes.
            </p>
            <Link to="/services/international-freight-forwarding" className="button gold">
              Explore international freight <Arrow />
            </Link>
          </div>
          <div className="map-wrap">
            <WorldMap />
          </div>
        </div>
      </section>

      <section className="industries section">
        <div className="shell">
          <SectionTitle
            eyebrow="BUSINESSES WE AIM TO SUPPORT"
            title="Logistics for organisations in motion."
            text="These are relevant business categories, not a list of confirmed Shipco clients."
          />
          <div className="industry-grid">
            {[
              "Importers & exporters",
              "Manufacturers",
              "Distributors",
              "Growing enterprises",
              "Retail & FMCG",
              "Technology & industrial",
            ].map((item, i) => (
              <div key={item}>
                <span>0{i + 1}</span>
                <h3>{item}</h3>
                <Arrow />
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
      <section className="home-values section">
        <div className="shell values-intro">
          <SectionTitle
            eyebrow="WHAT GUIDES US"
            title="Professional values for work that keeps moving."
            text="Our proposed values place responsive service, effective coordination and integrity at the centre of every customer interaction."
          />
          <Link to="/about#core-values" className="line-link">
            Discover our values <Arrow />
          </Link>
        </div>
      </section>
      <Cta />
    </Layout>
  );
}

function About() {
  const values = [
    [
      "01",
      "Responsiveness",
      "Understanding customer needs and providing timely, attentive service.",
    ],
    ["02", "Efficiency", "Promoting streamlined processes and effective logistics coordination."],
    [
      "03",
      "Determination",
      "Remaining committed to finding practical solutions to logistics challenges.",
    ],
    ["04", "Integrity", "Conducting business with honesty, responsibility and professionalism."],
    [
      "05",
      "Expertise",
      "Applying relevant knowledge and professional capabilities to logistics operations.",
    ],
  ];
  return (
    <Layout>
      <PageHero
        eyebrow="ABOUT SHIPCO"
        title="Built around the journey."
        text="A logistics partner focused on bringing clarity, care and coordination to the movement of goods."
        image="/images/transport.webp"
      />
      <section className="section" id="who-we-are">
        <div className="shell split">
          <SectionTitle eyebrow="WHO WE ARE" title="A connected approach to logistics." />
          <div>
            <p className="lead">
              Shipco Global Ltd supports businesses that need a thoughtful point of coordination
              across freight, customs, warehousing and distribution.
            </p>
            <p>
              We understand that cargo does not move in isolation. Documents, handovers, storage,
              transport and timing all have to work together. Our role is to help customers see and
              coordinate that bigger picture—turning a set of separate activities into a clearer,
              more manageable logistics journey.
            </p>
            <p className="note">
              This company profile is proposed copy and is pending Shipco approval.
            </p>
          </div>
        </div>
      </section>
      <section className="mission-section section" id="mission-vision">
        <div className="shell mission-grid">
          <div className="purpose-stack">
            <article>
              <span>OUR MISSION</span>
              <h2>
                To deliver dependable, customer-centred logistics solutions through efficient
                service coordination, innovative approaches and collaborative partnerships that
                respond to the evolving needs of our clients.
              </h2>
            </article>
            <article>
              <span>OUR VISION</span>
              <h2>
                To be a trusted and respected international logistics partner, recognized for
                professionalism, operational efficiency and our contribution to the success of our
                clients' businesses.
              </h2>
            </article>
            <p>Proposed mission and vision statements — subject to company approval.</p>
          </div>
          <div className="mission-image" />
        </div>
      </section>
      <section className="values-section section" id="core-values">
        <div className="shell">
          <SectionTitle
            eyebrow="OUR CORE VALUES"
            title="The principles behind how we work."
            text="These proposed values are editable draft content pending Shipco approval."
          />
          <div className="values-grid">
            {values.map(([number, title, text], index) => (
              <article className={index === 0 ? "featured" : ""} key={title}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section clientele" id="clientele">
        <div className="shell">
          <SectionTitle
            eyebrow="OUR CLIENTELE"
            title="Designed for businesses in motion."
            text="Shipco aims to support organisations that rely on thoughtful supply-chain coordination. These categories do not represent confirmed client relationships."
          />
          <div className="client-grid">
            {[
              "Importers & exporters",
              "Manufacturers",
              "Distributors",
              "Growing enterprises",
              "Retail & FMCG",
              "Technology & industrial",
            ].map((item, i) => (
              <div key={item}>
                <span>0{i + 1}</span>
                <h3>{item}</h3>
              </div>
            ))}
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
        image="/images/air-freight.webp"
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
  const detail = serviceDetails[service.slug];
  return (
    <Layout>
      <PageHero
        eyebrow={`SERVICE ${service.marker}`}
        title={service.name}
        text={service.short}
        image={serviceImages[service.slug]}
      />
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
            <Link to={`/request-a-quote?service=${service.slug}`} className="button red">
              Request a quote <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="service-story section">
        <div className="shell service-story-grid">
          <div
            className="service-story-image"
            style={{ backgroundImage: `url(${serviceImages[service.slug]})` }}
            role="img"
            aria-label={`Illustrative ${service.name.toLowerCase()} scene`}
          />
          <div>
            <SectionTitle
              eyebrow="HOW IT WORKS"
              title="A practical sequence, shaped to the shipment."
              text="The exact workflow varies by cargo, route, regulation and agreed scope."
            />
            <ol className="service-process">
              {detail.process.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="benefits-section section">
        <div className="shell">
          <SectionTitle
            eyebrow="CUSTOMER VALUE"
            title="What thoughtful coordination can support."
          />
          <div className="benefit-grid">
            {detail.benefits.map((benefit, i) => (
              <article key={benefit}>
                <span>0{i + 1}</span>
                <h3>{benefit}</h3>
                <p>
                  Built into the proposed service approach and confirmed against each requirement.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="service-faq section">
        <div className="shell split">
          <SectionTitle
            eyebrow="SERVICE QUESTIONS"
            title={`Questions about ${service.name.toLowerCase()}.`}
          />
          <div className="accordion">
            {detail.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span>+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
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
                <a href="mailto:support@shipcoltd.com">support@shipcoltd.com</a>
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
        image="/images/customs.webp"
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
              Check back for future opportunities. General career enquiries may be sent to{" "}
              <a href="mailto:support@shipcoltd.com">support@shipcoltd.com</a>. CV uploads are not
              accepted until secure handling and privacy arrangements are approved.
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
  const [category, setCategory] = useState("All");
  const items = [
    ...faqs.map(([question, answer]) => ({ category: "General", question, answer })),
    {
      category: "Warehousing",
      question: "How is a warehousing requirement planned?",
      answer:
        "Planning begins with the goods, expected volume, handling needs, storage period and dispatch requirements. Availability and scope are then confirmed.",
    },
    {
      category: "Customs Brokerage",
      question: "Can Shipco guarantee customs clearance?",
      answer:
        "No. Clearance depends on accurate documentation, cargo, regulation, authorities and other factors. Shipco coordinates the agreed process without guaranteeing an outcome or timeline.",
    },
    {
      category: "Transport & Distribution",
      question: "Can you arrange final delivery?",
      answer:
        "Delivery coordination may be available depending on cargo, destination, timing and the agreed service scope.",
    },
    {
      category: "Freight & Forwarding",
      question: "Can Shipco coordinate both air and ocean freight?",
      answer:
        "Air and ocean freight coordination may be available. The suitable mode depends on cargo, timing, route, budget and carrier availability.",
    },
    {
      category: "Quotes",
      question: "How do I request a quote?",
      answer:
        "Use the Request a Quote form with your cargo, origin, destination, service and preferred timing. It is a frontend preview until the Laravel API is connected.",
    },
  ];
  const categories = [
    "All",
    "General",
    "Warehousing",
    "Customs Brokerage",
    "Transport & Distribution",
    "Freight & Forwarding",
    "Quotes",
  ];
  const filtered = items.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Layout>
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Useful answers, before we begin."
        text="General guidance about our proposed services and how to prepare for a logistics conversation."
        image="/images/warehouse.webp"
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
            <div className="faq-categories" aria-label="FAQ categories">
              {categories.map((item) => (
                <button
                  className={category === item ? "active" : ""}
                  key={item}
                  onClick={() => {
                    setCategory(item);
                    setActive(null);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="accordion">
            {filtered.map((item, index) => (
              <div className="faq-item" key={item.question}>
                <button
                  onClick={() => setActive(active === index ? null : index)}
                  aria-expanded={active === index}
                >
                  <span>
                    <small>{item.category}</small>
                    {item.question}
                  </span>
                  <b>{active === index ? "−" : "+"}</b>
                </button>
                {active === index && <p>{item.answer}</p>}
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

function Quote() {
  const requestedService = new URLSearchParams(window.location.search).get("service") || "";
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Typed payload readiness only; deliberately do not transmit or retain personal data.
    quotePayload(event.currentTarget);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
      window.scrollTo({ top: 350, behavior: "smooth" });
    }, 850);
  }
  return (
    <Layout>
      <PageHero
        eyebrow="REQUEST A QUOTE"
        title="Tell us what needs to move."
        text="Share the practical details of your requirement so a suitable logistics discussion can begin."
        image="/images/air-freight.webp"
      />
      <section className="quote-section section">
        <div className="shell quote-grid">
          <div className="quote-intro">
            <SectionTitle
              eyebrow="YOUR REQUIREMENT"
              title="A clearer brief leads to a better conversation."
              text="No prices, bookings or service availability are confirmed through this prototype."
            />
            <div className="quote-steps">
              <div>
                <span>01</span>
                <p>Describe your cargo and the service you are considering.</p>
              </div>
              <div>
                <span>02</span>
                <p>Share origin, destination and timing where known.</p>
              </div>
              <div>
                <span>03</span>
                <p>The team will review the details once backend submission is connected.</p>
              </div>
            </div>
          </div>
          {sent ? (
            <div className="success-card">
              <span>QUOTE REQUEST PREVIEW COMPLETE</span>
              <h2>Your request is ready for future integration.</h2>
              <p>
                This prototype did not transmit or store your information. The form must be
                connected to the approved Laravel API before it can reach Shipco.
              </p>
              <button className="button red" onClick={() => setSent(false)}>
                Prepare another request
              </button>
            </div>
          ) : (
            <form className="contact-form quote-form" onSubmit={submit}>
              <div className="form-heading">
                <span>QUOTE DETAILS</span>
                <p>Fields marked * are required.</p>
              </div>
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
                  Phone number *<input required type="tel" name="phone" autoComplete="tel" />
                </label>
              </div>
              <label>
                Service required *
                <select name="service" required defaultValue={requestedService}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option value={service.slug} key={service.slug}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Cargo description *
                <textarea
                  name="cargo_description"
                  required
                  rows={3}
                  placeholder="What are you moving? Include dimensions, handling needs or quantity where known."
                />
              </label>
              <div className="two-fields">
                <label>
                  Origin *<input name="origin" required placeholder="City or country" />
                </label>
                <label>
                  Destination *<input name="destination" required placeholder="City or country" />
                </label>
              </div>
              <div className="two-fields">
                <label>
                  Estimated weight or volume
                  <input name="weight_or_volume" placeholder="Optional" />
                </label>
                <label>
                  Preferred shipment date
                  <input name="preferred_date" type="date" />
                </label>
              </div>
              <label>
                Additional information
                <textarea
                  name="additional_information"
                  rows={4}
                  placeholder="Share any timing, documentation or delivery considerations."
                />
              </label>
              <label className="check">
                <input name="preview_acknowledgement" type="checkbox" required />
                <span>
                  I understand this is a frontend preview and my information will not be transmitted
                  or stored.
                </span>
              </label>
              <button className="button red" disabled={loading}>
                {loading ? "Preparing request…" : "Preview quote request"} <Arrow />
              </button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Typed payload readiness only; deliberately do not transmit or retain personal data.
    contactPayload(event.currentTarget);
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
        image="/images/transport.webp"
      />
      <section className="section contact-section">
        <div className="shell contact-grid">
          <div>
            <SectionTitle
              eyebrow="START A CONVERSATION"
              title="The right plan starts with the right details."
              text="Reach the team using the official contact details below, or prepare an enquiry through the form."
            />
            <div className="contact-details">
              <article>
                <span>VISIT</span>
                <p>
                  Shipco Global Ltd
                  <br />
                  856-00600, Ndemi Road
                  <br />
                  Nairobi, Kenya
                </p>
              </article>
              <article>
                <span>CALL</span>
                <p>
                  <a href="tel:+254739953074">0739 953 074</a>
                  <br />
                  <a href="tel:+254769789074">0769 789 074</a>
                </p>
              </article>
              <article>
                <span>EMAIL</span>
                <p>
                  <a href="mailto:info@shipcoltd.com">info@shipcoltd.com</a>
                  <br />
                  <a href="mailto:support@shipcoltd.com">support@shipcoltd.com</a>
                </p>
              </article>
              <article>
                <span>BUSINESS HOURS</span>
                <p>
                  Monday–Friday: 09:00–17:00
                  <br />
                  Saturday: 10:00–14:00
                </p>
              </article>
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
                <select name="enquiry_type" required defaultValue="">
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
                  name="message"
                  required
                  rows={5}
                  placeholder="Include the cargo type, origin, destination and timing if known."
                />
              </label>
              <label className="check">
                <input name="preview_acknowledgement" type="checkbox" required />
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
      <section className="location-section">
        <div className="shell location-grid">
          <div>
            <span className="eyebrow">NAIROBI, KENYA</span>
            <h2>Find us on Ndemi Road.</h2>
            <p>
              This location panel uses the supplied official address. An interactive map can be
              embedded after the preferred map provider and privacy configuration are approved.
            </p>
          </div>
          <div
            className="location-map"
            role="img"
            aria-label="Stylised location diagram for Ndemi Road, Nairobi"
          >
            <span className="map-pin">S</span>
            <i className="road road-one" />
            <i className="road road-two" />
            <strong>NDEMI ROAD</strong>
          </div>
        </div>
      </section>
      <section className="contact-quote">
        <div className="shell track-band-inner">
          <div>
            <span className="eyebrow">PLANNING A SHIPMENT?</span>
            <h2>Use the quote form for a more detailed logistics brief.</h2>
          </div>
          <Link to="/request-a-quote" className="button gold">
            Request a quote <Arrow />
          </Link>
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
    if (path.startsWith("/admin")) return;
    const title: Record<string, string> = {
      "/": "Shipco Global Ltd | Logistics, Thoughtfully Coordinated",
      "/about": "About Us | Shipco Global Ltd",
      "/services": "Our Services | Shipco Global Ltd",
      "/track-cargo": "Track Cargo | Shipco Global Ltd",
      "/careers": "Careers | Shipco Global Ltd",
      "/faqs": "FAQs | Shipco Global Ltd",
      "/contact": "Contact Us | Shipco Global Ltd",
      "/request-a-quote": "Request a Quote | Shipco Global Ltd",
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
      "/request-a-quote": "Prepare a detailed logistics quote request for Shipco Global Ltd.",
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
  if (path.startsWith("/admin")) {
    return (
      <Suspense
        fallback={
          <div className="admin-route-loading">
            <span>S</span>
            <p>Loading Shipco Administration…</p>
          </div>
        }
      >
        <AdminApp path={path} />
      </Suspense>
    );
  }
  if (path === "/") return <Home />;
  if (path === "/about") return <About />;
  if (path === "/services") return <Services />;
  if (path === "/track-cargo") return <Tracking />;
  if (path === "/careers") return <Careers />;
  if (path === "/faqs") return <Faqs />;
  if (path === "/contact") return <Contact />;
  if (path === "/request-a-quote") return <Quote />;
  const service = services.find((item) => path === `/services/${item.slug}`);
  if (service) return <ServiceDetail service={service} />;
  return <NotFound />;
}

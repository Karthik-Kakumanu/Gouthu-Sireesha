"use client";

import { FormEvent, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  CirclePlay,
  FileText,
  Filter,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPin,
  Menu,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Vote,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  ["Home", "#top"],
  ["Journey", "#journey"],
  ["Development", "#development"],
  ["Gallery", "#gallery"],
  ["Media", "#media"],
  ["Services", "#citizens"],
  ["Contact", "#contact"],
] as const;

const highlights = [
  { value: "40,350", label: "Victory margin in 2024" },
  { value: "2.04L+", label: "Palasa electors represented" },
  { value: "16th", label: "Andhra Pradesh Assembly" },
];

const biography = [
  {
    icon: GraduationCap,
    title: "Education with administrative depth",
    text: "A postgraduate leader with a Bachelor of Law from NBM Law College and an MBA from Pydah College, both affiliated with Andhra University.",
  },
  {
    icon: HeartHandshake,
    title: "Public service philosophy",
    text: "Leadership shaped by accessibility, constituency presence, democratic values and practical welfare delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Personal values",
    text: "A field-first approach rooted in family support, social reform ideals and responsibility toward every citizen of Palasa.",
  },
];

const journey = [
  ["Early public life", "Constituency-level engagement inspired by a family legacy of social justice and public work."],
  ["Entry into politics", "Built relationships through citizen outreach, party organization and grassroots service."],
  ["2019 Assembly election", "Contested Palasa on a TDP ticket and continued public work after the electoral setback."],
  ["Continued service", "Stayed active among citizens, women, youth, communities and party cadre across Palasa."],
  ["2024 historic victory", "Elected MLA from Palasa, defeating the then-incumbent MLA with an approximate 40,350 vote margin."],
  ["Present role", "Serving as part of the 16th Andhra Pradesh Legislative Assembly with a constituency-first mandate."],
];

const legacyCards = [
  {
    title: "Gouthu Latchanna",
    subtitle: "Freedom fighter and social reformer",
    text: "Remembered for the freedom struggle, farmer advocacy, backward-class leadership and lifelong democratic values.",
  },
  {
    title: "Gouthu Shyam Sundar Sivaji",
    subtitle: "Former minister and senior leader",
    text: "A respected Palasa representative whose public work built trust across North Andhra Pradesh.",
  },
  {
    title: "Gouthu Sireesha",
    subtitle: "MLA, Palasa Constituency",
    text: "Carrying the legacy forward through accessible representation, women leadership and development-focused governance.",
  },
];

const development = [
  ["Infrastructure", "Road improvements, connectivity upgrades and civic infrastructure modernization.", 78],
  ["Education", "School development, student welfare programs and learning infrastructure support.", 70],
  ["Healthcare", "Public health access, awareness programs and support for local medical facilities.", 66],
  ["Women Empowerment", "Self-help group support, safety conversations and women-led community participation.", 82],
  ["Youth Development", "Skill programs, job mela outreach and sports, education and career guidance.", 74],
  ["Public Welfare", "Welfare awareness, grievance resolution and direct citizen support systems.", 88],
];

const gallery = [
  { category: "Public Meetings", title: "Press interaction in Palasa", src: "/assets/images/gouthu-sireesha-ap7am.jpg", source: "AP7AM public news coverage" },
  { category: "Leadership Moments", title: "Official public profile portrait", src: "/assets/images/gouthu-sireesha-profile.jpg", source: "TeluguPoliticalWiki public profile" },
  { category: "Media Coverage", title: "ANI syndicated public briefing", src: "/assets/images/gouthu-sireesha-ani.webp", source: "ANI via Desi Talk Chicago" },
  { category: "Development Works", title: "Palasa town centre", src: "/assets/images/palasa-centre.webp", source: "Wikimedia Commons" },
  { category: "Constituency", title: "Indira Chowk, Palasa", src: "/assets/images/palasa-indira-chowk.webp", source: "Wikimedia Commons" },
  { category: "Public Service", title: "Palasa Mandal office", src: "/assets/images/palasa-mandal-office.webp", source: "Wikimedia Commons" },
  { category: "Development Works", title: "View of Palasa from Nemalikonda", src: "/assets/images/palasa-view-nemalikonda.webp", source: "Wikimedia Commons" },
  { category: "Community Events", title: "Baruva heritage pillar", src: "/assets/images/baruva-pillar.jpg", source: "Wikimedia Commons" },
];

const imageSources = [
  "TeluguPoliticalWiki public profile",
  "MyNeta candidate profile",
  "AP7AM public news coverage",
  "ANI via Desi Talk Chicago",
  "Wikimedia Commons: Gouthu Latchanna, Palasa Kasibugga and Baruva files",
] as const;

const media = [
  ["News", "Palasa development updates and constituency announcements", "May 2026"],
  ["Interview", "Leadership, women empowerment and grassroots governance", "April 2026"],
  ["Press Note", "Public welfare outreach and civic review programs", "March 2026"],
  ["Assembly Update", "Representation, constituency priorities and committee work", "2024-26"],
];

const events = [
  ["Public Grievance Camp", "Palasa Constituency Office", "Upcoming"],
  ["Youth Skill Connect", "Vidya Vahini College region", "Upcoming"],
  ["Development Review", "Mandals across Palasa", "Past"],
  ["Community Welfare Outreach", "Village clusters", "Past"],
];

const suggestions = [
  ["Safer school routes", 186],
  ["Drinking water monitoring", 143],
  ["Women skill center", 128],
  ["Village health camps", 116],
];

function Counter({ value, label }: { value: string; label: string }) {
  return (
    <div className="metric-card reveal">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="section-header reveal">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function MagneticButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "ghost";
}) {
  return (
    <motion.a
      href={href}
      className={`magnetic-button ${variant}`}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      <ArrowRight size={18} aria-hidden />
    </motion.a>
  );
}

function CitizenForm({ mode }: { mode: "grievance" | "volunteer" | "suggestion" }) {
  const [trackingId, setTrackingId] = useState("");
  const isCompact = mode !== "grievance";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTrackingId(`${mode.toUpperCase().slice(0, 3)}-${Math.floor(100000 + Math.random() * 899999)}`);
  }

  return (
    <form className="portal-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Full Name
          <input required />
        </label>
        <label>
          Mobile Number
          <input required inputMode="tel" />
        </label>
        <label>
          Email
          <input type="email" />
        </label>
        <label>
          Village / Town
          <input required />
        </label>
        <label>
          Mandal
          <select defaultValue="">
            <option value="" disabled>
              Select mandal
            </option>
            <option>Palasa</option>
            <option>Mandasa</option>
            <option>Vajrapukotturu</option>
          </select>
        </label>
        <label>
          Category
          <select defaultValue="">
            <option value="" disabled>
              Select category
            </option>
            <option>Infrastructure</option>
            <option>Education</option>
            <option>Healthcare</option>
            <option>Women Empowerment</option>
            <option>Youth Development</option>
            <option>Public Welfare</option>
          </select>
        </label>
      </div>
      {!isCompact && (
        <>
          <label>
            Description
            <textarea required />
          </label>
          <label>
            Supporting Document
            <input type="file" />
          </label>
        </>
      )}
      <button type="submit" className="submit-button">
        <Send size={18} aria-hidden />
        Submit
      </button>
      {trackingId && (
        <motion.div className="success-note" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite">
          <CheckCircle2 size={18} aria-hidden />
          Submitted successfully. Tracking ID: <strong>{trackingId}</strong>
        </motion.div>
      )}
    </form>
  );
}

export default function Home() {
  const isMounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGallery, setActiveGallery] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const filteredGallery = useMemo(
    () => (activeGallery === "All" ? gallery : gallery.filter((item) => item.category === activeGallery)),
    [activeGallery],
  );

  useEffect(() => {
    if (!isMounted) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(".reveal", { autoAlpha: 1, y: 0 });
      return;
    }

    const contexts = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".progress-fill").forEach((element) => {
        gsap.fromTo(
          element,
          { width: "0%" },
          {
            width: element.dataset.progress,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%" },
          },
        );
      });
    });

    return () => contexts.revert();
  }, [isMounted]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gouthu Sireesha",
    jobTitle: "Member of the Legislative Assembly, Palasa Constituency",
    birthDate: "1980",
    gender: "Female",
    affiliation: "Telugu Desam Party",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Palasa",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  };

  if (!isMounted) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Gouthu Sireesha home">
          <span>GS</span>
          <strong>Gouthu Sireesha</strong>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="menu-button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-label="Toggle menu">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <motion.div className="mobile-panel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </header>

      <main id="main-content">
        <section id="top" className="hero" ref={heroRef}>
          <div className="hero-media" aria-hidden />
          <div className="hero-main">
            <motion.div className="hero-content" style={{ opacity: heroOpacity }}>
              <motion.div className="hero-intro-panel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
                <span>Official Digital Presence</span>
                <strong>Palasa Constituency</strong>
                <small>Leadership | Legacy | Citizen Service</small>
              </motion.div>
              <motion.span className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                MLA, Palasa Constituency | Srikakulam, Andhra Pradesh
              </motion.span>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
                Gouthu Sireesha
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
                A premium citizen-first platform for leadership, family legacy, development tracking and responsive public service in Palasa.
              </motion.p>
              <motion.div className="hero-proof-strip" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span>2024 Elected MLA</span>
                <span>Public Grievance Access</span>
                <span>Development Dashboard</span>
              </motion.div>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
                <MagneticButton href="#journey">Explore Journey</MagneticButton>
                <MagneticButton href="#development" variant="ghost">Development Works</MagneticButton>
                <MagneticButton href="#contact" variant="ghost">Contact Office</MagneticButton>
              </motion.div>
            </motion.div>
            <motion.div className="portrait-stage" style={{ y: portraitY }}>
              <div className="portrait-card">
                <div className="portrait-glow" />
                <div className="portrait-frame">
                  <Image
                    src="/assets/images/gouthu-sireesha-profile.jpg"
                    alt="Gouthu Sireesha public profile portrait"
                    width={730}
                    height={900}
                    priority
                    sizes="(max-width: 760px) 70vw, 360px"
                  />
                </div>
                <div className="portrait-caption">
                  <BadgeCheck size={18} />
                  <span>Public profile photograph sourced locally for this official-style digital presence</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="hero-metrics" aria-label="Leadership highlights">
            {highlights.map((item) => (
              <Counter key={item.label} {...item} />
            ))}
          </div>
        </section>

        <section id="biography" className="section biography-section">
          <SectionHeader
            eyebrow="Biography"
            title="A modern public representative shaped by education, service and continuity."
            text="Born into a family deeply associated with public service, Gouthu Sireesha combines legal education, management training and grassroots political experience."
          />
          <div className="bio-grid">
            <article className="story-panel reveal">
              <h3>Introduction</h3>
              <p>
                Gouthu Sireesha serves as the MLA of Palasa Assembly Constituency in Srikakulam district. Her leadership is framed around constituency presence, citizen trust and inclusive development.
              </p>
              <div className="identity-grid">
                {[
                  ["Born", "1980"],
                  ["Constituency", "Palasa"],
                  ["District", "Srikakulam"],
                  ["Profession", "Businesswoman and Politician"],
                  ["Party", "Telugu Desam Party"],
                  ["Education", "B.L. and MBA"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </article>
            <div className="bio-cards">
              {biography.map((item) => (
                <article className="glass-card reveal" key={item.title}>
                  <item.icon size={24} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section timeline-section">
          <SectionHeader
            eyebrow="Political Journey"
            title="From inherited ideals to a constituency mandate."
            text="A cinematic timeline of public engagement, electoral learning and the 2024 Palasa victory."
          />
          <div className="timeline">
            {journey.map(([title, text], index) => (
              <details className="timeline-item reveal" key={title} open={index === 4}>
                <summary>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="legacy" className="section legacy-section">
          <SectionHeader
            eyebrow="Family Legacy"
            title="A public-service lineage presented with museum-grade restraint."
            text="The Gouthu family story connects freedom struggle, social reform, regional leadership and a new generation of women representation."
          />
          <div className="legacy-grid">
            {legacyCards.map((card) => (
              <article className="legacy-card reveal" key={card.title}>
                <span>{card.subtitle}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <div className="museum-panel reveal">
            <div>
              <span className="eyebrow">Gouthu Latchanna Section</span>
              <h3>A legacy of courage, farmer advocacy and social reform.</h3>
              <p>
                This archival-inspired section honors the freedom struggle, social justice work and historical impact of Gouthu Latchanna through a quote-led gallery and legacy timeline.
              </p>
            </div>
            <blockquote>
              &ldquo;Leadership is remembered by the dignity it restores and the people it stands beside.&rdquo;
            </blockquote>
          </div>
          <div className="father-panel reveal">
            <div>
              <Landmark size={28} />
              <h3>Gouthu Shyam Sundar Sivaji</h3>
              <p>Former minister, senior leader and Palasa representative whose career remains a guiding influence in Sireesha&apos;s public journey.</p>
            </div>
            <div className="counter-row">
              <Counter value="Former" label="Minister and regional leader" />
              <Counter value="Palasa" label="Public service base" />
              <Counter value="Trust" label="Foundation for representation" />
            </div>
          </div>
        </section>

        <section id="development" className="section development-section">
          <SectionHeader
            eyebrow="Constituency Development"
            title="A flagship dashboard for Palasa's development priorities."
            text="Designed like a modern government platform with clear categories, progress indicators, citizen-readable statistics and before-after storytelling space."
          />
          <div className="development-layout">
            <div className="map-panel reveal">
              <MapPin size={28} />
              <h3>Palasa Constituency</h3>
              <p>Palasa, Mandasa and Vajrapukotturu mandals form the constituency focus for field visits, welfare camps and civic reviews.</p>
              <div className="map-visual" aria-label="Stylized Palasa constituency map">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="development-cards">
              {development.map(([title, text, progress]) => (
                <article className="development-card reveal" key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className="progress-track" aria-label={`${title} progress`}>
                    <div className="progress-fill" data-progress={`${progress}%`} />
                  </div>
                  <strong>{progress}% focus score</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <SectionHeader
            eyebrow="Gallery"
            title="Editorial photo and video galleries with premium browsing."
            text="A masonry photo system, full-screen viewing and a Netflix-style video rail for speeches, interviews and constituency updates."
          />
          <div className="filter-row reveal">
            <Filter size={18} />
            {["All", ...Array.from(new Set(gallery.map((item) => item.category)))].map((category) => (
              <button key={category} className={activeGallery === category ? "active" : ""} onClick={() => setActiveGallery(category)}>
                {category}
              </button>
            ))}
          </div>
          <div className="masonry-grid">
            {filteredGallery.map((item) => (
              <button className="gallery-tile reveal" key={item.title} onClick={() => setLightbox(item)}>
                <Image src={item.src} alt={`${item.category} - ${item.title}`} width={900} height={680} sizes="(max-width: 760px) 100vw, 33vw" />
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
          <div className="video-stage reveal">
            <div className="featured-video">
              <CirclePlay size={54} />
              <h3>Featured Video</h3>
              <p>Curated video categories for public briefings, Assembly updates, constituency reviews and media interactions.</p>
            </div>
            <div className="playlist">
              {["Victory Speech", "Assembly Updates", "Development Works", "Public Interactions"].map((video) => (
                <button key={video}>
                  <CirclePlay size={18} />
                  {video}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="section media-section">
          <SectionHeader
            eyebrow="Newsroom"
            title="Media coverage, press releases and official statements."
            text="Searchable, filter-ready editorial interface for articles, interviews, press notes, publications and PDF downloads."
          />
          <div className="search-strip reveal">
            <Search size={18} />
            <input aria-label="Search news, interviews and press releases" />
            <button>Search</button>
          </div>
          <div className="media-grid">
            {media.map(([type, title, date]) => (
              <article className="media-card reveal" key={title}>
                <span>{type}</span>
                <h3>{title}</h3>
                <p>{date}</p>
                <button>
                  Read More
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
          <div className="press-center reveal">
            <FileText size={28} />
            <h3>Press Releases</h3>
            <p>Categories include development announcements, government initiatives, constituency updates, welfare programs and festival greetings.</p>
            <button>Download Latest PDF</button>
          </div>
        </section>

        <section className="section achievements-section">
          <SectionHeader
            eyebrow="Achievements"
            title="Electoral strength, public service and development milestones."
            text="A premium achievement wall for electoral outcomes, citizen outreach, leadership recognition and constituency initiatives."
          />
          <div className="achievement-grid">
            {[
              ["Elected MLA", "Won Palasa in the 2024 Andhra Pradesh Assembly election.", Vote],
              ["Women Leadership", "Recognized as a strong woman leader from North Andhra politics.", Award],
              ["Grassroots Outreach", "Continued citizen engagement through public meetings and field visits.", Users],
              ["Public Service", "Constituency-first approach to welfare, grievances and development.", Sparkles],
            ].map(([title, text, Icon]) => (
              <article className="achievement-card reveal" key={title as string}>
                <Icon size={24} />
                <h3>{title as string}</h3>
                <p>{text as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="citizens" className="section citizen-section">
          <SectionHeader
            eyebrow="Citizen Engagement"
            title="A professional public-service portal, built for trust."
            text="Grievances, volunteer registration and public suggestions are designed as clear workflows with tracking, status updates and office-ready intake."
          />
          <div className="portal-grid single">
            <article className="portal-card reveal">
              <h3>Public Grievance Portal</h3>
              <p>Status path: Submitted, Under Review, Resolved.</p>
              <CitizenForm mode="grievance" />
            </article>
          </div>
          <div className="engagement-cards reveal">
            <article>
              <Users size={24} />
              <h3>Volunteer Registration</h3>
              <p>Compact onboarding for social media, events, youth activities and community service teams.</p>
              <button>Join the Team <ArrowRight size={16} /></button>
            </article>
            <article>
              <Sparkles size={24} />
              <h3>Public Suggestions Portal</h3>
              <p>Citizens can submit civic improvement ideas, welfare recommendations and development proposals.</p>
              <div className="suggestion-mini-list">
                {suggestions.slice(0, 3).map(([title, votes]) => (
                  <span key={title as string}>{title} · {votes} votes</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section events-section">
          <SectionHeader
            eyebrow="Events & Programs"
            title="A clean dashboard for public meetings, welfare camps and review programs."
            text="Upcoming and past events can be displayed in list and calendar views with details, location and event outcomes."
          />
          <div className="events-grid">
            {events.map(([title, place, status]) => (
              <article className="event-card reveal" key={title}>
                <CalendarDays size={22} />
                <span>{status}</span>
                <h3>{title}</h3>
                <p>{place}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <SectionHeader
            eyebrow="Contact Office"
            title="A professional contact hub for citizens and stakeholders."
            text="Office details, timings, emergency contact space, contact form, social media hub and live-feed slots in one polished destination."
          />
          <div className="contact-layout">
            <div className="office-card reveal">
              <MapPin size={26} />
              <h3>Constituency Office</h3>
              <p>D.No: 1-2-135, Seetharam Nagar, Opp. Govt Junior College, Palasa, Srikakulam, Andhra Pradesh.</p>
              <a href="tel:+919440907070">
                <Phone size={18} />
                9440907070
              </a>
              <a href="mailto:sireeshavc@gmail.com">
                <Globe2 size={18} />
                sireeshavc@gmail.com
              </a>
              <p>Office timings and emergency contacts can be finalized by the official team.</p>
            </div>
            <div className="map-card reveal">
              <span>Google Maps Embed Area</span>
              <strong>Palasa, Srikakulam</strong>
            </div>
            <div className="social-card reveal">
              <h3>Social Media Hub</h3>
              <p>Verified public Facebook contact is available; Instagram, X and YouTube channels are structured for official account linking by the office team.</p>
              <div className="social-stats">
                <span>Facebook</span>
                <span>Instagram</span>
                <span>X</span>
                <span>YouTube</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <strong>Gouthu Sireesha</strong>
        <span>Leadership, legacy and citizen-first development for Palasa.</span>
        <span>Image sources: {imageSources.join("; ")}.</span>
        <a href="#top">Back to top</a>
      </footer>

      {lightbox && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setLightbox(null)}>
          <button aria-label="Close gallery"><X size={22} /></button>
          <Image src={lightbox.src} alt={`${lightbox.category} - ${lightbox.title}`} width={1200} height={850} sizes="90vw" />
          <h3>{lightbox.category}</h3>
          <p>{lightbox.title} | {lightbox.source}</p>
        </motion.div>
      )}
    </>
  );
}

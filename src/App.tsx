import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Building2,
  Camera,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  CloudLightning,
  Globe2,
  HardHat,
  House,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import {
  PHONE,
  areas,
  faqs,
  homeProcessSteps,
  projectCategories,
  projects,
  reasons,
  serviceProcessSteps,
  services,
  statistics,
  teamMembers,
  testimonials,
  trustItems,
} from "./data";

const icons = [House, HardHat, CloudLightning, Search, Building2, ShieldCheck];
const tel = "tel:+13035550147";
const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45 },
};

function Logo() {
  return (
    <a href="/" className="logo" aria-label="Summit Ridge Roofing home">
      <span className="logo-mark">
        <span />
      </span>
      <span>
        <b>SUMMIT RIDGE</b>
        <small>ROOFING • DENVER, CO</small>
      </span>
    </a>
  );
}
function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <a className={`btn ${secondary ? "btn-secondary" : ""}`} href={href}>
      {children}
      <ArrowRight size={17} />
    </a>
  );
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <>
      <div className="utility">
        <div className="wrap">
          <span>
            <MapPin size={14} /> Proudly serving Denver & the Front Range
          </span>
          <span>
            <Clock3 size={14} /> Mon–Fri 7am–6pm · 24/7 Emergency Response
          </span>
        </div>
      </div>
      <header>
        <div className="wrap nav">
          <Logo />
          <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <div className="dropdown">
              <button
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services <ChevronDown size={15} />
              </button>
              {servicesOpen && (
                <div className="dropdown-menu">
                  {services.map((s) => (
                    <a key={s.slug} href={`/services/${s.slug}`}>
                      {s.name}
                    </a>
                  ))}
                  <a href="/services">View all services</a>
                </div>
              )}
            </div>
            <a href="/projects">Projects</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <a className="phone" href={tel}>
              <Phone size={17} />
              <span>{PHONE}</span>
            </a>
            <Button href="/contact">Free Inspection</Button>
          </div>
          <button
            className="menu-button"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <>
            <motion.button
              aria-label="Close menu"
              className="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.aside
              className="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25 }}
            >
              <div>
                <Logo />
                <button aria-label="Close menu" onClick={() => setMenu(false)}>
                  <X />
                </button>
              </div>
              <nav aria-label="Mobile navigation">
                <a href="/">Home</a>
                <a href="/services">Services</a>
                {services.map((s) => (
                  <a className="sub" key={s.slug} href={`/services/${s.slug}`}>
                    {s.name}
                  </a>
                ))}
                <a href="/projects">Projects</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
              </nav>
              <a className="btn" href={tel}>
                <Phone size={18} />
                Call {PHONE}
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>
            Locally owned roofing professionals protecting Colorado homes and
            businesses with honest guidance and careful workmanship.
          </p>
          <div className="socials">
            <a href="#" aria-label="Social media">
              <Globe2 />
            </a>
            <a href="#" aria-label="Photo gallery">
              <Camera />
            </a>
          </div>
        </div>
        <div>
          <h3>Company</h3>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/about">About us</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy policy</a>
        </div>
        <div>
          <h3>Roofing services</h3>
          {services.map((s) => (
            <a key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </a>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <a href={tel}>
            <Phone size={16} />
            {PHONE}
          </a>
          <a href="mailto:hello@summitridgeroofing.com">
            <Mail size={16} />
            hello@summitridgeroofing.com
          </a>
          <span>
            <MapPin size={16} />
            1548 Blake Street
            <br />
            Denver, CO 80202
          </span>
          <p>
            Mon–Fri 7am–6pm
            <br />
            24/7 emergency response
          </p>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© 2026 Summit Ridge Roofing. All rights reserved.</span>
        <span>
          Concept website created for portfolio demonstration. Summit Ridge
          Roofing is a fictional business.
        </span>
      </div>
    </footer>
  );
}
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <div className="mobile-bar">
        <a href={tel}>
          <Phone />
          Call Now
        </a>
        <a href="/contact">
          <ClipboardCheck />
          Free Inspection
        </a>
      </div>
    </>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
function SectionHead({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

type ProcessStep = {
  title: string;
  description: string;
};

function ProcessGrid({
  steps,
  compact = false,
}: {
  steps: ProcessStep[];
  compact?: boolean;
}) {
  return (
    <div className={`process-grid ${compact ? "compact" : ""}`}>
      {steps.map((step) => (
        <div key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      ))}
    </div>
  );
}

function ServiceCards({ limit }: { limit?: number }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((s, i) => {
        const Icon = icons[i];
        return (
          <motion.article className="service-card" key={s.slug} {...fade}>
            <div className="service-image">
              <img src={s.image} alt={`${s.name} service`} loading="lazy" />
              <span>
                <Icon />
              </span>
            </div>
            <div className="card-body">
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <a className="text-link" href={`/services/${s.slug}`}>
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
function ProjectCard({ p }: { p: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      <img
        src={p.image}
        alt={`${p.title} roofing project in ${p.location}`}
        loading="lazy"
      />
      <div>
        <span className="tag">{p.category}</span>
        <h3>{p.title}</h3>
        <p className="project-meta">
          <MapPin size={15} />
          {p.location} · {p.material}
        </p>
        <p>{p.description}</p>
      </div>
    </article>
  );
}
function FAQ({ items = faqs }: { items?: string[][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <div className="faq" key={q}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            <span>{q}</span>
            <ChevronDown className={open === i ? "rotated" : ""} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <p>{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="wrap">
        <div>
          <Eyebrow>Ready when you are</Eyebrow>
          <h2>Protect Your Home Before the Next Storm.</h2>
          <p>
            Start with a no-pressure inspection and a clear picture of your
            roof’s condition.
          </p>
        </div>
        <div className="button-row">
          <Button href="/contact">Schedule Free Inspection</Button>
          <a className="btn light" href={tel}>
            <Phone size={17} />
            Call {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Eyebrow>Denver’s local roofing team</Eyebrow>
            <h1>Colorado Roofing Built to Handle Every Season.</h1>
            <p>
              From emergency repairs to complete roof replacements, Summit Ridge
              Roofing protects homes and businesses throughout the Denver metro
              area.
            </p>
            <div className="button-row">
              <Button href="/contact">Get a Free Roof Inspection</Button>
              <a className="btn light-outline" href={tel}>
                <Phone size={17} />
                Call {PHONE}
              </a>
            </div>
          </motion.div>
        </div>
        <div className="trust-row">
          <div className="wrap">
            {trustItems.map((item) => (
              <span key={item}>
                <Check />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="stats">
        <div className="wrap">
          {statistics.map((statistic) => (
            <div key={statistic.label}>
              <strong>{statistic.value}</strong>
              <span>{statistic.label}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <SectionHead
          eyebrow="How we help"
          title="Roofing Solutions Built Around Your Property"
          text="From the first inspection to the final cleanup, you get experienced guidance and a roof system selected for Colorado conditions."
        />
        <ServiceCards />
      </section>
      <section className="section navy-split">
        <div className="wrap split">
          <div className="split-image">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=82"
              alt="Professional construction team reviewing plans"
              loading="lazy"
            />
            <div className="experience-badge">
              <b>15+</b>
              <span>years protecting Colorado roofs</span>
            </div>
          </div>
          <motion.div {...fade}>
            <Eyebrow>Why Summit Ridge</Eyebrow>
            <h2>Local Experience. Straight Answers. Work Built to Last.</h2>
            <p>
              Colorado roofs face intense sun, sudden hail, high winds, and
              heavy snow. Our recommendations account for all of it—without
              pushing work you do not need.
            </p>
            <div className="check-grid">
              {reasons.map((reason) => (
                <span key={reason}>
                  <Check />
                  {reason}
                </span>
              ))}
            </div>
            <Button href="/about">Meet Our Team</Button>
          </motion.div>
        </div>
      </section>
      <section className="section wrap">
        <SectionHead
          eyebrow="Featured work"
          title="Roofing Projects Across the Front Range"
          text="A few recent examples of the materials, details, and practical problem-solving we bring to every property."
        />
        <div className="project-grid">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard p={p} key={p.id} />
          ))}
        </div>
        <div className="center">
          <Button href="/projects" secondary>
            View Our Work
          </Button>
        </div>
      </section>
      <section className="section compare-section">
        <div className="wrap">
          <SectionHead
            eyebrow="Before & after"
            title="A Roofline Restored with Care"
          />
          <div className="comparison">
            <figure>
              <img
                src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=78"
                alt="Weathered residential roof before replacement"
                loading="lazy"
              />
              <figcaption>
                Before <span>Hail wear & aging shingles</span>
              </figcaption>
            </figure>
            <figure>
              <img
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=82"
                alt="Finished residential roof after replacement"
                loading="lazy"
              />
              <figcaption>
                After <span>Impact-rated architectural shingles</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <SectionHead
          eyebrow="A simple process"
          title="From Inspection to Final Walkthrough"
        />
        <ProcessGrid steps={homeProcessSteps} />
      </section>
      <section className="section testimonials">
        <div className="wrap">
          <SectionHead
            eyebrow="Homeowner feedback"
            title="Trusted by Neighbors Across Denver"
          />
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name}>
                <div className="stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} />
                  ))}
                </div>
                <blockquote>“{testimonial.quote}”</blockquote>
                <b>{testimonial.name}</b>
                <span>
                  {testimonial.location} · {testimonial.service}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="storm">
        <div className="wrap">
          <CloudLightning />
          <div>
            <Eyebrow>Hail & wind damage</Eyebrow>
            <h2>Think the Last Storm Damaged Your Roof?</h2>
            <p>
              Damage is not always visible from the ground. A timely inspection
              can catch bruised shingles, lifted flashing, and small openings
              before they become costly leaks.
            </p>
          </div>
          <Button href="/contact">Request an Inspection</Button>
        </div>
      </section>
      <section className="section wrap area-faq">
        <div>
          <SectionHead
            eyebrow="Where we work"
            title="Your Local Front Range Roofing Team"
          />
          <p>
            Based in Denver and serving homeowners and businesses across the
            metro area.
          </p>
          <div className="area-grid">
            {areas.map((a) => (
              <span key={a}>
                <MapPin />
                {a}
              </span>
            ))}
          </div>
        </div>
        <div>
          <SectionHead eyebrow="Questions, answered" title="Roofing FAQ" />
          <FAQ />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section
      className="page-hero"
      style={
        image
          ? {
              backgroundImage: `linear-gradient(90deg,rgba(16,42,67,.94),rgba(16,42,67,.48)),url('${image}')`,
            }
          : {}
      }
    >
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="button-row">
          <Button href="/contact">Get a Free Inspection</Button>
          <a className="inline-phone" href={tel}>
            <Phone /> {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential & commercial"
        title="Roofing Services for Every Colorado Season"
        text="Honest assessments, proven materials, and careful installation for homes and businesses across the Denver metro area."
        image="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1800&q=82"
      />
      <section className="section wrap">
        <SectionHead
          eyebrow="Complete roof care"
          title="One Local Team, Start to Finish"
          text="Whether you need one flashing repair or a full commercial reroof, our process stays clear and accountable."
        />
        <ServiceCards />
      </section>
      <section className="section warn-section">
        <div className="wrap">
          <SectionHead eyebrow="Know the signs" title="When to Call a Roofer" />
          <div className="info-grid">
            {[
              [
                "Inside your home",
                "Ceiling stains, damp attic insulation, musty odors, or daylight around roof penetrations.",
              ],
              [
                "At the roofline",
                "Missing shingles, exposed underlayment, cracked sealant, sagging gutters, or loose flashing.",
              ],
              [
                "After a storm",
                "Hail marks, debris impacts, lifted edges, granules at downspouts, or water entering around vents.",
              ],
            ].map(([h, p]) => (
              <article key={h}>
                <Search />
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
function ServicePage({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  return (
    <>
      <PageHero
        eyebrow="Summit Ridge roofing service"
        title={s.name}
        text={s.description}
        image={s.image}
      />
      <section className="section wrap two-col">
        <div>
          <Eyebrow>What to look for</Eyebrow>
          <h2>Signs It’s Time to Have Your Roof Checked</h2>
          <p>
            Small roofing issues can stay hidden until the next heavy rain or
            snow. We inspect the full system, explain what we see, and
            prioritize only the work that matters.
          </p>
          <ul className="feature-list">
            {s.signs.map((x) => (
              <li key={x}>
                <Check />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <aside className="benefit-card">
          <ShieldCheck />
          <h3>What you can expect</h3>
          {s.benefits.map((x) => (
            <span key={x}>
              <Check />
              {x}
            </span>
          ))}
          <a className="btn" href="/contact">
            Request an Estimate
            <ArrowRight />
          </a>
        </aside>
      </section>
      <section className="section process-bg">
        <div className="wrap">
          <SectionHead
            eyebrow="Our approach"
            title={`How Our ${s.name} Process Works`}
          />
          <ProcessGrid steps={serviceProcessSteps} compact />
        </div>
      </section>
      <section className="section wrap related">
        <SectionHead
          eyebrow="Related project"
          title="See the Standard We Bring to Every Roof"
        />
        <ProjectCard
          p={
            projects.find(
              (p) =>
                p.category ===
                (slug === "commercial-roofing"
                  ? "Commercial"
                  : slug === "storm-damage"
                    ? "Storm Damage"
                    : "Residential"),
            ) || projects[0]
          }
        />
      </section>
      <section className="section faq-wide wrap">
        <SectionHead eyebrow="Practical guidance" title={`${s.name} FAQ`} />
        <FAQ items={faqs.slice(0, 4)} />
      </section>
      <FinalCTA />
    </>
  );
}
function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Built for Real Colorado Homes and Businesses"
        text="Explore a selection of recent replacements, repairs, storm restorations, and commercial roofing projects."
        image="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1800&q=82"
      />
      <section className="section wrap">
        <div className="filters" aria-label="Filter projects">
          {projectCategories.map((category) => (
            <button
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
              key={category}
            >
              {category}
            </button>
          ))}
        </div>
        <motion.div layout className="project-grid projects-all">
          <AnimatePresence>
            {projects
              .filter((p) => filter === "All" || p.category === filter)
              .map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ProjectCard p={p} />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <FinalCTA />
    </>
  );
}
function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Locally owned in Denver"
        title="Roofing Advice You Can Feel Good About"
        text="Summit Ridge Roofing was built around a simple promise: tell property owners the truth, do careful work, and stand behind it."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=82"
      />
      <section className="section wrap story">
        <div>
          <Eyebrow>Our story</Eyebrow>
          <h2>Colorado Knowledge, Neighborly Service</h2>
          <p>
            Founded in Denver by longtime roofing professionals, Summit Ridge
            began with a small repair crew and a belief that homeowners deserved
            clearer answers. Today, our fictional team serves the Front Range
            with the same practical approach.
          </p>
          <p>
            We measure success by the details: a thorough inspection, an
            understandable estimate, a protected landscape, a clean driveway,
            and a roof ready for the next Colorado season.
          </p>
        </div>
        <div className="values-card">
          <h3>What guides our work</h3>
          {[
            [ShieldCheck, "Safety first"],
            [MessageSquare, "Clear communication"],
            [Award, "Material & workmanship standards"],
            [MapPin, "Local accountability"],
          ].map(([Icon, label]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <span key={label as string}>
                <I />
                <b>{label as string}</b>
              </span>
            );
          })}
        </div>
      </section>
      <section className="section team-section">
        <div className="wrap">
          <SectionHead
            eyebrow="The people behind the work"
            title="A Crew That Treats Your Property with Respect"
          />
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <article key={member.name}>
                <div className={`team-photo team-${index + 1}`}>
                  <HardHat />
                </div>
                <h3>{member.name}</h3>
                <b>{member.role}</b>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
          <div className="license-note">
            <ShieldCheck />
            <div>
              <h3>Licensed and insured for your protection</h3>
              <p>
                Summit Ridge Roofing carries general liability and workers’
                compensation coverage. Documentation is available with every
                proposal. Company and license details shown are fictional for
                this portfolio concept.
              </p>
            </div>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    [
      "name",
      "phone",
      "email",
      "address",
      "service",
      "contact",
      "consent",
    ].forEach((k) => {
      if (!form.get(k)) next[k] = "Please complete this field.";
    });
    if (form.get("email") && !/^\S+@\S+\.\S+$/.test(String(form.get("email"))))
      next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("loading");
    setTimeout(() => setStatus("success"), 900);
  }
  return (
    <>
      <PageHero
        eyebrow="Free, no-pressure inspection"
        title="Let’s Take a Look at Your Roof"
        text="Tell us what you are seeing. Our local team will follow up to schedule a convenient inspection."
      />
      <section className="section wrap contact-grid">
        <div className="form-card">
          {status === "success" ? (
            <div className="success">
              <span>
                <Check />
              </span>
              <h2>Thanks—we’ve got your request.</h2>
              <p>
                A member of our team will contact you within one business day.
                If water is actively entering your property, call us now.
              </p>
              <a href={tel} className="btn">
                <Phone />
                Call {PHONE}
              </a>
            </div>
          ) : (
            <>
              <h2>Request Your Free Inspection</h2>
              <p>Fields marked with * are required.</p>
              <form onSubmit={submit} noValidate>
                {[
                  ["name", "Full name *", "text"],
                  ["phone", "Phone number *", "tel"],
                  ["email", "Email address *", "email"],
                  ["address", "Property address *", "text"],
                ].map(([n, l, t]) => (
                  <label key={n}>
                    <span>{l}</span>
                    <input
                      name={n}
                      type={t}
                      aria-invalid={!!errors[n]}
                      aria-describedby={`${n}-error`}
                    />
                    {errors[n] && <small id={`${n}-error`}>{errors[n]}</small>}
                  </label>
                ))}
                <label>
                  <span>Service needed *</span>
                  <select name="service" defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.name}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                  {errors.service && <small>{errors.service}</small>}
                </label>
                <fieldset>
                  <legend>Preferred contact method *</legend>
                  <label className="radio">
                    <input type="radio" name="contact" value="phone" />
                    Phone
                  </label>
                  <label className="radio">
                    <input type="radio" name="contact" value="email" />
                    Email
                  </label>
                  {errors.contact && <small>{errors.contact}</small>}
                </fieldset>
                <label className="full">
                  <span>How can we help?</span>
                  <textarea name="message" rows={5} />
                </label>
                <label className="check full">
                  <input name="consent" type="checkbox" />
                  <span>
                    I agree to be contacted about my roofing request. *
                  </span>
                </label>
                {errors.consent && (
                  <small className="full">{errors.consent}</small>
                )}
                <button className="btn full" disabled={status === "loading"}>
                  {status === "loading"
                    ? "Sending request…"
                    : "Request My Free Inspection"}
                  <ArrowRight />
                </button>
              </form>
            </>
          )}
        </div>
        <aside className="contact-info">
          <Eyebrow>Contact details</Eyebrow>
          <h2>We’re Here When You Need Us</h2>
          <a href={tel}>
            <span>
              <Phone />
            </span>
            <div>
              <small>Call us</small>
              <b>{PHONE}</b>
            </div>
          </a>
          <a href="mailto:hello@summitridgeroofing.com">
            <span>
              <Mail />
            </span>
            <div>
              <small>Email</small>
              <b>hello@summitridgeroofing.com</b>
            </div>
          </a>
          <div className="contact-item">
            <span>
              <Clock3 />
            </span>
            <div>
              <small>Business hours</small>
              <b>Mon–Fri: 7am–6pm</b>
              <p>24/7 emergency response</p>
            </div>
          </div>
          <div className="map">
            <MapPin />
            <b>Denver, Colorado</b>
            <span>Serving the greater metro area</span>
          </div>
          <h3>Service area</h3>
          <p>{areas.join(" · ")}</p>
        </aside>
      </section>
    </>
  );
}
function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Website information"
        title="Privacy Policy"
        text="How this fictional portfolio website handles information submitted through its demonstration form."
      />
      <article className="section wrap policy">
        <p>
          <b>Last updated:</b> August 17, 2026
        </p>
        <h2>Information you provide</h2>
        <p>
          This concept website may collect the information you enter into its
          contact form for demonstration purposes. The current form simulates
          submission in your browser and does not send or store your data.
        </p>
        <h2>How information would be used</h2>
        <p>
          In a production implementation, contact details would be used only to
          respond to requests, schedule inspections, and provide roofing
          estimates. A real business should connect the form to a secure service
          and update this policy accordingly.
        </p>
        <h2>Cookies and analytics</h2>
        <p>
          This demonstration does not set advertising cookies or include
          third-party analytics.
        </p>
        <h2>Contact</h2>
        <p>
          Questions can be directed to{" "}
          <a href="mailto:hello@summitridgeroofing.com">
            hello@summitridgeroofing.com
          </a>
          . This business and email address are fictional.
        </p>
      </article>
    </>
  );
}
function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>That page is off the map.</h1>
      <p>
        The roof is covered, but this page is not. Let’s get you back to
        familiar ground.
      </p>
      <div className="button-row">
        <Button href="/">Back to Home</Button>
        <Button href="/contact" secondary>
          Contact Us
        </Button>
      </div>
    </section>
  );
}

export default function App() {
  const { pathname: path } = useLocation();
  useEffect(() => {
    const service = services.find((s) => path === `/services/${s.slug}`);
    const labels: Record<string, string> = {
      "/": "Denver Roofing Contractor",
      "/services": "Roofing Services",
      "/projects": "Recent Roofing Projects",
      "/about": "About Our Local Roofing Team",
      "/contact": "Schedule a Free Roof Inspection",
      "/privacy": "Privacy Policy",
    };
    const title = service?.name || labels[path] || "Page Not Found";
    document.title = `${title} | Summit Ridge Roofing`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      service?.description ||
        "Trusted local roofing services for Denver and the Colorado Front Range.",
    );
    window.scrollTo(0, 0);
  }, [path]);
  let content: React.ReactNode;
  if (path === "/") content = <HomePage />;
  else if (path === "/services") content = <ServicesPage />;
  else if (path.startsWith("/services/"))
    content = <ServicePage slug={path.split("/").pop() || ""} />;
  else if (path === "/projects") content = <ProjectsPage />;
  else if (path === "/about") content = <AboutPage />;
  else if (path === "/contact") content = <ContactPage />;
  else if (path === "/privacy") content = <Privacy />;
  else content = <NotFound />;
  return <Shell>{content}</Shell>;
}

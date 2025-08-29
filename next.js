import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Music2,
  Lightbulb,
  Speaker,
  CalendarCheck2,
  Sparkles,
  Star,
  CheckCircle2,
  X,
  Menu,
  IndianRupee,
  Share2,
} from "lucide-react";

/**
 * Manohar Events – Dynamic One‑Page React Site
 * ----------------------------------------------------
 * - Tailwind CSS for styling (works out-of-the-box in this preview)
 * - Framer Motion for subtle animations
 * - Fully client-side booking flow with live price calculation
 * - Services, portfolio, testimonials driven by data objects below
 * - Sticky header with in-page navigation & mobile menu
 * - Responsive cards, gallery, and FAQ
 * - Copy-to-clipboard quick share for contact details
 *
 * Deployment: Drop into a React app (Vite/CRA/Next). Set Tailwind up as usual.
 * Optional: Replace data + images with your own. Hook the booking handler to an API.
 */

// -----------------------------
// Data (edit these to customize)
// -----------------------------
const BRAND = {
  name: "Manohar Events",
  city: "Visakhapatnam",
  phone: "+91 98765 43210",
  email: "bookings@manoharevents.in",
  address: "Gajuwaka, Visakhapatnam, AP, India",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    twitter: "https://x.com/",
  },
};

const SERVICES = [
  {
    id: "sound",
    name: "Sound Systems",
    icon: Speaker,
    starting: 200,
    unit: "per hour",
    description:
      "Crystal‑clear audio with professional mixers, microphones, and speakers.",
    options: [
      { id: "basic", label: "Basic (2 Speakers)", price: 200 },
      { id: "pro", label: "Pro (4 Speakers + Mixer)", price: 500 },
      { id: "concert", label: "Concert (Line Array)", price: 1200 },
    ],
  },
  {
    id: "lighting",
    name: "Event Lighting",
    icon: Lightbulb,
    starting: 1000,
    unit: "per setup",
    description:
      "Dynamic washes, moving heads, uplights, and ambient effects to set the mood.",
    options: [
      { id: "ambient", label: "Ambient Uplights", price: 1000 },
      { id: "party", label: "Party Wash + Movers", price: 2500 },
      { id: "wedding", label: "Wedding Premium Design", price: 4500 },
    ],
  },
  {
    id: "dj",
    name: "DJ Services",
    icon: Music2,
    starting: 300,
    unit: "per hour",
    description:
      "Experienced DJs with curated playlists for every vibe and crowd.",
    options: [
      { id: "hourly", label: "Hourly DJ", price: 300 },
      { id: "halfday", label: "Half‑Day (4 hrs)", price: 1100 },
      { id: "fullday", label: "Full‑Day (8 hrs)", price: 2000 },
    ],
  },
  {
    id: "stage",
    name: "Custom Staging",
    icon: Sparkles,
    starting: 0,
    unit: "by quote",
    description:
      "Modular stages, truss, LED walls, and decor—custom‑built for your venue.",
    options: [
      { id: "small", label: "Small Platform (12x8 ft)", price: 3500 },
      { id: "medium", label: "Medium Stage (24x12 ft)", price: 8500 },
      { id: "custom", label: "Full Custom (by quote)", price: 0 },
    ],
  },
];

const PORTFOLIO = [
  {
    title: "Beach Wedding, RK Beach",
    tags: ["Wedding", "Lighting", "Sound"],
    img:
      "https://images.unsplash.com/photo-1521334726092-b509a19597b1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Corporate Annual Day, MVP Colony",
    tags: ["Corporate", "Stage", "AV"],
    img:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "College Fest DJ Night",
    tags: ["Concert", "DJ", "Lighting"],
    img:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Birthday Garden Party",
    tags: ["Birthday", "Decor", "Sound"],
    img:
      "https://images.unsplash.com/photo-1561484930-998b6a7b22e7?q=80&w=1200&auto=format&fit=crop",
  },
];

const TESTIMONIALS = [
  {
    name: "Aarav & Meera",
    role: "Wedding Couple",
    quote:
      "Flawless execution! The lighting and music were perfect—we didn’t worry about a single thing.",
  },
  {
    name: "S. Menon",
    role: "HR, TechCorp",
    quote:
      "Professional team, on‑time setup, and great sound. Our leadership was impressed.",
  },
  {
    name: "Ritika",
    role: "Event Chair, University Fest",
    quote:
      "They brought the energy! The DJ and stage design made the night unforgettable.",
  },
];

const FAQ = [
  {
    q: "Do you provide on‑site support during the event?",
    a: "Yes. Our crew handles delivery, setup, live operations, and teardown for a seamless experience.",
  },
  {
    q: "Can I customize packages?",
    a: "Absolutely. Mix and match services, choose equipment tiers, and we’ll tailor a quote to your venue and audience size.",
  },
  {
    q: "Do you work outside Visakhapatnam?",
    a: "Yes, we travel across AP & Telangana. Travel and logistics are added to the quote.",
  },
];

// -----------------------------
// Helpers
// -----------------------------
const currency = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

// -----------------------------
// UI Primitives (lightweight, in‑file)
// -----------------------------
const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs bg-white/10 text-white border border-white/20">
    {children}
  </span>
);

const Card = ({ children, className }) => (
  <div className={classNames("rounded-2xl bg-white/70 backdrop-blur shadow-sm border border-gray-200", className)}>
    {children}
  </div>
);

const CardHeader = ({ title, subtitle, icon: Icon }) => (
  <div className="flex items-center gap-3 p-5 border-b border-gray-100">
    {Icon ? (
      <div className="p-2 rounded-xl bg-indigo-50">
        <Icon className="w-5 h-5" />
      </div>
    ) : null}
    <div>
      <h3 className="text-lg font-semibold leading-tight">{title}</h3>
      {subtitle ? (
        <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
      ) : null}
    </div>
  </div>
);

const CardBody = ({ children, className }) => (
  <div className={classNames("p-5", className)}>{children}</div>
);

const Button = ({ children, onClick, variant = "primary", className, type = "button" }) => {
  const styles =
    variant === "ghost"
      ? "bg-transparent hover:bg-black/5"
      : variant === "secondary"
      ? "bg-black/80 text-white hover:bg-black"
      : "bg-indigo-600 text-white hover:bg-indigo-700";
  return (
    <button
      type={type}
      onClick={onClick}
      className={classNames(
        "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors",
        styles,
        className
      )}
    >
      {children}
    </button>
  );
};

const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="text-xs uppercase tracking-widest text-indigo-600 font-semibold">{eyebrow}</p>
        )}
        {title && (
          <h2 className="text-2xl md:text-3xl font-bold mt-2">{title}</h2>
        )}
        {subtitle && (
          <p className="text-gray-600 mt-2">{subtitle}</p>
        )}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

// -----------------------------
// Toast (lightweight)
// -----------------------------
function useToast() {
  const [toasts, setToasts] = useState([]);
  function pushToast(msg) {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }
  const Toasts = () => (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="px-4 py-2 rounded-xl bg-black text-white shadow-lg text-sm"
          >
            {t.msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
  return { pushToast, Toasts };
}

// -----------------------------
// Main App
// -----------------------------
export default function ManoharEvents() {
  const { pushToast, Toasts } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Booking state
  const [selected, setSelected] = useState({}); // { serviceId: optionId }
  const [hours, setHours] = useState(4);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const handler = () => setMobileOpen(false);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Price calculation
  const total = useMemo(() => {
    let subtotal = 0;
    for (const svc of SERVICES) {
      const optId = selected[svc.id];
      if (!optId) continue;
      const opt = svc.options.find((o) => o.id === optId);
      if (!opt) continue;
      // If option is hourly and service has unit per hour, multiply by hours
      const isHourly = /hour/i.test(svc.unit) || /hour/i.test(opt.label);
      const price = opt.price * (isHourly ? Math.max(1, hours) : 1);
      subtotal += price;
    }
    return subtotal;
  }, [selected, hours]);

  function handleCopy(text, label) {
    navigator.clipboard.writeText(text).then(() => pushToast(`${label} copied`));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!date || !time || !name || !phone) {
      pushToast("Please fill date, time, name, and phone.");
      return;
    }
    if (Object.keys(selected).length === 0) {
      pushToast("Please choose at least one service.");
      return;
    }

    // Simulate request payload
    const payload = {
      customer: { name, email, phone },
      event: { date, time, hours, notes },
      services: Object.entries(selected).map(([serviceId, optionId]) => {
        const svc = SERVICES.find((s) => s.id === serviceId);
        const opt = svc?.options.find((o) => o.id === optionId);
        return { serviceId, optionId, serviceName: svc?.name, optionLabel: opt?.label, price: opt?.price };
      }),
      total,
      createdAt: new Date().toISOString(),
    };

    console.log("Booking request →", payload);
    pushToast("Booking request sent! We'll contact you shortly.");

    // Reset (optional)
    // setSelected({}); setHours(4); setDate(""); setTime(""); setName(""); setEmail(""); setPhone(""); setNotes("");
  }

  const NavLink = ({ to, children }) => (
    <a
      href={`#${to}`}
      onClick={() => setActive(to)}
      className={classNames(
        "px-3 py-2 rounded-lg text-sm font-medium",
        active === to ? "bg-black/10" : "hover:bg-black/5"
      )}
    >
      {children}
    </a>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white text-gray-900">
      {/* Sticky header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <Sparkles className="w-5 h-5 text-indigo-600" /> {BRAND.name}
            <span className="text-xs ml-2 px-2 py-0.5 rounded-full bg-indigo-600 text-white">{BRAND.city}</span>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="home">Home</NavLink>
            <NavLink to="services">Services</NavLink>
            <NavLink to="portfolio">Portfolio</NavLink>
            <NavLink to="about">About</NavLink>
            <NavLink to="faq">FAQ</NavLink>
            <NavLink to="contact">Contact</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}>
              <CalendarCheck2 className="w-4 h-4" /> Book Now
            </Button>
            <Button variant="ghost" className="md:hidden" onClick={() => setMobileOpen((s) => !s)}>
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="px-4 py-3 grid grid-cols-2 gap-2">
                {[
                  ["home", "Home"],
                  ["services", "Services"],
                  ["portfolio", "Portfolio"],
                  ["about", "About"],
                  ["faq", "FAQ"],
                  ["contact", "Contact"],
                ].map(([to, label]) => (
                  <a
                    key={to}
                    href={`#${to}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-black/5"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-black tracking-tight"
            >
              Make Your Event <span className="text-indigo-600">Shine</span>
            </motion.h1>
            <p className="mt-4 text-lg text-gray-700 max-w-xl">
              Premium sound, immersive lighting, custom stages, and DJ magic—
              crafted in {BRAND.city}. From weddings and birthdays to corporate galas and concerts,
              we bring your vision to life.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Chip>
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Transparent Pricing
              </Chip>
              <Chip>
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> On‑site Crew
              </Chip>
              <Chip>
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> AP & Telangana
              </Chip>
            </div>
            <div className="mt-8 flex gap-3">
              <Button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Services
              </Button>
              <Button variant="secondary" onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}>
                Get a Quote
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1400&auto=format&fit=crop"
                alt="Event lighting and sound setup"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden md:block">
              <div className="rounded-2xl bg-white shadow-lg border border-gray-200 px-4 py-3 flex items-center gap-3">
                <Star className="w-5 h-5 text-yellow-500" />
                <div>
                  <div className="text-sm font-semibold">4.9/5 rating</div>
                  <div className="text-xs text-gray-500">Trusted by 500+ events</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <Section
        id="services"
        eyebrow="What we do"
        title="Services & Transparent Pricing"
        subtitle="Pick exactly what you need. Mix, match, and get an instant estimate."
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <motion.div key={svc.id} whileHover={{ y: -4 }}>
              <Card className="h-full">
                <CardHeader
                  icon={svc.icon}
                  title={svc.name}
                  subtitle={`Starting at ${currency(svc.starting)} ${svc.unit}`}
                />
                <CardBody className="space-y-4">
                  <p className="text-sm text-gray-600">{svc.description}</p>
                  <div className="space-y-2">
                    {svc.options.map((opt) => (
                      <label
                        key={opt.id}
                        className={classNames(
                          "flex items-center justify-between p-3 rounded-xl border cursor-pointer",
                          selected[svc.id] === opt.id
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-gray-200 hover:bg-gray-50"
                        )}
                      >
                        <div className="text-sm">
                          <div className="font-medium">{opt.label}</div>
                          <div className="text-gray-500 text-xs">
                            {svc.unit}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="font-semibold flex items-center gap-1">
                            <IndianRupee className="w-4 h-4" /> {opt.price}
                          </div>
                          <input
                            type="radio"
                            name={svc.id}
                            checked={selected[svc.id] === opt.id}
                            onChange={() => setSelected((s) => ({ ...s, [svc.id]: opt.id }))}
                          />
                        </div>
                      </label>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Hour selector (applies to hourly services) */}
        <Card className="mt-6">
          <CardHeader title="Duration" subtitle="For hourly services (Sound & DJ)" icon={CalendarCheck2} />
          <CardBody>
            <div className="flex flex-wrap items-center gap-4">
              <input
                type="range"
                min={1}
                max={12}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full md:w-96"
              />
              <div className="text-sm text-gray-600">Hours: <span className="font-semibold text-gray-900">{hours}</span></div>
            </div>
          </CardBody>
        </Card>

        <Card className="mt-6">
          <CardHeader title="Estimate" subtitle="Live price based on your selections" icon={IndianRupee} />
          <CardBody className="flex items-center justify-between">
            <div className="text-gray-600 text-sm">
              Prices are indicative and exclude travel/logistics for out‑of‑station events.
            </div>
            <div className="text-2xl font-black">{currency(total)}</div>
          </CardBody>
        </Card>
      </Section>

      {/* Portfolio */}
      <Section
        id="portfolio"
        eyebrow="Our work"
        title="Portfolio Highlights"
        subtitle="A glimpse of weddings, corporate shows, birthdays, and concerts we’ve delivered."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTFOLIO.map((p, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="relative group">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="mt-2">
                <div className="font-semibold text-sm">{p.title}</div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-black/5">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section
        id="about"
        eyebrow="Who we are"
        title="Full‑service event production in Visakhapatnam"
        subtitle="From planning to performance, our team handles sound, lighting, staging, and DJ entertainment end‑to‑end."
      >
        <div className="grid md:grid-cols-3 gap-5">
          <Card>
            <CardHeader title="Quality Gear" subtitle="Trusted brands & pro setups" icon={Speaker} />
            <CardBody>
              We deploy mixers, mics, and speakers from reliable brands and calibrate them on‑site for your venue.
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Creative Lighting" subtitle="Designs that elevate mood" icon={Lightbulb} />
            <CardBody>
              From warm wedding ambience to high‑energy concerts, our lighting designers craft the right look.
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Expert Crew" subtitle="Setup • Live ops • Teardown" icon={Music2} />
            <CardBody>
              Friendly professionals who show up on time, solve problems quickly, and keep your show running.
            </CardBody>
          </Card>
        </div>
        <Card className="mt-6">
          <CardBody className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 text-sm">
              <PhoneCall className="w-4 h-4" />
              <a href={`tel:${BRAND.phone}`} className="underline">
                {BRAND.phone}
              </a>
              <Button variant="ghost" className="ml-1" onClick={() => handleCopy(BRAND.phone, "Phone")}>
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4" />
              <a href={`mailto:${BRAND.email}`} className="underline">
                {BRAND.email}
              </a>
              <Button variant="ghost" className="ml-1" onClick={() => handleCopy(BRAND.email, "Email")}>
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4" /> {BRAND.address}
            </div>
          </CardBody>
        </Card>
      </Section>

      {/* Testimonials */}
      <Section id="reviews" eyebrow="Social proof" title="Clients say nice things">
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i}>
              <CardBody>
                <div className="flex items-center gap-1 text-yellow-500 mb-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-700">“{t.quote}”</p>
                <div className="mt-3 text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-gray-500">{t.role}</div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" eyebrow="Good to know" title="Frequently asked questions">
        <div className="space-y-3">
          {FAQ.map((f, i) => (
            <details key={i} className="bg-white rounded-2xl border border-gray-200 p-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="text-sm text-gray-600 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Booking */}
      <Section
        id="booking"
        eyebrow="Quick quote"
        title="Book your date"
        subtitle="Choose services, set the duration, and send us your details. We’ll confirm availability and finalize the quote."
      >
        <Card>
          <CardBody>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Event Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Start Time</label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Notes (venue, audience size, special requests)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g., Beach wedding at RK Beach, 250 guests, need sangeet lighting"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Your Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Mobile number"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email (optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-1">
                <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                  <div className="p-4 border-b border-gray-200 font-semibold">Your Selection</div>
                  <div className="p-4 space-y-3 text-sm">
                    {Object.keys(selected).length === 0 && (
                      <div className="text-gray-500">No services selected yet.</div>
                    )}
                    {Object.entries(selected).map(([serviceId, optionId]) => {
                      const svc = SERVICES.find((s) => s.id === serviceId);
                      const opt = svc?.options.find((o) => o.id === optionId);
                      const isHourly = /hour/i.test(svc?.unit || "") || /hour/i.test(opt?.label || "");
                      const price = (opt?.price || 0) * (isHourly ? Math.max(1, hours) : 1);
                      return (
                        <div key={serviceId} className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-medium">{svc?.name}</div>
                            <div className="text-gray-500">{opt?.label}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{currency(price)}</div>
                            <button
                              type="button"
                              className="text-xs text-red-600 hover:underline"
                              onClick={() => setSelected((s) => {
                                const n = { ...s };
                                delete n[serviceId];
                                return n;
                              })}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="p-4 border-t border-gray-200 flex items-center justify-between">
                    <div className="text-sm text-gray-600">Total</div>
                    <div className="text-xl font-black">{currency(total)}</div>
                  </div>
                  <div className="p-4">
                    <Button type="submit" className="w-full">
                      <CalendarCheck2 className="w-4 h-4" /> Submit Booking Request
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          </CardBody>
        </Card>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Get in touch" title="Contact & Social">
        <div className="grid md:grid-cols-3 gap-5">
          <Card>
            <CardHeader title="Call us" icon={PhoneCall} />
            <CardBody>
              <a href={`tel:${BRAND.phone}`} className="font-semibold underline">
                {BRAND.phone}
              </a>
              <p className="text-xs text-gray-500 mt-1">9:00–20:00 IST, Mon–Sun</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Email" icon={Mail} />
            <CardBody>
              <a href={`mailto:${BRAND.email}`} className="font-semibold underline">
                {BRAND.email}
              </a>
              <p className="text-xs text-gray-500 mt-1">Share your date, venue, and audience size.</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Visit" icon={MapPin} />
            <CardBody>
              {BRAND.address}
            </CardBody>
          </Card>
        </div>
        <div className="flex items-center gap-3 mt-6">
          <a className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-black/5" href={BRAND.socials.instagram} target="_blank" rel="noreferrer">
            <Instagram className="w-4 h-4" /> Instagram
          </a>
          <a className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-black/5" href={BRAND.socials.facebook} target="_blank" rel="noreferrer">
            <Facebook className="w-4 h-4" /> Facebook
          </a>
          <a className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-black/5" href={BRAND.socials.twitter} target="_blank" rel="noreferrer">
            <Twitter className="w-4 h-4" /> X (Twitter)
          </a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-10 border-t border-gray-200 bg-white/70">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div className="text-sm text-gray-600">
            Built with ❤ in {BRAND.city}
          </div>
        </div>
      </footer>

      <Toasts />
    </div>
  );
}


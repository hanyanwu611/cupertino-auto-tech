import {
  Phone,
  MapPin,
  Clock,
  Star,
  Wrench,
  Shield,
  Gauge,
  ClipboardCheck,
  Thermometer,
  Settings2,
  Zap,
  CircleDot,
  ChevronRight,
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import MobileNav from "@/components/mobile-nav";

const SERVICES = [
  { name: "Oil Change & Routine Maintenance", icon: Wrench, desc: "Keep your engine running smooth with regular maintenance and quality oil changes." },
  { name: "Brake Service & Inspection", icon: Shield, desc: "Complete brake inspection, pad replacement, rotor resurfacing, and fluid service." },
  { name: "Engine Diagnostics & Check-Engine Light", icon: Gauge, desc: "Advanced diagnostics to pinpoint issues fast — no guesswork, no unnecessary repairs." },
  { name: "Pre-Purchase Inspections", icon: ClipboardCheck, desc: "Buying a used car? We'll tell you exactly what you're getting into before you sign." },
  { name: "Cooling System & Radiator", icon: Thermometer, desc: "Coolant flushes, radiator repair, thermostat replacement, and leak diagnosis." },
  { name: "Suspension & Steering", icon: Settings2, desc: "Shocks, struts, tie rods, and alignment — ride smooth and handle sharp." },
  { name: "Battery & Electrical", icon: Zap, desc: "Battery testing and replacement, alternator service, and electrical troubleshooting." },
  { name: "Tire Service & Rotation", icon: CircleDot, desc: "Tire mounting, balancing, rotation, and flat repair to keep you safe on the road." },
];

const REVIEWS = [
  {
    name: "Long-Time Customer",
    stars: 5,
    text: "I've been bringing my cars to this shop for over 15 years. Steve is the only person I trust when it comes to car advice — he even helped me find and buy my very first car. That's the kind of relationship you build here.",
  },
  {
    name: "Honda Civic Owner",
    stars: 5,
    text: "Got my Civic serviced here and saved more than $400 compared to what the dealership quoted me for the exact same work. Same quality, fraction of the price. I'm never going back to the dealer.",
  },
  {
    name: "Warranty Customer",
    stars: 5,
    text: "When my engine replacement ran into problems, Steve stood behind his work 100%. He redid the entire job under warranty — no pushback, no excuses. That kind of integrity is rare.",
  },
  {
    name: "First-Time Visitor",
    stars: 5,
    text: "I don't know the first thing about cars, and Steve never made me feel dumb for it. He explains everything in plain English and makes sure you understand what's going on before any work starts.",
  },
];

const HOURS = [
  { day: "Monday", hours: "8:00 AM – 5:30 PM" },
  { day: "Tuesday", hours: "8:00 AM – 5:30 PM" },
  { day: "Wednesday", hours: "8:00 AM – 5:30 PM" },
  { day: "Thursday", hours: "8:00 AM – 5:30 PM" },
  { day: "Friday", hours: "8:00 AM – 5:30 PM" },
  { day: "Saturday", hours: "9:00 AM – 4:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Cupertino Auto Tech",
    url: "https://cupertino-auto-tech.vercel.app",
    telephone: "+1-408-777-8579",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10073 Imperial Ave",
      addressLocality: "Cupertino",
      addressRegion: "CA",
      postalCode: "95014",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.323,
      longitude: -122.0322,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "54",
    },
    priceRange: "$$",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-cream-dark">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="font-serif text-xl font-semibold text-navy tracking-tight">
            Cupertino Auto Tech
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-navy/70">
            <a href="#services" className="hover:text-navy transition-colors">Services</a>
            <a href="#about" className="hover:text-navy transition-colors">About</a>
            <a href="#reviews" className="hover:text-navy transition-colors">Reviews</a>
            <a href="#hours" className="hover:text-navy transition-colors">Hours</a>
            <a href="#contact" className="hover:text-navy transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="tel:+14087778579"
              className="hidden sm:inline-flex items-center gap-2 bg-navy text-cream px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              (408) 777-8579
            </a>
            <a
              href="tel:+14087778579"
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-navy text-cream rounded-lg"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <MobileNav />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-navy text-cream relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(184,134,11,0.08),transparent_60%)]" />
          <div className="max-w-6xl mx-auto px-4 py-20 md:py-32 relative">
            <div className="max-w-2xl">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-4">
                Cupertino&apos;s Trusted Auto Repair
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
                Honest work.{" "}
                <span className="text-gold">Fair prices.</span>{" "}
                Customers for life.
              </h1>
              <p className="text-cream/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Family-owned auto repair with a 4.8-star reputation built on trust,
                not upselling. Where 20-year customers send their kids to get their first car checked out.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+14087778579"
                  className="inline-flex items-center justify-center gap-2 bg-gold text-white px-6 py-3.5 rounded-lg font-semibold text-lg hover:bg-gold-light transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  (408) 777-8579
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-cream/30 text-cream px-6 py-3.5 rounded-lg font-semibold hover:bg-cream/10 transition-colors"
                >
                  Get a Quote
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="bg-cream-dark border-b border-cream-dark">
          <div className="max-w-6xl mx-auto px-4 py-5">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-navy/70">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="font-medium text-navy">4.8★</span> on Google (54 reviews)
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-navy/50" />
                10073 Imperial Ave, Cupertino
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-navy/50" />
                Mon–Fri 8am–5:30pm · Sat 9am–4pm
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-2">What We Do</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">
                Full-Service Auto Repair
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICES.map((service) => (
                <div
                  key={service.name}
                  className="bg-white rounded-xl p-6 border border-cream-dark hover:border-navy/20 hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center mb-4 group-hover:bg-navy/10 transition-colors">
                    <service.icon className="w-5 h-5 text-navy" />
                  </div>
                  <h3 className="font-serif font-semibold text-navy mb-2 text-base">{service.name}</h3>
                  <p className="text-sm text-navy/60 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 bg-white py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-2">Why Cupertino Trusts Us</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-8">
                Built on decades of doing right by our customers
              </h2>
              <div className="space-y-5 text-navy/75 text-lg leading-relaxed">
                <p>
                  Cupertino Auto Tech isn&apos;t the flashiest shop on the block — and that&apos;s by design.
                  We&apos;ve earned our reputation the old-fashioned way: by telling you what your car actually needs,
                  not what pads our bottom line.
                </p>
                <p>
                  Under Steve&apos;s leadership, we carry forward a tradition of transparency that&apos;s kept families
                  coming back for 15, even 20+ years. Some customers trust us so much they ask Steve for advice on
                  buying and selling cars — and we&apos;re happy to help, because that&apos;s what neighbors do.
                </p>
                <p>
                  We stand behind every job. If something isn&apos;t right, we make it right — period. No fine print,
                  no excuses. That&apos;s why our customers skip the dealership and come to us: same quality work,
                  fair pricing, and a team that remembers your name.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-navy">20+</p>
                  <p className="text-sm text-navy/60 mt-1">Years Serving Cupertino</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-navy">4.8★</p>
                  <p className="text-sm text-navy/60 mt-1">Google Rating</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl font-bold text-navy">100%</p>
                  <p className="text-sm text-navy/60 mt-1">Warranty Honored</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-20 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-2">Customer Reviews</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-3">
                Don&apos;t take our word for it
              </h2>
              <div className="flex items-center justify-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <span className="font-semibold text-navy">4.8</span>
                <span className="text-navy/60">out of 5 · 54 reviews on Google</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {REVIEWS.map((review, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-cream-dark"
                >
                  <StarRating count={review.stars} />
                  <p className="mt-4 text-navy/75 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <p className="mt-4 text-sm font-medium text-navy">— {review.name}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <a
                href="https://www.google.com/maps/search/Cupertino+Auto+Tech+10073+Imperial+Ave+Cupertino+CA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-navy font-medium hover:text-gold transition-colors"
              >
                Read all reviews on Google
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Hours & Location */}
        <section id="hours" className="scroll-mt-20 bg-white py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-2">Visit Us</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">
                Hours & Location
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="bg-cream rounded-xl p-6">
                  <h3 className="font-serif text-lg font-semibold text-navy mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gold" />
                    Business Hours
                  </h3>
                  <div className="space-y-2.5">
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="font-medium text-navy">{h.day}</span>
                        <span className={h.hours === "Closed" ? "text-red-500 font-medium" : "text-navy/70"}>
                          {h.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 bg-cream rounded-xl p-6">
                  <h3 className="font-serif text-lg font-semibold text-navy mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gold" />
                    Address
                  </h3>
                  <p className="text-navy/75">
                    10073 Imperial Ave<br />
                    Cupertino, CA 95014
                  </p>
                  <a
                    href="https://www.google.com/maps/search/10073+Imperial+Ave+Cupertino+CA+95014"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-navy font-medium text-sm mt-3 hover:text-gold transition-colors"
                  >
                    Get Directions
                    <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-cream-dark min-h-[320px]">
                <iframe
                  src="https://www.google.com/maps?q=10073+Imperial+Ave,+Cupertino,+CA+95014&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 320 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cupertino Auto Tech location"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-16 md:py-24">
          <div className="max-w-2xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-2">Get In Touch</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy">
                Request an Appointment
              </h2>
              <p className="text-navy/60 mt-3">
                Fill out the form below and we&apos;ll get back to you promptly.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-cream-dark shadow-sm">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-cream/80">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-lg font-semibold text-cream mb-3">Cupertino Auto Tech</h3>
              <p className="text-sm leading-relaxed">
                Honest auto repair in the heart of Cupertino.
                Serving the community with integrity since day one.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-cream text-sm mb-3">Contact</h4>
              <div className="space-y-2 text-sm">
                <a href="tel:+14087778579" className="flex items-center gap-2 hover:text-cream transition-colors">
                  <Phone className="w-4 h-4" />
                  (408) 777-8579
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>10073 Imperial Ave<br />Cupertino, CA 95014</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-cream text-sm mb-3">Hours</h4>
              <div className="space-y-1 text-sm">
                <p>Mon–Fri: 8:00 AM – 5:30 PM</p>
                <p>Saturday: 9:00 AM – 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
          <div className="border-t border-cream/10 mt-8 pt-6 text-center text-xs text-cream/50">
            © 2025 Cupertino Auto Tech. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile floating call button */}
      <div className="fixed bottom-4 right-4 md:hidden z-50">
        <a
          href="tel:+14087778579"
          className="flex items-center gap-2 bg-gold text-white pl-4 pr-5 py-3 rounded-full shadow-lg hover:bg-gold-light transition-colors font-medium"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
      </div>
    </>
  );
}

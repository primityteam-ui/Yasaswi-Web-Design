import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  PhoneCall,
  Search,
  Star,
  MessageSquare,
  MapPin,
  Zap,
  ShieldCheck,
  ExternalLink,
  Mail,
  Clock,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react';

const phone = '+1 309-989-0282';
const email = 'Primityteam@email.com';
const whatsapp = '+1 309-989-0282';

const projects = [
  {
    title: 'One Earth Legacy Platform',
    type: 'Full-stack web platform',
    tag: 'React + Node + MongoDB + Stripe',
    description:
      'Built a modern full-stack platform with public pages, payment flow, admin dashboard, authentication, leaderboard, globe visualization, and audit-style transparency pages.',
    features: ['Payment flow', 'Admin dashboard', 'Public profiles', 'Modern UI'],
    image: '🌎',
  },
  {
    title: 'Dallas Grill Demo',
    type: 'Restaurant landing page',
    tag: 'Menu + calls + catering',
    description:
      'A mobile-first restaurant page designed to help customers view menu items, call quickly, find directions, and request catering or party bookings.',
    features: ['Mobile menu', 'Call button', 'Google Maps section', 'Catering form'],
    image: '🍽️',
  },
  {
    title: 'Premier Immigration Law Demo',
    type: 'Attorney website demo',
    tag: 'Trust + leads + consults',
    description:
      'A professional law office website concept with service pages, consultation CTA, testimonials, FAQ, and trust-building layout.',
    features: ['Consultation CTA', 'Practice areas', 'Trust sections', 'Lead form'],
    image: '⚖️',
  },
  {
    title: 'Elite Auto Detail Demo',
    type: 'Car detailing website',
    tag: 'Bookings + packages',
    description:
      'A clean service website showing detailing packages, before/after proof, pricing, reviews, and booking/contact options.',
    features: ['Service packages', 'Before/after layout', 'Booking CTA', 'Reviews'],
    image: '🚗',
  },
  {
    title: 'North Texas Tax Pros Demo',
    type: 'Tax office website',
    tag: 'Local service leads',
    description:
      'A tax office website concept built to explain services clearly and convert visitors into calls, appointments, and document submissions.',
    features: ['Services page', 'Appointment CTA', 'FAQ', 'Contact form'],
    image: '📊',
  },
  {
    title: 'Modern Realtor Demo',
    type: 'Realtor landing page',
    tag: 'Listings + valuation leads',
    description:
      'A real estate landing page concept focused on buyer leads, seller valuation requests, neighborhood trust, and simple contact flow.',
    features: ['Home valuation CTA', 'Featured listings', 'Area focus', 'Lead capture'],
    image: '🏡',
  },
];

const services = [
  {
    icon: <Globe2 />,
    title: 'Business Website Refresh',
    description: 'Modern mobile design, clear services, trust sections, contact form, maps, and fast loading pages.',
  },
  {
    icon: <PhoneCall />,
    title: 'Mobile Landing Page',
    description: 'A focused page that helps customers call, book, order, or request a quote faster from their phone.',
  },
  {
    icon: <Search />,
    title: 'Google Business Improvement',
    description: 'Better business description, service keywords, review sections, photos, and local search-friendly website structure.',
  },
  {
    icon: <MessageSquare />,
    title: 'AI Content & Social Posts',
    description: 'Monthly Google posts, Instagram captions, service descriptions, review replies, and promotional content.',
  },
];

const pricing = [
  {
    name: 'Starter Landing Page',
    price: '$499+',
    description: 'Best for small businesses that need one clean page customers can use from mobile.',
    items: ['1-page mobile landing page', 'Call button and contact form', 'Google Maps section', 'Basic SEO setup', 'Delivered fast'],
  },
  {
    name: 'Business Website',
    price: '$999+',
    description: 'Best for businesses that need a complete professional website refresh.',
    items: ['Home page', 'Services or menu page', 'About/trust section', 'Reviews/testimonials section', 'Contact form and map'],
    featured: true,
  },
  {
    name: 'Growth Package',
    price: '$1,499+',
    description: 'Best for businesses that want website + lead flow + content support.',
    items: ['Full website setup', 'Lead/contact form', 'Google Business suggestions', '1 month content plan', 'Launch support'],
  },
];

function Header() {
  return (
    <header className="header">
      <a className="brand" href="#top">
        <span className="brand-mark">VW</span>
        <span>Yasaswi Priya Web Studio</span>
      </a>
      <nav>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact" className="nav-cta">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero section">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={16} /> Local business websites built fast</div>
        <h1>Beautiful business websites and mobile pages in 3 days.</h1>
        <p>
          I help local businesses look professional online with modern websites, mobile landing pages,
          contact forms, Google Maps, booking links, review sections, and clean customer flow.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#contact">Get a free website review <ArrowRight size={18} /></a>
          <a className="button secondary" href="#work">See portfolio</a>
        </div>
        <div className="proof-row">
          <span><CheckCircle2 size={17} /> Mobile-first design</span>
          <span><CheckCircle2 size={17} /> Contact forms</span>
          <span><CheckCircle2 size={17} /> Fast launch</span>
        </div>
      </div>
      <div className="hero-card">
        <div className="browser-bar">
          <span></span><span></span><span></span>
        </div>
        <div className="mock-site">
          <div className="mock-badge">Business Website Preview</div>
          <h3>Your business can look this clean online.</h3>
          <p>Services, reviews, map, phone button, booking form, and customer trust sections in one modern page.</p>
          <div className="mock-grid">
            <div><Star /> Reviews</div>
            <div><MapPin /> Maps</div>
            <div><PhoneCall /> Calls</div>
            <div><LayoutDashboard /> Services</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="section-heading">
        <p className="eyebrow-text">What I build</p>
        <h2>I don’t just make websites. I fix the parts that lose customers.</h2>
        <p>Most businesses already have something online. I improve the mobile experience, trust, calls, forms, and customer path.</p>
      </div>
      <div className="cards four">
        {services.map((service) => (
          <article className="card" key={service.title}>
            <div className="icon-wrap">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section alt">
      <div className="section-heading">
        <p className="eyebrow-text">Portfolio</p>
        <h2>Examples of websites and digital platforms I can build.</h2>
        <p>Use these as proof when speaking with businesses. Replace demo links later after you deploy each sample.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-visual">
              <span>{project.image}</span>
            </div>
            <div className="project-content">
              <div className="project-meta">{project.type}</div>
              <h3>{project.title}</h3>
              <span className="tag">{project.tag}</span>
              <p>{project.description}</p>
              <div className="feature-list">
                {project.features.map((feature) => <span key={feature}>{feature}</span>)}
              </div>
              <a href="#contact" className="text-link">Request similar website <ExternalLink size={15} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="section-heading">
        <p className="eyebrow-text">Pricing</p>
        <h2>Simple packages for local businesses.</h2>
        <p>Final pricing depends on pages, content, images, forms, and launch needs.</p>
      </div>
      <div className="pricing-grid">
        {pricing.map((plan) => (
          <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
            {plan.featured && <div className="popular">Most popular</div>}
            <h3>{plan.name}</h3>
            <div className="price">{plan.price}</div>
            <p>{plan.description}</p>
            <ul>
              {plan.items.map((item) => <li key={item}><CheckCircle2 size={17} /> {item}</li>)}
            </ul>
            <a className="button primary full" href="#contact">Ask about this package</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ['1', 'Free review', 'I look at the current website, Google page, mobile layout, and customer flow.'],
    ['2', 'Simple plan', 'I suggest what to improve: landing page, forms, reviews, photos, services, or booking flow.'],
    ['3', 'Fast build', 'I build the page or website and share it for review before final launch.'],
    ['4', 'Launch support', 'I help connect domain, hosting, contact form, and basic SEO details.'],
  ];
  return (
    <section className="section alt compact">
      <div className="section-heading">
        <p className="eyebrow-text">How it works</p>
        <h2>Clear process. No confusion.</h2>
      </div>
      <div className="steps">
        {steps.map(([num, title, text]) => (
          <div className="step" key={title}>
            <div className="step-num">{num}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-card">
        <div>
          <p className="eyebrow-text">Contact</p>
          <h2>Want me to review your business website?</h2>
          <p>
            Send your business name, current website link, and what you want customers to do: call, book, order, request quote, or contact you.
          </p>
          <div className="contact-list">
            <a href={`mailto:${email}`}><Mail size={18} /> {email}</a>
            <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}><PhoneCall size={18} /> {phone}</a>
            <a href={`https://wa.me/${whatsapp.replace(/[^\d]/g, '')}`}><MessageSquare size={18} /> WhatsApp message</a>
          </div>
        </div>
        <div className="pitch-box">
          <ShieldCheck size={28} />
          <h3>Message you can send to businesses</h3>
          <p>
            Hi, I’m a local web developer. I looked at your business online and noticed a few quick improvements that can help customers call, book, or order faster from mobile. I can build a clean mobile landing page with your services, photos, reviews, Google Maps, call button, and contact form. Starting at $499.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>Yasaswi Priya Web Studio</strong>
        <p>Modern websites and mobile landing pages for local businesses.</p>
      </div>
      <div className="footer-right">
        <span><Clock size={15} /> Fast delivery</span>
        <span><Zap size={15} /> AI-assisted builds</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Work />
      <Pricing />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}

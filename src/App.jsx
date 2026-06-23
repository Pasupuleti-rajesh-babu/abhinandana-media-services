import { Enquiry } from "./components/Enquiry";
import { Header } from "./components/Header";
import { Network } from "./components/Network";
import { WorkGallery } from "./components/WorkGallery";
import { ArrowDownIcon, ArrowRightIcon } from "./components/Icons";

const services = [
  {
    number: "01",
    title: "Print media",
    description: "Newspaper campaigns, flyers and brochures shaped for regional readership.",
  },
  {
    number: "02",
    title: "Outdoor",
    description: "Billboards, hoardings, flex banners and street promotions built for public attention.",
  },
  {
    number: "03",
    title: "Digital & social",
    description: "Creative direction, brand strategy and social campaigns that grow local visibility.",
  },
  {
    number: "04",
    title: "Public relations",
    description: "Media management and corporate communication for a clear, credible public voice.",
  },
];

function Hero() {
  return (
    <section className="hero" id="top">
      <img
        alt="A large blue and black billboard above a busy South Indian city road at dusk"
        className="hero-image"
        fetchPriority="high"
        src="/images/hero-billboard-brand.png"
      />
      <div className="hero-shade" />
      <Header />
      <div className="hero-content page-shell">
        <h1>
          Andhra Pradesh
          <br />
          &amp; Telangana,
          <br />
          seen.
        </h1>
        <div className="hero-lower">
          <p>Print, outdoor and digital campaigns built for regional reach.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#enquire">
              Start a campaign <ArrowRightIcon />
            </a>
            <a className="button button-outline-light" href="#work">
              View our work <ArrowDownIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true">
        <span>AP</span>
        <span>—</span>
        <span>TS</span>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="page-shell services-layout">
        <div className="services-heading">
          <p className="section-label">What we do</p>
          <h2>
            From front page
            <br />
            to skyline.
          </h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <a className="service-row" href="#enquire" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowRightIcon size={30} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="page-shell about-layout">
        <div className="about-copy">
          <p className="section-label">About the agency</p>
          <h2>
            Media planned locally.
            <br />
            Impact designed widely.
          </h2>
          <p>
            Abhinandana Media Services brings print, outdoor, digital and public-relations
            execution together for brands across Andhra Pradesh and Telangana.
          </p>
          <a className="text-link" href="#network">
            Explore our regional network <ArrowRightIcon />
          </a>
          <div className="brand-card">
            <img alt="Abhinandana Media Services official logo" src="/images/abhinandana-logo.jpg" />
            <p>Official blue, orange and green identity carried into the website system.</p>
          </div>
        </div>
        <figure className="about-image">
          <img
            alt="Outdoor media installation crew mounting a large city hoarding"
            loading="eager"
            src="/images/hoarding-installation-brand.png"
          />
          <figcaption>
            <span>Execution at city scale</span>
            <span>Outdoor / Regional</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="page-shell footer-grid">
        <div>
          <p className="footer-heading">Our centres</p>
          <p>Hyderabad / Visakhapatnam / Vijayawada / Rajahmundry / Kakinada / Tirupati / Nidadavolu</p>
        </div>
        <div>
          <p className="footer-heading">Hours</p>
          <p>Monday–Saturday<br />9:00 AM–8:00 PM</p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="footer-heading">Navigate</p>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#network">Network</a>
          <a href="#about">About</a>
        </nav>
        <div>
          <p className="footer-heading">Connect</p>
          <a
            href="https://in.linkedin.com/in/abhinandana-media-services-pvt-ltd-8b4632280"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn ↗
          </a>
          <a href="#enquire">Campaign enquiry</a>
        </div>
      </div>
      <a aria-label="Back to top" className="footer-wordmark" href="#top">
        <img alt="" aria-hidden="true" className="footer-mark" src="/images/abhinandana-mark.png" />
        <span>Abhinandana</span>
        <small>Media Services</small>
      </a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Services />
        <WorkGallery />
        <Network />
        <About />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}

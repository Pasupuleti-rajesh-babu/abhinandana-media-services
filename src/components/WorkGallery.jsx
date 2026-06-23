import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons";

const workItems = [
  {
    id: "outdoor",
    label: "Outdoor / Hoardings",
    title: "Regional visibility, built at street scale.",
    description: "High-attention hoardings and outdoor placements shaped for urban routes and local context.",
    image: "/images/hero-billboard-brand.png",
    imageAlt: "Blue and black outdoor billboard above a busy city road",
    index: "01",
  },
  {
    id: "print",
    label: "Newspaper / Print",
    title: "Print presence with physical weight.",
    description: "Newspaper advertising, flyers and brochures art-directed to hold attention on the page.",
    image: "/images/print-campaign-brand.png",
    imageAlt: "Orange and black advertisement proof inside a newspaper",
    index: "02",
  },
  {
    id: "digital",
    label: "Digital / Social",
    title: "One campaign language, every screen.",
    description: "Social content and digital creative systems designed for consistent regional visibility.",
    image: "/images/digital-campaign-brand.png",
    imageAlt: "Digital campaign planning desk with coordinated blue and black creative",
    index: "03",
  },
];

export function WorkGallery() {
  const [activeId, setActiveId] = useState(workItems[0].id);
  const activeItem = workItems.find((item) => item.id === activeId) ?? workItems[0];

  useEffect(() => {
    workItems.forEach((item) => {
      const image = new Image();
      image.src = item.image;
    });
  }, []);

  return (
    <section className="work-section" id="work">
      <div className="page-shell">
        <div className="work-heading">
          <p className="section-label">Selected work</p>
          <h2>
            Work that
            <br />
            occupies the city.
          </h2>
        </div>
        <div aria-label="Campaign categories" className="work-tabs" role="tablist">
          {workItems.map((item) => (
            <button
              aria-controls="campaign-panel"
              aria-selected={activeId === item.id}
              className={activeId === item.id ? "is-active" : ""}
              key={item.id}
              onClick={() => setActiveId(item.id)}
              role="tab"
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="work-feature" id="campaign-panel" role="tabpanel">
          <figure className="work-image" key={activeItem.id}>
            <img alt={activeItem.imageAlt} src={activeItem.image} />
          </figure>
          <div className="work-caption">
            <span>{activeItem.index} / Campaign format</span>
            <h3>{activeItem.title}</h3>
            <p>{activeItem.description}</p>
            <a href="#enquire">
              Plan this format <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

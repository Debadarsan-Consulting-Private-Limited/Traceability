import { useState } from "react";
import { FiAward, FiBookOpen, FiCheckCircle, FiChevronDown, FiMapPin, FiPackage, FiShield, FiSun, FiUsers } from "react-icons/fi";
import "../styles/ProductionOverview.css";

const PRODUCTS = {
  kotpad: {
    label: "Kotpad Handloom",
    shortLabel: "Kotpad",
    title: "Kotpad Handloom Fabric",
    subtitle: "A cotton handloom tradition associated with Kotpad, Koraput, Odisha.",
    summary: [
      ["Category", "Traditional handwoven textile"],
      ["Origin", "Kotpad, Koraput, Odisha"],
      ["Main material", "Cotton yarn"],
      ["Signature", "Natural vegetable dyeing and community motifs"],
      ["GI application", "No. 10"],
    ],
    intro: "Kotpad textiles are known for cotton yarn, earthy colours and traditional vegetable dyeing. Aal-root-based dye is widely associated with the craft. Dye materials and processes vary, so each producer's actual materials should be recorded separately.",
    sections: [
      {
        title: "Product identity",
        icon: FiPackage,
        items: [
          ["General name", "Kotpad Handloom Fabric"],
          ["Traditional names", "Kotpad Handloom; Kotpad Textile"],
          ["Product type", "Natural vegetable-dyed cotton textile"],
          ["Industry", "Textile and handloom"],
          ["Traditional uses", "Sarees, shawls, stoles, dupattas and dress material"],
        ],
      },
      {
        title: "Place and weaving community",
        icon: FiMapPin,
        items: [
          ["Country / state", "India / Odisha"],
          ["District", "Koraput"],
          ["Craft cluster", "Kotpad"],
          ["Community association", "Mirgan weavers are particularly associated with the tradition"],
          ["Geographic distinction", "The craft's traditional place and a producer's current unit address are separate facts"],
        ],
      },
      {
        title: "Materials and making",
        icon: FiSun,
        items: [
          ["Primary fibre", "Cotton"],
          ["Other fibre", "Tussar silk, where used"],
          ["Traditional dye sources", "Aal / madder-related root materials; Harada and other materials are also reported"],
          ["Colour range", "Red, maroon, brown and black tones"],
          ["Weaving", "Traditional shuttle weaving; pit looms and extra-weft motifs are described in craft references"],
        ],
      },
      {
        title: "Design and product forms",
        icon: FiAward,
        items: [
          ["Reported motifs", "Fish, crab, conch, duck, boat, axe, flower, hand fan and temple-inspired forms"],
          ["Design character", "Geometric and symbolic motifs with contrasting borders"],
          ["Saree", "Traditional handwoven cotton garment; designs and dimensions vary"],
          ["Shawl / stole", "Woven wraps and smaller textile accessories"],
          ["Other forms", "Dupatta, dress material and Tussar-silk textile variations"],
        ],
      },
      {
        title: "GI registration record",
        icon: FiShield,
        items: [
          ["Registered name", "Kotpad Handloom fabric"],
          ["Application / class", "No. 10 / Class 24"],
          ["Goods / area", "Handicraft / Odisha"],
          ["Certificate", "No. 5, dated 6 February 2005"],
          ["Applicant", "The Orissa State Handloom Weavers Co-operative Society Ltd. (BOYANIKA)"],
          ["Validity note", "IP India currently shows Registered and a validity date of 9 June 2024, with a renewal letter dated 22 December 2023. Confirm the latest renewal before relying on a current validity claim."],
        ],
      },
      {
        title: "Producer and verification details to record",
        icon: FiUsers,
        items: [
          ["Producer", "Artisan name and producer organisation, where applicable"],
          ["Location", "Production cluster, current unit address and GPS only with consent"],
          ["Authorised-user information", "Record status and number only when officially checked"],
          ["Evidence", "Relevant GI records, mark certificates, product images and production records"],
          ["Verification", "Unverified, documents received, verified or rejected; include verifier and date"],
        ],
      },
    ],
    note: "A traditional association, producer address or product photograph does not by itself establish that an individual item is GI-compliant. Aal / madder botanical naming and producer-specific dye claims should be checked before publication.",
    sources: [
      ["IP India GI record (application 10)", "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/10"],
      ["India Handloom Brand", "https://indiahandloombrand.gov.in/"],
      ["Odisha Handlooms, Textiles & Handicrafts", "https://textiles.odisha.gov.in/"],
    ],
  },
  berhampur: {
    label: "Berhampur Patta",
    shortLabel: "Berhampur Patta",
    title: "Berhampur Patta (Phoda Kumbha) Saree & Joda",
    subtitle: "A traditional silk handloom textile associated with Berhampur, Ganjam, Odisha.",
    summary: [
      ["Category", "Traditional silk handloom textile"],
      ["Origin", "Berhampur (Brahmapur), Ganjam, Odisha"],
      ["Main material", "Pure silk in warp and weft"],
      ["Signature", "Phoda Kumbha temple-spire border"],
      ["GI application", "No. 220"],
    ],
    intro: "Berhampur Patta, also known as Berhampuri Resham Patta, is especially recognised for its Phoda Kumbha border. Sarees and matching joda are central product forms; the Odisha Handlooms Department also lists dhoti, chadar and stoles.",
    sections: [
      {
        title: "Product identity",
        icon: FiPackage,
        items: [
          ["Registered product name", "BERHAMPUR PHODA KUMBHA SAREE & JODA"],
          ["Common names", "Berhampuri Patta; Berhampur Resham Patta"],
          ["Category", "Handlooms / traditional silk handloom textile"],
          ["Industry", "Textile and handloom"],
          ["Traditional use", "Ceremonial, wedding and auspicious occasions"],
        ],
      },
      {
        title: "Place and weaving heritage",
        icon: FiMapPin,
        items: [
          ["Country / state", "India / Odisha"],
          ["District", "Ganjam"],
          ["Town / craft cluster", "Berhampur (Brahmapur)"],
          ["Geographic area on GI record", "Odisha"],
          ["Producer location", "Record the current location of each producer or unit separately"],
          ["Historical account", "Traditional accounts associate the craft's development with Mohuri royal patronage; this is a heritage account, not a precise date for current practice"],
        ],
      },
      {
        title: "Materials and weaving",
        icon: FiSun,
        items: [
          ["Warp and weft", "Silk in both warp and weft"],
          ["Decorative material", "Zari may be used in borders or pallu, depending on the design"],
          ["Loom described in references", "Throw-shuttle pit loom"],
          ["Border technique", "A three-shuttle technique is described for forming the Phoda Kumbha border"],
          ["Weaver arrangement", "Two weavers may work together in the described border technique"],
          ["Dyeing", "Synthetic dyes are described in a technical craft account; record the actual dye and process for each batch"],
        ],
      },
      {
        title: "Design and product forms",
        icon: FiAward,
        items: [
          ["Signature motif", "Phoda Kumbha, a temple-spire or temple-shaped motif"],
          ["Other reported motifs", "Fish and tortoise motifs"],
          ["Border", "Prominent kumbha / temple pattern; Temple and Taj Mahal kumbha styles are described"],
          ["Pallu / anchal", "Long pallu; Salari anchal with extra-weft design is described"],
          ["Reversible feature", "The two fabric faces can appear alike; described as reversible"],
          ["Product forms", "Saree, matching joda, dhoti, chadar and stole"],
        ],
      },
      {
        title: "GI registration record",
        icon: FiShield,
        items: [
          ["Registered name", "BERHAMPUR PHODA KUMBHA SAREE & JODA"],
          ["Application / class", "No. 220 / Class 24"],
          ["Goods / area", "Handicraft / Odisha"],
          ["Certificate", "No. 178, dated 17 July 2012"],
          ["Applicant", "Directorate of Textiles & Handloom, Government of Odisha"],
          ["Validity shown by IP India", "12 September 2030"],
        ],
      },
      {
        title: "Producer and verification details to record",
        icon: FiUsers,
        items: [
          ["Producer", "Artisan name and organisation, such as a cooperative, society, SHG, FPO or company"],
          ["Location", "Production cluster, current unit address and GPS only with consent"],
          ["GI authorised user", "Yes, no, pending or unknown; record a number only after official verification"],
          ["Marks and documents", "Handloom Mark / Silk Mark details only where applicable; retain GI and authorised-user evidence"],
          ["Verification", "Unverified, documents received, verified or rejected; include verifier and last-verified date"],
        ],
      },
    ],
    note: "GI registration does not automatically certify every textile sold under a similar name. Verify the producer's authorised-user status and the individual product's origin and handloom evidence separately.",
    sources: [
      ["IP India GI record (application 220)", "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/220"],
      ["Odisha Handlooms, Textiles & Handicrafts: GI handlooms", "https://textiles.odisha.gov.in/"],
      ["UNESCO craft account", "https://www.unesco.org/sites/default/files/medias/fichiers/2022/11/382921eng.pdf"],
    ],
  },
};

function OverviewSection({ section }) {
  const Icon = section.icon;
  return (
    <section className="production-overview-section">
      <header className="production-overview-section-heading">
        <span className="production-overview-section-icon"><Icon aria-hidden="true" /></span>
        <h2>{section.title}</h2>
      </header>
      <dl className="production-overview-facts">
        {section.items.map(([label, value]) => (
          <div className="production-overview-fact" key={label}>
            <dt>{label}</dt><dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function ProductionOverview() {
  const [selectedKey, setSelectedKey] = useState("kotpad");
  const product = PRODUCTS[selectedKey];
  return (
    <div className="production-overview-page">
      <div className="production-overview-heading">
        <div>
          <span className="production-overview-eyebrow"><FiBookOpen aria-hidden="true" /> HANDLOOM KNOWLEDGE</span>
          <h1>Production Overview</h1>
          <p>Explore product identity, heritage, materials and GI reference information by handloom tradition.</p>
        </div>
      </div>

      <section className="production-overview-picker" aria-label="Choose a handloom product">
        <div>
          <span className="production-overview-picker-label">SELECT A HANDLOOM</span>
          <h2>Which production would you like to explore?</h2>
        </div>
        <div className="production-overview-select-wrap">
          <FiPackage className="production-overview-select-icon" aria-hidden="true" />
          <select className="production-overview-select" aria-label="Choose a handloom product"
            value={selectedKey} onChange={(event) => setSelectedKey(event.target.value)}>
            {Object.entries(PRODUCTS).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
          </select>
          <FiChevronDown className="production-overview-select-chevron" aria-hidden="true" />
        </div>
      </section>

      <article className={`production-overview-product production-overview-${selectedKey}`}>
        <header className="production-overview-product-heading">
          <div>
            <span className="production-overview-eyebrow">{product.shortLabel.toUpperCase()} · PRODUCT PROFILE</span>
            <h2>{product.title}</h2>
            <p>{product.subtitle}</p>
          </div>
          <span className="production-overview-gi-badge"><FiCheckCircle aria-hidden="true" /> GI reference</span>
        </header>

        <p className="production-overview-intro">{product.intro}</p>

        <div className="production-overview-summary" aria-label={`${product.shortLabel} summary`}>
          {product.summary.map(([label, value]) => (
            <div className="production-overview-summary-card" key={label}>
              <span>{label}</span><strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="production-overview-grid">
          {product.sections.map((section) => <OverviewSection key={section.title} section={section} />)}
        </div>

        <aside className="production-overview-note">
          <FiShield aria-hidden="true" />
          <p>{product.note}</p>
        </aside>

        <footer className="production-overview-sources">
          <div><strong>Reference sources</strong><span>Check official records before making legal or authenticity claims.</span></div>
          <nav aria-label={`${product.shortLabel} reference sources`}>
            {product.sources.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}<span aria-hidden="true"> ↗</span></a>)}
          </nav>
        </footer>
      </article>
    </div>
  );
}

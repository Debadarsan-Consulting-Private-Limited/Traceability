import { useEffect } from "react";
import { getStoredAuth } from "../api/traceabilityApi";

const OPTIONS = {
  organizationType: ["Individual", "SHG", "Cooperative", "Other"],
  silkType: ["Mulberry Silk", "Other", "Not Specified"],
  zariUsed: ["Yes", "No"],
  dyeType: ["Synthetic", "Natural", "Other"],
  productType: ["Saree", "Joda", "Dhoti", "Chadar", "Stole", "Other"],
  weavingArrangement: ["Two Weavers", "Single Weaver", "Other"],
  designPattern: ["Phoda Kumbha", "Temple Pattern", "Taj Mahal Kumbha", "Katuri Kumbha", "Striped Pattern", "Other"],
  kumbhaMotif: ["Temple", "Taj Mahal", "Katuri", "Other", "Not Applicable"],
  palluDesign: ["Salari Anchal", "Tie and Dye", "Traditional Stripes", "Other"],
  reversibleWeave: ["Yes", "No"],
  colorCombination: ["Red + White", "Red + Black", "Blue + White", "Green + Yellow", "Custom"],
  chemicalFreeStatus: ["Yes", "No"],
  exportAvailability: ["Yes", "No"],
  packagingType: ["Eco Packaging", "Cloth Wrap", "Paper Packaging", "Standard"],
  marketplaceVisibility: ["Public", "Private"],
};

const FIXED = {
  productName: "Berhampur Patta Textile",
  giProductName: "Berhampur Phoda Kumbha Saree & Joda",
  giApplicationNumber: "220",
  giCertificateNumber: "178",
  category: "Handicraft / Textile",
  state: "Odisha",
  district: "Ganjam",
  regionCluster: "Berhampur",
  giRegistrationDate: "17 July 2012",
  fabricType: "Pure Silk",
  warpMaterial: "Silk",
  weftMaterial: "Silk",
  loomType: "Throw Shuttle Pit Loom",
  weavingTechnique: "Traditional Silk Handloom",
  signatureDesign: "Phoda Kumbha",
  traditionalDyeType: "Synthetic Dyes (verify actual batch dye)",
  giApplicant: "Directorate of Textiles & Handloom, Government of Odisha",
};

const sections = [
  ["Production Unit Registration", []],
  ["Producer / Weaver Details", [
    ["Weaver Name", "weaverName", "text", true], ["Weaver ID", "weaverId", "fixed", true],
    ["Organization Type", "organizationType", "select", true], ["Organization Name", "organizationName", "text", false, "organizationType", "Other"],
    ["Contact Number", "contactNumber", "text", true], ["Address", "address", "textarea", true],
    ["Community Name", "communityName"], ["Weaving Experience (years)", "weavingExperience", "number"],
    ["Artisan Registration Number", "artisanRegistrationNumber"],
  ]],
  ["Silk & Raw Material Details", [
    ["Fabric Type", "fabricType", "fixed", true], ["Silk Type", "silkType", "select", true],
    ["Yarn Source", "yarnSource", "text", true], ["Warp Yarn Details", "warpYarnDetails", "text", true],
    ["Weft Yarn Details", "weftYarnDetails", "text", true], ["Yarn Supplier", "yarnSupplier"],
    ["Zari Used", "zariUsed", "select", true], ["Zari Type", "zariType", "text", false, "zariUsed", "Yes"],
    ["Dye Type", "dyeType", "select", true], ["Dyeing Method", "dyeingMethod", "textarea"],
    ["Chemical-Free Status", "chemicalFreeStatus", "select"], ["Material Procurement Date", "materialProcurementDate", "date"],
  ]],
  ["Weaving & Production Details", [
    ["Product Type", "name", "select", true], ["Custom Product Type", "customName", "text", false, "name", "Other"],
    ["Loom Type", "loomType", "text", true], ["Weaving Technique", "weavingTechnique", "text", true],
    ["Weaving Arrangement", "weavingArrangement", "select", true], ["Design Pattern", "designPattern", "select", true],
    ["Kumbha Motif", "kumbhaMotif", "select", true], ["Pallu Design", "palluDesign", "select", true],
    ["Reversible Weave", "reversibleWeave", "select", true], ["Zari Border Design", "zariBorderDesign"],
    ["Color Combination", "colorCombination", "select", true], ["Design / Fabric Details", "designFabricDetails", "textarea"],
    ["Production Date", "sowingDate", "date", true], ["Expected Completion Date", "expectedHarvest", "date", true],
    ["Time Taken Per Fabric", "timeTakenPerFabric"], ["Number of Weavers", "numberOfWeavers", "number", true],
  ]],
  ["Batch Identity & Verification", [
    ["Batch Number", "batchNumber", "fixed", true], ["QR Verification Code", "qrVerificationCode", "fixed", true],
    ["Production Unit ID", "productionUnitId", "fixed", true], ["Weaver ID", "weaverId", "fixed", true],
    ["GI Product Name", "giProductName", "fixed", true], ["Inspection Status", "inspectionStatus", "fixed", true],
    ["Verification Level", "verificationLevel", "fixed"], ["Silk Material Verification", "silkMaterialVerification"],
    ["Design Verification", "designVerification"], ["Weaving Process Verification", "weavingProcessVerification"],
    ["Quality Grade", "qualityGrade"], ["Authenticity Certificate", "authenticityCertificate"],
    ["GI Registration Evidence", "giRegistrationEvidence"], ["Inspection Date", "inspectionDate", "date"],
    ["Inspector Details", "inspectorDetails"],
  ]],
  ["Product & Marketplace Details", [
    ["Selling Price", "sellingPrice", "number"], ["Wholesale Price", "wholesalePrice", "number"],
    ["Available Stock", "availableStock", "number", true], ["Minimum Order Quantity", "minimumOrderQuantity", "number"],
    ["Export Availability", "exportAvailability", "select"], ["Packaging Type", "packagingType", "select"],
    ["Shipping Time", "shippingTime"], ["Marketplace Visibility", "marketplaceVisibility", "select", true],
    ["Product Dimensions", "productDimensions"], ["Product Weight", "productWeight"],
  ]],
];

function generatedId(prefix, now) { return `${prefix}-${now.toString(36).toUpperCase()}`; }

export const BERHAMPUR_PATTA_CONFIG = {
  value: "berhampur_patta",
  label: "Berhampur Patta Textile",
  badge: "Berhampur Patta GI",
  badgeClass: "berhampur-patta",
  themeClass: "production-theme-berhampur-patta",
  nameLabel: "Berhampur Patta Product Name",
  namePlaceholder: "e.g. Berhampur Phoda Kumbha Saree Batch",
  locationLabel: "Cluster / Weaver Location",
  locationPlaceholder: "e.g. Berhampur, Ganjam, Odisha",
  mode: "berhampur_patta",
  crop: "Berhampur Patta Product",
  crops: "Berhampur Patta Textile",
  variety: "Product / Design Details",
  varietyPlaceholder: "Describe the Berhampur Patta textile and design",
  startDateLabel: "Production Date *",
  expectedDateLabel: "Expected Completion Date *",
  startVerb: "Produced",
  itemTypeLabel: "Product Type",
  options: OPTIONS.productType,
  monitoring: ["Raw Material", "Production", "Product", "GI Verification"],
};

export function createBerhampurPattaInitialFields() {
  const now = Date.now();
  const user = getStoredAuth()?.user || {};
  const profileName = user.name || user.full_name || "";
  const profileLocation = user.profile_location || [user.village_area, user.district, user.state].filter(Boolean).join(", ");
  return {
    ...FIXED,
    weaverName: profileName || "Add producer name in profile",
    weaverId: user.weaver_id || (user.id ? `BP/WVR/${user.id}` : generatedId("BP/WVR", now)),
    contactNumber: user.phone || user.mobileNumber || user.mobile_number || user.mobile || "Add phone number in profile",
    organizationType: "", organizationName: "", address: profileLocation || "Add registered address in profile", communityName: "", weavingExperience: "", artisanRegistrationNumber: "",
    silkType: "", yarnSource: "", warpYarnDetails: "", weftYarnDetails: "", yarnSupplier: "", zariUsed: "", zariType: "",
    dyeType: "", dyeingMethod: "", chemicalFreeStatus: "", materialProcurementDate: "",
    weavingArrangement: "", designPattern: "", kumbhaMotif: "", palluDesign: "", reversibleWeave: "", zariBorderDesign: "",
    colorCombination: "", designFabricDetails: "", timeTakenPerFabric: "", numberOfWeavers: "",
    batchNumber: generatedId("BP/BATCH", now), qrVerificationCode: generatedId("BP-QR", now), productionUnitId: "",
    inspectionStatus: "Pending", verificationLevel: "Artisan-declared", silkMaterialVerification: "", designVerification: "",
    weavingProcessVerification: "", qualityGrade: "", authenticityCertificate: "", giRegistrationEvidence: "", inspectionDate: "", inspectorDetails: "",
    sellingPrice: "", wholesalePrice: "", availableStock: "", minimumOrderQuantity: "", exportAvailability: "", packagingType: "",
    shippingTime: "", marketplaceVisibility: "", productDimensions: "", productWeight: "",
  };
}

export function buildBerhampurPattaDetails(form) {
  const result = {};
  for (const [, fields] of sections) for (const [label, key] of fields) result[label] = form[key] ?? "";
  return {
    "Product Name": form.productName || FIXED.productName,
    "GI Product Name": FIXED.giProductName,
    "GI Application Number": FIXED.giApplicationNumber,
    "GI Certificate Number": FIXED.giCertificateNumber,
    Category: FIXED.category,
    State: FIXED.state,
    District: FIXED.district,
    "Region / Cluster": form.regionCluster || FIXED.regionCluster,
    "GI Registration Date": FIXED.giRegistrationDate,
    "Warp Material": FIXED.warpMaterial,
    "Weft Material": FIXED.weftMaterial,
    "Signature Design": FIXED.signatureDesign,
    "Traditional Dye Type": FIXED.traditionalDyeType,
    "GI Applicant": FIXED.giApplicant,
    ...result,
    "Product Type": form.name === "Other" ? form.customName : form.name,
    "Production Date": form.sowingDate,
    "Expected Completion Date": form.expectedHarvest,
  };
}

function Field({ form, setForm, definition }) {
  const [label, key, type = "text", required = false, dependsOn, dependsValue] = definition;
  if (dependsOn && form[dependsOn] !== dependsValue) return null;
  const fixed = type === "fixed";
  const inputType = type === "date" || type === "number" ? type : "text";
  const common = { className: "input", value: form[key] ?? "", disabled: fixed, readOnly: fixed, "aria-readonly": fixed || undefined,
    onChange: (event) => setForm((current) => ({ ...current, [key]: event.target.value })) };
  const optionKey = key === "name" ? "productType" : key;
  return <div className="field-wrap">
    <label className="field-label">{label}{required ? " *" : fixed ? " (Auto)" : ""}</label>
    {type === "select" ? <select {...common}><option value="">Select...</option>{OPTIONS[optionKey]?.map((option) => <option key={option}>{option}</option>)}</select>
      : type === "textarea" ? <textarea {...common} />
        : <input {...common} type={inputType} />}
  </div>;
}

export default function BerhampurPattaProductionFields({ form, setForm, activeSection, productName, location, productionUnitId }) {
  useEffect(() => {
    const user = getStoredAuth()?.user || {};
    setForm((current) => ({ ...current,
      weaverName: current.weaverName || user.name || user.full_name || "",
      contactNumber: current.contactNumber || user.phone || user.mobileNumber || user.mobile_number || user.mobile || "",
      productionUnitId,
      productName,
      regionCluster: location,
    }));
  }, [location, productName, productionUnitId, setForm]);
  const [title, fields] = sections[activeSection] || sections[0];
  return <div className="kotpad-production-fields production-fields">
    <div className="form-section-label kotpad-section-label">{title}</div>
    {activeSection === 0 ? <>
      <Field form={{ ...form, productionCategory: BERHAMPUR_PATTA_CONFIG.label }} setForm={setForm} definition={["Production Category", "productionCategory", "fixed", true]} />
      <Field form={{ ...form, productName }} setForm={setForm} definition={["Product Name", "productName", "fixed", true]} />
      <Field form={{ ...form, regionCluster: location }} setForm={setForm} definition={["Cluster / Weaver Location", "regionCluster", "fixed", true]} />
      <Field form={{ ...form, productionUnitId }} setForm={setForm} definition={["Production Unit ID", "productionUnitId", "fixed", true]} />
    </> : fields.map((definition) => <Field key={definition[1]} form={form} setForm={setForm} definition={definition} />)}
  </div>;
}

export const BERHAMPUR_PATTA_SECTIONS = sections.map(([name]) => name);

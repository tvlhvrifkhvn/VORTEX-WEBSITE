import type { Service } from "./types";

/* Confirmed in intake (2026-11-14). Summaries (S2) and includes (S4) written by Claude from the confirmed service list. */
export const services: Service[] = [
  { id: "mls-listings", tier: "core", file: "01", index: "01.1", title: "MLS listing management", short: "Entered, checked and posted for you.", summary: "New listings entered, photos uploaded and status changes posted, checked against your listing checklist.", includes: ["New listing entry from your intake sheet", "Photo uploads and listing descriptions", "Price and status changes posted", "Listing checked against your checklist before it goes live"], featured: true },
  { id: "transaction-coordination", tier: "core", file: "01", index: "01.2", title: "Transaction coordination", short: "Contract to close, every date tracked.", summary: "Contract-to-close deadlines tracked, documents chased and every party kept on schedule.", includes: ["Contract-to-close timeline built for each file", "Inspection, appraisal and closing deadlines tracked", "Documents requested, collected and filed", "Updates to lenders, title and the other agent"], featured: true },
  { id: "crm-management", tier: "core", file: "01", index: "01.3", title: "CRM management", short: "Leads tagged, pipeline kept current.", summary: "Contacts cleaned, leads tagged and pipelines kept current in the CRM you already use.", includes: ["Contact cleanup and de-duplication", "Leads tagged by source and stage", "Pipeline stages kept current", "Follow-up tasks scheduled"] },
  { id: "lead-follow-up", tier: "core", file: "01", index: "01.4", title: "Lead follow-up & cold calling", summary: "Calls, texts and emails to your lead list, every touch logged in your CRM.", includes: ["Calls and texts to new and old leads", "Email follow-up sequences", "Every touch logged in your CRM", "Hot leads flagged for you"] },
  { id: "social-media", tier: "core", file: "01", index: "01.5", title: "Social media management", short: "Listing posts drafted and scheduled.", summary: "Listing posts and market updates drafted, scheduled and published to your accounts.", includes: ["Just-listed and just-sold posts", "Market update posts", "Scheduling across your accounts", "Captions written in your voice"] },
  { id: "fix-and-flip", tier: "core", file: "01", index: "01.6", title: "Fix-and-flip support", summary: "Deal analysis prep, contractor scheduling and budget tracking for investor projects.", includes: ["Comps and numbers gathered for deal review", "Contractor and vendor scheduling", "Budget and draw tracking", "Project timeline updates"] },
  { id: "web-development", tier: "addon", file: "01", index: "01.7", title: "Web development", summary: "Agent websites and landing pages built and kept up to date.", includes: ["Agent website or landing page build", "Listing and lead-capture pages", "Content and listing updates", "Basic speed and mobile checks"] },
  { id: "seo", tier: "addon", file: "01", index: "01.8", title: "SEO", summary: "Local search basics for your site and listings: pages, profiles and content.", includes: ["Google Business Profile upkeep", "Local pages for your service areas", "On-page basics: titles, descriptions, headings", "Blog and listing content"] },
  { id: "meta-ads", tier: "addon", file: "01", index: "01.9", title: "Meta ads", summary: "Facebook and Instagram ad campaigns set up and monitored for listings and leads.", includes: ["Campaign setup in Meta Ads Manager", "Listing and lead ads", "Audience setup for your market", "Weekly results summary"] },
  { id: "lead-generation", tier: "addon", file: "01", index: "01.10", title: "Lead generation", summary: "Targeted lead lists built and qualified for your market, on request.", includes: ["Lead lists built for your target market", "Contact data checked before hand-off", "Leads loaded into your CRM", "Scoped on request"], onRequest: true },
  { id: "xactimate-estimates", tier: "core", file: "02", index: "02.1", title: "Xactimate estimates", short: "Line items built from your photos.", summary: "Line-item estimates written in Xactimate from your photos, measurements and scope.", includes: ["Line-item estimates built in Xactimate", "Built from your photos, measurements and notes", "Matched to the carrier’s scope format", "Ready for your review before you submit"], featured: true },
  { id: "supplement-packages", tier: "core", file: "02", index: "02.2", title: "Supplement packages", short: "Missing items documented per claim.", summary: "Missing and under-scoped items documented with photos, codes and notes for each claim.", includes: ["Missing and under-scoped items identified", "Each item backed by photos and notes", "Code and manufacturer references where they apply", "One package per claim, ready to send"], featured: true },
  { id: "photo-documentation", tier: "core", file: "02", index: "02.3", title: "Photo & documentation review", short: "Photos matched to the line items.", summary: "Job photos sorted, labelled and matched to the line items they support.", includes: ["Photos sorted by elevation and area", "Labels matched to line items", "Missing-photo list sent back to you", "Photo index for the claim file"] },
  { id: "claim-tracking", tier: "core", file: "02", index: "02.4", title: "Claim status tracking", short: "Every open claim tracked to response.", summary: "Every open claim tracked from submission to response, with next steps listed.", includes: ["Status of every open claim in one sheet", "Submission and response dates logged", "Next step listed for each claim", "Weekly summary of open claims"] },
];

export const servicesFor = (file: Service["file"]) => services.filter((s) => s.file === file);
/** Core services sell on their own; add-ons are only for existing File 01 clients. */
export const coreServices = services.filter((s) => s.tier === "core");
export const addonServices = services.filter((s) => s.tier === "addon");
export const coreFor = (file: Service["file"]) => coreServices.filter((s) => s.file === file);
export const addonsFor = (file: Service["file"]) => addonServices.filter((s) => s.file === file);


export const includesLabel = "Includes";

/* /services page (revision 2026-11-18): the services bento moved here from home. */
export const servicesPage = {
  meta: {
    title: "All Services",
    description: "Every VortexOne job in one place: core real estate VA and insurance supplementing services, plus add-ons for File 01 clients.",
    path: "/services/",
  },
  crumb: "All services",
  label: "All services",
  /* One centred line, sized to the content width (PageHeader fit; "Everything on the desk." = 9.56em). */
  lines: ["Everything on the desk."],
  lead: "Core jobs across two files, plus add-ons for File 01 clients. Each links to its full scope.",
};

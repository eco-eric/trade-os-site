/**
 * The Trade OS apps, as shown on /apps, /apps/$slug and /how-it-connects.
 *
 * Every screen uses the demo company "Big Tex HVAC" and its demo job
 * "Whitaker · 1963 ranch". Screens marked `photo` are real screenshots from
 * the app's demo account; screens marked `mock` are drawn in HTML by
 * MockScreen until a demo account exists for that app.
 */

export type MockKind =
  | "crm-jobs"
  | "crm-record"
  | "bach-chat"
  | "bach-connect"
  | "ottopay-invoice"
  | "ottopay-books"
  | "messaging-chat"
  | "messaging-call"
  | "email-thread"
  | "phone-techhelp"
  | "phone-home"
  | "workedge-library";

export type AppScreen =
  | { kind: "photo"; src: string; width: number; height: number; caption: string }
  | { kind: "mock"; mock: MockKind; caption: string };

export type TradeApp = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  intro: string[];
  does: { title: string; text: string }[];
  connects: { slug: string; text: string }[];
  screens: AppScreen[];
};

export const APPS: TradeApp[] = [
  {
    slug: "crm",
    name: "Trade OS CRM",
    short: "Customers, jobs, and estimates in one place. The home base every other app connects to.",
    tagline: "The Home Base",
    intro: [
      "Every customer, address, job, estimate, install, and maintenance agreement lives in one record. Every other app reads from it and writes back to it.",
      "A lead from your website, a phone call, or an email lands here first. From that moment on, the job carries its whole history with it.",
    ],
    does: [
      { title: "Customers & properties", text: "One record per customer, with every address, system, serial number, and warranty attached." },
      { title: "Jobs & pipeline", text: "Leads, estimates, sold jobs, installs, and service, on one board you can sort by stage." },
      { title: "Estimates", text: "Build estimates from your own pricing, equipment, and labor rates, then send them from the job." },
      { title: "Calendar & dispatch", text: "Schedule installs and service calls, and see your crews on a map." },
      { title: "Where leads come from", text: "Each lead keeps its source, so you can see which pages and campaigns bring paying work." },
    ],
    connects: [
      { slug: "bach", text: "Bach reads and updates the CRM when you talk to it." },
      { slug: "rhoeflow", text: "Load calcs start from the job's address and save back to the job." },
      { slug: "workedge-pro", text: "Photos, equipment, and field notes attach to the same job." },
      { slug: "ottopay", text: "Sold estimates turn into invoices without retyping." },
      { slug: "email", text: "Emails to and from the customer show on their record." },
    ],
    screens: [
      { kind: "mock", mock: "crm-jobs", caption: "The jobs board, sorted by stage." },
      { kind: "mock", mock: "crm-record", caption: "One customer record, with every app's activity on the job." },
    ],
  },
  {
    slug: "bach",
    name: "Bach, The AI Assistant",
    short: "Talk to it and it runs the other apps for you, from setting up connections to building estimates.",
    tagline: "Run The Company By Talking",
    intro: [
      "Bach is the assistant inside Trade OS. You talk to it from the truck or the job site, and it does the work in the other apps: looks up the job, starts the load calc, drafts the estimate, sends the follow-up.",
      "It asks before it sends anything to a customer or changes anything that matters, and every action it takes is logged.",
    ],
    does: [
      { title: "Answers about your jobs", text: "Ask about any customer, job, or install in plain English and get the answer from your own records." },
      { title: "Works across the apps", text: "Starts load calcs, builds estimates, creates invoices, and posts to your crew chat." },
      { title: "Sets up connections by talking", text: "Tell it which app to connect and it walks the setup with you. No copying keys around." },
      { title: "English & Spanish", text: "Your techs can ask it questions in either language." },
      { title: "Asks first", text: "Anything that goes to a customer or changes money waits for your yes." },
    ],
    connects: [
      { slug: "crm", text: "Reads and updates customers, jobs, and estimates." },
      { slug: "rhoeflow", text: "Starts and checks load calculations." },
      { slug: "workedge-pro", text: "Pulls equipment, photos, and manuals for a job." },
      { slug: "ottopay", text: "Drafts invoices and checks what's been paid." },
      { slug: "messaging", text: "Answers your techs' questions in the team chat." },
    ],
    screens: [
      { kind: "mock", mock: "bach-chat", caption: "Asking Bach to move a job forward." },
      { kind: "mock", mock: "bach-connect", caption: "Connecting an app by talking to Bach." },
    ],
  },
  {
    slug: "workedge-pro",
    name: "WorkEdge Pro",
    short: "Field jobs and equipment, with a shared library of manuals and submittals so nobody uploads the same file twice.",
    tagline: "The Field Record",
    intro: [
      "WorkEdge Pro is where your crews document the work: photos, videos, notes, and materials, organized by job and property.",
      "Its equipment library keeps manuals and submittals in one place, so a model's documents are uploaded once and every job with that model can use them.",
    ],
    does: [
      { title: "Photos, videos & notes", text: "Crews capture the job from their phones, and it's sorted by job, property, and date." },
      { title: "Equipment library", text: "Manuals and submittals stored once per model and linked to every job that uses it." },
      { title: "Materials", text: "Material lists and purchase requests tied to the job." },
      { title: "Reports", text: "Turn a job's photos and notes into a report you can share." },
      { title: "Team activity", text: "See what your crews uploaded and when." },
    ],
    connects: [
      { slug: "crm", text: "Jobs and properties come from the CRM." },
      { slug: "phone", text: "The tech app pulls equipment and manuals from WorkEdge." },
      { slug: "bach", text: "Bach can find any photo, note, or manual on a job." },
    ],
    screens: [
      { kind: "photo", src: "/apps/workedge-dashboard.webp", width: 1195, height: 940, caption: "The WorkEdge Pro dashboard." },
      { kind: "photo", src: "/apps/workedge-activity.webp", width: 1744, height: 937, caption: "Team activity across jobs." },
      { kind: "mock", mock: "workedge-library", caption: "The equipment library, one set of documents per model." },
    ],
  },
  {
    slug: "ottopay",
    name: "OttoPay",
    short: "Invoices, payments, and the company's books.",
    tagline: "Get Paid, Keep The Books",
    intro: [
      "OttoPay sends the invoice, takes the payment, and records it in your books. A sold estimate in the CRM becomes an invoice without anyone retyping it.",
      "Payments, expenses, and reports live in the same place, so you can see where the money stands at any time.",
    ],
    does: [
      { title: "Invoices", text: "Built from the sold estimate, with your catalog, templates, and terms." },
      { title: "Online payments", text: "Customers pay from a link in the invoice." },
      { title: "Deposits & progress billing", text: "Bill a deposit at signing and the balance at completion." },
      { title: "Books", text: "Payments and expenses recorded as they happen." },
      { title: "Reports", text: "What's been invoiced, what's paid, and what's still out." },
    ],
    connects: [
      { slug: "crm", text: "Sold estimates become invoices; payments show on the job." },
      { slug: "bach", text: "Bach can draft an invoice or tell you who still owes." },
      { slug: "email", text: "Invoice emails are tracked on the customer's record." },
    ],
    screens: [
      { kind: "mock", mock: "ottopay-invoice", caption: "An invoice built from the sold estimate." },
      { kind: "mock", mock: "ottopay-books", caption: "Where the money stands this month." },
    ],
  },
  {
    slug: "rhoeflow",
    name: "RhoeFlow",
    short: "Load calculations, duct design, and homeowner reports.",
    tagline: "Size It Right",
    intro: [
      "RhoeFlow runs the heating and cooling load for the house, based on Manual J® methods, and walks you through it one question at a time.",
      "From the load it lays out the duct design and produces two reports: a plain-language one for the homeowner and a technical one for your files.",
    ],
    does: [
      { title: "Load calculations", text: "Room by room, from house facts, photos, and your answers on site." },
      { title: "Duct design", text: "Airflow split by room, with a layout you can adjust and a schedule for the crew." },
      { title: "Homeowner report", text: "Explains what the house needs and why, in plain words." },
      { title: "Technical report", text: "The design loads, sanity figures, and every input with its source." },
      { title: "Templates", text: "Start from a template for the home's era and construction." },
    ],
    connects: [
      { slug: "crm", text: "Starts from the job's address; the results save to the job." },
      { slug: "workedge-pro", text: "Uses the job's photos to suggest answers." },
      { slug: "bach", text: "Bach can start a load calc and tell you where it stands." },
    ],
    screens: [
      { kind: "photo", src: "/apps/rhoeflow-job-overview.webp", width: 1440, height: 900, caption: "A load calc in progress on the demo job." },
      { kind: "photo", src: "/apps/rhoeflow-duct-tree.webp", width: 1440, height: 900, caption: "The duct layout for the same job." },
      { kind: "photo", src: "/apps/rhoeflow-technical-report.webp", width: 1440, height: 900, caption: "The technical report: design loads and sanity figures." },
    ],
  },
  {
    slug: "messaging",
    name: "Trade OS Messaging",
    short: "Team chat with English and Spanish translation, plus business calls and texts logged to the CRM.",
    tagline: "The Whole Crew, One Chat",
    intro: [
      "Team chat built into Trade OS: crew groups, direct messages, photos and files, on the phone and the desktop.",
      "Messages translate between English and Spanish, and a chat can link straight to the job it's about. Business calling and texting is available as an add-on, with calls and texts logged to the customer's record.",
    ],
    does: [
      { title: "Crew groups & direct messages", text: "A channel per crew or job, plus one-on-one chats." },
      { title: "English ↔ Spanish", text: "Each message shows in the reader's language." },
      { title: "Job links", text: "Share a job from the CRM or WorkEdge right in the chat." },
      { title: "Calls & texts (add-on)", text: "Business numbers for the office and sales, with caller info from the CRM." },
      { title: "Logged to the CRM", text: "Calls and texts with customers are saved to their record, visible to admins." },
    ],
    connects: [
      { slug: "crm", text: "Caller info comes from the CRM; calls and texts log back to it." },
      { slug: "bach", text: "Techs can ask Bach questions right in the chat." },
      { slug: "phone", text: "The same chat, on the phone app." },
    ],
    screens: [
      { kind: "mock", mock: "messaging-chat", caption: "An install crew's chat, translated for each reader." },
      { kind: "mock", mock: "messaging-call", caption: "An incoming call with the customer's record attached." },
    ],
  },
  {
    slug: "email",
    name: "Trade OS Email",
    short: "Gmail inside Trade OS, so important emails are sent and tracked from the CRM.",
    tagline: "Email On The Job",
    intro: [
      "Connect your Gmail and send customer emails from inside Trade OS. Each email saves to the customer's record, so the whole conversation stays with the job.",
      "Mark the important ones to track, and admins control who can see company mail like financial notices.",
    ],
    does: [
      { title: "Works with Gmail", text: "Your existing address and inbox, connected to Trade OS." },
      { title: "Saved to the job", text: "Emails to and from a customer show on their record." },
      { title: "Tracked sends", text: "See when an important email, like an estimate, has been opened." },
      { title: "Templates", text: "Reusable emails for estimates, scheduling, and follow-up." },
      { title: "Privacy controls", text: "Admins decide which mailboxes and messages each person can see." },
    ],
    connects: [
      { slug: "crm", text: "Every email lands on the customer's record." },
      { slug: "ottopay", text: "Invoice emails are tracked alongside the payment." },
      { slug: "bach", text: "Bach can draft a follow-up for you to review." },
    ],
    screens: [
      { kind: "mock", mock: "email-thread", caption: "An estimate email on the customer's record, opened twice." },
    ],
  },
  {
    slug: "phone",
    name: "Trade OS Phone App",
    short: "The office tools on an iPhone, plus a tech app that pulls up the job's equipment and saves troubleshooting to the job.",
    tagline: "In The Truck",
    intro: [
      "The Trade OS phone app puts jobs, chat, and Bach in your pocket. It's coming to iPhone first.",
      "Tech help is built in: it asks which job you're at, pulls up the equipment on that job with its manuals, and saves your troubleshooting back to the job for the next tech.",
    ],
    does: [
      { title: "Jobs & schedule", text: "Today's jobs, addresses, and notes." },
      { title: "Tech help", text: "Find the job by address or name, pick the equipment, and troubleshoot with its manuals." },
      { title: "Add equipment", text: "Snap the data plate and add the unit to the job." },
      { title: "Crew chat", text: "The same Trade OS Messaging chat, on the go." },
      { title: "Talk to Bach", text: "Ask about any job while you drive." },
    ],
    connects: [
      { slug: "workedge-pro", text: "Equipment, manuals, and photos come from WorkEdge." },
      { slug: "crm", text: "Jobs and customers come from the CRM; troubleshooting saves back to the job." },
      { slug: "messaging", text: "Crew chat is built in." },
      { slug: "bach", text: "Bach is one tap away." },
    ],
    screens: [
      { kind: "mock", mock: "phone-techhelp", caption: "Tech help: pick the equipment on the job." },
      { kind: "mock", mock: "phone-home", caption: "Today's jobs on the phone." },
    ],
  },
];

export function getApp(slug: string) {
  return APPS.find((a) => a.slug === slug);
}

/** One job, start to finish: the order the apps touch the demo job. */
export const JOB_FLOW: { slug: string; step: string; text: string }[] = [
  { slug: "crm", step: "The lead comes in", text: "A homeowner finds you through your website, calls, or emails. The CRM opens a record with where they came from." },
  { slug: "email", step: "You follow up", text: "The reply goes out from Gmail inside Trade OS and saves to the record." },
  { slug: "rhoeflow", step: "You size the house", text: "RhoeFlow starts from the job's address, runs the load, and lays out the ducts. The results save to the job." },
  { slug: "workedge-pro", step: "You document the visit", text: "Photos, equipment, and notes from the walk-through attach to the same job." },
  { slug: "crm", step: "You send the estimate", text: "The estimate is built from your pricing and the equipment on the job, and sent from the CRM." },
  { slug: "messaging", step: "The crew gets the job", text: "The install crew's chat gets the job link, in English and Spanish." },
  { slug: "phone", step: "Install day", text: "Techs open the job on the phone app, with equipment and manuals one tap away." },
  { slug: "ottopay", step: "You get paid", text: "The sold estimate becomes the invoice. The payment lands in your books and on the job." },
];

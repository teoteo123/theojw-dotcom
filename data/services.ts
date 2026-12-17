/* Offers grounded in client work and the P.S. codebase. Evidence describes past
   work; deliverables describe possible scope for a new engagement. */
export interface Service {
  key: string;
  slug: string;
  searchTitle: string;
  description: string;
  approach: string;
  label: string;
  headline: string;
  detail: string;
  evidence: string;
  evidenceHref: string;
  evidenceLink: string;
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    key: "web",
    slug: "web-development",
    searchTitle: "Freelance web development in Raleigh, NC",
    description: "Get a website or web app built around your business. Work directly with Theo Wallace on design, development, editable content, and launch.",
    approach: "We’ll start with what visitors need to do and agree on the pages and features. You’ll review a working version with your own content before launch.",
    label: "Websites and apps",
    headline: "Launch a website you can update yourself",
    detail: "Show your work, take orders, or let customers personalize a product. I can design and build the site and give you a way to update it as your business changes.",
    evidence: "Chicora Tours lets visitors book a tour of Charleston. The Offering’s site helps prospective clients explore the agency’s marketing services and request a consultation. Artist Jack Nelson can publish new paintings in his online gallery.",
    evidenceHref: "/portfolio",
    evidenceLink: "View my web portfolio",
    deliverables: ["Page designs and a working site", "An editor for your content", "Visitor analytics", "Launch and a walkthrough"],
  },
  {
    key: "operations",
    slug: "custom-business-tools",
    searchTitle: "Custom business tools and internal software",
    description: "Replace scattered records and manual steps with custom internal tools. Theo Wallace builds software for order management, catalogs, and business workflows.",
    approach: "I’ll work with the people who use the records each day. We’ll choose one task to improve, decide who needs access, and test the tool with your existing data.",
    label: "Internal tools",
    headline: "Track orders and records in one place",
    detail: "Give your team a shared view of orders, inventory, or customer records. You can see what changed and which items need attention.",
    evidence: "At P.S., I built tools to review Shopify orders, organize the card catalog, and prepare personalized cards for printing.",
    evidenceHref: "/work#ps",
    evidenceLink: "Read about P.S.",
    deliverables: ["A searchable catalog or order list", "Forms for updating records", "Access for different team members", "Setup and maintenance notes"],
  },
  {
    key: "integrations",
    slug: "api-integrations-automation",
    searchTitle: "API integrations and workflow automation",
    description: "Connect your business tools with API integrations and workflow automation. Work with Theo Wallace on Shopify workflows, scheduled tasks, and data handoffs.",
    approach: "We’ll trace one task from start to finish and check what each tool can share. We’ll decide which changes need your approval and how you’ll find out if a transfer fails.",
    label: "Integrations and automation",
    headline: "Stop copying data between tools",
    detail: "Connect your store to the tools you use after checkout. An order can trigger a print job, update a record, or schedule a reminder.",
    evidence: "At P.S., I connected Shopify orders to print file generation and built a service that scheduled customer reminders through Mailchimp.",
    evidenceHref: "/work#ps",
    evidenceLink: "Read about P.S.",
    deliverables: ["A check of what your tools support", "A connection between two systems", "Scheduled or event-based tasks", "Instructions for handling failed transfers"],
  },
  {
    key: "ai",
    slug: "ai-development",
    searchTitle: "Practical AI development and prototypes",
    description: "Test an AI idea with a working prototype. Theo Wallace helps you explore catalog tagging, content generation, and workflows with a review of quality and cost.",
    approach: "You’ll bring examples of the task and show me what a good result looks like. We’ll review where the prototype makes mistakes and how much work it takes to correct them.",
    label: "AI prototypes",
    headline: "Test an AI idea with your own examples",
    detail: "Try AI on a task like tagging products or drafting reminder emails. A small prototype lets you check the results and costs before paying for a larger build.",
    evidence: "At P.S., I used AI to categorize greeting cards, generate personalized designs, and draft reminders.",
    evidenceHref: "/work#ps",
    evidenceLink: "Read about P.S.",
    deliverables: ["A sample of typical and difficult cases", "A working prototype", "A review of errors and running costs", "A recommendation on whether to continue"],
  },
];

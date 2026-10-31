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
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    key: "web",
    slug: "web-development",
    searchTitle: "Freelance web development in Raleigh, NC",
    description: "Get a website or web app built around your business. Work directly with Theo Wallace on design, development, editable content, and launch.",
    approach: "Start with what visitors need to do: browse your work, get in touch, place an order, or use a service. We agree on the pages and features before building. You can review a working version, add your content, and get a walkthrough before launch.",
    label: "Websites and apps",
    headline: "Build a website that fits your business",
    detail:
      "A place to show your work, reach customers, or offer something online. I can help you design, build, and launch it, then make it easier to keep up to date.",
    evidence:
      "I built Jack Nelson’s art portfolio so he could show and upload his work. At P.S., I built the experience customers used to personalize and order cards.",
    evidenceHref: "/work#jack-nelson-art",
    deliverables: ["Design and build", "Content you can update", "Visitor tracking where useful", "Launch and walkthrough"],
  },
  {
    key: "operations",
    slug: "custom-business-tools",
    searchTitle: "Custom business tools and internal software",
    description: "Replace scattered records and manual steps with custom internal tools. Theo Wallace builds software for order management, catalogs, and business workflows.",
    approach: "We start with the people using the tool and the information they need each day. Together we choose one workflow to improve, agree on who needs access, and build around your existing records. You get a working tool and notes on how to use and maintain it.",
    label: "Business tools",
    headline: "Keep your day-to-day work organized",
    detail:
      "Give your team a clearer way to manage information and get things done. I can build a tool around how you work, whether you need to track orders, organize records, or see what needs attention.",
    evidence:
      "At P.S., I built tools to manage orders, organize the card catalog, and prepare personalized cards for printing.",
    evidenceHref: "/work#ps",
    deliverables: ["A review of how you work", "A tool built around your team", "Your information in one place", "A walkthrough and usage notes"],
  },
  {
    key: "integrations",
    slug: "api-integrations-automation",
    searchTitle: "API integrations and workflow automation",
    description: "Connect your business tools with API integrations and workflow automation. Work with Theo Wallace on Shopify workflows, scheduled tasks, and data handoffs.",
    approach: "We map where information starts, where it needs to go, and what currently happens by hand. Then we check the APIs and access your tools provide. The agreed scope includes how to handle failures, what needs human review, and how you will know the connection is working.",
    label: "Connected systems",
    headline: "Cut down on repetitive work",
    detail:
      "When your tools do not work together, you end up filling the gaps by hand. I can help connect them so information moves where it needs to go and routine tasks take fewer steps.",
    evidence:
      "At P.S., I connected the online store to order processing and printing, and built a service that prepared and sent customer reminders on a schedule.",
    evidenceHref: "/work#ps",
    deliverables: ["A review of the tools you use", "A connection between your systems", "Automation for an agreed task", "Setup and support notes"],
  },
  {
    key: "ai",
    slug: "ai-development",
    searchTitle: "Practical AI development and prototypes",
    description: "Test an AI idea with a working prototype. Theo Wallace helps you explore catalog tagging, content generation, and workflows with a review of quality and cost.",
    approach: "Start with a specific task and a small set of representative examples. We build a prototype, review its output together, and discuss costs and limitations. You can use that evidence to decide whether to integrate it into your workflow or keep the task manual.",
    label: "Practical AI",
    headline: "Put AI to use where it helps",
    detail:
      "Explore where AI could help you create, organize, or work through information. I start with a small working example so you can judge whether it is useful before taking it further.",
    evidence:
      "At P.S., I used AI to help organize the card catalog, create personalized cards, and write customer reminders.",
    evidenceHref: "/work#ps",
    deliverables: ["A conversation about your needs", "A small working example", "A review of quality and costs", "Next steps if it proves useful"],
  },
];

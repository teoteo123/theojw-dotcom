export interface Project {
  key: string;
  title: string;
  role: string;
  period: string;
  href?: string;
  description: string;
  detail: string;
}

export const FREELANCE_SITES = [
  {
    key: "chicora-tours",
    title: "Chicora Tours",
    href: "https://www.chicoratours.com/",
    logo: "/portfolio/chicora-tours.png",
    description:
      "A booking site for a tour company based in Charleston, South Carolina. Visitors can compare itineraries, book a tour, or ask the concierge to plan a group trip.",
  },
  {
    key: "the-offering",
    title: "The Offering",
    href: "https://www.theofferingmarketing.com/",
    logo: "/portfolio/the-offering.png",
    description:
      "The Offering is a Charleston marketing agency for hospitality, wellness, and lifestyle brands. Its site lets prospective clients explore brand strategy and social media services, browse recent work, and request a consultation.",
  },
  {
    key: "jack-nelson-art",
    title: "Jack Nelson",
    href: "https://www.jacknelsonart.com/",
    logo: "/portfolio/jack-nelson.png",
    description:
      "An online gallery of Jack Nelson’s contemporary paintings. Visitors can browse his work and contact him about buying an original or commissioning a piece.",
  },
];

export const PROJECTS: Project[] = [
  {
    key: "ps",
    title: "P.S.",
    role: "Founder and CTO",
    period: "Jan 2025 – Nov 2025",
    href: "https://www.ps.app",
    description:
      "At my greeting card business, I built the editor customers used to personalize cards and the software that turned Shopify orders into print files.",
    detail:
      "I used Python to automate AI tagging and sorting for the card catalog. I also built a service that used MongoDB and Mailchimp to schedule reminder emails.",
  },
  {
    key: "bountyblocks",
    title: "BountyBlocks",
    role: "Co-creator",
    period: "ETHGlobal NYC 2025",
    href: "https://ethglobal.com/showcase/bountyblocks-tjjv6",
    description:
      "My team built a public record of bug bounties that lets researchers receive payment in a different token from the one the sponsor used.",
    detail:
      "The software gets quotes, routes the exchange, and handles price changes between the quote and the payout.",
  },
  {
    key: "fake-estate",
    title: "Fake Estate",
    role: "Lead developer",
    period: "Spring 2024",
    description:
      "I built a tool that recommends real estate listings based on a buyer’s preferences.",
    detail:
      "I collected and cleaned MLS data, then used vector search to find listings that matched what buyers were looking for.",
  },
  {
    key: "ticketmaster-bot",
    title: "Ticketmaster Bot",
    role: "Developer",
    period: "Winter 2023–24",
    description:
      "I built a desktop app that automated Ticketmaster checkout and handled the waiting queue.",
    detail:
      "The app used Electron for the interface and a pool of worker threads to run tasks in parallel.",
  },
  {
    key: "quikmint",
    title: "Quikmint",
    role: "CTO",
    period: "2021 – 2022",
    href: "https://quikmint.io",
    description:
      "I built a Stripe checkout that let people buy Ethereum assets with a credit card.",
    detail:
      "Buyers didn’t need to own cryptocurrency. I used Next.js for the site and Solidity for the smart contracts.",
  },
];

export const EXPERIENCE = [
  {
    company: "P.S.",
    role: "Founder and CTO",
    location: "Palo Alto, CA",
    period: "Jan 2025 – Nov 2025",
    description:
      "I built the card editor and order review tools, connected Shopify to our print process, and used Python to automate catalog tagging.",
  },
  {
    company: "LPL Financial",
    role: "Software engineering intern",
    location: "Fort Mill, SC",
    period: "Jun – Aug 2025",
    description:
      "I helped move parts of an on-premises application to AWS Lambda and Apache Kafka. I managed infrastructure with Terraform and helped reduce outages, saving an estimated 54 engineering hours a year.",
  },
  {
    company: "Marieke Consulting, Inc.",
    role: "Software engineering intern",
    location: "Arlington, VA",
    period: "May – Aug 2024",
    description:
      "I worked with other interns to launch an iOS app in Swift. I designed and maintained a PostgreSQL database on AWS and set up deployments with GitHub Actions.",
  },
];

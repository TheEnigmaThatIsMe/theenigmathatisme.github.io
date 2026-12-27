// Career highlights, newest first.
//
// Titles, figures, and wording follow George's master CV, which is kept outside
// this repo and is the source of truth. The AT&T cards use three of its titles:
// Senior Software Engineer (Dec 2022 - Nov 2023), Professional Software Engineer
// (Dec 2020 - Dec 2022), and Sr. Specialist Software Engineer (Sep 2018 - Dec
// 2020), which covers both the 9-1-1 platform and Bolt. Savings that were
// forecasts say "projected" or "estimated".
//
// `outcome` is the single figure the card leads with. Two entries have none, and
// those cards lead with the project name instead. Where an outcome is lifted out,
// the matching clause is removed from the description so the card does not repeat
// itself. Date ranges are deliberately not shown; see plans/ui-improvements.md.
export type Highlight = {
    title: string;
    url?: string;
    company: string;
    location: string;
    role: string;
    outcome?: string;
    technologies: string[];
    description: string;
};

export const highlights: Highlight[] = [
    {
        title: "Legendary Heroes Unchained",
        url: "https://www.legendaryheroesunchained.com/home",
        company: "N3TWORK Studios",
        location: "Remote",
        role: "Senior Software Engineer",
        technologies: ["Java/Spring", "Unity (C#)", "Solidity", "Web3", "AWS", "Redis", "DynamoDB"],
        description:
            "Built cross-platform game systems linking a Unity client to a Java backend for real-time, on-chain gameplay. Developed and tested ERC-20 smart contracts in Solidity, and built APIs for NFT-based progression, player inventory, and PvE/PvP mechanics. Contributed to wallet integration and token-based rewards.",
    },
    {
        title: "AI Game Feed",
        company: "N3TWORK Studios",
        location: "Remote",
        role: "Senior Software Engineer",
        technologies: ["Java/Spring", "AWS", "Redis", "PostgreSQL", "JUnit", "Docker", "Terraform", "Model Context Protocol (MCP)"],
        description:
            "Led backend development of an AI-powered game feed, building low-latency Java APIs, efficient PostgreSQL schemas, and S3-backed media delivery. Also created a remote Model Context Protocol (MCP) server for AI agent clients such as Cursor and Claude.",
    },
    {
        title: "Triumph: Go Infinite",
        url: "https://www.n3twork.com/triumph/",
        company: "N3TWORK Studios",
        location: "Remote",
        role: "Senior Software Engineer",
        outcome: "84% smaller simulation packets",
        technologies: ["Java/Spring/Gradle", "C#", "Python", "Go", "React", "TypeScript", "AWS", "Redis", "DynamoDB", "Thrift", "TestNG", "Docker", "Terraform"],
        description:
            "Developed backend systems for this mobile RPG, which had 2,000+ daily active users during its soft launch. Cut the size of server configuration files by 73% and client configuration files by 25%, and built a React and TypeScript live-ops and player-diagnostics platform for customer support.",
    },
    {
        title: "MechID Bot",
        company: "AT&T",
        location: "Remote",
        role: "Senior Software Engineer",
        outcome: "98% shorter batch runtime",
        technologies: ["Java/Spring/Maven", "microServices", "Azure", "Terraform", "React", "TypeScript", "JUnit", "Sonar"],
        description:
            "Led a multi-threaded rewrite of the batch job in an enterprise monitoring tool that tracks expiring credentials, such as passwords and SSL certificates. Automated company-wide email and message alerts prompting teams to renew them, and developed the front end that shows teams the credential life cycle.",
    },
    {
        title: "Message Queue Bridge",
        company: "AT&T",
        location: "Remote",
        role: "Professional Software Engineer",
        outcome: "$10M+ projected annual savings",
        technologies: ["Java/Spring/Maven", "microServices", "Azure", "Kubernetes/Helm", "Kafka", "Terraform", "JUnit", "Sonar"],
        description:
            "Helped design and build an event-driven Kafka bridge to move messages in both directions between on-prem IBM MQ and Azure Event Hubs in near real time. The projected savings are for the wider migration to Azure. Led design discussions on scalability, resiliency, and maintainability, and mentored junior engineers on the project.",
    },
    {
        title: "9-1-1 Public Safety Platform",
        company: "AT&T",
        location: "Chicago, IL",
        role: "Sr. Specialist Software Engineer",
        outcome: "99.999% uptime",
        technologies: ["Java/Spring/Maven", "Oracle SQL", "Redis", "Jenkins", "Kubernetes", "JUnit"],
        description:
            "Co-developed E911 services that deliver a caller's location to 9-1-1 call centers in under a second. Building the platform in-house saved an estimated $21M+ a year. Created interfaces for the E2 and PAM Wireless location delivery protocols.",
    },
    {
        title: "Bolt (Financial Operations)",
        company: "AT&T",
        location: "Chicago, IL",
        role: "Sr. Specialist Software Engineer",
        outcome: "90%+ test coverage",
        technologies: ["Java/Spring/Maven", "AngularJS", "HTML/CSS", "Oracle SQL", "Jenkins", "Sonar", "JUnit"],
        description:
            "Built full-stack features in AngularJS and Java/Spring for an internal tool covering PTO, time entry, financial forecasts, and billing. Implemented Quartz jobs for continuous integration and helped deploy through Jenkins.",
    },
];

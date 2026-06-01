import type { UseCase } from "../profile";

export const playOrderTokenUseCase: UseCase = {
  title: "Play Order Token",
  description:
    "A tabletop accessory product concept for helping players track clockwise and counterclockwise turn order in games where direction can change, with emphasis on simple usability, physical product design, and crowdfunding readiness.",
  cardImage: {
    src: "/images/coin_splash.png",
    alt: "Play Order Token splash showing token artwork and table context",
  },
  tags: ["Product concept", "Tabletop gaming", "Crowdfunding"],
  href: "/use-cases/play-order-token",
  linkLabel: "View use case",
  category: "Tabletop accessory",
  featured: true,
  slug: "play-order-token",
  detail: {
    eyebrow: "Tabletop accessory",
    headline: "Designing a simple physical token that solves a real table problem",
    summary:
      "Play Order Token is a tabletop gaming accessory designed to make turn direction easy to see at a glance. The product uses a two-sided token, with clockwise on one side and counterclockwise on the other, so players can flip the token whenever a game changes direction.",
    visual: "playOrderToken",
    snapshot: [
      { label: "Type", value: "Physical tabletop accessory concept" },
      { label: "Focus", value: "Product design, usability, form factor, campaign strategy" },
      { label: "Product question", value: "How can a small table object reduce confusion during casual games?" },
      { label: "Status", value: "Concept, product direction, and campaign planning" },
    ],
    visualImage: {
      src: "/images/coin_hero.png",
      alt: "Play Order Token hero experience showing the token in context",
    },
    imagePlaceholders: [
      { title: "Token design mockup", type: "Product render", src: "/images/tokenSpec.png" },
      { title: "In-context table photo", type: "Lifestyle image", src: "/images/tokenContext.png" },
      { title: "Reward tier comparison", type: "Campaign artifact", src: "/images/tokenInfographic.png" },
    ],
    productLinks: [
    ],
    sections: [
      {
        title: "The challenge",
        body: [
          "Many casual tabletop games change the direction of play, but the current direction is often tracked informally through memory, repeated reminders, or table chatter.",
          "The product needed to be immediately understandable, inexpensive enough to share or gift, and attractive enough to feel like a useful table accessory rather than clutter.",
        ],
      },
      {
        title: "Product approach",
        body: [
          "Scott explored the product as a simple two-sided token: clockwise on one side, counterclockwise on the other, with clear directional arrows and a strong visual difference between sides.",
          "The concept balances usability, theme, manufacturability, and campaign flexibility by considering multiple form factors, including enameled coins, challenge coins, poker chips, foiled card tokens, cardboard tokens, laser-cut wooden tokens, and print-your-own options.",
        ],
        bullets: [
          "Clarify the core job: make current play direction visible to everyone at the table",
          "Design both sides of the token to be readable, distinct, and easy to flip",
          "Evaluate multiple production formats for cost, perceived value, and giftability",
          "Plan crowdfunding reward tiers that support both premium buyers and casual backers",
          "Use in-context renders to test whether the product feels natural on a real game table",
        ],
      },
      {
        title: "Campaign strategy",
        body: [
          "The campaign direction focuses on a narrow first launch with a simple funding goal, clear reward levels, and enough visual polish to help backers understand the product quickly.",
          "A Kickstarter-exclusive indicator, thank-you tokens, and premium collaboration-style reward options create room for scarcity and community participation without overcomplicating the first campaign.",
        ],
        bullets: [
          "Keep the first campaign small enough to fulfill reliably",
          "Use stretch goals to improve materials or finish rather than expand scope too quickly",
          "Offer approachable versions for gifting and premium versions for collectors",
          "Treat campaign imagery as both product validation and marketing material",
        ],
      },
    ],
    outcome:
      "The project demonstrates Scott's ability to move from a small observed problem to a tangible product concept, connecting user need, physical design, manufacturing options, and launch strategy into a focused product story.",
  },
};

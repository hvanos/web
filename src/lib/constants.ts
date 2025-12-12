import {
  Avatar1,
  Avatar2,
  Avatar3,
  Avatar4,
  Avatar5,
  Avatar6,
  Avatar7,
  Avatar8,
  Avatar9,
} from "@/src/assets";

import {
  BannerData,
  CallToActionData,
  FooterData,
  HeaderData,
  HeroData,
  PricingData,
  PricingTier,
  ProductShowcaseData,
  Testimonial,
  TestimonialsData,
} from "@/src/types/types";

// Static data
export const bannerData: BannerData = {
  title: "Streamline your workflow and boost your productivity",
  link: {
    name: "Get started for free",
    href: "#",
  },
};

export const headerData: HeaderData = {
  headerLinks: [
    {
      name: "About",
      href: "#about",
      children: [
        { name: "Mission", href: "#mission" },
        { name: "Team", href: "#team" },
      ],
    },
    {
      name: "Features",
      href: "#features",
      children: [
        { name: "kUSD", href: "#kUSD" },
        { name: "Streams", href: "#streams" },
      ],
    },
    { name: "Updates", href: "#updates" },
    { name: "Help", href: "#help" },
  ],
  cta: "Get for free",
};

export const heroData: HeroData = {
  title: "The Yield-Bearing Stablecoin for Real-Time Finance",
  description:
    "Borrow against LSTs, LRTs & Blue-chip assets with customizable fixed interest rates to unlock kUSD– a yield-bearing, real-time & overcollateralized stablecoin",
  primaryButton: "Open a Trove",
  secondaryButton: "Learn more",
};

export const productShowcaseData: ProductShowcaseData = {
  tag: "Meet kUSD",
  title: "The Stablecoin that works for you",
  description:
    "Most stablecoins are static. kUSD is dynamic.  By leveraging the architecture of Liquity V2, kUSD offers a decentralized peg mechanism that rewards holders.",
};

export const pricingData: PricingData = {
  title: "Use Krystal",
  description:
    "Move from collateral to real-time payments with liquid speed. Each step keeps your assets productive while you stay overcollateralized.",
  steps: [
    {
      title: "Deposit & Choose Yield",
      features: [
        "Supply LSTs, LRTs or blue-chip collateral",
        "Select the yield route that fits your risk", 
        "Keep ownership while assets earn",
      ],
    },
    {
      title: "Set Fixed Rate Guardrails",
      features: [
        "Pick a fixed rate to match your strategy",
        "Automated adjustments protect health",
        "Transparent fees with live signals",
      ],
    },
    {
      title: "Mint & Stream kUSD",
      features: [
        "Generate kUSD on Base with real-time streaming",
        "Route payments instantly with Superfluid",
        "Programmable transfers for teams & DAOs",
      ],
    },
    {
      title: "Amplify with Liquid Boost",
      features: [
        "Reinvest yield into new strategies",
        "Automate paydown or compounding",
        "Monitor with on-chain alerts",
      ],
    },
  ],
};

export const testimonialsData: TestimonialsData = {
  tag: "FAQs",
  title: "Questions, answered",
  description:
    "Everything you need to know about kUSD, Krystal, and how real-time finance fits into your stack.",
};

export const faqItems = [
  {
    question: "How does kUSD stay overcollateralized?",
    answer:
      "kUSD is minted against LSTs, LRTs, and blue-chip assets. Health factors adjust dynamically with your chosen fixed rate so your vault remains secure without constant micromanagement.",
  },
  {
    question: "Can I stream payments directly from my vault?",
    answer:
      "Yes. Krystal integrates Superfluid so minted kUSD can be streamed in real-time to contributors, service providers, or other wallets without closing your position.",
  },
  {
    question: "What chains and wallets are supported?",
    answer:
      "Krystal launches on Base with support for major EVM wallets. Additional L2s will follow, and cross-chain bridging is planned via canonical routes.",
  },
  {
    question: "How do fixed rates protect me?",
    answer:
      "Your chosen fixed rate sets predictable costs while automated monitors adjust levers to maintain collateral health, so you avoid sudden spikes in repayment pressure.",
  },
];

export const callToActionData: CallToActionData = {
  title: "Sign up for free today",
  description:
    "Celebrate the joy of accomplishment with an app designed to track your progress and motivate your efforts.",
  primaryButton: { name: "Get for free", href: "#" },
  secondaryButton: { name: "Learn more", href: "#" },
};

export const footerData: FooterData = {
  footerLinks: [
    { name: "About", href: "#" },
    { name: "Features", href: "#" },
    { name: "Customers", href: "#" },
    { name: "Updates", href: "#" },
    { name: "Help", href: "#" },
  ],
  copyRight: "2024 Your Company, Inc. All rights reserved.",
};

// Pricing tier data
export const pricingTiers: PricingTier[] = [
  {
    title: "Free",
    monthlyPrice: 0,
    buttonText: "Get started for free",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "2GB storage",
      "Integrations",
      "Basic support",
    ],
  },
  {
    title: "Pro",
    monthlyPrice: 9,
    buttonText: "Sign up now",
    popular: true,
    inverse: true,
    features: [
      "Up to 50 project members",
      "Unlimited tasks and projects",
      "50GB storage",
      "Integrations",
      "Priority support",
      "Advanced support",
      "Export support",
    ],
  },
  {
    title: "Business",
    monthlyPrice: 19,
    buttonText: "Sign up now",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "200GB storage",
      "Integrations",
      "Dedicated account manager",
      "Custom fields",
      "Advanced analytics",
      "Export capabilities",
      "API access",
      "Advanced security features",
    ],
  },
];

// Testimonial data
export const testimonials: Testimonial[] = [
  {
    text: "As a seasoned designer always on the lookout for innovative tools, Framer.com instantly grabbed my attention.",
    imageSrc: Avatar1,
    name: "Jamie Rivera",
    username: "@jamietechguru00",
  },
  {
    text: "Our team's productivity has skyrocketed since we started using this tool. ",
    imageSrc: Avatar2,
    name: "Josh Smith",
    username: "@jjsmith",
  },
  {
    text: "This app has completely transformed how I manage my projects and deadlines.",
    imageSrc: Avatar3,
    name: "Morgan Lee",
    username: "@morganleewhiz",
  },
  {
    text: "I was amazed at how quickly we were able to integrate this app into our workflow.",
    imageSrc: Avatar4,
    name: "Casey Jordan",
    username: "@caseyj",
  },
  {
    text: "Planning and executing events has never been easier. This app helps me keep track of all the moving parts, ensuring nothing slips through the cracks.",
    imageSrc: Avatar5,
    name: "Taylor Kim",
    username: "@taylorkimm",
  },
  {
    text: "The customizability and integration capabilities of this app are top-notch.",
    imageSrc: Avatar6,
    name: "Riley Smith",
    username: "@rileysmith1",
  },
  {
    text: "Adopting this app for our team has streamlined our project management and improved communication across the board.",
    imageSrc: Avatar7,
    name: "Jordan Patels",
    username: "@jpatelsdesign",
  },
  {
    text: "With this app, we can easily assign tasks, track progress, and manage documents all in one place.",
    imageSrc: Avatar8,
    name: "Sam Dawson",
    username: "@dawsontechtips",
  },
  {
    text: "Its user-friendly interface and robust features support our diverse needs.",
    imageSrc: Avatar9,
    name: "Casey Harper",
    username: "@casey09",
  },
];

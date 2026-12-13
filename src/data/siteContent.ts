export const siteContent = {
  meta: { title: 'Mae Fang — Web Strategist focused on AI & AEO', description: 'Website strategy, SEO and AEO, UX, optimization, implementation, and AI-powered digital products.' },
  navigation: [
    { label: 'AI Search Lab', href: '/#ai-search-lab' }, { label: 'Enterprise work', href: '/#enterprise' },
    { label: 'Expertise', href: '/#about' }, { label: 'Contact', href: '/#contact' },
  ],
  hero: { eyebrow: 'Strategy · Experience · Experimentation', name: 'Mae F.', headline: 'Web Strategist focused on AI & AEO', introduction: 'I lead and improve high-traffic websites from strategy through implementation, bringing together user experience, analytics, optimization, and emerging AI search.' },
  strengths: [
    { title: 'Website Strategy', description: 'Roadmaps that connect audience needs, business goals, content, and execution.' },
    { title: 'SEO / AEO', description: 'Visibility strategies designed for search engines and AI answer experiences.' },
    { title: 'UX & Optimization', description: 'Evidence-led improvements that make complex journeys feel simple.' },
    { title: 'AI Product Building', description: 'Useful experiments that turn emerging technology into practical tools.' },
  ],
  featuredProject: { eyebrow: 'Flagship build', title: "Sew What’s Next", subtitle: 'A sewing decision-making companion built around what you already own', description: 'Sew What’s Next is a personal app I built for my sewing hobby to help me decide what to make with the fabric and patterns I already own.', userStory: 'Rather than just tracking your fabric and sewing pattern stash, it helps you make decisions based on what you have available. I used it myself after finding an overall dress online—working through whether I had enough fabric, which patterns could create a similar result, and what I could make without starting from scratch.', features: ['Match available fabric with patterns you already own', 'Turn online inspiration into feasible project options', 'Move from “What could I make?” to a confident next project'], link: 'https://sew-whats-next.com', image: '/images/sew-whats-next.png' },
  project: { eyebrow: 'Supporting build', title: 'One-Tap Transit', description: 'An accessible one-tap transit PWA designed to simplify recurring public transportation trips for a senior rider.', note: 'Private project — details are limited to protect the person it was built for.', image: '/images/transit-app-pwa.png' },
  focusAreas: [
    {
      title: 'AI Search & AEO',
      description: 'I define what to measure, design repeatable tests across AI platforms, and use the results to prioritize what to investigate or improve next.',
    },
    {
      title: 'Web Strategy & Roadmaps',
      description: 'I turn audience needs, business goals, and technical priorities into website roadmaps teams can act on.',
    },
    {
      title: 'UX & Information Architecture',
      description: 'I use content audits and audience needs to organize content and navigation around what people come to the site to do.',
    },
    {
      title: 'Analytics & Experimentation',
      description: 'I use web analytics and search data to establish baselines, test changes to content and navigation, and decide what to improve next.',
    },
  ],
  credential: { title: 'Generative AI for Marketing', issuer: 'American Marketing Association', description: 'Professional certificate focused on applying generative AI thoughtfully across modern marketing work.', image: '/images/ama-genai-certificate.jpeg', link: 'https://www.linkedin.com/learning/certificates/5e3b7d6478be32f82a70dec143a4d39054cc85f62c31d0917000b6057eb4221a/' },
  aeoExperiment: { title: "Sew What’s Next AEO Experiment", subtitle: "A public AI search visibility experiment", description: "A public experiment that tested whether a new sewing app could become discoverable in AI-generated answers for sewing project planning, fabric stash organization, and pattern-matching queries.", baseline: { date: "August 15, 2026", model: "4 AI platforms", platforms: ["ChatGPT", "Claude", "Google AI Mode", "Gemini"], promptSet: "15 prompts per platform", totalResponses: "60", mentions: "0/60", visibilityRate: "0%", citationRate: "0%" }, measurementOne: { date: "September 3, 2026", chatGptVisibility: "20%", citedRecommendations: "3/15", firstPlaceRecommendations: "2", otherPlatforms: "0/15" }, measurementTwo: { date: "September 29, 2026", chatGptVisibility: "33%", citedRecommendations: "5/15", visibilityGain: "+33 pts", otherPlatforms: "0/15" }, process: "I documented the AEO process by establishing a baseline, analyzing competing answers, making targeted content and technical changes, and rerunning the test to see what changed.", url: "/aeo-experiment/" },
  contact: { title: 'Have a thoughtful digital problem to solve?', description: 'I’m always interested in good questions about websites, AI products, search, and the space where they meet.', linkedin: 'https://www.linkedin.com/in/maefang' },
} as const;

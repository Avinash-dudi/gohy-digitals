/**
 * Comprehensive Services Data for GoHy Digitals
 * 1:1 Jathin Media Service Matrix:
 * - 10 Digital Marketing Services
 * - 8 Web Services
 * - Complete detail routes preserved for /services/:serviceSlug
 */

export const digitalMarketingServices = [
  {
    id: 'meta-ads',
    num: '01',
    title: 'Meta Ads',
    badge: 'Paid Acquisition',
    icon: 'bi-facebook',
    tagline: 'Outcomes, not impressions',
    description: 'We plan and run Meta campaigns built around outcomes — not impressions. From audience research to creative direction and structured testing, every rupee is pointed at qualified leads and sales you can measure.',
    features: [
      'Campaign strategy',
      'Audience research',
      'Creative direction',
      'A/B testing',
      'Retargeting',
      'Reporting'
    ],
    path: '/digital-marketing-services#meta-ads'
  },
  {
    id: 'google-ads',
    num: '02',
    title: 'Google Ads',
    badge: 'High-Intent Search',
    icon: 'bi-google',
    tagline: 'High-intent search traffic',
    description: 'Capture active demand the moment prospects search for your solution. We handle search campaigns, keyword intent targeting, negative query cleanup, and conversion tracking.',
    features: [
      'Search campaigns',
      'Keyword strategy',
      'Negative keyword cleanup',
      'Conversion tracking',
      'Landing page suggestions',
      'Ongoing optimisation'
    ],
    path: '/digital-marketing-services#google-ads'
  },
  {
    id: 'performance-marketing',
    num: '03',
    title: 'Performance Marketing',
    badge: 'ROI & Growth',
    icon: 'bi-graph-up-arrow',
    tagline: 'End-to-end growth funnels',
    description: 'A full-funnel approach combining paid ads, landing pages, tracking, and iterative testing. We build repeatable systems that lower cost per acquisition and scale revenue predictably.',
    features: [
      'Full funnel planning',
      'Paid media strategy',
      'Campaign scaling',
      'Lead quality focus',
      'Reduced cost per lead',
      'Direct ROI tracking'
    ],
    path: '/digital-marketing-services#performance-marketing'
  },
  {
    id: 'digital-marketing-audits',
    num: '04',
    title: 'Digital Marketing Audits',
    badge: 'Strategic Review',
    icon: 'bi-search',
    tagline: 'Find where budget leaks',
    description: 'A comprehensive, honest look under the hood. We examine account setup, ad creative, targeting, landing pages, and analytics to spot what is leaking budget and where the fastest wins are.',
    features: [
      'Ad account review',
      'Funnel analysis',
      'Creative audit',
      'Competitor review',
      'Landing page checks',
      'Actionable recommendations'
    ],
    path: '/digital-marketing-services#digital-marketing-audits'
  },
  {
    id: 'social-media-marketing',
    num: '05',
    title: 'Social Media Marketing',
    badge: 'Brand Authority',
    icon: 'bi-instagram',
    tagline: 'Consistent organic presence',
    description: 'Build an authoritative social presence that builds trust and supports paid campaigns. We manage content strategy, creative production, and community engagement.',
    features: [
      'Content strategy',
      'Content calendar planning',
      'Community engagement',
      'Creative visual support',
      'Profile optimization',
      'Audience growth tracking'
    ],
    path: '/digital-marketing-services#social-media-marketing'
  },
  {
    id: 'reel-video-creation',
    num: '06',
    title: 'Reel Video Creation',
    badge: 'Viral & Engaging',
    icon: 'bi-camera-video',
    tagline: 'Scroll-stopping video formats',
    description: 'Reels engineered to stop the scroll, capture attention in the first three seconds, and deliver a clear message. We guide scripting, shooting, editing, and platform-ready exports.',
    features: [
      'Concept & shooting guidance',
      'High-quality reel editing',
      'Hook-first scripting',
      'Trend-aware formats',
      'Captions & dynamic cuts',
      'Platform-ready exports'
    ],
    path: '/digital-marketing-services#reel-video-creation'
  },
  {
    id: 'grow-your-followers',
    num: '07',
    title: 'Grow Your Followers',
    badge: 'Organic Expansion',
    icon: 'bi-people',
    tagline: 'Targeted audience growth',
    description: 'Organic follower growth focused on bringing the right audience to your profile through strategic content, engagement, and consistent brand presence.',
    features: [
      'Organic growth roadmaps',
      'High consistency publishing',
      'Niche audience engagement',
      'Profile & bio optimization',
      'Retention tactics',
      'Growth analytics'
    ],
    path: '/digital-marketing-services#grow-your-followers'
  },
  {
    id: 'creative-flyer-design',
    num: '08',
    title: 'Creative & Flyer Design',
    badge: 'Visual Identity',
    icon: 'bi-palette',
    tagline: 'Creatives designed to sell',
    description: 'Visual creatives designed to perform. We craft high-converting ad graphics, social banners, and promotional flyers that align with your brand and communicate your offer clearly.',
    features: [
      'Social media creatives',
      'Promotional flyers',
      'Advertising banners',
      'Campaign design sets',
      'Brand-aligned typography',
      'Split-test design variants'
    ],
    path: '/digital-marketing-services#creative-flyer-design'
  },
  {
    id: 'landing-page-strategy',
    num: '09',
    title: 'Landing Page Strategy',
    badge: 'Conversion Rate',
    icon: 'bi-layout-text-window',
    tagline: 'Convert clicks into clients',
    description: 'Traffic without a high-converting destination is wasted spend. We structure, write, and optimize landing pages so prospects understand your offer immediately and convert with ease.',
    features: [
      'Landing page structure',
      'Offer clarity positioning',
      'Copy direction & angles',
      'CTA placement strategy',
      'A/B testing ideas',
      'Frictionless lead forms'
    ],
    path: '/digital-marketing-services#landing-page-strategy'
  },
  {
    id: 'analytics-reporting',
    num: '10',
    title: 'Analytics & Reporting',
    badge: 'Data Intelligence',
    icon: 'bi-bar-chart-line',
    tagline: 'Transparent performance metrics',
    description: 'Clear, transparent analytics and attribution tracking so you always know what is working, what is not, and where to invest next. No vanity metrics — just actionable data.',
    features: [
      'Campaign reports',
      'Lead attribution tracking',
      'Actionable data insights',
      'Monthly strategic reviews',
      'Budget recommendations',
      'Pixel & GA4 setup'
    ],
    path: '/digital-marketing-services#analytics-reporting'
  }
];

export const webServicesList = [
  {
    id: 'web-development',
    num: '01',
    title: 'Website Development',
    badge: 'Core Infrastructure',
    icon: 'bi-code-slash',
    tagline: 'Fast, responsive, modern websites',
    description: 'Professional, responsive websites built around your business goals. Fast loading, mobile-first, and designed to give prospects a seamless experience from their very first visit.',
    features: [
      'Responsive design across devices',
      'Modern web frameworks (React/Vite)',
      'Optimized page loading speeds',
      'Search engine friendly structure',
      'HTTPS configuration & standards',
      'Clean, maintainable code'
    ],
    path: '/web-services#web-development'
  },
  {
    id: 'web-design',
    num: '02',
    title: 'UI/UX & Web Design',
    badge: 'User Experience',
    icon: 'bi-palette',
    tagline: 'Interfaces that build trust',
    description: 'Modern, intuitive design that reflects your brand quality. We craft wireframes, interactive prototypes, and conversion-focused layouts that guide users effortlessly to take action.',
    features: [
      'Custom visual design systems',
      'User journey & wireframing',
      'Mobile-first responsive layouts',
      'Conversion-focused UI elements',
      'Interactive Figma prototypes',
      'Accessible typographic hierarchy'
    ],
    path: '/web-services#web-design'
  },
  {
    id: 'landing-pages',
    num: '03',
    title: 'Landing Pages',
    badge: 'Conversion Focused',
    icon: 'bi-layout-text-window',
    tagline: 'High-converting campaign funnels',
    description: 'Lightweight, lightning-fast landing pages built specifically for paid advertising and lead generation campaigns. Structured around a single offer with zero distractions.',
    features: [
      'Engineered for paid ad traffic',
      'Rapid loading & mobile layout',
      'Clear, focused value proposition',
      'Frictionless lead capture forms',
      'A/B test-ready architecture',
      'Conversion tracking integration'
    ],
    path: '/web-services#landing-pages'
  },
  {
    id: 'ecommerce-development',
    num: '04',
    title: 'E-commerce Development',
    badge: 'Online Storefronts',
    icon: 'bi-cart3',
    tagline: 'Frictionless buying experiences',
    description: 'Online stores with streamlined product discovery, rapid checkout flows, and business-focused functionality. Built to turn browsing shoppers into repeat buyers.',
    features: [
      'Custom store design & catalog setup',
      'Secure payment gateways (UPI, Cards)',
      'Mobile-first shopping cart flow',
      'Inventory & order management',
      'Automated receipt notifications',
      'Search-optimized product pages'
    ],
    path: '/web-services#ecommerce-development'
  },
  {
    id: 'web-applications',
    num: '05',
    title: 'Web Applications',
    badge: 'Custom Software',
    icon: 'bi-layers',
    tagline: 'Tailored digital tools & portals',
    description: 'Custom web application development tailored to your specific business requirements, client portals, and internal workflows. Scalable, secure, and built to grow.',
    features: [
      'Custom business logic architecture',
      'Secure role-based authentication',
      'RESTful API & database design',
      'Administrative dashboards & tools',
      'Cloud deployment readiness',
      'Scalable, modular codebases'
    ],
    path: '/web-services#web-applications'
  },
  {
    id: 'seo-optimization',
    num: '06',
    title: 'SEO & Web Optimization',
    badge: 'Speed & Ranking',
    icon: 'bi-speedometer2',
    tagline: 'Built to be discovered',
    description: 'Technical structure, performance tuning, and on-page optimization so your website ranks favorably on Google and loads in milliseconds for every user.',
    features: [
      'Clean HTML5 semantic structure',
      'Core Web Vitals tuning (LCP, CLS)',
      'Image & asset compression',
      'Schema markup & structured data',
      'XML sitemaps & crawlability',
      'Technical SEO health audit'
    ],
    path: '/web-services#seo-optimization'
  },
  {
    id: 'maintenance-support',
    num: '07',
    title: 'Maintenance & Support',
    badge: 'Technical Care',
    icon: 'bi-shield-check',
    tagline: 'Keep your site secure & fast',
    description: 'Proactive monitoring, security updates, scheduled backups, and ongoing technical support to keep your digital presence healthy, fast, and completely secure.',
    features: [
      'Uptime & SSL monitoring',
      'Regular security updates',
      'Scheduled offsite backups',
      'Performance speed tune-ups',
      'Content updates & revisions',
      'Direct developer support'
    ],
    path: '/web-services#maintenance-support'
  },
  {
    id: 'hosting-domains',
    num: '08',
    title: 'Hosting & Domains',
    badge: 'Cloud Infrastructure',
    icon: 'bi-hdd-network',
    tagline: 'Reliable deployment foundation',
    description: 'Reliable cloud infrastructure setup, DNS configuration, domain management, and CDN deployment ensuring dependable availability and clean technical management.',
    features: [
      'Cloud hosting configuration',
      'Global CDN edge delivery',
      'DNS & domain record management',
      'SSL certificate installation',
      'Automated deployment pipelines',
      'Email server setup guidance'
    ],
    path: '/web-services#hosting-domains'
  }
];

// Preserved for backward-compatibility with existing components
export const servicesData = [
  ...webServicesList.slice(0, 4).map((s, idx) => ({
    id: idx + 1,
    icon: s.icon,
    title: s.title,
    description: s.description,
    path: s.path
  })),
  ...digitalMarketingServices.slice(0, 4).map((s, idx) => ({
    id: idx + 5,
    icon: s.icon,
    title: s.title,
    description: s.description,
    path: s.path
  }))
];

export const serviceDetailsData = {
  'seo-sem': {
    slug: 'seo-sem',
    category: 'digital-marketing',
    title: 'SEO & Search Engine Marketing (SEM)',
    tagline: 'Dominate organic search rankings and accelerate intent-driven search visibility',
    icon: 'bi-search',
    overview: 'At GoHy Digitals, our Search Engine Optimization (SEO) and SEM strategies are engineered to place your business directly in front of customers actively searching for your solutions. We fuse in-depth technical search audits, granular keyword intent mapping, and high-converting paid search marketing.',
    features: [
      { title: 'Technical SEO Audits & Core Web Vitals', description: 'Comprehensive crawl optimization, indexability fixes, speed tuning, schema markup, and structured data implementation.' },
      { title: 'Commercial Intent Keyword Research', description: 'Target high-intent transactional search queries that drive genuine qualified enquiries instead of superficial vanity traffic.' },
      { title: 'Google Ads & Search Engine Marketing', description: 'Precision-targeted paid search campaigns built for maximum Quality Scores, minimal Cost-Per-Click (CPC), and maximum conversion rate.' },
      { title: 'On-Page Content & Semantic Optimization', description: 'Structure header hierarchies, metadata, internal links, and content clusters around commercial queries.' },
      { title: 'Local SEO & Google Business Profile', description: 'Optimize Google Business profiles and local search citations for businesses in Hyderabad and target regional markets.' },
      { title: 'Transparent Attribution & Analytics', description: 'Clear Google Analytics 4 (GA4) and Google Search Console tracking measuring real inquiries and rank movements.' }
    ],
    process: [
      { step: '01', title: 'Audit & Keyword Research', description: 'Evaluate existing search footprint, technical bottlenecks, and competitor ranking profiles.' },
      { step: '02', title: 'Technical & On-Page Fixes', description: 'Resolve crawl errors, optimize Core Web Vitals, implement structured data, and align headings.' },
      { step: '03', title: 'Content & Campaign Deployment', description: 'Publish commercial landing pages and activate tightly-themed paid search ad groups.' },
      { step: '04', title: 'Ranking Tracking & Iteration', description: 'Monitor search query performance, refine keyword bids, and expand high-performing clusters.' }
    ],
    faqs: [
      { q: 'How long does it take to see tangible SEO results?', a: 'Technical and on-page improvements typically reflect in search rankings within 60 to 90 days. For immediate high-intent visibility, we combine SEO with targeted Google Ads campaigns.' },
      { q: 'Do you provide local SEO for Hyderabad businesses?', a: 'Yes, we specialize in local search optimization, Google Maps ranking, and local citations for businesses across Hyderabad and Telangana.' },
      { q: 'How do you measure SEO success?', a: 'We evaluate success by qualified leads, conversion volume, phone enquiries, and organic revenue growth rather than just keyword rankings.' }
    ]
  },

  'social-media-marketing': {
    slug: 'social-media-marketing',
    category: 'digital-marketing',
    title: 'Social Media Marketing (SMM)',
    tagline: 'Grow your brand authority and capture qualified leads across social channels',
    icon: 'bi-instagram',
    overview: 'GoHy Digitals crafts targeted social media marketing campaigns across Meta (Facebook & Instagram), LinkedIn, and YouTube. We combine high-impact creative production with algorithmic audience segmentation to engage your ideal customers and turn followers into paying clients.',
    features: [
      { title: 'Targeted Meta (Facebook & Instagram) Ads', description: 'Advanced demographic, interest, and lookalike audience campaigns designed for immediate lead capture.' },
      { title: 'High-Impact Creative Production', description: 'Eye-catching social graphics, reels, carousels, and videos tailored specifically to brand aesthetics.' },
      { title: 'Audience Retargeting & Funnels', description: 'Multi-stage funnel architectures that re-engage website visitors with personalized messaging and offers.' },
      { title: 'Lead Generation Campaigns', description: 'Native instant lead forms and custom conversion landing pages with automated inquiry handoffs.' },
      { title: 'Content Strategy & Calendar', description: 'Structured monthly publishing schedules balancing educational, social proof, and promotional content.' },
      { title: 'Community Engagement & Care', description: 'Proactive engagement, comment monitoring, and social brand reputation management.' }
    ],
    process: [
      { step: '01', title: 'Audience & Channel Audit', description: 'Analyze your target demographic, existing engagement metrics, and competitor content strategies.' },
      { step: '02', title: 'Creative Direction & Calendaring', description: 'Script reels, design static & carousel visual assets, and establish consistent publishing cadences.' },
      { step: '03', title: 'Campaign Launch & Split Testing', description: 'Deploy paid ad sets with creative variations to identify top-performing hooks and lowest cost per lead.' },
      { step: '04', title: 'Scale & Retargeting', description: 'Scale budget into winning ad creatives while maintaining low frequency and activating retargeting.' }
    ],
    faqs: [
      { q: 'Which platforms do you focus on for social media marketing?', a: 'We focus primarily on Meta (Instagram & Facebook) for consumer and service businesses, and LinkedIn for B2B brands and professional services.' },
      { q: 'Do you create the ad creatives and video reels?', a: 'Yes, our creative team scripts, edits, and designs scroll-stopping video reels, flyers, and carousels aligned with your brand.' },
      { q: 'How quickly can we see inquiries from paid social campaigns?', a: 'Once campaigns and tracking are launched and approved, qualified inquiries typically begin arriving within the first 24 to 72 hours.' }
    ]
  },

  'ppc-advertising': {
    slug: 'ppc-advertising',
    category: 'digital-marketing',
    title: 'PPC Advertising (Google & Meta Ads)',
    tagline: 'Laser-focused paid advertising engineered for maximum conversion velocity',
    icon: 'bi-graph-up-arrow',
    overview: 'Our PPC management service maximizes return on ad spend across Google Ads and Meta platforms. We construct disciplined, tightly targeted campaigns that connect your solution with ready-to-buy consumers.',
    features: [
      { title: 'Active Intent Buyer Capture', description: 'Target customers at the moment of peak purchase intent with highly relevant ad copy and targeted landing pages.' },
      { title: 'Negative Keyword Spend Protection', description: 'Eliminate wasted budget with exhaustive negative keyword lists and routine query auditing.' },
      { title: 'Landing Page Conversion Strategy', description: 'Align ad messaging with landing page headlines to maintain high conversion rates and low bounce rates.' },
      { title: 'A/B Ad Copy & Creative Testing', description: 'Continuously split test headlines, descriptions, calls to action, and visual banners.' },
      { title: 'Bid Strategy & Budget Optimization', description: 'Manage automated and manual bidding strategies to minimize cost per acquisition (CPA).' },
      { title: 'Full Revenue & Attribution Tracking', description: 'Track form submissions, phone calls, and direct WhatsApp inquiries back to specific ad campaigns.' }
    ],
    process: [
      { step: '01', title: 'Account Structure & Keyword Audit', description: 'Map commercial queries, identify negative terms, and restructure campaigns into tightly themed ad groups.' },
      { step: '02', title: 'Landing Page & Pixel Setup', description: 'Verify conversion tags, phone call click tracking, and ensure landing page copy matches ad intent.' },
      { step: '03', title: 'Controlled Launch & Calibration', description: 'Deploy ads with controlled daily budgets to gather statistical baseline data on click-through and conversion rates.' },
      { step: '04', title: 'Continuous Bid Tuning & Scaling', description: 'Reallocate spend to the highest-converting keywords and scale budget profitably.' }
    ],
    faqs: [
      { q: 'What is the minimum ad spend required?', a: 'We work with businesses to establish sensible starting ad budgets based on industry CPCs, ensuring sufficient traffic volume for statistical optimization.' },
      { q: 'Do I own my Google and Meta Ads accounts?', a: 'Yes, 100%. All ad accounts, billing, and campaign data remain under your direct ownership and control.' },
      { q: 'How do you prevent wasted ad spend?', a: 'Through daily search term reviews, aggressive negative keyword additions, device targeting, and geographical bid exclusions.' }
    ]
  },

  'website-development': {
    slug: 'website-development',
    category: 'web-services',
    title: 'Full-Stack Website Development',
    tagline: 'Modern, high-performance web engineering built for reliability and scale',
    icon: 'bi-code-slash',
    overview: 'We engineer custom web platforms using modern web standards. From responsive corporate landing pages to complex web portals, our websites load rapidly, rank favorably on search engines, and convert visitors into clients.',
    features: [
      { title: 'Modern Component Architectures', description: 'Built with React, Vite, and clean modular codebases designed for longevity, security, and effortless maintainability.' },
      { title: 'Mobile-First Responsive Design', description: 'Flawless presentation and seamless usability across all device screens, from mobile phones to high-resolution desktops.' },
      { title: 'Core Web Vitals Optimization', description: 'Engineered for fast loading times, asset compression, and strong performance scores on Google Lighthouse.' },
      { title: 'Semantic SEO Structure', description: 'Valid HTML5 semantic tags, schema structured data, clean URL routes, and automated XML sitemaps.' },
      { title: 'Interactive Inquiries & Integrations', description: 'Working enquiry forms, automated email notifications, WhatsApp chat integration, and CRM connectors.' },
      { title: 'Enterprise Hosting & SSL Setup', description: 'Secure HTTPS encryption, CDN distribution, automated build pipelines, and reliable cloud hosting.' }
    ],
    process: [
      { step: '01', title: 'Discovery & Requirements Architecture', description: 'Define page hierarchy, user flows, content requirements, and technical specifications.' },
      { step: '02', title: 'UI/UX Wireframes & Component Design', description: 'Create responsive visual layouts and interactive design tokens adhering to brand guidelines.' },
      { step: '03', title: 'Frontend & Full-Stack Development', description: 'Write clean, modular React components, integrate APIs, and implement responsive stylesheets.' },
      { step: '04', title: 'Testing, Audit & Deployment', description: 'Conduct cross-browser QA, mobile responsive checks, speed audits, and push to production.' }
    ],
    faqs: [
      { q: 'What technology stack do you use for website development?', a: 'We specialize in modern web technologies including React, Vite, Next.js, Bootstrap 5 / Tailwind CSS, and standard RESTful backend architectures.' },
      { q: 'Will my website be mobile-friendly and fast?', a: 'Yes, every website is developed mobile-first and tested rigorously on desktop, tablet, and mobile viewports with a focus on fast loading speeds.' },
      { q: 'Do I get the source code upon project completion?', a: 'Yes, you receive complete ownership of all source code, repository commits, and website assets without vendor lock-in.' }
    ]
  },

  'ecommerce': {
    slug: 'ecommerce',
    category: 'web-services',
    title: 'E-Commerce Solutions',
    tagline: 'Frictionless online shopping experiences engineered for conversion',
    icon: 'bi-cart3',
    overview: 'We create tailored e-commerce platforms that streamline product discovery, simplify purchasing, and maximize average order value. From custom storefronts to integrated payment gateways, we deliver full-cycle commerce solutions.',
    features: [
      { title: 'Seamless Payment Gateway Integration', description: 'Integration with domestic and international payment providers like Razorpay, Cashfree, UPI, Stripe, and credit cards.' },
      { title: 'Optimized Checkout Velocity', description: 'Streamlined multi-step and one-page checkouts designed to minimize cart abandonment and maximize purchase completion.' },
      { title: 'Product Catalog & Inventory Architecture', description: 'Organized category structures, variant selectors (color, size), search filters, and automated inventory sync.' },
      { title: 'Mobile Shopping Experience', description: 'Touch-optimized navigation, quick product previews, and frictionless mobile payment flows.' },
      { title: 'Order Management & Automated Notifications', description: 'Instant customer order receipts, SMS/WhatsApp shipping updates, and administrative fulfillment dashboards.' },
      { title: 'Security & PCI Compliance', description: 'SSL encryption, secure checkout sessions, and compliance with data security best practices.' }
    ],
    process: [
      { step: '01', title: 'Store Architecture & Catalog Planning', description: 'Structure product hierarchies, attribute taxonomies, pricing tiers, and checkout workflows.' },
      { step: '02', title: 'UI/UX Design & Storefront Prototype', description: 'Design high-converting product pages, category grids, and intuitive cart drawer components.' },
      { step: '03', title: 'Development & Payment Gateway Setup', description: 'Implement cart logic, secure checkout tokens, payment webhooks, and automated transactional emails.' },
      { step: '04', title: 'End-to-End Transaction Testing & Launch', description: 'Run test orders, verify UPI/card transactions, check invoice generation, and launch live.' }
    ],
    faqs: [
      { q: 'Which payment gateways can be integrated?', a: 'We integrate Razorpay, Cashfree, PayU, PhonePe UPI, Stripe, PayPal, and Net Banking for Indian and international transactions.' },
      { q: 'Can I manage my products and view orders easily?', a: 'Yes, we provide straightforward administrative dashboards where you can add products, update prices, and fulfill customer orders.' },
      { q: 'Is customer data and payment information secure?', a: 'Yes, payments are processed via PCI-DSS compliant gateways with end-to-end 256-bit SSL encryption.' }
    ]
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    category: 'web-services',
    title: 'UI/UX Interface & Experience Design',
    tagline: 'Intuitive, accessible, and conversion-focused digital interfaces',
    icon: 'bi-palette',
    overview: 'Our UI/UX design practice blends visual sophistication with deep usability principles. We design clear, compelling digital experiences that engage users and guide them toward meaningful interactions.',
    features: [
      { title: 'Design Systems & Component Libraries', description: 'Structured Figma design tokens, reusable components, and typography guidelines ensuring visual consistency.' },
      { title: 'User-Centered Wireframing & Prototyping', description: 'Interactive wireframes and prototypes that validate workflows and user journeys before development begins.' },
      { title: 'Conversion-Focused Information Architecture', description: 'Logical content hierarchies and visual cues that reduce friction and guide users toward conversion actions.' },
      { title: 'Mobile-First Responsive Layouts', description: 'Screen designs tailored specifically for touch targets, thumbs, and diverse device viewports.' },
      { title: 'Accessibility Standards (WCAG)', description: 'High contrast ratios, legible typography sizing, and accessible interaction states.' },
      { title: 'Developer-Ready Asset Handoff', description: 'Pixel-perfect specifications, CSS variables, exported SVG assets, and spacing documentation.' }
    ],
    process: [
      { step: '01', title: 'User Research & Journey Mapping', description: 'Identify target audience personas, analyze competitive interfaces, and outline user tasks.' },
      { step: '02', title: 'Low-Fidelity Wireframes', description: 'Sketch layout concepts, content placements, and navigation flows to align on structure.' },
      { step: '03', title: 'High-Fidelity Visual Design', description: 'Apply typography, brand colors, custom icons, and visual styling in Figma.' },
      { step: '04', title: 'Interactive Prototype & Handoff', description: 'Build clickable interactive prototypes, conduct usability reviews, and export design tokens for coding.' }
    ],
    faqs: [
      { q: 'What design tools do you use?', a: 'We design primarily in Figma, delivering structured component libraries and interactive prototypes.' },
      { q: 'Do you provide redesigns for existing websites?', a: 'Yes, we conduct heuristic audits of existing websites and deliver modern, high-converting redesign concepts.' },
      { q: 'Can our in-house developers use your design handoff?', a: 'Yes, our Figma files include clean component auto-layouts, spacing tokens, and developer notes for straightforward implementation.' }
    ]
  },

  'maintenance': {
    slug: 'maintenance',
    category: 'web-services',
    title: 'Website Maintenance & Technical Support',
    tagline: 'Proactive upkeep, security updates, and performance monitoring',
    icon: 'bi-shield-check',
    overview: 'Keep your digital presence secure, fast, and constantly up-to-date with our comprehensive maintenance service. We handle server health, security patches, regular backups, and content updates.',
    features: [
      { title: 'Continuous Health & Uptime Monitoring', description: 'Real-time monitoring of domain health, SSL certificate renewals, and hosting performance.' },
      { title: 'Proactive Security & Dependency Patches', description: 'Regular security audits, vulnerability mitigation, and framework updates to protect client data.' },
      { title: 'Automated Offsite Backups', description: 'Scheduled database and codebase backups stored securely for quick disaster recovery.' },
      { title: 'Speed Tuning & Asset Optimization', description: 'Ongoing asset compression, caching configuration, and Core Web Vitals maintenance.' },
      { title: 'Content & Layout Updates', description: 'Timely updates to text, images, announcements, new service pages, and promotional banners.' },
      { title: 'Priority Technical Support', description: 'Direct phone, email, and WhatsApp developer support for prompt troubleshooting and issue resolution.' }
    ],
    process: [
      { step: '01', title: 'System & Security Audit', description: 'Benchmark current software versions, SSL certificates, plugins, and backup status.' },
      { step: '02', title: 'Automated Monitoring Setup', description: 'Activate uptime alerts, SSL expiration notifications, and scheduled database backups.' },
      { step: '03', title: 'Routine Maintenance Cycles', description: 'Apply security patches, update dependencies in staging, and verify live functionality.' },
      { step: '04', title: 'Monthly Health Reporting', description: 'Deliver transparent reports on uptime, speed metrics, security scans, and completed updates.' }
    ],
    faqs: [
      { q: 'What does website maintenance include?', a: 'Our maintenance covers security patches, uptime monitoring, offsite backups, performance optimization, content edits, and technical support.' },
      { q: 'How quickly do you resolve urgent website issues?', a: 'Critical issues (such as downtime or broken forms) receive priority developer response within hours.' },
      { q: 'Can you maintain a website not built by GoHy Digitals?', a: 'Yes, after an initial technical code and security audit, we can assume ongoing maintenance for third-party websites.' }
    ]
  }
};

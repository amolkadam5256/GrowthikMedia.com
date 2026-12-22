export interface ServiceContent {
  /** One-paragraph direct answer to "what is this service?" - quoted by search and AI engines. */
  summary: string;
  goodFit: string[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}

export const SERVICE_CONTENT = {
  "brand-strategy": {
    summary:
      "Brand strategy is the plan that decides who your business is for, what it should be known for, and why someone should choose it over the alternatives. It comes before the logo, website or ads, because each of those works better when the positioning behind it is clear.",
    goodFit: [
      "You are launching a business or product and need a clear position before spending on design or ads.",
      "Customers compare you on price because the difference is not obvious.",
      "Your website, sales team and social pages each describe the business differently.",
    ],
    deliverables: [
      { title: "Brand Positioning", text: "A short statement of who you serve, the problem you solve and what makes you the better choice." },
      { title: "Audience Research", text: "Profiles of your main buyers: what they want, what worries them and where they look for answers." },
      { title: "Competitive Analysis", text: "A review of how local and online competitors present themselves, and the gaps you can own." },
      { title: "Messaging Framework", text: "A main message, supporting points and proof that your team can reuse everywhere." },
      { title: "Brand Audit", text: "A check of your current website, profiles and material against the position you want." },
      { title: "Go-to-Market Plan", text: "Which channels to start with, what to say on each, and in what order." },
    ],
    process: [
      { title: "Discovery", text: "We talk to you and, where possible, your sales team about customers, objections and goals." },
      { title: "Research", text: "We study your competitors, search demand and existing customer feedback." },
      { title: "Positioning", text: "We present positioning options, explain the trade-offs and agree on one direction." },
      { title: "Rollout", text: "You get the written strategy and a list of what to change first." },
    ],
    faqs: [
      { question: "What is the difference between brand strategy and brand identity?", answer: "Brand strategy decides what your business stands for and who it is for. Brand identity is how that looks: the logo, colours, typography and design rules. Strategy comes first and guides the identity." },
      { question: "Does a small business need a brand strategy?", answer: "Yes, but it can be short. Even a single page that defines your ideal customer, main promise and proof keeps your website, ads and sales conversations consistent." },
      { question: "What do you need from us to start?", answer: "Access to the person who makes decisions, a list of your main competitors, any existing brand material and honest feedback you have received from customers." },
      { question: "Can you apply the strategy after it is approved?", answer: "Yes. Growthik Media can carry the strategy into brand identity, website design, content and paid campaigns, or hand it to your own team." },
    ],
    related: [
      { label: "Brand Identity Design", href: "/services/brand-identity/" },
      { label: "Branding Consulting", href: "/services/branding-consulting/" },
      { label: "Brand Naming", href: "/services/brand-name/" },
    ],
  },
  "branding-consulting": {
    summary:
      "Branding consulting gives you an outside review of your brand and practical advice on what to keep, fix or change. It suits businesses that already have a logo and website but feel the brand no longer matches the quality of their work.",
    goodFit: [
      "You are considering a rebrand and want to know whether you really need one.",
      "The business has added services, locations or a new audience since the brand was created.",
      "You have an in-house team or designer and need direction rather than production.",
    ],
    deliverables: [
      { title: "Brand Audit", text: "A review of your website, social profiles, print and sales material for clarity and consistency." },
      { title: "Rebranding Strategy", text: "A clear recommendation: refresh, full rebrand or leave it alone, with the reasons." },
      { title: "Competitor Review", text: "How your brand compares with the businesses your customers also consider." },
      { title: "Messaging Advice", text: "Suggestions for clearer headlines, service descriptions and introductions." },
      { title: "Brand Architecture", text: "How your services, sub-brands or products should be named and grouped." },
      { title: "Action Roadmap", text: "A prioritised list of changes, so you can spread the work and the cost." },
    ],
    process: [
      { title: "Brief", text: "You share your goals, current material and what is not working." },
      { title: "Audit", text: "We review each place a customer meets your brand." },
      { title: "Recommendations", text: "We walk you through the findings and answer questions." },
      { title: "Support", text: "We stay available to review work as your team makes the changes." },
    ],
    faqs: [
      { question: "How do I know if my business needs a rebrand?", answer: "Common signs are a change in audience or services, a name or logo that causes confusion, or a brand that looks weaker than your actual work. If the brand is recognised and only looks dated, a refresh is usually enough." },
      { question: "Will a rebrand affect my Google rankings?", answer: "It can if the domain, page addresses or business name change without a plan. Redirects, updated business listings and a Search Console check reduce that risk." },
      { question: "Can you work with our existing designer?", answer: "Yes. We can provide the direction and review the work while your designer handles production." },
      { question: "What is the first step?", answer: "A free strategy call. Share your website and social links beforehand so we can give specific comments." },
    ],
    related: [
      { label: "Brand Strategy", href: "/services/brand-strategy/" },
      { label: "Branding Design", href: "/services/branding-design/" },
      { label: "Free Growth Audit", href: "/audit/" },
    ],
  },
  "branding-design": {
    summary:
      "Branding design turns your brand into a complete visual system: logo use, colours, typography, layouts and templates that work together across website, social media and print. The aim is that anything your business publishes is recognisable as yours.",
    goodFit: [
      "You have a logo but every post, brochure and presentation looks different.",
      "Several people or vendors create material and need shared rules.",
      "You are opening an office, store or event stall and need matching material.",
    ],
    deliverables: [
      { title: "Visual Identity", text: "The core look: logo versions, colour palette, typography and image style." },
      { title: "Design System", text: "Reusable layouts, icons and components for digital and print work." },
      { title: "Brand Collateral", text: "Business cards, letterheads, presentation covers and similar everyday items." },
      { title: "Social Media Templates", text: "Editable post and story layouts that your team can update." },
      { title: "Signage and Packaging Direction", text: "Guidance for applying the brand to physical spaces and products." },
      { title: "Brand Guidelines", text: "A document showing correct use, with examples of what to avoid." },
    ],
    process: [
      { title: "Collect", text: "We gather your existing files and list every place the brand appears." },
      { title: "Direction", text: "We present a visual direction and refine it with your feedback." },
      { title: "Design", text: "We apply the approved direction to the agreed items." },
      { title: "Handover", text: "You receive organised files for print and screen, with guidelines." },
    ],
    faqs: [
      { question: "What is included in branding design?", answer: "Usually the logo system, colours, typography, image style, templates and brand guidelines. The exact list depends on where your business uses the brand, and is agreed before work begins." },
      { question: "How is branding design different from logo design?", answer: "A logo is one mark. Branding design covers the whole system around it, so that your website, posts, documents and signage look consistent." },
      { question: "Can you design around our current logo?", answer: "Yes. If the logo works, we keep it and build the colours, typography and templates around it." },
      { question: "Which file formats will we receive?", answer: "Typically vector files for print, PNG and SVG files for screens, and editable templates in the format your team uses. We confirm the list at the start." },
    ],
    related: [
      { label: "Logo Design", href: "/services/logo-design/" },
      { label: "Brand Identity Design", href: "/services/brand-identity/" },
      { label: "Brochure Design", href: "/services/brochure-design/" },
    ],
  },
  "brand-identity": {
    summary:
      "Brand identity design creates the elements people recognise you by: logo, colour palette, typography, stationery and the guidelines that keep them consistent. It gives a new or growing business a professional look it can use everywhere from day one.",
    goodFit: [
      "You are starting a business and need a complete identity, not only a logo.",
      "Your current identity was made quickly and does not work well on mobile or in print.",
      "You are preparing for a website launch, investor meeting or new location.",
    ],
    deliverables: [
      { title: "Logo Design", text: "A primary logo plus simplified versions for small sizes and single-colour use." },
      { title: "Colour Palette", text: "Main and supporting colours with exact codes for print and screen, checked for readable contrast." },
      { title: "Typography System", text: "Fonts and sizes for headings, body text and documents, including Hindi or Marathi if you need them." },
      { title: "Business Card Design", text: "Print-ready cards that follow the new identity." },
      { title: "Stationery Kit", text: "Letterhead, envelope and email signature designs." },
      { title: "Brand Guidelines", text: "Simple rules for spacing, colours and use that any vendor can follow." },
    ],
    process: [
      { title: "Brief", text: "We learn about your customers, competitors and the impression you want to make." },
      { title: "Concepts", text: "We present logo and style directions shown on real items, not only on a blank page." },
      { title: "Refinement", text: "We develop the chosen direction using your feedback." },
      { title: "Delivery", text: "You receive final files, stationery and guidelines." },
    ],
    faqs: [
      { question: "What is a brand identity?", answer: "It is the set of visual elements that represent a business: logo, colours, typography, imagery and layout rules. Together they make the business recognisable." },
      { question: "Do I need brand guidelines?", answer: "If more than one person will use your brand, yes. Guidelines prevent stretched logos, wrong colours and mismatched fonts." },
      { question: "Can you match the identity to a new website?", answer: "Yes. Growthik Media designs both, so the colours, fonts and buttons on your website follow the same system." },
      { question: "Do you check whether a logo or name can be trademarked?", answer: "We look for obvious conflicts during design, but that is not legal clearance. Please ask a trademark attorney before you register." },
    ],
    related: [
      { label: "Logo Design", href: "/services/logo-design/" },
      { label: "Business Card Design", href: "/services/business-card-design/" },
      { label: "Letterhead Design", href: "/services/letterhead-design/" },
    ],
  },
  "logo-design": {
    summary:
      "Logo design is the process of creating a simple, distinctive mark that identifies your business. A good logo stays clear on a phone screen, a visiting card and a shop sign, and still makes sense in one colour.",
    goodFit: [
      "You are registering a new business, product or shop.",
      "Your current logo is blurry, too detailed or only available as a small image.",
      "Your logo looks similar to a competitor's.",
    ],
    deliverables: [
      { title: "Logo Concepts", text: "Different design directions based on your brief, each with a short explanation." },
      { title: "Revisions", text: "Rounds of changes on the chosen concept, with the number agreed in advance." },
      { title: "Logo Variations", text: "Horizontal, stacked, icon-only, light and dark versions." },
      { title: "Vector Files", text: "Scalable files that stay sharp at any size, from favicon to signboard." },
      { title: "Social Media Kit", text: "Profile pictures and favicons sized for common platforms." },
      { title: "Usage Notes", text: "Clear space, minimum size and colour codes on a single page." },
    ],
    process: [
      { title: "Brief", text: "Tell us about your business, audience and logos you like or dislike." },
      { title: "Sketch", text: "We explore ideas and remove those that do not work at small sizes." },
      { title: "Present", text: "You see the concepts on real items such as a card, a phone and a sign." },
      { title: "Finalise", text: "We refine your choice and deliver every file you need." },
    ],
    faqs: [
      { question: "What makes a good logo?", answer: "It is simple, distinctive and easy to read at small sizes. It suits the industry without copying it, and works in a single colour." },
      { question: "Which logo files do I need?", answer: "Keep a vector file such as SVG, AI, EPS or PDF for print, and PNG files with a transparent background for screens. Ask for light and dark versions." },
      { question: "Will I own the logo?", answer: "Ownership and transfer terms are set out in the project agreement. Confirm them before work starts, including any licensed fonts." },
      { question: "How much does logo design cost in Pune?", answer: "It depends on the number of concepts, revisions and extra items such as stationery. Share your requirement and Growthik Media will send a written quotation." },
    ],
    related: [
      { label: "Brand Identity Design", href: "/services/brand-identity/" },
      { label: "Business Card Design", href: "/services/business-card-design/" },
      { label: "Brand Naming", href: "/services/brand-name/" },
    ],
  },
  "brochure-design": {
    summary:
      "Brochure design organises your company, product or project information into a document people can understand quickly. It covers structure, copy, layout and print-ready artwork, along with a light PDF version for WhatsApp and email.",
    goodFit: [
      "Your sales team needs something to leave behind after a meeting or site visit.",
      "You are exhibiting at a trade show or property event.",
      "Your current brochure has too much text or is out of date.",
    ],
    deliverables: [
      { title: "Company Profiles", text: "Your story, services, team and work presented for clients and tenders." },
      { title: "Product Brochures", text: "Features, specifications and use cases in an easy-to-compare layout." },
      { title: "Flyers and Leaflets", text: "Single-page designs for offers, events and local distribution." },
      { title: "Catalogues", text: "Multi-page layouts with consistent product grids and codes." },
      { title: "Print-Ready Artwork", text: "Files prepared with bleed, margins and print colours for your printer." },
      { title: "Digital PDF", text: "A smaller version with working links, suitable for sharing on a phone." },
    ],
    process: [
      { title: "Content", text: "We collect your text, photos and specifications, and point out what is missing." },
      { title: "Structure", text: "We plan the page order around the questions buyers ask." },
      { title: "Design", text: "We design sample pages first, then complete the document after approval." },
      { title: "Proof", text: "You check the final proof before files are released for printing." },
    ],
    faqs: [
      { question: "What should a company brochure include?", answer: "A clear opening statement, who you serve, your main services or products, proof such as projects or certifications, and contact details with one obvious next step." },
      { question: "Can you write the brochure text?", answer: "Yes. We can write or edit the copy based on information you provide. You approve all facts, figures and specifications." },
      { question: "Do you handle printing?", answer: "We supply print-ready files and can speak to your printer about paper, size and finish. Tell us at the start if you need printing coordinated." },
      { question: "Should I choose a printed or digital brochure?", answer: "Many businesses use both: print for meetings and events, and a light PDF for WhatsApp and email. Designing them together keeps the content the same." },
    ],
    related: [
      { label: "Business Card Design", href: "/services/business-card-design/" },
      { label: "Branding Design", href: "/services/branding-design/" },
      { label: "Content Marketing", href: "/services/content-marketing/" },
    ],
  },
  "video-production": {
    summary:
      "Video production covers planning, scripting, shooting and editing videos that explain your business or promote an offer. We plan each video for the place it will be seen, such as a website, Instagram Reels, YouTube or a Meta ad.",
    goodFit: [
      "You need regular Reels or Shorts but do not have an editing team.",
      "Your ads use only static images and you want to test video.",
      "Your product or service is easier to show than to describe.",
    ],
    deliverables: [
      { title: "Brand Films", text: "A short introduction to your business, people and place of work." },
      { title: "Product Videos", text: "Demonstrations that show how something works or looks in use." },
      { title: "Reels and Shorts", text: "Vertical videos with captions, planned in batches." },
      { title: "Ad Creatives", text: "Several versions of an opening and message, so campaigns can test them." },
      { title: "Scripting and Storyboards", text: "A script and shot list approved by you before filming." },
      { title: "Editing and Captions", text: "Cutting, sound, subtitles and exports in the sizes each platform needs." },
    ],
    process: [
      { title: "Plan", text: "We agree on the goal, audience, platform and length." },
      { title: "Script", text: "You approve the script and shot list before the shoot." },
      { title: "Shoot", text: "We film on location or work with footage you already have." },
      { title: "Edit", text: "We share a first cut, apply your feedback and export the final files." },
    ],
    faqs: [
      { question: "How long should a business video be?", answer: "It depends on where it is shown. Short vertical videos suit social feeds and ads, while a website or YouTube video can take longer if every part is useful. The first few seconds matter most." },
      { question: "Can you edit videos we shoot on a phone?", answer: "Yes. Phone footage works well for Reels if the light and sound are good. We can send you a simple shooting guide first." },
      { question: "Do you make videos in Marathi and Hindi?", answer: "Tell us the languages you need in the brief. We confirm scripts, captions and voice requirements before quoting." },
      { question: "Can the same video be used on different platforms?", answer: "Usually, if it is planned that way. We frame shots so they can be exported in vertical, square and horizontal sizes." },
    ],
    related: [
      { label: "YouTube SEO", href: "/services/youtube-seo/" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing/" },
      { label: "Meta Ads", href: "/services/meta-ads/" },
    ],
  },
  "brand-marketing-communications": {
    summary:
      "Brand marketing and communications is the work of saying the right thing, in the same voice, across every channel. It connects your brand message with campaigns, content, announcements and customer communication.",
    goodFit: [
      "Your ads, website and social posts sound like they come from different companies.",
      "You are launching a product, branch or event and need one coordinated message.",
      "Your team needs a tone of voice guide in more than one language.",
    ],
    deliverables: [
      { title: "Messaging Framework", text: "A main message with supporting points for each audience." },
      { title: "Brand Voice Guide", text: "How the brand should sound, with examples of good and poor wording." },
      { title: "Campaign Planning", text: "A theme, channel plan and calendar for launches and seasons." },
      { title: "Content and Copywriting", text: "Text for web pages, posts, emails and presentations." },
      { title: "Press Material", text: "Press releases, company descriptions and founder profiles." },
      { title: "Internal Communication", text: "Short guides so staff describe the business in the same way." },
    ],
    process: [
      { title: "Review", text: "We read what you publish today and note where the message changes." },
      { title: "Message", text: "We agree on the main message, proof and tone." },
      { title: "Create", text: "We produce the campaign or content set you need first." },
      { title: "Review Results", text: "We look at response and enquiries, then adjust the message." },
    ],
    faqs: [
      { question: "What is brand communication?", answer: "It is everything your business says to customers, staff and the public, including ads, website copy, social posts, emails and press material. Good brand communication keeps the message consistent." },
      { question: "How is it different from digital marketing?", answer: "Digital marketing covers the channels, such as search, ads and social media. Brand communication decides the message and voice used across those channels." },
      { question: "Can you guarantee press coverage?", answer: "No. Editors decide what they publish. We can prepare a clear press release and supporting material to give your story a fair chance." },
      { question: "Which languages can the content be in?", answer: "Tell us which languages your customers use, such as English, Hindi or Marathi. We confirm what we can cover before work starts." },
    ],
    related: [
      { label: "Brand Strategy", href: "/services/brand-strategy/" },
      { label: "Content Marketing", href: "/services/content-marketing/" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing/" },
    ],
  },
  "educational-website-development": {
    summary:
      "Educational website development creates websites for schools, colleges, coaching classes and training institutes. It can be an admissions-focused website, or a learning platform with student logins, courses, tests and online payments.",
    goodFit: [
      "Parents and students call for information that should be on your website.",
      "Admission enquiries arrive through calls, WhatsApp and forms with no single record.",
      "You want to sell or deliver courses online.",
    ],
    deliverables: [
      { title: "Course Catalogue", text: "Course pages with eligibility, duration, syllabus, batches and an enquiry form." },
      { title: "Admission Enquiry Forms", text: "Forms that record each enquiry and notify your admissions team." },
      { title: "LMS Portals", text: "Lessons, notes and progress tracking, built custom or on a suitable platform." },
      { title: "Student Dashboards", text: "A login area for schedules, results, material and announcements." },
      { title: "Online Exams", text: "Timed tests, question banks and result reports." },
      { title: "Payments and Video", text: "Payment gateway setup and secure embedding for recorded or live classes." },
    ],
    process: [
      { title: "Requirements", text: "We list what students, parents, teachers and staff each need to do." },
      { title: "Plan", text: "We separate the must-have features from those that can wait." },
      { title: "Build", text: "You review working pages during development, not only at the end." },
      { title: "Launch", text: "We test on phones, train your staff and set up search tracking." },
    ],
    faqs: [
      { question: "What should a school or coaching website include?", answer: "Courses, admission process, faculty, facilities, results that you can verify, location, contact details and a short enquiry form. These should be easy to find on a phone." },
      { question: "Do we need an LMS or only a website?", answer: "If you mainly need admissions, a fast website with good course pages is enough. Choose an LMS when students must log in for lessons, tests or progress." },
      { question: "Can staff update the website themselves?", answer: "Yes. We can add a content management system so your team can change courses, notices and images without a developer." },
      { question: "How is student data protected?", answer: "We collect only the data you need, limit access by role and use secure connections. Your institute should also publish a privacy policy and obtain parental consent where required." },
    ],
    related: [
      { label: "Website Development", href: "/services/website-development/" },
      { label: "Web Application Development", href: "/services/web-application/" },
      { label: "Local SEO", href: "/services/local-seo/" },
    ],
  },
  "real-estate-website-development": {
    summary:
      "Real estate website development creates websites for developers, agents and property consultants. The purpose is to present each project clearly, help buyers compare, and pass genuine enquiries to the sales team without delay.",
    goodFit: [
      "You depend on property portals and want enquiries through your own website.",
      "Each project has a separate microsite that is hard to maintain.",
      "Leads from ads reach the sales team late or without project details.",
    ],
    deliverables: [
      { title: "Project and Property Listings", text: "Pages with configuration, area, amenities, status and location, with filters for buyers." },
      { title: "Lead Capture Forms", text: "Short forms and WhatsApp buttons that record which project the enquiry is for." },
      { title: "Interactive Maps", text: "Location maps with nearby schools, hospitals and transport." },
      { title: "CRM Connection", text: "Enquiries sent to your CRM or sheet with the source and campaign." },
      { title: "Galleries and Virtual Tours", text: "Floor plans, photos, videos and walkthroughs that load well on a phone." },
      { title: "Admin Panel", text: "A simple way for staff to update availability, prices and photos." },
    ],
    process: [
      { title: "Project Data", text: "We collect project details, approvals, plans and images." },
      { title: "Structure", text: "We plan listing, project and location pages around how buyers search." },
      { title: "Build", text: "We develop the website and connect forms, CRM and tracking." },
      { title: "Launch", text: "We test every enquiry route with your sales team before going live." },
    ],
    faqs: [
      { question: "Does a real estate website need the MahaRERA number?", answer: "Registered projects in Maharashtra must show the MahaRERA registration number in their advertising, and that includes websites. We provide a clear place for it on each project page. Please confirm current rules with your legal adviser." },
      { question: "Can the website connect to our CRM?", answer: "In most cases, yes, if your CRM offers an API, webhook or email import. We check this before confirming the plan." },
      { question: "Is a website better than property portals?", answer: "They do different jobs. Portals bring buyers who are comparing options, while your own website builds trust, supports your ads and keeps the enquiry data with you." },
      { question: "Can you also bring traffic to the website?", answer: "Yes. Growthik Media also runs SEO, Google Ads and Meta Ads, so landing pages and tracking can be planned with the campaigns." },
    ],
    related: [
      { label: "Real Estate SEO Guide for Pune", href: "/blog/seo-for-real-estate-pune-guide/" },
      { label: "Lead Generation", href: "/services/lead-generation/" },
      { label: "Website Development", href: "/services/website-development/" },
    ],
  },
  "application-maintenance": {
    summary:
      "Application maintenance keeps a web or mobile application working after launch. It covers bug fixes, security updates, server and database checks, monitoring and small improvements, so the software your team depends on stays reliable.",
    goodFit: [
      "Your CRM, portal or booking system is used every day and downtime costs you work.",
      "The original developer is no longer available.",
      "Updates have been postponed because nobody is sure what they might break.",
    ],
    deliverables: [
      { title: "Bug Fixing", text: "Reported problems are reproduced, prioritised and fixed, with a note on the cause." },
      { title: "Dependency Updates", text: "Frameworks and packages are updated and tested before release." },
      { title: "Database Care", text: "Checks on backups, slow queries and storage, including a test restore." },
      { title: "Monitoring", text: "Error and uptime alerts, so problems are seen before users report them." },
      { title: "API and Integration Checks", text: "Payment, email, CRM and messaging connections are reviewed when providers change them." },
      { title: "Small Improvements", text: "Minor features, reports and screen changes planned with your team." },
    ],
    process: [
      { title: "Code Review", text: "We study the code, hosting and access, then list the main risks." },
      { title: "Stabilise", text: "Backups, monitoring and urgent security fixes come first." },
      { title: "Maintain", text: "Work moves through a test version before it reaches the live application." },
      { title: "Report", text: "You receive a record of what changed and what needs a decision." },
    ],
    faqs: [
      { question: "What is application maintenance?", answer: "It is the ongoing work that keeps software secure and usable after launch: fixing bugs, updating packages, checking databases and backups, monitoring errors and making small improvements." },
      { question: "Can you maintain an application built by another developer?", answer: "Usually, yes. We review the code, hosting and documentation first, then tell you what we can support and any risks we find." },
      { question: "How is it different from website maintenance?", answer: "Website maintenance mainly covers content, plugins, speed and search health. Application maintenance also covers business logic, user accounts, databases and connections to other systems." },
      { question: "What affects the cost?", answer: "The size of the application, the condition of the code, the number of integrations, required response times and how often you need changes. We quote after the first review." },
    ],
    related: [
      { label: "Web Application Development", href: "/services/web-application/" },
      { label: "Website Maintenance", href: "/services/website-maintenance/" },
      { label: "Software Development", href: "/services/software-development/" },
    ],
  },
  "website-maintenance": {
    summary:
      "Website maintenance is the regular care that keeps a business website secure, fast and up to date. It includes updates, backups, security checks, content changes and fixing problems that affect visitors or search visibility.",
    goodFit: [
      "Your WordPress core, theme or plugins have not been updated for months.",
      "Small text, price or image changes wait because nobody has time.",
      "Forms, links or pages have stopped working without anyone noticing.",
    ],
    deliverables: [
      { title: "Updates", text: "Core, theme, plugin and package updates, with a backup taken first." },
      { title: "Backups", text: "Scheduled copies stored away from the website, with restore checks." },
      { title: "Security Checks", text: "Malware scans, SSL and login reviews, and removal of unused plugins and accounts." },
      { title: "Content Changes", text: "Text, image, offer and page updates sent by your team." },
      { title: "Speed and Mobile Checks", text: "Image, caching and Core Web Vitals checks on important pages." },
      { title: "Link and Form Tests", text: "Broken links, enquiry forms and contact buttons are tested and repaired." },
    ],
    process: [
      { title: "Health Check", text: "We review updates, backups, security, speed and Search Console errors." },
      { title: "Clean Up", text: "Urgent issues are fixed and a reliable backup is set up." },
      { title: "Regular Care", text: "Updates, tests and content changes follow an agreed schedule." },
      { title: "Report", text: "You get a short summary of the work done and what we recommend next." },
    ],
    faqs: [
      { question: "What does website maintenance include?", answer: "It normally includes software updates, backups, security checks, uptime and speed checks, broken link fixes and small content changes. The exact list and schedule are agreed in your plan." },
      { question: "How often should a website be updated?", answer: "Apply security updates as soon as they are tested. For most business websites, plugins and backups should be checked at least monthly, and more often for online stores." },
      { question: "Will maintenance improve my Google ranking?", answer: "It can protect rankings by fixing errors, slow pages and broken links. Growing traffic usually also needs content and SEO work." },
      { question: "What happens if my website is hacked?", answer: "We isolate the problem, restore a clean copy where one exists, close the entry point and change access details. Recovery is much faster when recent backups are available." },
    ],
    related: [
      { label: "Application Maintenance", href: "/services/application-maintenance/" },
      { label: "WordPress Development", href: "/services/wordpress-development/" },
      { label: "Free Growth Audit", href: "/audit/" },
    ],
  },
} satisfies Record<string, ServiceContent>;

export type ServiceContentSlug = keyof typeof SERVICE_CONTENT;

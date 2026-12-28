// Customer names and private review links stay out of public project summaries.
export type Entry = {
  slug: string
  title: string
  summary: string
  intro: string
  sections: [string, string][]
  related: string[]
  prompt: string
  faq?: [string, string]
  external?: string
}

export const services: Entry[] = [
  {
    slug: 'business-website-design', title: 'Business website design',
    summary: 'Business websites for Salem companies that need clear service pages, examples of past work and a direct way for customers to enquire.',
    intro: 'A customer arriving from Google has three questions. Do you offer what I need? Do you serve my area? How do I reach you? We design the first screen around those decisions.',
    sections: [
      ['Plan the pages', 'We use the questions your team answers on calls to organise your services. Each page explains who the service suits, what is included and which details a customer should send.'],
      ['Show the work', 'A short project story helps a buyer judge fit. We pair approved photographs or examples with a description of what you delivered.'],
      ['Test the enquiry path', 'Before launch we check the phone link, WhatsApp conversation and enquiry form on mobile. A visitor should be able to contact the right person from the page they landed on.']
    ],
    related: ['business-website-delivery','landing-page-design','web-hosting'],
    prompt: 'Send your business name, service area and the three enquiries you want to receive most often.',
    faq: ['Can you redesign an existing website?', 'Yes. Share the current address and the pages customers use most. We can plan which URLs to keep, which content to revise and where redirects are needed.']
  },
  {
    slug: 'ecommerce-development', title: 'E-commerce development',
    summary: 'Plan an online store with product filters, stock handling, delivery options and a checkout flow tailored to your catalogue.',
    intro: 'A shop selling one-of-a-kind items needs a different buying process from a store selling the same shirt in six sizes. We start with your stock rules.',
    sections: [
      ['Build the catalogue', 'We agree on categories, product variants, images and filters using a sample of your inventory. A shopper can narrow the list using details that matter for that product.'],
      ['Choose how orders start', 'A fixed-price item can go straight to checkout. A made-to-order product might need an enquiry with a size, delivery postcode or reference image before you quote.'],
      ['Test unusual orders', 'We check what happens if payment fails, an item sells out or an address falls outside the delivery area. Your team can review these cases before accepting live orders.']
    ],
    related: ['portfolio-websites','ui-ux-design','web-hosting'],
    prompt: 'Share five sample products, how you track stock and the regions you deliver to.',
    faq: ['Can we start with enquiries and add payments later?', 'Yes. A catalogue can open a WhatsApp enquiry with the product name. We can scope online payments once pricing, delivery and returns are defined.']
  },
  {
    slug: 'saas-development', title: 'SaaS development',
    summary: 'Design a SaaS product with account access, dashboards and review workflows. See the Dywebix case study for The Venture Orbital.',
    intro: 'Start with one job a customer needs to finish. For a review platform, that job might run from a first submission to a published decision.',
    sections: [
      ['Define roles', 'We map what each person can see, edit and approve. For example, an applicant can submit evidence while a reviewer controls the final decision.'],
      ['Build the first workflow', 'We connect the intake form, stored records and dashboard so a user can save progress and return to the right step.'],
      ['Test the handover', 'We check incomplete records, duplicate submissions and changes in status. The first release can focus on one working process before subscriptions or extra modules are introduced.']
    ],
    related: ['the-venture-orbital','custom-software','ui-ux-design'],
    prompt: 'Tell us who uses your product, what they submit and what a finished result looks like.',
    faq: ['Do we need a subscription system in the first release?', 'Only if payment is part of the first workflow you need to test. A pilot can begin with invited users and defined access roles.']
  },
  {
    slug: 'portfolio-websites', title: 'Portfolio website design',
    summary: 'Present collections, photography and completed projects in a mobile-friendly portfolio with galleries, captions and item-specific enquiries.',
    intro: 'A visitor may remember one piece from a collection. A useful portfolio gives them a way to find it again and ask about it.',
    sections: [
      ['Choose a browsing path', 'A collector might browse by period or material. A prospective design client may prefer industry or project type. We organise the gallery around the way your audience looks for work.'],
      ['Give each piece context', 'Short captions, detail views and consistent image proportions help a visitor understand scale, materials or the work involved.'],
      ['Connect interest to an enquiry', 'We can include a reference number or project title in an enquiry so your team knows which piece a visitor means.']
    ],
    related: ['antique-shop','ecommerce-development','business-website-design'],
    prompt: 'Send a small collection of your work, a sample caption and the details customers usually ask for.',
    faq: ['What if a piece is already sold?', 'A portfolio can keep past pieces visible as examples. An availability label and an enquiry about similar work let visitors know what to expect.']
  },
  {
    slug: 'landing-page-design', title: 'Landing page design',
    summary: 'A focused page for a launch, demo or campaign, with mobile layouts, a clear offer and a measurable enquiry path.',
    intro: 'Someone who follows a campaign link should see the offer they clicked on and know what happens when they respond.',
    sections: [
      ['Match the message', 'We compare the campaign copy with the first heading, offer and call to action. A demo invitation should lead to a demo request, with the expected time and format visible.'],
      ['Answer objections', 'We place eligibility, key product details and examples near the relevant decision. A short form asks only for information your team needs to follow up.'],
      ['Check the response', 'We test successful submission, validation errors and confirmation. When analytics are agreed, we distinguish a click from a completed enquiry.']
    ],
    related: ['business-website-design','ui-ux-design'],
    prompt: 'Share the offer, the audience, where the traffic will come from and the action you want visitors to take.',
    faq: ['When is a full website better?', 'A landing page works for one offer. If visitors need to compare several services or explore your company history, a multi-page website usually gives them a clearer route.']
  },
  {
    slug: 'ui-ux-design', title: 'UI/UX design',
    summary: 'Map product flows and prototype forms, dashboards and mobile interfaces before committing to development.',
    intro: 'A form that looks simple when everything goes right can be difficult to use when a file is missing or a reviewer asks for a correction.',
    sections: [
      ['Trace a real task', 'We walk through one task with your team and mark the decisions, missing information and handovers that affect the customer.'],
      ['Prototype the difficult screens', 'We design loading, empty, error and success states alongside the main screen. We check whether a user can recover from a mistake without losing work.'],
      ['Prepare the handoff', 'The design can include reusable components, spacing and type rules, keyboard behaviour and responsive layouts for the development team.']
    ],
    related: ['the-venture-orbital','saas-development','landing-page-design'],
    prompt: 'Send the screen or task that causes the most confusion and tell us what users expect to happen.',
    faq: ['Can you work with our current product?', 'Yes. A focused design review can cover a single checkout, dashboard or onboarding flow while keeping your existing visual identity.']
  },
  {
    slug: 'custom-software', title: 'Custom software development',
    summary: 'Replace manual handovers with business applications, database-backed workflows, integrations and human-reviewed AI assistance.',
    intro: 'When a spreadsheet, a group chat and an inbox all hold different versions of one request, a shared record can make the next decision easier.',
    sections: [
      ['Model the records', 'We identify the fields, relationships and history each record needs. A sample export helps us find inconsistent identifiers and duplicate entries before migration.'],
      ['Connect existing tools', 'We map which system owns each field and what should happen when an integration fails. We scope imports, notifications and API connections around that map.'],
      ['Set decision boundaries', 'For AI-assisted tasks, we define what can be drafted or summarised and which decisions require a person. A reviewer can compare a suggestion with the original record.']
    ],
    related: ['the-venture-orbital','saas-development','web-hosting'],
    prompt: 'Describe one repetitive task and send an example with private information removed.',
    faq: ['Can we keep part of our current workflow?', 'Yes. We can start with one manual handover, such as converting an approved enquiry into a record, while leaving the rest of the process in place.']
  },
  {
    slug: 'web-hosting', title: 'Web hosting and migration',
    summary: 'Plan hosting for a website or application, including domain setup, HTTPS, migration checks and post-launch maintenance.',
    intro: 'A portfolio, an online store and an application with a database each have different hosting needs. We review what your site runs before choosing a setup.',
    sections: [
      ['Inventory the current setup', 'We list the domain, DNS records, email routes, application runtime and stored files. This helps separate a website move from any changes to company email.'],
      ['Prepare a staged move', 'We plan a backup, test the site on the destination and agree on a rollback point before switching traffic.'],
      ['Check the live domain', 'We test HTTPS, important URLs, forms and redirects. We also clarify who will manage renewals, backups and routine maintenance after launch.']
    ],
    related: ['business-website-design','custom-software'],
    prompt: 'Share your public URL, current hosting provider and any deadline. Please keep passwords and private keys out of your message.',
    faq: ['Can I keep my existing domain?', 'Usually, yes. A hosting migration can retain the domain while changing where the web records point. We review the current DNS configuration first.']
  }
]

export const projects: Entry[] = [
  {
    slug: 'the-venture-orbital', title: 'The Venture Orbital',
    summary: 'How Dywebix Technologies built a platform for structured business assessments, evidence review and publication of scored reports.',
    intro: 'A student project and a manufacturing business rarely have the same evidence available. The Venture Orbital needed a way to collect different inputs while keeping the review process consistent.',
    sections: [
      ['Five routes into one assessment', 'Dywebix built an intake process for educational institutions, student research teams, manufacturers, healthcare and service providers, and commercial ventures. A client selects the relevant route, submits operating data and attaches supporting files.'],
      ['From evidence to scores', 'Ten modules examine areas including market size, pricing, unit economics, competition, technical feasibility and brand equity. The platform expresses scores on a 0–100 scale. Supporting evidence limits the brand equity score, and AI flags gaps between reported claims and traction for review.'],
      ['Who makes the final decision?', 'A client can follow a submission in the dashboard. An administrator reviews the analysis, assigns final scores and controls publication. The platform can generate a Word report and send a summary by email.'],
      ['The implementation', 'A React interface handles intake and dashboard views. A FastAPI backend coordinates the review stages and stores records in PostgreSQL. Keeping publication separate from analysis gives reviewers a point to check the evidence before releasing a report.']
    ],
    external: 'https://ventureorbital.online/',
    related: ['saas-development','custom-software','ui-ux-design'],
    prompt: 'Tell us what your team reviews and who needs to approve the final result.'
  },
  {
    slug: 'antique-shop', title: 'An antique shop website and portfolio',
    summary: 'A Dywebix project pairing an antique shop’s business website with a dedicated portfolio for its collection.',
    intro: 'For an antique shop, the collection is often the first reason someone takes an interest. A prospective buyer also needs to know who is behind the shop.',
    sections: [
      ['The brief', 'The owner wanted a website for the business and a portfolio for its antiques. Those two requirements shaped the scope of the project.'],
      ['Two ways to explore the shop', 'Dywebix created both the business website and the portfolio. The website gives the shop an online identity, while the portfolio gives the owner a place to present the collection itself.'],
      ['The owner’s response', 'The owner gave Dywebix five stars on Google and mentioned both the business website and the portfolio in the review.'],
      ['A question for other collectors', 'Should visitors be able to browse past pieces alongside items for sale? Deciding that early helps separate a permanent portfolio from a live stock list.']
    ],
    related: ['portfolio-websites','business-website-design'],
    prompt: 'Tell us what you collect and how you would like visitors to explore it.'
  },
  {
    slug: 'business-website-delivery', title: 'A business website delivered early',
    summary: 'A business owner’s account of a Dywebix website project, from the finished design to delivery ahead of the agreed deadline.',
    intro: 'When the owner reviewed the finished business website, two details stood out to them. They liked the design, and they received the site earlier than expected.',
    sections: [
      ['The work', 'Dywebix Technologies designed and delivered a website for the business. The owner’s review focused on the visual presentation and the timing of the handover.'],
      ['The outcome', 'In a five-star Google review, the owner said the site arrived before the planned deadline. They also highlighted the team’s speed and reliability.'],
      ['Planning a similar launch', 'For a time-sensitive website, it helps to name the person who approves the design and agree on when the copy and photographs will be ready. If a launch is tied to an event, include that date in the first enquiry.']
    ],
    related: ['business-website-design','landing-page-design'],
    prompt: 'Share your planned launch date, the pages you need and which materials are ready.'
  }
]

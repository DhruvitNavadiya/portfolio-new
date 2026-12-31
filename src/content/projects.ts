import sizes from "./image-sizes.json";

/*
 * Every project on the site. A figure only appears with the basis for it.
 * Images live in public/work/<id>/: cover.webp, dots.png (its halftone), og.jpg and 01.webp onwards.
 */

export const AREAS = ["Warehouse", "Documents and data", "Support and web", "Images and video"] as const;
export type Area = (typeof AREAS)[number];

export type Project = {
  id: string;
  title: string;
  /** One sentence, used on cards and in search results */
  line: string;
  area: Area;
  /** Case study slug on operancelabs.com; its presence means the project was built with Operance Labs */
  company?: string;
  stack: string[];
  problem: string;
  built: string;
  parts: [title: string, text: string][];
  hard?: [title: string, text: string];
  result: string;
  facts?: [label: string, value: string][];
  /** One per gallery image, in file order */
  captions: string[];
  film?: boolean;
  demo?: "vote" | "hedge" | "rack";
  upwork?: string;
};

const UPWORK = "https://www.upwork.com/freelancers/~01c62dbeb138533025";

export const PROJECTS: Project[] = [
  {
    id: "rack-map",
    title: "3D Warehouse Rack Map",
    line: "A whole warehouse drawn in 3D from its stock codes, so you can search a shelf and walk to it on screen.",
    area: "Warehouse",
    company: "3d-warehouse-rack-map",
    stack: ["Three.js", "Next.js", "React", "TypeScript", "Firestore", "ChannelDock"],
    problem:
      "The warehouse system knew where everything was, but only as codes like PAL.3.33.B. To find out where that place is, or how full its aisle is, someone opened records one by one or walked over.",
    built:
      "We rebuilt the halls from the floor plan, a walkthrough video and photos, then filled the racks with live stock data. It runs inside the admin panel the team already uses, so there is nothing to install.",
    parts: [
      ["Type a code, go there", "The camera travels to the place you typed. Short forms work. A code that doesn’t exist is reported as unknown, and the map never guesses another one."],
      ["Four ways to look", "A view over the hall, a walk between the racks at eye level, one aisle laid flat, and a plain 2D table of the same places."],
      ["What is on this shelf", "Clicking a place shows its items with photo, seller, weight, size and units, and lets you step to the next bay without going back."],
      ["Find room", "One switch colours every bay by its share of places without stock, with counts per zone, aisle and level."],
    ],
    hard: [
      "Saying only what the data proves",
      "An empty record doesn’t prove an empty shelf. So the map says “no stock recorded”, not “free”. Passages and places out of reach are left out of the counts, so the numbers don’t promise room that isn’t there.",
    ],
    result:
      "A location code now leads to a picture of the place. The office can check any spot, and compare how full each zone is, without walking the floor.",
    facts: [["Views", "Overview, walk, front, 2D grid"], ["Graphics", "Three quality levels, chosen per device"], ["Languages", "Dutch and English"]],
    captions: [
      "One hall from above. Aisle signs show how many places have no stock recorded. All stock shown is sample data.",
      "The walk view, with location labels on the beams as on the real racks.",
      "Searching a code takes you to the place and opens what is stored there.",
      "The front view lays one aisle flat, so gaps are easy to spot.",
      "The small-item zone, with bins and cartons on shelving.",
      "The same walk in the dark theme.",
    ],
    film: true,
    demo: "rack",
  },
  {
    id: "fulfilment-platform",
    title: "3PL Fulfilment Platform",
    line: "Ten applications running one Dutch fulfilment operation, from the seller’s portal to the scanner on the floor.",
    area: "Warehouse",
    company: "3pl-fulfilment-platform",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Firestore", "Cloud Tasks", "Vertex AI", "BigQuery ML", "Railway"],
    problem:
      "One missing parcel can involve the seller, support, a carrier and the floor, and each needs a different view of the same events. All of them also leaned on one warehouse system with a limited number of calls.",
    built:
      "We built a separate application for each job and chose how data moves by how it is used: shared records for tickets, compressed snapshots for the catalogue, and queues for anything that should outlive a request.",
    parts: [
      ["One record, two views", "Seller chat and internal support share a single thread. The seller’s side leaves out internal notes, so there is no second copy to keep in step."],
      ["Queues for slow work", "Delayed emails, wake-ups and follow-ups run in workers that claim each message once, retry a limited number of times, and recover if a worker dies."],
      ["The parcel sorter as a data source", "Scans from the sorting machine are checked against carrier rules, and mismatches go straight to the operations screen."],
      ["Screens that don’t fight for data", "Terminals, wall TVs and dashboards read prepared snapshots instead of each asking the warehouse system."],
    ],
    hard: [
      "Keeping AI away from the final write",
      "Models suggest reply text, read labels and judge supplier names. Fixed rules decide what is allowed, and staff confirm anything that matters.",
    ],
    result:
      "Office staff, floor supervisors and about 350 sellers work from the same records, each through a screen made for their job.",
    facts: [["Scope, November 2026", "10 applications, 4 scheduled workers"], ["Serves", "About 350 e-commerce sellers"], ["Connects", "ChannelDock, Gmail, WhatsApp, Moneybird"]],
    captions: [
      "Seller workspaces, active queries and accounts needing attention on one dashboard.",
      "The sorter monitor catches misrouted parcels and rejected labels.",
      "Sellers reply in the same thread the office works from.",
    ],
  },
  {
    id: "document-ai",
    title: "Document AI",
    line: "Six scanned onboarding documents in, one checked payroll row out, with a person asked only when papers disagree.",
    area: "Documents and data",
    company: "document-ai",
    stack: ["Vision models", "Serverless jobs", "Page caching", "Excel export"],
    problem:
      "Someone in HR read six scans per new employee, retyped about fifteen fields and reconciled the ones that appear twice. HR put that at fifteen to twenty minutes a person, or roughly twelve hours for a group of forty.",
    built:
      "Folders go in by the hundred. Each page is classified and read, the same field is compared across documents, clear values are written, and unclear ones go to a person with the evidence beside them. What comes out is the client’s own payroll template, filled.",
    parts: [
      ["Reads the page, not the filename", "Six files, one combined PDF or a phone photo all end up in the right place, even when badly named."],
      ["Nothing is read twice", "Readings are cached per page. Adding one late document to a group of forty re-reads one page, not four hundred."],
      ["Every value has a receipt", "Each field names its document and page, and one click opens that scan."],
      ["A log that isn’t a second database", "It records that a named person confirmed a named field, never the value itself."],
    ],
    hard: [
      "Two documents disagree",
      "Reading was the easy part. When enough documents agree, the value is written. A lone mismatch is overruled but kept on record. With no majority, the system refuses to choose and asks a person.",
    ],
    result:
      "It is in production use. In the run shown, 98% of fields were filled without anyone touching them. The twelve hours saved per forty people is HR’s own estimate; the hosting saving comes from usage logs.",
    facts: [["Output", "54 columns per person"], ["Filled automatically", "98% of fields, in the run shown"], ["Hosting saved", "About $2,700 a year against an always-on server"], ["Cost between intakes", "$0"]],
    captions: [
      "Which people need a human, and which don’t.",
      "Three documents agree and the value is written. Two against two, and nothing is.",
      "An assumed value is marked amber wherever it appears.",
      "The finished sheet, and the record of who confirmed what.",
    ],
    demo: "vote",
  },
  {
    id: "ops-command-hub",
    title: "Operations Hub",
    line: "Email, WhatsApp, finance and contracts for a warehouse office, in one place, with AI that drafts and people who decide.",
    area: "Warehouse",
    company: "3pl-operations-hub",
    stack: ["Next.js", "TypeScript", "Firestore vector search", "Gemini", "Cloud Tasks", "Gmail API", "Twilio", "Moneybird"],
    problem:
      "Support staff switched between inboxes to answer one shipment question. Finance matched bank statements by hand. Nobody could easily see who had done what.",
    built:
      "Gmail, WhatsApp and seller tickets come into one queue with the order and shipment beside them. Finance and contracts have their own review screens and permissions.",
    parts: [
      ["Drafts based on past replies", "The hub finds similar replies that staff already sent and drafts from them. New knowledge from closed tickets needs staff approval first."],
      ["A claim, followed to the carrier", "Carrier emails are sent once, retried when they fail, and the answers are read to move the case forward. Staff get a short undo window."],
      ["Rules first, AI second", "Amount and date rules decide which payments can match an invoice. AI only judges the supplier name inside that shortlist."],
      ["Contracts you can check later", "An emailed code confirms the signer, and the PDF is fingerprinted so later changes show."],
    ],
    hard: [
      "Never sending the same email twice",
      "Retries are normal, duplicates are not. Each message is claimed in a transaction before it is sent, abandoned claims are recovered, and real failures are shown to a person.",
    ],
    result:
      "Agents handle support and carrier follow-up in one place, and finance can see why a match was suggested before approving it.",
    captions: [
      "Gmail, WhatsApp and seller portal threads in one workspace, with live order lookup.",
      "Suggestions appear in the reply box, where staff edit them before sending.",
      "Missing invoices, bank matching and overdue balances in one queue.",
      "Ticket intake, response times and backlog.",
      "Contract signing with an emailed code and a full history.",
    ],
  },
  {
    id: "ai-returns-kiosks",
    title: "Returns Terminal and Kiosks",
    line: "Photograph a scuffed parcel label and get the right order, the seller’s instructions and one safe booking.",
    area: "Warehouse",
    company: "ai-returns-terminal",
    stack: ["Next.js", "TypeScript", "Gemini", "ZXing", "Cloud Storage", "PWA"],
    problem:
      "Labels arrive torn or smudged, every seller has different rules, and warehouse Wi‑Fi drops. Trying again must never book the same return twice.",
    built:
      "A phone app separates reading the label from booking the return. Tablets on the floor handle clocking in, breaks and borrowing scanners, with no desktop login.",
    parts: [
      ["Finds the order from a bad label", "The app repairs common reading mistakes and matches on tracking codes, order references and customer details. Unclear parcels go to an exceptions shelf."],
      ["Inspect first, write once", "Staff read the seller’s instructions, count items and photograph damage. Only the last step writes, and the app reads the result back to check it."],
      ["No second photo needed", "The label reading travels with the parcel through each step, so the same image is never paid for twice."],
      ["Kiosks for the floor", "QR badges for shifts, breaks and scanners, with sound and vibration to confirm a scan."],
    ],
    hard: [
      "Reads can repeat, writes can’t",
      "If the first answer is slow, the app asks again and takes whichever comes back first. That is safe for looking something up. For a booking it would be a disaster, so bookings use a lock and a check instead.",
    ],
    result:
      "Bench staff follow the same steps from label to booking, even when a parcel needs a closer look.",
    facts: [["Tests", "More than 400 scanner cases, plus a set of label photos"], ["Hardware", "Phones, tablets, QR badges, barcode readers"]],
    captions: [
      "The seller’s instructions and shelf location appear before the parcel is opened.",
      "Every item is counted first. Only the final confirmation writes.",
      "Damaged labels wait on the exceptions shelf with a reading score.",
      "A kiosk for breaks, using a barcode reader or the camera.",
      "One screen for the shipping label, one for clocking in.",
    ],
    demo: "hedge",
  },
  {
    id: "warehouse-shift-board",
    title: "Shift Board and Forecast",
    line: "Tells a supervisor whether the floor will finish before the next carrier pickup, and puts the pace on the wall.",
    area: "Warehouse",
    company: "warehouse-shift-board",
    stack: ["Next.js", "TypeScript", "Recharts", "BigQuery ML", "TimesFM", "Railway"],
    problem:
      "The warehouse system had raw events. Supervisors needed an answer: is the backlog going to clear before the truck comes? Live screens also shared a limited number of calls with every other app.",
    built:
      "Workers collect changes and prepare snapshots that every screen reads. When the call budget runs low, the less important refreshes slow down first.",
    parts: [
      ["Pace against the clock", "Current picking speed sits next to the speed needed for each carrier’s cut-off."],
      ["A forecast that has to earn its place", "A simple hourly model is the baseline. Google’s TimesFM is blended in only for periods where it proved more accurate."],
      ["Scans become activity", "Raw events are grouped into picking, packing and transfers. Identical orders are grouped too, so they can be picked together."],
      ["Different screens for different jobs", "Wall TVs show progress, tablets hand out batches, and supervisors see the detail."],
    ],
    hard: [
      "Many screens, one budget",
      "If each screen asked the warehouse system directly, they would use up the allowance. They all read one prepared snapshot, and the workers count what each refresh costs.",
    ],
    result:
      "Supervisors can see where the floor is falling behind and which pickup is at risk while there is still time to act.",
    captions: [
      "Picking speed now, against the pace needed for every cut-off.",
      "The day’s target, what has shipped, and the projected total.",
      "Picking pace, new orders and shipping progress, kept apart.",
      "The wall TV scoreboard for picking and packing.",
      "Activity per person, next to the health of the data feed.",
    ],
  },
  {
    id: "workforce-planner",
    title: "Workforce Planner",
    line: "Builds a warehouse roster and can explain every shift it gave, and every one it didn’t.",
    area: "Warehouse",
    company: "warehouse-workforce-planner",
    stack: ["TypeScript", "Next.js", "React", "Firestore", "Web Push", "PWA"],
    problem:
      "Spreadsheet rosters hid why someone was scheduled, and changes sent by message left people unsure which version was current.",
    built:
      "Managers set how many people each role needs and when. The planner proposes a week, managers adjust it, and publishing sends each person their own schedule.",
    parts: [
      ["The same input gives the same roster", "Fixed patterns go first, then the biggest gaps. Ties are broken the same way every time."],
      ["Reasons for every no", "Someone who wasn’t scheduled has a reason beside their name: on leave, not enough rest, or at their weekly hours."],
      ["Drafts stay private", "Staff see a week only when it is published, all at once. The app covers availability, leave and swapping shifts in Dutch and English."],
      ["Plan against reality", "Published shifts are compared with clock-in and break times before hours are exported."],
    ],
    hard: [
      "No AI, on purpose",
      "A roster has to be explained to the person who got the bad shift. A scoring method that can be replayed and tested does that. A model that just answers doesn’t.",
    ],
    result:
      "Managers get a week they can check and defend. Staff have one place to look for the current version.",
    captions: [
      "The draft week, with coverage gaps visible before publishing.",
      "Target hours and the roles that need cover.",
      "An employee’s schedule after publishing.",
      "Availability, with a reusable weekly pattern.",
      "Hours worked next to picking, packing and returns figures.",
    ],
  },
  {
    id: "b2b-seller-portal",
    title: "Seller Portal",
    line: "Online shops trace a missing parcel, file a claim and follow the credit themselves, without emailing the warehouse.",
    area: "Warehouse",
    company: "b2b-seller-portal",
    stack: ["Next.js", "React", "TypeScript", "Firebase", "Firestore", "Zod"],
    problem:
      "Shipment history, carrier evidence and credits lived in three systems, and every seller had to ask someone to look. Competing shops share the same warehouse, so nobody may see another’s data.",
    built:
      "A portal on top of live order data and the same support records the office uses. The server works out which shop you belong to from your sign-in, on every request.",
    parts: [
      ["Claims that start half filled in", "Pick a shipped order and the claim already has its details. Damage claims ask for photos first."],
      ["Claim and credit together", "Carrier answers update the case, and sellers see which credits are open and which are already on an invoice."],
      ["The same thread as the office", "Replies land in the record the support team works from. Internal notes never leave the staff side."],
      ["Shops manage their own people", "Sign-in by email link, with colleagues joined by company domain."],
    ],
    hard: [
      "Privacy the interface can’t break",
      "Hiding a field on screen isn’t protection. The server checks ownership before it fetches anything, and only named seller-facing fields can leave it.",
    ],
    result: "Sellers file and follow claims on their own, and support sees the same updates they do.",
    captions: [
      "Open investigations, updated as carriers reply.",
      "Shipped orders, with open investigations marked.",
      "Which credits are open, and which are on an invoice.",
      "Support messages in the same record the office uses.",
      "Team access, managed by the shop itself.",
    ],
  },
  {
    id: "ampere",
    title: "Ampere Support",
    line: "A support bot that answers only from your documents and hands over to a person when it isn’t sure.",
    area: "Support and web",
    company: "ampere-support",
    stack: ["Next.js", "Node.js", "Socket.IO", "Together AI", "LangChain", "SQLite", "Firebase"],
    problem:
      "Support bots fail in familiar ways: they invent answers, they trap people with no way to reach a human, and they pass on cases with no history.",
    built:
      "Three parts: a chat widget, a backend that answers from company documents, and a live dashboard for agents.",
    parts: [
      ["Answers with sources", "The bot answers from the knowledge base and shows which entries it used and how well they matched."],
      ["The agent knows who is asking", "Name, email and plan are looked up on the server and attached to the ticket."],
      ["Handover in the same window", "The agent joins the chat the customer is already in, with everything above it."],
      ["Failures become a to-do list", "Questions the bot couldn’t answer are collected, so the documents can be improved."],
    ],
    hard: [
      "Assuming it will be wrong",
      "Every answer is checked before it is sent. If it reads like a failure, a button to reach a person appears on that message, at the moment the bot stops being useful.",
    ],
    result:
      "There is always a way to a person, and agents never start from zero. If a key is missing, the service falls back instead of going down.",
    captions: [
      "Widget, answer engine and agent dashboard.",
      "The agent sees the plan and the transcript before replying.",
      "Every failed answer becomes a task for the knowledge base.",
    ],
  },
  {
    id: "proptrader",
    title: "PropTrader",
    line: "Property valuations that show what moves the price, and let you argue with it.",
    area: "Documents and data",
    company: "proptrader-avm",
    stack: ["Next.js", "TypeScript", "Fastify", "Supabase", "Vertex AI", "RentCast"],
    problem:
      "Valuation tools hand you a number with no way to question it. Owners of several properties have no single view, and no way to ask what happens if rates move.",
    built:
      "You enter an address and a few details, by typing or by voice. The system finds comparable sales, adds local changes, and builds a ten-year projection from many simulated outcomes.",
    parts: [
      ["Each reason has a price", "A new metro line or a change in interest rates is listed with what it adds, in money and percent."],
      ["Several properties, one balance", "Total value at live exchange rates, twelve months of growth, and a card per property."],
      ["What if rates rise", "Shift interest rates or local demand and see the simulated sale value against the baseline."],
      ["Reports to take with you", "Valuations and scenarios export as PDF."],
    ],
    result: "A valuation you can question, and a portfolio you can test, before talking to a lender or a buyer.",
    facts: [["Projection", "Ten-year Monte Carlo curve"], ["Data", "US listings and RentCast comparables"]],
    captions: [
      "Address, details, valuation, property passport.",
      "Each driver, with what it is worth.",
      "Several properties as one live balance.",
      "Testing a property against rates and demand.",
      "Market news and discussion.",
    ],
  },
  {
    id: "terrascope",
    title: "TerraScope",
    line: "Turns zoning PDFs into a building concept and a cost estimate, where every limit links back to its page.",
    area: "Documents and data",
    company: "terrascope-ai",
    stack: ["Next.js", "FastAPI", "Supabase", "RAG"],
    problem:
      "Working out what can be built on a plot means reading zoning rules and title deeds, copying limits into a sheet, and pricing it from experience. The link to the original document gets lost along the way.",
    built:
      "One workspace from documents to report. Text is pulled out piece by piece and a person accepts or rejects each one before it counts.",
    parts: [
      ["Limits that keep their source", "Height, coverage and setbacks are shown with the sentence they came from."],
      ["Several concepts, scored", "Options are compared on privacy, view, buildability, cost and rules, so the trade-off is visible."],
      ["Tables read as data", "Scanned schedules become rows the rest of the system can calculate with."],
      ["A report that carries it all", "The final document holds the accepted facts, the chosen concept and the cost."],
    ],
    hard: [
      "The model never invents a cost",
      "Costs are calculated, not written by AI. They come as a range with a confidence level, and a missing input is named instead of quietly assumed.",
    ],
    result: "A feasibility report where a reviewer can trace each limit to a page and see how sure the estimate is.",
    captions: [
      "Each piece of text is accepted or rejected.",
      "Every limit keeps the snippet it came from.",
      "Scanned schedules become usable data.",
      "Several concepts, each scored.",
      "Costs shown with their uncertainty.",
    ],
  },
  {
    id: "imagen",
    title: "Imagen",
    line: "More than ten AI media tools behind one backend, built for jobs that take minutes, not seconds.",
    area: "Images and video",
    company: "imagen",
    stack: ["Python", "WebSockets", "OpenAI", "Gemini", "Fal AI", "Whisper", "Cloudflare R2"],
    problem:
      "Image, video, captions, transcripts and conversion each lived in a different tool, and long jobs broke whenever a request couldn’t be held open.",
    built:
      "Every feature is its own workflow. A Python backend runs the job, keeps its state, retries failures and reports progress live.",
    parts: [
      ["The gallery is the workspace", "New images arrive in the feed, and you generate from there."],
      ["From picture to prompt", "Upload an image or video and get a prompt you can edit and run again."],
      ["First frame, last frame", "Give a start and an end image and it generates the video between them."],
      ["Captions and transcripts in bulk", "Several caption styles at once, and transcripts straight from a link."],
    ],
    result: "Long jobs finish without someone watching them, and every result is stored and reusable.",
    captions: [
      "How the interface, jobs, AI services and storage fit together.",
      "The gallery, with generation in the feed.",
      "Video from a first and last frame.",
      "Ten caption styles for one upload.",
      "Turning an image back into an editable prompt.",
    ],
    upwork: `${UPWORK}?p=2016215245298167808`,
  },
  {
    id: "autogenix",
    title: "AutogeniX",
    line: "A team of agents that builds and launches complete websites, and rejects its own work when it looks generic.",
    area: "Support and web",
    company: "autogenix",
    stack: ["Python", "Multi-agent", "Next.js", "HTML and CSS", "GitHub API", "Vercel"],
    problem:
      "Generating a site in one go gives you a plain design, broken links and a pile of fixing. The hard question is whether one system can make fifty sites that don’t look alike.",
    built:
      "Each agent owns one stage, from requirements and design to code, review and launch. When something fails, only that part is redone.",
    parts: [
      ["More than a homepage", "Features, galleries, questions, working upload tools and translated versions."],
      ["A different look per subject", "One system made a dark product page, a plain utility site and an evidence-board layout."],
      ["Ends with a live link", "The project is pushed to a repository and deployed."],
    ],
    hard: [
      "Teaching it to dislike sameness",
      "The system picks its own colours, type and layout, then checks whether the result feels repeated. If it does, it starts that design again.",
    ],
    result: "More than 50 websites generated, several of them running on live domains.",
    facts: [["Built so far", "50+ websites"]],
    captions: [
      "Section depth, different styles and translated pages.",
      "Brand identity carried across the page.",
      "A task-first layout, balanced with explanation.",
      "A separate visual language for another subject.",
    ],
    upwork: `${UPWORK}?p=2022718952231931904`,
  },
  {
    id: "dressr",
    title: "Dressr",
    line: "Puts one garment on many models, poses and angles, and keeps it the same garment every time.",
    area: "Images and video",
    company: "dressr",
    stack: ["Image generation", "Video generation", "Batch pipeline"],
    problem:
      "A clothing shop needs the same item on several models, in several poses, for its catalogue and its ads. A photo shoot per variation doesn’t scale, and the results drift apart.",
    built: "A set of eight connected workflows around one garment, from a quick swap to finished marketing images.",
    parts: [
      ["Choose what changes", "Swap the full outfit, top and bottom, or front and back, in quick or pro quality up to 4K."],
      ["Change without starting over", "Edit a finished image, change the pose or angle, enlarge it or turn it into video."],
      ["Made for whole catalogues", "Runs in batches, with formats for product pages and for social media."],
    ],
    result: "Product images that match each other across the catalogue, without a shoot for each variation.",
    facts: [["Workflows", "8"], ["Quality", "Quick and pro, up to 4K"]],
    captions: ["Eight workflows around a single garment.", "Scope, quality and size chosen per swap.", "From styling by hand to repeatable output."],
  },
  {
    id: "linktap",
    title: "LinkTap",
    line: "Shows which single post sent a visitor, not just which platform.",
    area: "Documents and data",
    company: "linktap",
    stack: ["Next.js", "TypeScript", "Firebase", "BigQuery"],
    problem:
      "Social platforms stop counting at the click. Visits arrive as one block, so you can’t tell which post brought them or what happened next.",
    built: "You create a trackable link for one platform, account, video and campaign. Each click flows into BigQuery and back into a dashboard.",
    parts: [
      ["A link per post", "Traffic leads back to one piece of content instead of a whole channel."],
      ["When, where and on what", "Clicks by hour, country, city and device."],
      ["Engagement beside clicks", "Likes, comments and views, split by reels, carousels and images."],
    ],
    result: "You can compare posts by the visits they sent and see what changed between periods.",
    facts: [["Note", "Dashboard figures are from demonstration accounts"]],
    captions: ["Create a link, share it, see what it returned.", "Traffic by platform, country, device and time.", "Engagement next to click data."],
  },
  {
    id: "seo-automation",
    title: "SEO Automation Platform",
    line: "From one keyword to a live page in twelve languages, with a person choosing at each step.",
    area: "Support and web",
    company: "seo-automation-platform",
    stack: ["Next.js", "TypeScript", "Fastify", "GitHub API"],
    problem:
      "Making search content for several sites means repeating the same steps per site, page and language, usually in as many tools as there are steps.",
    built: "One guided flow: pick the sites, generate, refine titles, review the structure, publish, translate.",
    parts: [
      ["Shows its work", "You see how many search results it read, not only a progress bar."],
      ["AI proposes, a person picks", "Several titles and descriptions are drafted from live search results. Someone chooses."],
      ["Checked before it ships", "The page structure is reviewed first, so a broken section is caught before the site is."],
      ["Reusable across brands", "A new site or page type is a setting, not new code."],
    ],
    result: "Research, writing, review, publishing and translation run as one flow across several sites.",
    facts: [["Languages", "12"]],
    captions: ["From keyword to live page in five steps.", "AI drafts the options and a person selects.", "Twelve languages, published back to the repository."],
  },
  {
    id: "feedback-analyzer",
    title: "Customer Feedback Analyzer",
    line: "Reads each piece of feedback, sends it to the right team and thanks the customer, in one workflow.",
    area: "Support and web",
    company: "customer-feedback-analyzer",
    stack: ["n8n", "Airtable", "Slack", "Gmail", "LLM prompting"],
    problem: "Feedback sat in an inbox until someone read it, decided what it was about and maybe replied.",
    built: "Six connected steps in n8n: the form, AI sorting, routing rules, an Airtable record, a Slack message and an email back.",
    parts: [
      ["Sorted by meaning", "AI reads what it is about and how urgent it is, whatever box was ticked."],
      ["Rules you can read", "Routing is written as plain conditions, so Monday and Friday are treated the same."],
      ["Told where they already look", "The team gets a Slack message with the details. The customer gets an email."],
    ],
    result: "Feedback reaches the right team as it arrives, customers get a reply, and there is one record of it all.",
    captions: ["Sorting, routing and replying in one workflow.", "Each step does one job and can be inspected."],
  },
  {
    id: "video-cloning",
    title: "AI Video Cloning",
    line: "Takes a video link or a topic, plans the scenes, and produces and posts a new video, all from Discord.",
    area: "Images and video",
    stack: ["Python", "FFmpeg", "Gemini", "Discord.py", "Instagram API"],
    problem: "Recreating a video style by hand means studying each scene, writing prompts, generating clips and stitching them together.",
    built:
      "One flow studies an existing video: it finds the scene changes and writes a plan for rebuilding it. The other starts from a topic and writes the script first. Both end in the same production steps.",
    parts: [
      ["Scenes that fit the model", "Video models have a maximum length, so the planner splits long scenes and keeps characters and light consistent."],
      ["Discord as the control room", "Start a job, watch its progress and get the video in the same chat."],
      ["Posting included", "The finished video gets a caption and can go to Instagram."],
    ],
    result: "One command goes from a link or an idea to a finished video.",
    captions: ["The flow that starts from an existing video.", "The flow that starts from a topic and a script."],
    upwork: `${UPWORK}?p=2017503603302031360`,
  },
  {
    id: "comic-book",
    title: "Comic Book Generator",
    line: "Turns family photos into an illustrated children’s story you can flip through page by page.",
    area: "Images and video",
    stack: ["Python", "Multimodal AI", "HTML5 Canvas", "PDF export"],
    problem: "A personal storybook only works if the child still looks like the child on every page.",
    built: "The system keeps each person’s features and one art style across a ten-part story, then puts it in a flipbook.",
    parts: [
      ["The same faces throughout", "Parents and child stay recognisable from the first page to the last."],
      ["A story that fits the age", "Ten connected parts, written around a theme you choose."],
      ["A book, not a file", "Pages turn, with day and night themes, and the book exports to PDF."],
    ],
    result: "Photos go in, and a finished book you can read on screen or print comes out.",
    captions: ["The opening spread.", "A generated chapter in a science-fiction style.", "The same tool with a different art style."],
    upwork: `${UPWORK}?p=2016219241819762688`,
  },
  {
    id: "comfy-face",
    title: "ComfyUI Face Blend",
    line: "A ComfyUI workflow that blends two parents’ photos into a realistic picture of a baby.",
    area: "Images and video",
    stack: ["ComfyUI", "SDXL", "IPAdapter FaceID", "InsightFace", "CLIP Vision"],
    problem: "Simple face mixing gives you a stranger. The result has to carry something of both parents and still look like a photo.",
    built: "InsightFace and FaceID read identity from each photo, CLIP Vision adds the overall look, and SDXL makes the final image.",
    parts: [
      ["Identity from both photos", "Each parent’s features are read separately, then balanced."],
      ["Every step visible", "The whole process is a graph, so any part can be adjusted without touching the rest."],
    ],
    result: "One reusable workflow: two photos in, one portrait out.",
    captions: ["The full node graph in ComfyUI."],
    upwork: `${UPWORK}?p=2017675634148597760`,
  },
  {
    id: "pinterest-blog",
    title: "Pinterest Blog AI",
    line: "Writes a lifestyle post and makes its pictures at the same time, ready for Word or a website.",
    area: "Images and video",
    stack: ["Python", "OpenAI", "DALL·E", "DOCX export", "JSON"],
    problem: "Lifestyle posts need a certain voice and pictures that match, and both usually take separate tools.",
    built: "You enter a topic. Text and images are generated side by side and arrive as one post you can edit.",
    parts: [
      ["Text and pictures together", "Both run at once, so you wait for the slower one, not for both."],
      ["Edit before you export", "The content and the preview sit next to each other."],
      ["Two ways out", "A formatted Word file, or structured data for a website."],
    ],
    result: "One topic becomes a complete illustrated post.",
    captions: ["Start from a topic or a suggestion.", "Edit the content next to its preview.", "The same editor in dark mode."],
    upwork: `${UPWORK}?p=2018377454311133184`,
  },
  {
    id: "resume-dashboard",
    title: "Agency Resume Dashboard",
    line: "Recruitment agencies upload CVs, AI reads them, and duplicates are caught before they reach the database.",
    area: "Documents and data",
    stack: ["Next.js", "TypeScript", "Node.js", "OpenAI API", "Notion API"],
    problem: "Several agencies send the same candidates, and someone has to notice before the company pays for one twice.",
    built: "Agencies drop in PDF files. The details are read into fields, checked against everyone already on file, and saved to one Notion database.",
    parts: [
      ["Many files at once", "Each CV becomes a record that can be corrected before saving."],
      ["Duplicates flagged at upload", "The agency sees straight away that a candidate is already known."],
      ["One place to look", "The hiring team works from the Notion database it already uses."],
    ],
    result: "A single clean list of candidates, whichever agency sent them.",
    captions: ["The upload screen. Screens with candidate details are not shown, to protect their privacy."],
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);

/** Gallery images with their real sizes, so the page never jumps while they load */
export const gallery = (p: Project) =>
  (sizes as Record<string, number[][]>)[p.id].map(([width, height], i) => ({
    src: `/work/${p.id}/${String(i + 1).padStart(2, "0")}.webp`,
    width,
    height,
    caption: p.captions[i],
  }));

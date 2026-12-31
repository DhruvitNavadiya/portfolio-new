import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DEMOS } from "@/components/demos";
import { gallery, getProject } from "./projects";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  /** The project it came from; its picture is used for the post too */
  project: string;
  body: ReactNode;
};

function Shot({ project, n, sizes = "(min-width: 1024px) 896px, 100vw" }: { project: string; n: number; sizes?: string }) {
  const { caption, ...img } = gallery(getProject(project)!)[n - 1];
  return (
    <figure>
      <Image {...img} alt={caption} sizes={sizes} className="w-full h-auto" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export const POSTS: Post[] = [
  {
    slug: "when-two-documents-disagree",
    title: "When two documents disagree",
    description: "Reading scans with AI is the easy part. The real work is deciding what to do when an ID card and a contract give different dates of birth.",
    date: "2026-12-31",
    minutes: 4,
    project: "document-ai",
    body: (
      <>
        <p>
          We built a system that reads onboarding paperwork for an HR team. Each new employee sends six scans: an ID, a tax record, three statutory forms and a contract. The system reads them and fills in one payroll row.
        </p>
        <p>
          When people hear that, they ask how well the AI reads a bad scan. It’s a fair question, and it wasn’t the hard one. The hard one came the first time two documents gave different answers for the same person.
        </p>
        <h2>Picking one is the wrong instinct</h2>
        <p>
          The easy fix is to rank the documents: the ID wins, then the tax record, then the rest. Or to ask the model which one it trusts. Both give you an answer every time, and that is the problem. A wrong date of birth looks exactly like a right one once it’s in a spreadsheet cell.
        </p>
        <p>So we let the documents vote, and we gave the vote a third result besides yes and no: ask someone.</p>
        <DEMOS.vote />
        <p>
          The demo uses a simplified version of the rule. If enough documents agree, the value is written. If one document stands alone against a firm majority, it’s overruled. If there is no clear majority, nothing is written.
        </p>
        <h2>Three details that mattered more than the model</h2>
        <p>
          <strong>Agreement isn’t proof.</strong> Set all four documents to 31 June. They agree perfectly, on a day that doesn’t exist. Every value also has to pass a format check for its own field.
        </p>
        <p>
          <strong>Overruled doesn’t mean deleted.</strong> When one document loses the vote, the system keeps the disagreement on the field. Someone checking later can see that the contract said May, and decide whether the contract needs fixing.
        </p>
        <p>
          <strong>A question needs its evidence.</strong> “Please check this field” sends a person back to the folder to search. So each question shows every reading and the page it came from. One click opens the scan.
        </p>
        <Shot project="document-ai" n={2} />
        <h2>What it changed</h2>
        <p>
          In the run we measured, 98% of fields were filled without anyone touching them. I like the other 2% more. Those are the fields where a system that always answers would have been confidently wrong, and where a person now spends their time.
        </p>
        <p>
          If you’re building something like this, decide what happens when your sources conflict before you choose a model. That decision will outlast the model.
        </p>
      </>
    ),
  },
  {
    slug: "ask-twice-use-the-first-answer",
    title: "Ask twice, use the first answer",
    description: "How a returns app stays quick when the service behind it is slow, and the one place where the same trick would do real damage.",
    date: "2026-12-31",
    minutes: 3,
    project: "ai-returns-kiosks",
    body: (
      <>
        <p>
          At a returns bench, someone photographs a parcel label and waits for the app to find the order. Most of the time the answer comes quickly. Now and then the service behind it takes several seconds, for no reason you can see or fix.
        </p>
        <p>Several seconds doesn’t sound like much. With a parcel in one hand and a queue behind you, it’s long enough to think the app is broken and press the button again.</p>
        <h2>Slow is usually bad luck</h2>
        <p>
          When most answers are quick and a few are very slow, the slow ones are often just unlucky. They landed on a busy machine or a bad connection. Ask again and you’ll probably get a normal answer.
        </p>
        <p>
          So the app does the second press for you. If the first request hasn’t come back after a short wait, it sends another and uses whichever finishes first. Engineers call this a hedged request.
        </p>
        <DEMOS.hedge />
        <p>
          The waiting time is the part to get right. Ask again too early and you double your traffic for nothing. Ask too late and you’ve already lost the time. A good starting point is just past your normal response time, so the second request only happens when something is off.
        </p>
        <h2>Now switch the demo to “Book a return”</h2>
        <p>
          Looking something up twice is harmless. Booking it twice means one parcel becomes two returns, and a shop owner’s stock is wrong until somebody finds out why.
        </p>
        <p>
          It’s the same network and the same slow service, but the opposite rule. When a booking is slow, the app doesn’t send it again and hope. It locks the order, writes once, and reads the result back to see what actually happened.
        </p>
        <Shot project="ai-returns-kiosks" n={5} />
        <h2>The question to ask first</h2>
        <p>
          For every call your app makes, ask: what happens if this runs twice? If the answer is “nothing”, you can be generous with second tries. If the answer is “someone has to clean it up”, you need a lock and a check, and no amount of speed makes up for that.
        </p>
      </>
    ),
  },
  {
    slug: "drawing-a-warehouse-from-its-codes",
    title: "Drawing a warehouse from its codes",
    description: "PAL.3.33.B is a perfectly good address, and nobody can picture it. How we turned a list of codes into a building you can walk through.",
    date: "2026-12-31",
    minutes: 4,
    project: "rack-map",
    body: (
      <>
        <p>
          Every place in a warehouse has a code. PAL.3.33.B means pallet racks, aisle 3, bay 33, level B. The system knows it, the label on the beam shows it, and people who work there for years can walk straight to it.
        </p>
        <p>Everyone else sees a list. If you work in the office, a list of codes can’t tell you whether the aisle is nearly full, or what is stored next to a certain pallet.</p>
        <p>But that list is almost a drawing. The code already holds the coordinates.</p>
        <DEMOS.rack />
        <h2>An unknown code is an answer</h2>
        <p>
          Try the last example button. That bay doesn’t exist in this small building, and the demo tells you so. It would be easy to jump to the nearest match, and it would look helpful. But someone who typed one wrong digit would then be looking at the wrong shelf, and trusting it.
        </p>
        <p>Being loose about how you write a code is fine: capitals, dots, dashes and spaces don’t matter. Guessing which place you meant is not.</p>
        <h2>“Empty” is a promise</h2>
        <p>
          Some boxes in the demo are only outlines. We first wanted to call those places free. Then we asked what the data really says, and it says that no stock is recorded there. There could still be a pallet that nobody scanned.
        </p>
        <p>So the map says “no stock recorded”. It’s a slightly clumsy label, and it’s true, which matters when somebody is about to send a forklift there.</p>
        <Shot project="rack-map" n={3} />
        <h2>Making it run on an ordinary office PC</h2>
        <p>
          The real map draws whole halls, so it can’t assume a gaming computer. It checks the device first and picks one of three quality levels. If it gets slow, it steps down on its own. When nothing moves, it draws nothing. And where 3D isn’t available, you get a flat grid with the same data.
        </p>
        <p>
          The stock numbers have a budget too. Reading every location takes more than two hundred calls to the warehouse system, and other apps share that allowance. So a whole zone comes from a saved copy that shows its age, and a single aisle is read fresh when you open it.
        </p>
        <p>
          You can see the finished map, with a film of the walk between the racks, in <Link href="/work/rack-map">the case study</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "a-support-bot-that-knows-when-to-stop",
    title: "A support bot that knows when to stop",
    description: "We designed Ampere around the moment the bot is wrong. That changed almost every other decision.",
    date: "2026-12-31",
    minutes: 3,
    project: "ampere",
    body: (
      <>
        <p>
          You’ve probably met the other kind of support bot. You ask something slightly unusual, it answers a different question, and you start typing “human” until something happens.
        </p>
        <p>
          When we built Ampere, we started with one assumption: sometimes the bot will be wrong. Not as a risk to reduce later, but as a normal thing that happens every day and needs a design.
        </p>
        <h2>Answer from the documents, or don’t</h2>
        <p>
          The bot may only use the company’s own documents, and it shows which ones it used. This doesn’t make it perfect. It does mean that when it doesn’t know something, it has nothing to build a nice-sounding answer from.
        </p>
        <h2>Watch for the moment it fails</h2>
        <p>
          Every reply is checked before it’s sent. If it reads like a failure, a button to talk to a person appears on that message. Not in a menu, and not after three more tries.
        </p>
        <p>The person joins the same chat. They can already see the conversation, the customer’s name and their plan. The customer doesn’t explain anything twice.</p>
        <Shot project="ampere" n={2} />
        <h2>Keep the failures</h2>
        <p>
          The part I’d copy into any project is the simplest one. Every question the bot couldn’t answer goes into a list. Whoever looks after the help pages works through it, and next time the bot can answer.
        </p>
        <p>Without that list, a failed answer is a bad moment for a customer. With it, it’s a note about exactly which page is missing.</p>
        <h2>If you’re adding a bot to your own support</h2>
        <ul>
          <li>Decide how someone reaches a person before you write the first prompt.</li>
          <li>Hand over the whole conversation, not just the customer.</li>
          <li>Give one person the list of failed questions, and time to work on it.</li>
          <li>Decide what happens when the AI service itself is down. Ampere falls back to a simple mode, so the chat stays up.</li>
        </ul>
      </>
    ),
  },
  {
    slug: "rules-first-ai-second",
    title: "Rules first, AI second",
    description: "Two parts of a warehouse platform look perfect for AI. One got none, and the other got it only for the last step.",
    date: "2026-12-31",
    minutes: 4,
    project: "workforce-planner",
    body: (
      <>
        <p>
          My job title has AI in it, so it may sound strange that one of my favourite parts of our warehouse platform has no AI at all. It’s the part that decides who works when.
        </p>
        <h2>The roster: no AI</h2>
        <p>
          Planning a week looks like a job for a clever model. There are skills, contract hours, leave, rest between shifts and too few people on Friday. Give a model all of that and it will write you a roster.
        </p>
        <p>
          Then someone asks why they have the late shift three weeks in a row. “The model thought so” isn’t an answer you can give a person about their own week.
        </p>
        <p>
          So the planner uses rules and a score. It places fixed patterns first, then fills the worst gaps with the person who helps most. The same input always gives the same week. And if someone wasn’t picked, the reason is written down: on leave, not enough rest, already at their hours.
        </p>
        <Shot project="workforce-planner" n={1} />
        <h2>The bank statement: AI for the last step</h2>
        <p>
          Matching bank payments to invoices is different. Amounts and dates are exact, but names are a mess. The invoice says one thing, and the bank statement shows a shortened version with a city stuck to the end.
        </p>
        <p>Here the work is split:</p>
        <ol>
          <li>Rules look at amount and date, and make a short list of invoices this payment could belong to.</li>
          <li>AI reads the messy name and judges which supplier on that list it is.</li>
          <li>A person approves, rejects or picks another.</li>
        </ol>
        <p>
          The order matters. Because the rules go first, the model can’t match a payment to an invoice with the wrong amount, however sure it sounds. The worst it can do is pick the wrong name from a list where every option is possible, and a person sees that before it counts.
        </p>
        <Shot project="ops-command-hub" n={3} />
        <h2>How I decide now</h2>
        <p>
          <strong>Can I write the rule down?</strong> Then I write it down. It’s cheaper, quicker, and I can test it.
        </p>
        <p>
          <strong>Will someone ask why?</strong> Then the system must be able to answer, step by step.
        </p>
        <p>
          <strong>Is it messy language or a picture?</strong> That’s where a model earns its place. I give it the smallest question I can, and let the rules decide what it’s allowed to answer.
        </p>
      </>
    ),
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

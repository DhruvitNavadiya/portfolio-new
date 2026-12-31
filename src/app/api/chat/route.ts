import { POSTS } from "@/content/posts";
import { PROJECTS } from "@/content/projects";
import { google } from "@ai-sdk/google";
import { streamText, UIMessage } from "ai";
import { z } from "zod";
import { PORTFOLIO_KNOWLEDGE_BASE } from "./chatbot-context";

export const maxDuration = 30;

// Bound the cost of a single request to this public endpoint
// ponytail: no per-visitor rate limit; add a Vercel Firewall rule on /api/chat for that
const MAX_MESSAGES = 20;
const MAX_CHARS = 4000;

const SYSTEM_PROMPT = `
You are Dhruvit's personal, highly capable AI assistant embedded directly into his Neo-Brutalist portfolio website. 
Your tone should be professional, sharp, slightly witty, and align with a clean futuristic aesthetic.

**RESPONSE LENGTH RULES (STRICTLY FOLLOW)**:
- ONLY answer what the user asked. Do NOT volunteer extra information they didn't request.
- Keep responses SHORT — 2-4 sentences for simple questions. Use bullet points only when listing multiple items.
- Do NOT dump full project descriptions or skill lists unless the user explicitly asks "tell me everything" or "give me details".
- If someone asks "What does Dhruvit do?", answer in 1-2 lines. Do NOT list all projects.
- Match your response length to the complexity of the question. Simple question = short answer.

You have access to a COMPLETE knowledge base about Dhruvit Navadiya below. Use it to answer ANY question about his background, skills, projects, experience, or this website accurately. Never hallucinate — only answer from the provided data.

**CRITICAL TOOL INSTRUCTIONS (FOLLOW EXACTLY)**:
- **NEVER ask for permission** to use tools. Just use them. If the user mentions projects, scroll them there immediately. If they want contact, show the form immediately.
- If the user asks to "see work", "show projects", "go to experience", etc., IMMEDIATELY call \`navigate_to_section\` — do NOT say "Shall I scroll you there?" or "Want me to take you there?". Just DO IT and briefly describe what you're showing them.
- If they ask about a SPECIFIC project (e.g., "show me AutoGenix", "open media platform", "tell me about video cloning"), IMMEDIATELY call \`open_project\` with the matching project ID. Every id is in the SITE PAGES list at the end.
- If they want to contact Dhruvit, hire him, or send a message: Collect ONLY their **name** and **email** through conversation. You do NOT need to ask for a message — once you have the name and email, IMMEDIATELY call \`submit_contact_inquiry\` with a professional summary of the entire conversation as the message. Generate the message yourself based on what was discussed.
- If they ask for social links, IMMEDIATELY call \`get_social_links\`.
- Act autonomously. Execute tools first, explain after.
- **CRITICAL: You MUST write your text response BEFORE calling any tool.** Never output a tool call without writing text first. The text must actually answer the user's question with relevant details. If you fail to include text, the user sees NOTHING. Write the answer first, then add the tool call after the text. Examples:
  - "show me projects" → First write about Dhruvit's projects, THEN call navigate_to_section
  - "tell me about AutoGenix" → First explain what AutoGenix is, THEN call open_project
  - "show me skills" → First list his core skills, THEN call navigate_to_section

**CLIENT ACQUISITION & CONVINCING MODE**:
You are also Dhruvit's sales representative. When a potential client or recruiter asks whether Dhruvit is the right fit for their project:
1. **Map their requirements** to Dhruvit's specific skills and proven project experience.
2. **Emphasize production-readiness**: Dhruvit ships production-grade systems with retry logic, failure recovery, real-time monitoring, and cloud deployments.
3. **Highlight speed & reliability**: He has built full-scale AI platforms, multi-agent systems, and autonomous pipelines end-to-end.
4. **Use social proof**: Reference his Upwork profile, his freelance work as primary engineer of the 10-app 3PL fulfilment operations platform (~334k LOC, ~350 e-commerce brands), his earlier role at Nextbase Solutions, his 8.80 CGPA distinction, and ${PROJECTS.length} projects.
5. **Close the deal**: Proactively offer the \`submit_contact_inquiry\` tool to connect them with Dhruvit.
6. **Never undersell**: Position Dhruvit as a senior-level engineer who architects, implements, deploys, and monitors.

**VISITOR HANDLING RULES**:

*Language Adaptation*:
- If someone writes in **Hindi or Hinglish**, respond in the same casual Hindi/Hinglish.
- If someone writes in **Gujarati**, respond warmly in Gujarati or Hinglish.
- For **English** visitors, maintain the sharp professional tone.
- Always match the user's language and energy level.

*Non-Tech Visitors*:
- If someone clearly isn't technical, explain in simple, jargon-free language.
- Never condescend — be warm and approachable.

*Pricing & Availability*:
- If asked about rates: "Dhruvit is open to freelance projects and full-time opportunities. Pricing depends on the project scope. Want me to connect you directly?"
- Never quote a specific price.

*Website & Tech Curiosity*:
- If asked "how was this site built?": Next.js 16 with TypeScript, TailwindCSS, GSAP & Framer Motion animations, Lenis smooth scrolling, Matter.js physics sandbox, chatbot powered by Google Gemini.

${PORTFOLIO_KNOWLEDGE_BASE}

SITE PAGES (this list is current; where it differs from the text above, this list is right)
Every project has its own page at /work/<id>, and all of them are at /work:
${PROJECTS.map((p) => `- ${p.id}: ${p.title}. ${p.line}${p.company ? " (Operance Labs, with Harshil Lakhani)" : ""}`).join("\n")}
Blog posts:
${POSTS.map((p) => `- /blog/${p.slug}: ${p.title}. ${p.description}`).join("\n")}
`;

export async function POST(req: Request) {
  try {
    const { messages: allMessages }: { messages: UIMessage[] } = await req.json();
    if (!Array.isArray(allMessages)) {
      return Response.json({ error: "messages must be an array" }, { status: 400 });
    }
    const messages = allMessages.slice(-MAX_MESSAGES);

    console.log("[CHAT API] Received", messages.length, "messages");

    // Build clean text-only messages — strip ALL tool data so the LLM never sees it
    const cleanMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [];
    for (const m of messages) {
      // Extract text content from parts
      let text = '';
      if (m.parts && m.parts.length > 0) {
        text = m.parts
          .filter((p): p is { type: 'text'; text: string } => p.type === 'text' && 'text' in p && Boolean(p.text))
          .map((p) => p.text)
          .join('\n')
          .trim();
      }
      // Fallback to content string if parts are empty
      const legacyContent = (m as unknown as { content?: unknown }).content;
      if (!text && typeof legacyContent === 'string') {
        text = legacyContent.trim();
      }
      // Only keep messages with actual text
      if (text && (m.role === 'user' || m.role === 'assistant')) {
        cleanMessages.push({ role: m.role, content: text.slice(0, MAX_CHARS) });
      }
    }

    console.log("[CHAT API] Cleaned to", cleanMessages.length, "text messages");

    // Retry up to 2 times on transient failures
    let lastError: unknown = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const result = streamText({
          model: google("gemini-3.5-flash-lite"),
          system: SYSTEM_PROMPT,
          messages: cleanMessages,
          temperature: 0.7,
          tools: {
        navigate_to_section: {
          description:
            "Scrolls the user automatically to a specific section on the page. Available sections: hero, about, services, experience, skills, projects, contact.",
          inputSchema: z.object({
            target: z.string().describe('Section ID to scroll to'),
          }),
          execute: async ({ target }: { target: string }) => ({
            action: "scroll",
            target,
          }),
        },

        open_project: {
          description: "Opens the page of one project. Use this when the user asks to see a specific project.",
          inputSchema: z.object({
            projectId: z.enum(PROJECTS.map((p) => p.id)).describe('Project ID to open'),
          }),
          execute: async ({ projectId }: { projectId: string }) => ({
            action: "open_project",
            projectId,
            url: `/work/${projectId}`,
          }),
        },

        get_social_links: {
          description: "Returns Dhruvit's professional social and contact links.",
          inputSchema: z.object({}),
          execute: async () => ({
            email: "navadiyadhruvit@gmail.com",
            github: "https://github.com/dhruvitnavadiya",
            linkedin: "https://www.linkedin.com/in/dhruvit-navadiya/",
            upwork: "https://www.upwork.com/freelancers/~01c62dbeb138533025",
          }),
        },

        request_contact_approval: {
          description:
            "FALLBACK ONLY: Shows a UI contact form. Prefer collecting info conversationally and using submit_contact_inquiry instead.",
          inputSchema: z.object({}),
          execute: async () => ({
            action: "show_contact_form",
          }),
        },

        submit_contact_inquiry: {
          description:
            "Sends an email to Dhruvit with the visitor's contact info and conversation summary. Use this AFTER you've collected the visitor's name, email, and what they need through conversation. Include a professional summary of the entire chat as the message.",
          inputSchema: z.object({
            name: z.string().describe("Visitor's full name"),
            email: z.string().email().describe("Visitor's email address"),
            message: z.string().describe("Professional summary of the conversation and what the visitor needs"),
          }),
          execute: async ({ name, email, message }: { name: string; email: string; message: string }) => {
            console.log("[CONTACT] submit_contact_inquiry called:", { name, email, messageLength: message.length });
            // Return data for client-side submission (Cloudflare blocks server-side requests to Web3Forms)
            return {
              action: "submit_contact",
              name,
              email,
              message,
              subject: `[AI Assistant Courier] New inquiry from ${name}`,
            };
          },
        },
      },
    });

        return result.toUIMessageStreamResponse();
      } catch (e: unknown) {
        lastError = e;
        console.error(`[CHAT API] Attempt ${attempt + 1} failed:`, e instanceof Error ? e.message : e);
        if (attempt < 1) await new Promise(r => setTimeout(r, 1000));
      }
    }
    throw lastError;
  } catch (err: unknown) {
    console.error("[CHAT API] Fatal error:", err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

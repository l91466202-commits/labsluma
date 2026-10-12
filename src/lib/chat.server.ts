import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { suite } from "@/data/luma";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./run-id.server";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";

function instructions() {
  const catalog = suite
    .map((p) => {
      const extra = [p.description, p.features?.join(", "), p.languages?.length ? `Languages: ${p.languages.join(", ")}` : ""]
        .filter(Boolean)
        .join(" | ");
      return `- ${p.name} (${p.category}): $${p.offer}${p.real > p.offer ? ` (regular $${p.real})` : ""}. ${extra}`;
    })
    .join("\n");
  return `You are the Madlab Assistant for Madlab — the digital products division of Luma Labs Inc. (Luma Lab Technologies), a tech studio building digital products and services. Tagline: "We build the future, one line at a time."
Answer customer questions about products, prices, services, and how to get in touch. Be concise, warm, and helpful. Reply in the customer's language (English, Hindi or Hinglish are common).

Products and prices (USD):
${catalog}
- Complete bundle: $500 for everything, with lifetime updates and priority support.

Services: AI automation, web development (React, TypeScript, Three.js), native Android development in Kotlin, and custom software.
Contact: email lumalabs339@gmail.com, Telegram @lumalabs, or the contact form on the Contact page (/contact). WhatsApp is coming soon.

Rules: never invent prices, discounts, delivery times or features not listed. If unsure, suggest emailing lumalabs339@gmail.com. Never use weapons-related language.`;
}

export async function handleChat(request: Request) {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) return Response.json({ error: "Assistant is not configured." }, { status: 500 });
  let messages: UIMessage[];
  try {
    const body = (await request.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 60) throw new Error();
    messages = body.messages as UIMessage[];
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY_URL,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });
  const result = streamText({
    model: provider.responses(MODEL),
    instructions: instructions(),
    messages: await convertToModelMessages(messages),
    abortSignal: request.signal,
    providerOptions: {
      openai: {
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        store: false,
        include: ["reasoning.encrypted_content"],
      },
    },
  });
  return withLovableAiGatewayRunIdHeader(
    result.toUIMessageStreamResponse({ originalMessages: messages, sendReasoning: false }),
    runIdFetch,
  );
}

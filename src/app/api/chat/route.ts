import { NextResponse } from "next/server";
import { searchSiteKnowledge } from "@/lib/chat/site-context";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type RateBucket = { count: number; resetsAt: number };
const aiRateBuckets = new Map<string, RateBucket>();
const AI_RATE_WINDOW_MS = 60_000;
const AI_RATE_LIMIT = 12;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isChatMessage(value: unknown): value is ChatMessage {
  return (
    isRecord(value) &&
    (value.role === "user" || value.role === "assistant") &&
    typeof value.content === "string"
  );
}

function takeAiRequest(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientAddress =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const current = aiRateBuckets.get(clientAddress);

  if (!current || current.resetsAt <= now) {
    aiRateBuckets.set(clientAddress, { count: 1, resetsAt: now + AI_RATE_WINDOW_MS });
    return true;
  }
  if (current.count >= AI_RATE_LIMIT) return false;
  current.count += 1;
  return true;
}

function readOpenAiReply(value: unknown) {
  if (!isRecord(value) || !Array.isArray(value.output)) return null;
  const text = value.output.flatMap((item) => {
    if (!isRecord(item) || item.type !== "message" || !Array.isArray(item.content)) return [];
    return item.content.flatMap((part) =>
      isRecord(part) && part.type === "output_text" && typeof part.text === "string"
        ? [part.text]
        : [],
    );
  }).join("\n").trim();
  return text || null;
}

function localUnavailableReply() {
  return NextResponse.json(
    {
      error:
        "Please state what you want help with clearly. You can ask me about iResidency technology residency programs, online or offline participation, campus hubs and workspaces, admission, mentoring, networking, funding support, or contact information.",
      mode: "unavailable",
      sources: [],
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON request." }, { status: 400 });
  }

  if (!isRecord(body) || !Array.isArray(body.messages)) {
    return NextResponse.json({ error: "Messages are required." }, { status: 400 });
  }

  const rawMessages: unknown[] = body.messages;
  if (rawMessages.length === 0 || rawMessages.length > 12) {
    return NextResponse.json({ error: "Send between 1 and 12 messages." }, { status: 400 });
  }

  const messages: ChatMessage[] = [];
  for (const message of rawMessages) {
    if (!isChatMessage(message) || message.content.trim().length === 0 || message.content.length > 2000) {
      return NextResponse.json({ error: "A message is empty or too long." }, { status: 400 });
    }
    messages.push(message);
  }

  const totalCharacters = messages.reduce((total, message) => total + message.content.length, 0);
  const latestMessage = messages[messages.length - 1];
  if (totalCharacters > 10000 || latestMessage?.role !== "user") {
    return NextResponse.json(
      { error: "The conversation is too long or is missing a user message." },
      { status: 400 },
    );
  }

  const siteResult = searchSiteKnowledge(latestMessage.content);
  if (siteResult.sources.length > 0) {
    return NextResponse.json(
      { ...siteResult, mode: "giit" },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return localUnavailableReply();
  if (!takeAiRequest(request)) {
    return NextResponse.json(
      { error: "Too many general-advice requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions:
          "You are the iResidency startup advice assistant. Give concise, practical, non-legal general guidance to founders and builders. Do not invent iResidency programs, prices, locations, people, or policies. iResidency factual questions are handled by the site's local knowledge base; if asked for an unlisted iResidency fact, say it is not available in the published site information and direct the user to admin@iresidency.ng. Ask one focused follow-up only when essential.",
        input: messages.map(({ role, content }) => ({ role, content })),
        max_output_tokens: 600,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!response.ok) {
      console.error("OpenAI chat request failed with status", response.status);
      return NextResponse.json(
        { error: "General AI advice is temporarily unavailable. Please try again shortly." },
        { status: 502 },
      );
    }

    const result: unknown = await response.json();
    const reply = readOpenAiReply(result);
    if (!reply) {
      return NextResponse.json(
        { error: "The AI assistant returned an empty reply. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { reply, sources: [], mode: "ai" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("OpenAI chat request could not be completed.", error);
    return NextResponse.json(
      { error: "General AI advice is temporarily unavailable. Please try again shortly." },
      { status: 502 },
    );
  }
}

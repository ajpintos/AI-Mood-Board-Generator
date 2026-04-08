import type { VercelRequest, VercelResponse } from "@vercel/node";
import Anthropic from "@anthropic-ai/sdk";

const SYSTEM_PROMPT = `You are an expert UI/UX designer and creative director. Given a concept description, you generate a cohesive visual mood board specification as a JSON object.

Your response must be ONLY valid JSON with this exact structure:
{
  "colors": [{"hex": "#hexcode", "name": "Color Name", "role": "dominant|accent|background|surface|text|secondary|muted"}],
  "fonts": {
    "primary": {"name": "Google Font Name", "category": "sans-serif", "weight": "700", "rationale": "why this font"},
    "secondary": {"name": "Google Font Name", "category": "sans-serif", "weight": "400", "rationale": "why this font"}
  },
  "keywords": ["word1", "word2", "word3", "word4", "word5"],
  "cssPattern": {
    "backgroundImage": "linear-gradient(...) or repeating-linear-gradient(...)",
    "backgroundSize": "20px 20px",
    "backgroundColor": "#hexcode"
  },
  "cardExample": {
    "borderRadius": "16px",
    "boxShadow": "0 8px 32px rgba(0,0,0,0.3)",
    "padding": "24px",
    "backgroundColor": "#hexcode",
    "textColor": "#hexcode",
    "accentColor": "#hexcode",
    "heading": "Sample heading text",
    "body": "Sample body text describing the concept",
    "buttonText": "Action Text"
  },
  "conceptSummary": "One sentence summary of the visual identity"
}

Guidelines:
- Choose 5-7 harmonious colors with clear roles
- Only use Google Fonts that actually exist
- cssPattern must use only CSS gradient functions (NO url()), be subtle and complement the palette
- Make the card example realistic and specific to the concept
- Be creative and bold, not generic`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { concept } = req.body as { concept?: string };

  if (!concept || typeof concept !== "string" || concept.trim().length === 0) {
    return res.status(400).json({ error: "Concept is required" });
  }

  if (concept.length > 500) {
    return res
      .status(400)
      .json({ error: "Concept must be 500 characters or less" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key not configured" });
  }

  try {
    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Generate a complete mood board JSON for this concept: "${concept.trim()}"`,
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return res.status(500).json({ error: "No text response from AI" });
    }

    let jsonText = textBlock.text.trim();
    const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) jsonText = jsonMatch[1].trim();

    const moodBoard = JSON.parse(jsonText) as unknown;
    return res.status(200).json(moodBoard);
  } catch (error: unknown) {
    console.error("Claude API error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("rate_limit")) {
      return res
        .status(429)
        .json({ error: "Rate limit exceeded. Please try again in a moment." });
    }
    return res.status(500).json({ error: "Failed to generate mood board" });
  }
}

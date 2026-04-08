import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin, Connect } from "vite";
import type { IncomingMessage, ServerResponse } from "http";

function apiMiddlewarePlugin(): Plugin {
  return {
    name: "api-middleware",
    configureServer(server) {
      server.middlewares.use(
        "/api/generate",
        async (
          req: IncomingMessage,
          res: ServerResponse,
          next: Connect.NextFunction,
        ) => {
          if (req.method !== "POST") {
            next();
            return;
          }

          try {
            const { default: Anthropic } = await import("@anthropic-ai/sdk");
            const { loadEnv } = await import("vite");
            const env = loadEnv("development", process.cwd(), "");
            const apiKey = env.ANTHROPIC_API_KEY;

            if (!apiKey) {
              res.writeHead(500, { "Content-Type": "application/json" });
              res.end(
                JSON.stringify({
                  error: "ANTHROPIC_API_KEY not set in .env file",
                }),
              );
              return;
            }

            const chunks: Buffer[] = [];
            req.on("data", (chunk: Buffer) => chunks.push(chunk));
            await new Promise<void>((resolve) => req.on("end", resolve));
            const body = JSON.parse(Buffer.concat(chunks).toString());
            const { concept } = body;

            if (
              !concept ||
              typeof concept !== "string" ||
              concept.trim().length === 0
            ) {
              res.writeHead(400, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Concept is required" }));
              return;
            }

            const client = new Anthropic({ apiKey });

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
              throw new Error("No text response from AI");
            }

            // Extract JSON from the response (handle markdown code blocks)
            let jsonText = textBlock.text.trim();
            const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
            if (jsonMatch) jsonText = jsonMatch[1].trim();

            const moodBoard = JSON.parse(jsonText);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(moodBoard));
          } catch (error: unknown) {
            console.error("API error:", error);
            const message =
              error instanceof Error ? error.message : "Unknown error";
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: message }));
          }
        },
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiMiddlewarePlugin()],
});

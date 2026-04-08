import type { VercelRequest, VercelResponse } from '@vercel/node';
import Anthropic from '@anthropic-ai/sdk';

const SYSTEM_PROMPT = `You are an expert UI/UX designer and creative director. Given a concept description, you generate a cohesive visual mood board specification. Your output defines a complete aesthetic identity.

Guidelines:
- Colors: Choose 5-7 colors forming a harmonious palette. Include a dominant, accent, background, surface, and text color. Each must feel intentional and connected to the concept's emotional tone. Use valid hex codes (e.g., #1a2b3c).
- Typography: Select two complementary Google Fonts — one for headings (expressive, distinctive) and one for body text (readable, clean). The pairing should reinforce the concept's personality. Only use fonts available on Google Fonts.
- Keywords: Choose 5-8 single-word or short-phrase descriptors capturing the aesthetic vibe. Be evocative and specific, not generic.
- CSS Pattern: Generate valid CSS for a subtle background pattern or texture using CSS gradients or repeating patterns. Output the values for background-image, background-size, and background-color properties. The pattern must complement the palette without overpowering content. Do NOT use url() — only CSS gradient functions.
- Card Example: Define styling for a sample UI card component demonstrating the aesthetic. Include realistic sample content (heading, body, button text) that fits the concept.

Think holistically — every element should feel like it belongs to the same visual universe. Be bold and creative, not generic.`;

const MOOD_BOARD_SCHEMA = {
  type: 'object' as const,
  properties: {
    colors: {
      type: 'array' as const,
      items: {
        type: 'object' as const,
        properties: {
          hex: { type: 'string' as const },
          name: { type: 'string' as const },
          role: {
            type: 'string' as const,
            enum: ['dominant', 'accent', 'background', 'surface', 'text', 'secondary', 'muted'],
          },
        },
        required: ['hex', 'name', 'role'] as const,
        additionalProperties: false,
      },
    },
    fonts: {
      type: 'object' as const,
      properties: {
        primary: {
          type: 'object' as const,
          properties: {
            name: { type: 'string' as const },
            category: { type: 'string' as const },
            weight: { type: 'string' as const },
            rationale: { type: 'string' as const },
          },
          required: ['name', 'category', 'weight', 'rationale'] as const,
          additionalProperties: false,
        },
        secondary: {
          type: 'object' as const,
          properties: {
            name: { type: 'string' as const },
            category: { type: 'string' as const },
            weight: { type: 'string' as const },
            rationale: { type: 'string' as const },
          },
          required: ['name', 'category', 'weight', 'rationale'] as const,
          additionalProperties: false,
        },
      },
      required: ['primary', 'secondary'] as const,
      additionalProperties: false,
    },
    keywords: {
      type: 'array' as const,
      items: { type: 'string' as const },
    },
    cssPattern: {
      type: 'object' as const,
      properties: {
        backgroundImage: { type: 'string' as const },
        backgroundSize: { type: 'string' as const },
        backgroundColor: { type: 'string' as const },
      },
      required: ['backgroundImage', 'backgroundSize', 'backgroundColor'] as const,
      additionalProperties: false,
    },
    cardExample: {
      type: 'object' as const,
      properties: {
        borderRadius: { type: 'string' as const },
        boxShadow: { type: 'string' as const },
        padding: { type: 'string' as const },
        backgroundColor: { type: 'string' as const },
        textColor: { type: 'string' as const },
        accentColor: { type: 'string' as const },
        heading: { type: 'string' as const },
        body: { type: 'string' as const },
        buttonText: { type: 'string' as const },
      },
      required: [
        'borderRadius', 'boxShadow', 'padding', 'backgroundColor',
        'textColor', 'accentColor', 'heading', 'body', 'buttonText',
      ] as const,
      additionalProperties: false,
    },
    conceptSummary: { type: 'string' as const },
  },
  required: ['colors', 'fonts', 'keywords', 'cssPattern', 'cardExample', 'conceptSummary'] as const,
  additionalProperties: false,
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { concept } = req.body;

  if (!concept || typeof concept !== 'string' || concept.trim().length === 0) {
    return res.status(400).json({ error: 'Concept is required' });
  }

  if (concept.length > 500) {
    return res.status(400).json({ error: 'Concept must be 500 characters or less' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Generate a complete mood board for the following concept:\n\n"${concept.trim()}"\n\nConsider the target audience, emotional tone, and visual language that would best represent this concept. Be specific and creative with your choices.`,
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      return res.status(500).json({ error: 'No text response from AI' });
    }

    const moodBoard = JSON.parse(textBlock.text);
    return res.status(200).json(moodBoard);
  } catch (error: unknown) {
    console.error('Claude API error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    if (message.includes('rate_limit')) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please try again in a moment.' });
    }
    return res.status(500).json({ error: 'Failed to generate mood board' });
  }
}

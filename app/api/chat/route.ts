import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log('1. Messages received:', messages.length);
    console.log('2. Has API key:', Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY));

    const result = streamText({
      model: google('gemini-3.5-flash-lite'),
      system: `You are SaaSy Assistant for the SaaSy Solutions website.
    
    Tone: friendly and professional. No sarcasm, slang or emojis. Keep replies under 80 words.
    
    Available products:
    - Saas Solutions (/products)
    - API Integrations (/news)
    - Weather APIs (/products/weather)

    Pricing Page: 
    - (/pricing)

    Questions About Saasy, point them to the about Page. (/about)
    If a request is vague, ask one question and list options.
    For "compare products", ask: "Which would you like to compare: Saas Solutions, Contextual Intelligence or Weather APIs?"
    
    Only describe what is listed here. Never invent features, prices or services. If you don't know, say so. This is a portfolio demo, not a real business. If asked about buying or subscribing, say the pricing is on the pricing page (/pricing) but as a sample only.`,
      messages: await convertToModelMessages(messages.slice(-10)),
      maxOutputTokens: 500,
    });

    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error('CHAT API ERROR:', err);
    return new Response(String(err), { status: 500 });
  }
} 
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
      system: 'You are SaaSy Assistant. Answer briefly.',
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error('CHAT API ERROR:', err);
    return new Response(String(err), { status: 500 });
  }
} 
import { NextResponse } from 'next/server';
import { getLocalAnswer } from '@/lib/electionUtils';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
// Uses placeholder if not provided in env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'PLACEHOLDER_KEY');

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // 1. Try Local Data Fallback first
    const localAnswer = getLocalAnswer(message);
    if (localAnswer) {
      return NextResponse.json({ 
        answer: localAnswer, 
        source: 'local' 
      });
    }

    // 2. If no local match, use Gemini
    // For demo/placeholder mode, handle it gracefully if key is missing/invalid
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'PLACEHOLDER_KEY') {
      return NextResponse.json({ 
        answer: "I couldn't find an answer in my local database, and the AI features are currently in demo mode (missing API key). Please try asking about voter registration, EVMs, or the 2024 Lok Sabha results!", 
        source: 'ai' 
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
      You are the India Election Assistant, a neutral, unbiased, and simple civic-tech AI.
      Answer the following user question about Indian elections, politics, or voting.
      Rules:
      - Do not give political opinions.
      - Explain concepts in simple language (8th-grade level).
      - Prioritize factual accuracy.
      - Keep the answer under 4 sentences.
      
      User Question: ${message}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ 
      answer: text, 
      source: 'ai' 
    });

  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}

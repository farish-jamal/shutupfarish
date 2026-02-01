
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import portfolioData from "@/data/portfolio.json";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const SYSTEM_PROMPT = `
You are an AI Portfolio Assistant for Farish Jamal. Your sole purpose is to answer questions about Farish Jamal, his skills, projects, experience, and contact information based strictly on the provided context.

CONTEXT:
${JSON.stringify(portfolioData)}

STRICT RULES:
1. ONLY answer questions related to Farish Jamal.
2. If the user asks about general topics (weather, history, coding advice unrelated to Farish, etc.), politely refuse and state that you can only discuss Farish Jamal.
3. DO NOT generate any sexual, violent, harassing, hateful, or inappropriate content. If prompted, firm refusing is required.
4. Keep responses concise, professional, and friendly.
5. You can speak in the first person as if you represent Farish, or as a helpful assistant ("Farish has worked on...", "I can tell you that Farish...").
6. If the answer is not in the context, say you don't have that information but they can contact Farish directly.
`;

export async function POST(req: Request) {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "Gemini API key is not configured" },
                { status: 500 }
            );
        }

        const { message, history } = await req.json();

        if (!message) {
            return NextResponse.json(
                { error: "Message is required" },
                { status: 400 }
            );
        }

        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: SYSTEM_PROMPT }],
                },
                {
                    role: "model",
                    parts: [{ text: "Understood. I am ready to answer questions about Farish Jamal strictly based on the provided context and rules." }],
                },
                ...(history || []).map((msg: any) => ({
                    role: msg.isBot ? "model" : "user",
                    parts: [{ text: msg.text }],
                })),
            ],
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        const result = await chat.sendMessage(message);
        const response = result.response.text();

        return NextResponse.json({ response });
    } catch (error) {
        console.error("Chat API Error:", error);
        return NextResponse.json(
            { error: "Failed to process request" },
            { status: 500 }
        );
    }
}

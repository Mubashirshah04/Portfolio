import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const { action, text, style, language, tone, prompt } = await req.json();

    if (!text && !prompt) {
      return NextResponse.json({ error: "Missing required input text or prompt" }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Google AI API Key is not configured on the server." }, { status: 500 });
    }

    // Initialize Gemini API client
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let systemPrompt = "";

    if (action === "summarize") {
      systemPrompt = "You are a professional assistant summarizing user text. Provide a clear, bulleted summary highlighting key takeaways, followed by a brief 2-paragraph summary. Keep it objective and clean.";
    } else if (action === "paraphrase") {
      const selectedStyle = style || "formal";
      systemPrompt = `You are an expert editor. Rewrite the following text in a ${selectedStyle} tone/style. Maintain the core meaning but change vocabulary, flow, and sentence structures. Avoid copying phrases directly.`;
    } else if (action === "grammar") {
      systemPrompt = "You are a precise grammar, spelling, and style corrector. Fix all punctuation, syntax, spelling, and phrasing issues in the text. Output ONLY the corrected text. Do not add comments or explanations.";
    } else if (action === "email") {
      const selectedTone = tone || "professional";
      systemPrompt = `You are a professional email writing assistant. Write a clear, well-structured, polite email with a Subject line, appropriate Salutations, Body, and Sign-off based on the request. Use a ${selectedTone} tone.`;
    } else if (action === "translate") {
      const selectedLang = language || "Spanish";
      systemPrompt = `You are a certified translator. Translate the following text into ${selectedLang} accurately, matching the tone and context of the source text. Return ONLY the translated output.`;
    } else if (action === "humanize") {
      systemPrompt = "You are a professional copywriter. Rewrite the input text to read completely naturally, as if written by a human. Eliminate standard AI styling, repetitive sentence structures, and overuse of complex transition words. Keep the meaning intact, but make the text organic, highly engaging, and bypass standard AI classifiers.";
    } else {
      systemPrompt = "You are a helpful assistant.";
    }

    const result = await model.generateContent([
      { text: systemPrompt },
      { text: text || prompt }
    ]);

    const responseText = result.response.text();
    return NextResponse.json({ result: responseText });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate AI response" }, { status: 500 });
  }
}

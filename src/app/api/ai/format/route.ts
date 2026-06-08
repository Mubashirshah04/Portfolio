import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { content, title, includeImages } = await req.json();

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Google AI API Key not found. Please add GOOGLE_AI_API_KEY to your .env file." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `
      You are an expert blog post formatter and media editor. 
      I will provide you with a blog post content (HTML or plain text). 
      Your task is to properly format it for a professional blog WITHOUT changing the wording of the original text.
      
      Formatting Rules:
      1. DO NOT summarize, rewrite, or expand the text. Keep the words exactly as they are.
      2. Add HTML tags for structure: Use H2 and H3 tags for logical sections.
      3. Add strong tags for important keywords and key phrases already present in the text.
      4. Ensure proper vertical spacing between paragraphs using p tags.
      ${includeImages ? `
      5. IMPORTANT: Insert 2-3 relevant images inside the article. 
         Place them between paragraphs where they make sense contextually.
         Use this EXACT HTML format for images:
         <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800" alt="related image" class="wp-editor-image aligncenter" style="max-width:100%; height:auto; border-radius:8px; margin: 20px auto; display:block;" />
      ` : ""}
      6. Return ONLY the formatted HTML content. Do NOT include any code blocks or extra text.
      
      Post Title: ${title}
      
      Content to format:
      ${content}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let formattedHtml = response.text();

    // Clean up if AI included markdown blocks
    const backticksRegex = new RegExp("`" + "`" + "`", "g");
    formattedHtml = formattedHtml.replace(backticksRegex, "").replace(/html/g, "").trim();

    return NextResponse.json({ formattedHtml });
  } catch (error: any) {
    console.error("AI Formatting Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

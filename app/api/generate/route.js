import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
    try {
        const { rawBio, role, skills } = await req.json();
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `Act as an expert tech recruiter. Rewrite this rough bio into a crisp, professional 3-sentence portfolio summary for a ${role} skilled in ${skills}. Keep it impactful and ATS-friendly. Rough bio: "${rawBio}"`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        return NextResponse.json({ enhancedBio: text });
    } catch (error) {
        return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
    }
}

/**
 * ============================================================
 * AI CLIENT - CENTRALIZED AI HELPER
 * ============================================================
 * Primary:  GROQ (FREE - llama-3.3-70b-versatile)
 *           14,400 req/day, 30 req/min - No credit card needed
 *           Get API Key: https://console.groq.com/
 *
 * Fallback: Google Gemini (if Groq fails)
 * ============================================================
 */

import Groq from "groq-sdk";
import { GoogleGenAI } from "@google/genai";

// ─── Groq Client (PRIMARY - FREE) ───────────────────────────
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY || "",
});

// ─── Gemini Client (FALLBACK) ────────────────────────────────
const gemini = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
});

/**
 * Groq ke saath text generate karo.
 * Agar Groq fail ho to Gemini fallback use hoga.
 *
 * @param prompt - AI ko dena wala prompt
 * @returns AI ka response (string)
 */
export async function generateText(prompt: string): Promise<string> {

    // ── 1. GROQ try karo (FREE) ──────────────────────────────
    if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== "your_groq_api_key_here") {
        try {
            const completion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                model: "llama-3.3-70b-versatile", // Best free model on Groq
                temperature: 0.7,
                max_tokens: 2048,
            });

            const text = completion.choices[0]?.message?.content || "";
            if (text) {
                console.log("✅ AI Response from: GROQ (Free)");
                return text;
            }
        } catch (groqError: any) {
            console.warn("⚠️ Groq failed, trying Gemini fallback...", groqError?.message);
        }
    }

    // ── 2. GEMINI fallback ───────────────────────────────────
    try {
        const result = await gemini.models.generateContent({
            model: "gemini-1.5-flash",
            contents: prompt,
        });
        const text = result.text || "";
        if (text) {
            console.log("✅ AI Response from: Gemini (Fallback)");
            return text;
        }
    } catch (geminiError: any) {
        console.error("❌ Gemini also failed:", geminiError?.message);
    }

    throw new Error("Both AI providers failed. Please try again later.");
}

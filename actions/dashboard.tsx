"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export const generateAIInsights = async (
    industry: string
) => {

    const prompt = `
  Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format:

  {
    "salaryRanges": [
      {
        "role": "string",
        "min": number,
        "max": number,
        "median": number,
        "location": "string"
      }
    ],
    "growthRate": number,
    "demandLevel": "High",
    "topSkills": ["skill1", "skill2"],
    "marketOutlook": "Positive",
    "keyTrends": ["trend1", "trend2"],
    "recommendedSkills": ["skill1", "skill2"]
  }

  Return ONLY JSON.
  `;

    try {

        // AI RESPONSE
        const result = await ai.models.generateContent({
            model: "gemini-1.5-flash",
            contents: prompt,
        });

        const text = result.text || "";

        const cleanedText = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(cleanedText);

    } catch (error) {

        console.log(
            "AI failed. Using dummy data instead."
        );

        // DUMMY DATA
        return {
            salaryRanges: [
                {
                    role: `${industry} Developer`,
                    min: 300000,
                    max: 1200000,
                    median: 700000,
                    location: "India",
                },
                {
                    role: `${industry} Engineer`,
                    min: 400000,
                    max: 1500000,
                    median: 900000,
                    location: "Remote",
                },
            ],

            growthRate: 18,

            demandLevel: "High",

            topSkills: [
                "JavaScript",
                "React",
                "Node.js",
                "Next.js",
            ],

            marketOutlook: "Positive",

            keyTrends: [
                "Artificial Intelligence",
                "Cloud Computing",
                "Automation",
            ],

            recommendedSkills: [
                "TypeScript",
                "System Design",
                "Docker",
                "MongoDB",
            ],
        };
    }
};

export async function getIndustryInsights() {

    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    let user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
        include: {
            industryInsight: true,
        },
    });

    // CREATE USER IF NOT EXISTS
    if (!user) {

        user = await db.user.create({
            data: {
                clerkUserId: userId,
                email: `${userId}@gmail.com`,
                name: "New User",
                imageUrl: "",
            },
        });
    }

    // IF INDUSTRY NOT FOUND
    if (!user.industry) {
        return null;
    }

    // GENERATE INDUSTRY INSIGHTS
    if (!user.industryInsight) {

        const insights = await generateAIInsights(
            user.industry
        );

        const industryInsight =
            await db.industryInsight.create({
                data: {
                    industry: user.industry,
                    ...insights,
                    nextUpdate: new Date(
                        Date.now() +
                        7 * 24 * 60 * 60 * 1000
                    ),
                },
            });

        return industryInsight;
    }

    return user.industryInsight;
}
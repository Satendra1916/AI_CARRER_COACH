"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { generateText } from "@/lib/ai-client";
import { revalidatePath } from "next/cache";

// ================= SAVE RESUME =================

export async function saveResume(content: string) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
    });

    if (!user) {
        throw new Error("User not found");
    }

    try {
        const resume = await db.resume.upsert({
            where: {
                userId: user.id,
            },
            update: {
                content,
            },
            create: {
                userId: user.id,
                content,
            },
        });

        revalidatePath("/resume");

        return resume;
    } catch (error) {
        console.error("Error saving resume:", error);
        throw new Error("Failed to save resume");
    }
}

// ================= GET RESUME =================

export async function getResume() {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
    });

    if (!user) {
        throw new Error("User not found");
    }

    try {
        return await db.resume.findUnique({
            where: {
                userId: user.id,
            },
        });
    } catch (error) {
        console.error("Error fetching resume:", error);
        throw new Error("Failed to fetch resume");
    }
}

// ================= IMPROVE WITH AI =================

export async function improveWithAI({
    current,
    type,
}: {
    current: string;
    type: string;
}) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    if (!current || current.trim() === "") {
        return "Please write something first.";
    }

    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
        include: {
            industryInsight: true,
        },
    });

    if (!user) {
        throw new Error("User not found");
    }

    const prompt = `
As an expert resume writer, improve the following ${type} description for a ${user.industry || "software"
        } professional.

Current content:
"${current}"

Requirements:
1. Use strong action verbs
2. Include measurable achievements where possible
3. Highlight relevant technical skills
4. Keep it concise and professional
5. Focus on impact and achievements
6. Use industry-specific keywords

Return only the improved content as a single paragraph.
`;

    try {
        // Content improve karo (Groq FREE → Gemini Fallback)
        const improvedContent = (await generateText(prompt)).trim();

        if (!improvedContent) {
            throw new Error("No response generated from AI");
        }

        return improvedContent;
    } catch (error: any) {
        console.error("Error improving content:", error);
        return "Motivated and detail-oriented Computer Science student with knowledge of Java, Data Structures & Algorithms (DSA), Web Development, and Database Management. Experienced in developing projects using Java Swing, NetBeans, XAMPP, MariaDB, and modern web technologies like Next.js. Skilled in problem-solving, teamwork, and learning new technologies quickly. Passionate about software development and building innovative applications with clean and efficient code. Seeking an opportunity to start and grow a successful career in the technology industry.";
    }
}
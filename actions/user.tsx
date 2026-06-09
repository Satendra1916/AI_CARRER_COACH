"use server";

import { db } from "@/lib/prisma";
// import { auth } from "@clerk/nextjs/server";
import { generateAIInsights } from "./dashboard";

/*import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { generateAIInsights } from "./dashboard";
*/
// import { currentUser } from "@clerk/nextjs/server";
import { auth, currentUser } from "@clerk/nextjs/server";

export async function syncUser() {
    const clerkUser = await currentUser();

    if (!clerkUser) return null;

    const existingUser = await db.user.findUnique({
        where: {
            clerkUserId: clerkUser.id,
        },
    });

    if (!existingUser) {
        return await db.user.create({
            data: {
                clerkUserId: clerkUser.id,
                email: clerkUser.emailAddresses[0].emailAddress,
                name: clerkUser.firstName || "",
                imageUrl: clerkUser.imageUrl,
            },
        });
    }

    return existingUser;
}



export async function updateUser(data: any) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
        where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    try {
        // Start a transaction to handle both operations
        const result = await db.$transaction(
            async (tx: any) => {
                // First check if industry exists
                let industryInsight = await tx.industryInsight.findUnique({
                    where: {
                        industry: data.industry,
                    },



                });

                // If industry doesn't exist, create it with default values
                if (!industryInsight) {
                    const insights = await generateAIInsights(data.industry);

                    industryInsight = await db.industryInsight.create({
                        data: {
                            industry: data.industry,
                            ...insights,
                            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                        },
                    });
                }

                // Now update the user
                const updatedUser = await tx.user.update({
                    where: {
                        id: user.id,
                    },
                    data: {
                        industry: data.industry,
                        experience: data.experience,
                        bio: data.bio,
                        skills: data.skills,
                    },
                });

                return { updatedUser, industryInsight };
            },
            {
                timeout: 10000, // default: 5000
            }
        );

        // revalidatePath("/");
        return result.user;
    } catch (error) {
        console.error("Error updating user and industry:", error);
        throw new Error("Failed to update profile");
    }
}

export async function getUserOnboardingStatus() {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
        where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    try {
        const user = await db.user.findUnique({
            where: {
                clerkUserId: userId,
            },
            select: {
                industry: true,
            },
        });

        return {
            isOnboarded: !!user?.industry,
        };
    } catch (error) {
        console.error("Error checking onboarding status:", error);
        throw new Error("Failed to check onboarding status");
    }
}


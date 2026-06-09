import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/prisma";

export async function GET() {
    const user = await currentUser();

    if (!user) {
        return NextResponse.json({
            error: "Unauthorized",
        });
    }

    const existingUser = await db.user.findUnique({
        where: {
            clerkUserId: user.id,
        },
    });

    if (existingUser) {
        return NextResponse.json(existingUser);
    }

    const newUser = await db.user.create({
        data: {
            clerkUserId: user.id,
            email: user.emailAddresses[0].emailAddress,
            name: user.firstName || "",
            imageUrl: user.imageUrl,
        },
    });

    return NextResponse.json(newUser);
}
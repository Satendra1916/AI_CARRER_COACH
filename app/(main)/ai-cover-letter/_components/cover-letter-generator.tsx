"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import coverLetterSchema from "@/lib/schema";
import useFetch from "@/hooks/use-fetch";
import { generateCoverLetter } from "@/actions/cover-letter";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

export default function CoverLetterGenerator() {

    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(coverLetterSchema),
    });

    // YE MISSING THA
    const {
        loading,
        fn: generateLetterFn,
        data: generatedLetter,
    } = useFetch(generateCoverLetter);

    useEffect(() => {
        if (generatedLetter) {
            toast.success("Cover Letter Generated!");
            router.push(`/ai-cover-letter/${generatedLetter.id}`);
            reset();
        }
    }, [generatedLetter, router, reset]);

    const onSubmit = async (data: any) => {
        try {
            await generateLetterFn(data);
        } catch (error: any) {
            toast.error(error.message || "Something went wrong");
        }
    };

    return (
        <Card className="mt-4">
            <CardHeader>
                <CardTitle>
                    Cover Letter Generator
                </CardTitle>
            </CardHeader>

            <CardContent>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                >

                    <div>
                        <Input
                            placeholder="Company Name"
                            {...register("companyName")}
                        />
                        {errors.companyName && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.companyName.message as string}
                            </p>
                        )}
                    </div>

                    <div>
                        <Input
                            placeholder="Job Title"
                            {...register("jobTitle")}
                        />
                        {errors.jobTitle && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.jobTitle.message as string}
                            </p>
                        )}
                    </div>

                    <div>
                        <Textarea
                            placeholder="Job Description"
                            {...register("jobDescription")}
                        />
                        {errors.jobDescription && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.jobDescription.message as string}
                            </p>
                        )}
                    </div>

                    <Button type="submit" disabled={loading}>
                        {loading ? "Generating..." : "Generate"}
                    </Button>

                </form>
            </CardContent>
        </Card>
    );
}
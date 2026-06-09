import { getAssessmentById } from "@/actions/interview";
import { redirect } from "next/navigation";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

const AssessmentDetailsPage = async ({ params }: PageProps) => {
    const { id } = await params;

    const assessment = await getAssessmentById(id);

    if (!assessment) {
        redirect("/dashboard");
    }

    const questions = assessment.questions as any[];

    return (
        <div className="container mx-auto py-10 px-4 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Assessment Report
                    </CardTitle>

                    <CardDescription>
                        Detailed assessment analysis
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div>
                        <strong>Category:</strong> {assessment.category}
                    </div>

                    <div>
                        <strong>Score:</strong> {assessment.quizScore}%
                    </div>

                    <div>
                        <strong>Date:</strong>{" "}
                        {new Date(
                            assessment.createdAt
                        ).toLocaleDateString()}
                    </div>

                    <div>
                        <strong>Improvement Tip:</strong>{" "}
                        {assessment.improvementTip ||
                            "No recommendation available"}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Question Analysis
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                    {questions.map((q, index) => (
                        <div
                            key={index}
                            className="border rounded-xl p-4"
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="font-semibold">
                                    Q{index + 1}. {q.question}
                                </h3>

                                <Badge
                                    variant={
                                        q.isCorrect
                                            ? "default"
                                            : "destructive"
                                    }
                                >
                                    {q.isCorrect
                                        ? "Correct"
                                        : "Wrong"}
                                </Badge>
                            </div>

                            <div className="mt-3 space-y-2 text-sm">
                                <p>
                                    <strong>Your Answer:</strong>{" "}
                                    {q.userAnswer}
                                </p>

                                <p>
                                    <strong>Correct Answer:</strong>{" "}
                                    {q.answer}
                                </p>

                                <p>
                                    <strong>Explanation:</strong>{" "}
                                    {q.explanation}
                                </p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
};

export default AssessmentDetailsPage;
"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

export default function ResumeScoreChart({
    assessments,
}: {
    assessments: any[];
}) {
    if (!assessments?.length) {
        return (
            <div className="text-center py-10 text-muted-foreground">
                No assessment data available yet.
            </div>
        );
    }

    const data = assessments.map((item: any) => ({
        date: new Date(item.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
        }),
        score: item.quizScore,
    }));

    return (
        <div className="w-full h-[400px] bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-4">
                Assessment Scores
            </h2>

            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date" />

                    <YAxis domain={[0, 100]} />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#2563eb"
                        strokeWidth={3}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

const data = [
    { section: "Skills", score: 92 },
    { section: "Projects", score: 88 },
    { section: "Education", score: 80 },
    { section: "Experience", score: 95 },
    { section: "Certificates", score: 76 },
];

export default function ResumeScoreChart() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold mb-4">
                Resume Analytics
            </h2>

            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="section" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="score" radius={[10, 10, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
"use client";


import {
    saveResume,
    getResume,
    improveWithAI,
} from "@/actions/resume";

import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import { useRef } from "react";

export default function ResumePage() {

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        skills: "",
        summary: "",
    });

    const resumeRef = useRef<HTMLDivElement>(null);


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = async () => {

        try {

            setLoading(true);

            const content = `
Name: ${formData.fullName}

Email: ${formData.email}

Skills:
${formData.skills}

Summary:
${formData.summary}
`;

            await saveResume(content);

            alert("Resume Saved Successfully");

        } catch (error) {

            console.log(error);

            alert("Failed to save resume");

        } finally {

            setLoading(false);
        }
    };

    const handleAIImprove = async () => {

        try {

            setLoading(true);

            const improvedSummary = await improveWithAI({
                current: formData.summary,
                type: "summary",
            });

            setFormData({
                ...formData,
                summary: improvedSummary,
            });

            alert("AI Improved Successfully");

        } catch (error) {

            console.log(error);

            alert("AI Improve Failed");

        } finally {

            setLoading(false);
        }
    };

    const handleDownloadPDF = async () => {

        try {

            if (!resumeRef.current) {
                alert("Resume not found");
                return;
            }

            const canvas = await html2canvas(
                resumeRef.current,
                {
                    scale: 2,
                    backgroundColor: "#ffffff",
                }
            );

            const imgData = canvas.toDataURL("image/png");

            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "px",
                format: "a4",
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();

            const pdfHeight =
                (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(
                imgData,
                "PNG",
                0,
                0,
                pdfWidth,
                pdfHeight
            );

            pdf.save("Resume.pdf");

        } catch (error) {

            console.log(error);

            alert("PDF Download Failed");
        }
    };

    useEffect(() => {

        const loadResume = async () => {

            try {

                const resume = await getResume();

                if (!resume?.content) return;

                setFormData({
                    fullName:
                        resume.content.match(/Name:\s(.+)/)?.[1] || "",

                    email:
                        resume.content.match(/Email:\s(.+)/)?.[1] || "",

                    skills:
                        resume.content
                            .match(/Skills:\s([\s\S]*?)Summary:/)?.[1]
                            ?.trim() || "",

                    summary:
                        resume.content
                            .match(/Summary:\s([\s\S]*)/)?.[1]
                            ?.trim() || "",
                });
            } catch (error) {

                console.log(error);
            }
        };

        loadResume();

    }, []);

    return (
        <div className="min-h-screen p-6 bg-gray-100 text-black">

            {/* HEADER */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold">
                    AI Resume Builder
                </h1>

                <p className="text-gray-600 mt-2">
                    Create professional ATS-friendly resumes with AI
                </p>
            </div>

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* FORM SECTION */}
                <div className="bg-white rounded-2xl shadow-sm border p-6">

                    <h2 className="text-2xl font-semibold mb-6">
                        Resume Form
                    </h2>

                    <div className="space-y-4">

                        {/* FULL NAME */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        {/* SKILLS */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Skills
                            </label>

                            <input
                                type="text"
                                name="skills"
                                value={formData.skills}
                                onChange={handleChange}
                                placeholder="React, Java, Node.js"
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        {/* SUMMARY */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Professional Summary
                            </label>

                            <textarea
                                rows={5}
                                name="summary"
                                value={formData.summary}
                                onChange={handleChange}
                                placeholder="Write your summary..."
                                className="w-full border border-gray-300 rounded-lg p-3 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        {/* BUTTONS */}
                        <div className="flex gap-4 pt-4">

                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg"
                            >
                                {loading ? "Saving..." : "Save Resume"}
                            </button>

                            <button
                                onClick={handleAIImprove}
                                disabled={loading}
                                className="border border-blue-600 text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-lg"
                            >
                                Improve with AI
                            </button>

                            <button
                                onClick={handleDownloadPDF}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
                            >
                                Download PDF
                            </button>

                        </div>

                    </div>
                </div>

                {/* PREVIEW SECTION */}
                <div
                    ref={resumeRef}
                    className="bg-white text-black rounded-2xl shadow-sm border border-gray-300 p-6 min-h-[1000px]"
                >

                    <h2 className="text-2xl font-semibold mb-6">
                        Resume Preview
                    </h2>

                    <div className="space-y-6">

                        {/* NAME */}
                        <div>
                            <h1 className="text-3xl font-bold">
                                {formData.fullName || "Your Name"}
                            </h1>

                            <p className="text-gray-600">
                                {formData.email || "your@email.com"}
                            </p>
                        </div>

                        {/* SKILLS */}
                        <div>
                            <h3 className="font-semibold text-xl mb-2">
                                Skills
                            </h3>

                            <p className="text-black">
                                {formData.skills || "Your skills will appear here"}
                            </p>
                        </div>

                        {/* SUMMARY */}
                        <div>
                            <hr className="my-4" />
                            <h3 className="font-semibold text-xl mb-2">
                                Professional Summary
                            </h3>

                            <div className="text-black whitespace-pre-line leading-7 tracking-wide bg-gray-50 p-4 rounded-xl border border-gray-300">
                                {formData.summary ||
                                    "Your professional summary will appear here"}
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
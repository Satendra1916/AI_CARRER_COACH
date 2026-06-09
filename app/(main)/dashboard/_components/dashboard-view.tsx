"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import ResumeScoreChart from "../ResumeScoreChart";
import Link from "next/link";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area,
    LineChart as RechartsLineChart,
    Line,
} from "recharts";
import {
    Search,
    Bell,
    Trophy,
    Gauge,
    Building2,
    Sparkles,
    Target,
    Rocket,
    Activity,
    TrendingUp,
    TrendingDown,
    Brain,
    Briefcase,
    CircleDollarSign,
    LineChart,
    Zap,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";



interface SalaryRange {
    role: string;
    min: number;
    max: number;
    median: number;
    location?: string;
}

interface IndustryInsight {
    id: string;
    industry: string;
    salaryRanges: SalaryRange[];// JSON from Prisma
    growthRate: number;
    demandLevel: "High" | "Medium" | "Low";
    topSkills: string[];
    marketOutlook: "Positive" | "Neutral" | "Negative";
    keyTrends: string[];
    recommendedSkills: string[];
    lastUpdated: Date;
    nextUpdate: Date;
}

interface DashboardViewProps {
    insights: IndustryInsight;
    assessments: any[];
}

const DashboardView = ({
    insights, assessments,
}: DashboardViewProps) => {
    const [search, setSearch] = useState("");
    if (!insights) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-lg font-medium">
                    Loading dashboard...
                </p>
            </div>
        );
    }
    const salaryRanges = insights.salaryRanges;

    const chartData = salaryRanges.map((salary) => ({
        role: salary.role,
        median: salary.median,
    }));

    const filteredSkills = insights.topSkills.filter((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
    );

    const skillsData = filteredSkills.map((skill, index) => ({
        name: skill,
        value: (index + 1) * 20,
    }));

    const growthData = [
        { year: "2021", growth: 20 },
        { year: "2022", growth: 35 },
        { year: "2023", growth: 50 },
        { year: "2024", growth: 75 },
        { year: "2025", growth: insights.growthRate },
    ];

    const careerScore =
        insights.demandLevel === "High"
            ? 92
            : insights.demandLevel === "Medium"
                ? 70
                : 45;

    const latestAssessment =
        assessments.length > 0
            ? assessments[assessments.length - 1]
            : null;

    const totalAssessments = assessments.length;

    const averageScore =
        totalAssessments > 0
            ? (
                assessments.reduce(
                    (sum, item) => sum + item.quizScore,
                    0
                ) / totalAssessments
            ).toFixed(1)
            : 0;

    const highestScore =
        totalAssessments > 0
            ? Math.max(
                ...assessments.map(
                    (item) => item.quizScore
                )
            )
            : 0;

    const latestScore =
        totalAssessments > 0
            ? assessments[assessments.length - 1].quizScore
            : 0;

    const assessmentHistory = assessments.map((item, index) => ({
        serialNo: index + 1,
        id: item.id,
        category: item.category,
        score: item.quizScore,
        date: new Date(item.createdAt).toLocaleDateString(),
    }));

    const scoreTrendData = assessments.map((item, index) => ({
        attempt: `Test ${index + 1}`,
        score: item.quizScore,
    }));

    const companies = [
        "Google",
        "Microsoft",
        "Amazon",
        "Infosys",
        "TCS",
        "Meta",
    ];

    const COLORS = [
        "#3b82f6",
        "#8b5cf6",
        "#06b6d4",
        "#10b981",
        "#f59e0b",
    ];

    const getMarketOutlookIcon = (outlook: string) => {
        switch (outlook) {
            case "Positive":
                return <TrendingUp className="h-6 w-6 text-green-500" />;
            case "Neutral":
                return <LineChart className="h-6 w-6 text-yellow-500" />;
            case "Negative":
                return <TrendingDown className="h-6 w-6 text-red-500" />;
            default:
                return null;
        }
    };



    const getDemandLevelColor = (level: string) => {
        switch (level) {
            case "High":
                return "bg-green-500";
            case "Medium":
                return "bg-yellow-500";
            case "Low":
                return "bg-red-500";
            default:
                return "bg-gray-500";
        }
    };

    return (
        <div className="space-y-6">
            {/* HERO SECTION */}
            <Card className="border-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl">
                <CardContent className="py-10">

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                        <div className="space-y-4">

                            <Badge className="bg-white/20 text-white border-0">
                                AI Powered Career Dashboard
                            </Badge>

                            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                                Welcome to Your Career Insights
                            </h1>

                            <p className="text-white/80 max-w-2xl">
                                Analyze industry trends, salary insights, and
                                high-demand skills powered by AI.
                            </p>

                        </div>

                        <div className="flex gap-4">

                            <Button
                                className="bg-white text-black hover:bg-gray-200"
                            >
                                <Rocket className="h-4 w-4 mr-2" />
                                Explore Careers
                            </Button>

                            <Button
                                variant="outline"
                                className="border-white text-white hover:bg-white/20"
                            >
                                <Sparkles className="h-4 w-4 mr-2" />
                                AI Insights
                            </Button>

                        </div>

                    </div>

                </CardContent>
            </Card>
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold gradient-title capitalize">
                        {insights.industry.replace(/-/g, " ")} Insights
                    </h1>
                    <p className="text-muted-foreground">
                        Last updated: {new Date(insights.lastUpdated).toLocaleDateString()}
                    </p>
                </div>
            </div>

            {/* SEARCH BAR */}

            <Card className="border-0 shadow-lg">

                <CardContent className="py-6">

                    <div className="relative">

                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

                        <Input
                            placeholder="Search skills..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10 h-12 rounded-xl"
                        />

                    </div>

                </CardContent>

            </Card>

            {/* Market Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Market Outlook</CardTitle>
                        {getMarketOutlookIcon(insights.marketOutlook)}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{insights.marketOutlook}</div>
                        <p className="text-xs text-muted-foreground">
                            Current industry sentiment
                        </p>
                    </CardContent>
                </Card>

                <Card className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
                        <TrendingUp className="h-6 w-6 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{insights.growthRate}%</div>
                        <p className="text-xs text-muted-foreground">
                            Annual projected growth
                        </p>
                    </CardContent>
                </Card>

                <Card className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Demand Level</CardTitle>
                        <Zap className="h-6 w-6 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{insights.demandLevel}</div>
                        <div className="mt-2 text-xs text-muted-foreground">
                            <Progress
                                value={
                                    insights.demandLevel === "High"
                                        ? 100
                                        : insights.demandLevel === "Medium"
                                            ? 50
                                            : 25
                                }
                                className={getDemandLevelColor(insights.demandLevel)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Key Trends</CardTitle>
                        <LineChart className="h-6 w-6 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">

                            {filteredSkills.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    No skills found
                                </p>
                            )}

                            {filteredSkills.map((skill, index) => (
                                <Badge
                                    key={index}
                                    variant="secondary"
                                    className="px-3 py-1"
                                >
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Salary Ranges */}
                <Card className="col-span-1 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CircleDollarSign className="h-5 w-5" />
                            Salary Ranges by Role
                        </CardTitle>
                        <CardDescription>
                            Annual salary estimates (USD) Based on industry benchmarks
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {salaryRanges.map((salary, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{salary.role}</span>
                                        <span className="text-muted-foreground">
                                            ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="absolute h-full bg-primary"
                                            style={{
                                                left: `${(salary.min / salary.max) * 50}%`,
                                                width: `${((salary.median - salary.min) / salary.max) * 100}%`
                                            }}
                                        />
                                        <div
                                            className="absolute h-4 w-1 bg-white border border-primary top-1/2 -translate-y-1/2"
                                            style={{ left: `${(salary.median / salary.max) * 100}%` }}
                                        />
                                    </div>
                                    <div className="flex justify-between text-[10px] text-muted-foreground">
                                        <span>Min: ${salary.min.toLocaleString()}</span>
                                        <span>Median: ${salary.median.toLocaleString()}</span>
                                        <span>Max: ${salary.max.toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Industry Trends */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Key Industry Trends
                        </CardTitle>
                        <CardDescription>
                            Current shifts shaping the future of {insights.industry.replace(/-/g, " ")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {insights.keyTrends.map((trend, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                    <span className="text-sm">{trend}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Salary Chart */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <LineChart className="h-5 w-5" />
                        Salary Analytics
                    </CardTitle>

                    <CardDescription>
                        Median salary comparison by role
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="h-[350px] w-full">

                        <ResponsiveContainer width="100%" height="100%">

                            <BarChart data={chartData}>

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    dataKey="role"
                                    tick={{ fontSize: 12 }}
                                />

                                <YAxis />

                                <Tooltip />

                                <Bar
                                    dataKey="median"
                                    fill="#3b82f6"
                                    radius={[8, 8, 0, 0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* PIE CHART */}
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Skills Distribution
                        </CardTitle>

                        <CardDescription>
                            Most valuable industry skills
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="h-[350px]">

                            {skillsData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={skillsData}
                                            dataKey="value"
                                            nameKey="name"
                                            outerRadius={100}
                                            label
                                        >
                                            {skillsData.map((_, index) => (
                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <p className="text-center text-muted-foreground">
                                    No skills data available
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* AREA CHART */}
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Industry Growth Trend
                        </CardTitle>

                        <CardDescription>
                            Market growth over recent years
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="h-[320px]">

                            <ResponsiveContainer width="100%" height="100%">

                                <AreaChart data={growthData}>

                                    <defs>
                                        <linearGradient
                                            id="growthColor"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#3b82f6"
                                                stopOpacity={0.8}
                                            />

                                            <stop
                                                offset="95%"
                                                stopColor="#3b82f6"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis dataKey="year" />

                                    <YAxis />

                                    <Tooltip />

                                    <Area
                                        type="monotone"
                                        dataKey="growth"
                                        stroke="#3b82f6"
                                        fillOpacity={1}
                                        fill="url(#growthColor)"
                                    />

                                </AreaChart>

                            </ResponsiveContainer>

                        </div>
                    </CardContent>
                </Card>

            </div>

            {/* Skills Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Briefcase className="h-5 w-5" />
                            Top In-Demand Skills
                        </CardTitle>
                        <CardDescription>
                            Skills that recruiters are looking for right now
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {insights.topSkills.map((skill, index) => (
                                <Badge key={index} variant="secondary" className="px-3 py-1">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Brain className="h-5 w-5" />
                            Recommended for Upskilling
                        </CardTitle>
                        <CardDescription>
                            Skills to learn to stay competitive
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {insights.recommendedSkills.map((skill, index) => (
                                <Badge key={index} variant="outline" className="px-3 py-1 border-primary/30 text-primary">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* AI Recommendations */}
            <Card>

                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        AI Career Recommendations
                    </CardTitle>

                    <CardDescription>
                        Personalized suggestions to grow faster
                    </CardDescription>
                </CardHeader>

                <CardContent>

                    <div className="space-y-4">

                        {insights.recommendedSkills.map((skill, index) => (

                            <div
                                key={index}
                                className="flex items-center justify-between border rounded-xl p-4"
                            >

                                <div>
                                    <h3 className="font-semibold">
                                        Learn {skill}
                                    </h3>

                                    <p className="text-sm text-muted-foreground">
                                        Recommended skill for better opportunities
                                    </p>
                                </div>

                                <Badge className="animate-pulse">
                                    High Demand
                                </Badge>

                            </div>

                        ))}

                    </div>

                </CardContent>
            </Card>

            {/* TOP COMPANIES */}

            <Card>

                <CardHeader>

                    <CardTitle className="flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        Top Companies Hiring
                    </CardTitle>

                    <CardDescription>
                        Companies actively hiring in this industry
                    </CardDescription>

                </CardHeader>

                <CardContent>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                        {companies.map((company, index) => (

                            <div
                                key={index}
                                className="rounded-xl border p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >

                                <h3 className="font-semibold text-lg">
                                    {company}
                                </h3>

                                <p className="text-sm text-muted-foreground mt-1">
                                    Hiring Now
                                </p>

                            </div>

                        ))}

                    </div>

                </CardContent>

            </Card>

            {/* ADVANCED ANALYTICS */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* CAREER SCORE */}

                <Card className="shadow-xl border-0 bg-gradient-to-br from-green-500 to-emerald-600 text-white">

                    <CardContent className="py-8">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-white/80">
                                    Career Score
                                </p>

                                <h2 className="text-5xl font-bold mt-2">
                                    {careerScore}%
                                </h2>

                            </div>

                            <Gauge className="h-14 w-14 text-white/90" />

                        </div>

                        <Progress
                            value={careerScore}
                            className="mt-6 bg-white/20"
                        />

                    </CardContent>

                </Card>

                {/* AI CONFIDENCE */}

                <Card className="shadow-xl border-0 bg-gradient-to-br from-purple-500 to-indigo-600 text-white">

                    <CardContent className="py-8">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-white/80">
                                    AI Confidence
                                </p>

                                <h2 className="text-5xl font-bold mt-2">
                                    96%
                                </h2>

                            </div>

                            <Trophy className="h-14 w-14 text-white/90" />

                        </div>

                        <p className="mt-6 text-sm text-white/80">
                            Your industry outlook is highly positive
                        </p>

                    </CardContent>

                </Card>

                {/* NOTIFICATIONS */}

                <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-500 to-cyan-600 text-white">

                    <CardContent className="py-8">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-white/80">
                                    Notifications
                                </p>

                                <h2 className="text-5xl font-bold mt-2">
                                    12
                                </h2>

                            </div>

                            <Bell className="h-14 w-14 text-white/90" />

                        </div>

                        <p className="mt-6 text-sm text-white/80">
                            New jobs & skill alerts available
                        </p>

                    </CardContent>

                </Card>

            </div>

            <Card>
                <CardHeader>
                    <CardTitle>
                        AI Improvement Recommendation
                    </CardTitle>

                    <CardDescription>
                        Personalized feedback from your latest assessment
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <p className="text-muted-foreground">
                        {latestAssessment?.improvementTip ||
                            "Complete an assessment to get personalized recommendations."}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">
                                    Total Assessments
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <div className="text-3xl font-bold">
                                    {totalAssessments}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">
                                    Average Score
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <div className="text-3xl font-bold text-blue-600">
                                    {averageScore}%
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">
                                    Highest Score
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <div className="text-3xl font-bold text-green-600">
                                    {highestScore}%
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">
                                    Latest Score
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <div className="text-3xl font-bold text-purple-600">
                                    {latestScore}%
                                </div>
                            </CardContent>
                        </Card>

                    </div>

                    <CardTitle>
                        Assessment Performance
                    </CardTitle>

                    <CardDescription>
                        Your recent quiz and assessment scores
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <ResumeScoreChart
                        assessments={assessments}
                    />
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle>
                        Assessment History
                    </CardTitle>

                    <CardDescription>
                        All completed assessments
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-3">#</th>
                                    <th className="text-left p-3">Category</th>
                                    <th className="text-left p-3">Score</th>
                                    <th className="text-left p-3">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {assessmentHistory.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/50"
                                    >
                                        <td className="p-3">{item.serialNo}</td>

                                        <td className="p-3">
                                            <Link
                                                href={`/interview/${item.id}`}
                                                className="text-blue-600 hover:underline font-medium"
                                            >
                                                {item.category}
                                            </Link>
                                        </td>

                                        <td className="p-3">{item.score}%</td>

                                        <td className="p-3">{item.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Score Progress Trend
                    </CardTitle>

                    <CardDescription>
                        Track your assessment performance over time
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsLineChart data={scoreTrendData}>
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="attempt" />

                                <YAxis />

                                <Tooltip />

                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="#3b82f6"
                                    strokeWidth={3}
                                />
                            </RechartsLineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* RECENT ACTIVITY */}
            <Card>

                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Recent Activity
                    </CardTitle>

                    <CardDescription>
                        Latest career analytics updates
                    </CardDescription>
                </CardHeader>

                <CardContent>

                    <div className="space-y-4">

                        <div className="flex items-center justify-between border-b pb-3">
                            <div>
                                <p className="font-medium">
                                    Salary data updated
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    New market salary insights added
                                </p>
                            </div>

                            <Badge variant="secondary">
                                Today
                            </Badge>
                        </div>

                        <div className="flex items-center justify-between border-b pb-3">
                            <div>
                                <p className="font-medium">
                                    AI trend analysis generated
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Industry trends refreshed
                                </p>
                            </div>

                            <Badge variant="secondary">
                                2h ago
                            </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">
                                    Skills recommendations updated
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    New high-demand skills detected
                                </p>
                            </div>

                            <Badge variant="secondary">
                                Recently
                            </Badge>
                        </div>

                    </div>

                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardView;

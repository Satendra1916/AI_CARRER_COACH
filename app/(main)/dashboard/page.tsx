import { getIndustryInsights } from "@/actions/dashboard";
import { getAssessments } from "@/actions/interview";
import DashboardView from "./_components/dashboard-view";
import ResumeScoreChart from "./ResumeScoreChart";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
    const insights = await getIndustryInsights();
    const assessments = await getAssessments();

    if (!insights) {
        redirect("/onboarding");
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <DashboardView insights={insights}
                assessments={assessments} />

        </div>
    );
};

export default DashboardPage;
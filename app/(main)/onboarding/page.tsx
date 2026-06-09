import { industries } from "@/data/industries";
import OnboardingForm from "@/app/(main)/onboarding/_components/onboarding-form";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const OnboardingPage = async () => {
  const status = await getUserOnboardingStatus().catch(() => ({ isOnboarded: false }));

  if (status.isOnboarded) {
    redirect("/dashboard");
  }

  return (
    <main className="max-w-7xl mx-auto py-10 px-4">
      <OnboardingForm industries={industries} />
    </main>
  );
};

export default OnboardingPage;
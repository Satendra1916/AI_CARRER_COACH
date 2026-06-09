import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCoverLetter } from "@/actions/cover-letter";
import CoverLetterPreview from "../_components/cover-letter-preview";
import DownloadPdfButton from "@/components/DownloadPdfButton";

export default async function EditCoverLetterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const coverLetter = await getCoverLetter(id);

  // Safety check
  if (!coverLetter) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h1 className="text-2xl font-semibold">
          Cover Letter Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl py-6 px-4">

      {/* BACK BUTTON */}
      <Link href="/ai-cover-letter">
        <Button
          variant="link"
          className="gap-2 pl-0 mb-6 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Cover Letters
        </Button>
      </Link>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">
            {coverLetter.jobTitle}
          </h1>

          <p className="text-lg text-muted-foreground mt-2">
            {coverLetter.companyName}
          </p>
        </div>

        {/* DOWNLOAD BUTTON */}
        <DownloadPdfButton />
      </div>

      {/* COVER LETTER CONTENT */}
      <div
        id="cover-letter"
        className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl border p-6"
      >
        <CoverLetterPreview
          content={coverLetter.content ?? ""}
        />
      </div>
    </div>
  );
}
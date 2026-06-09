import CoverLetterGenerator from "../_components/cover-letter-generator";

export default function NewCoverLetterPage() {
    return (
        <div className="container mx-auto py-6">
            <h1 className="text-3xl font-bold">
                Create Cover Letter
            </h1>

            <CoverLetterGenerator />
        </div>
    );
}
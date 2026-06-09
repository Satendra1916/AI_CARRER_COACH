"use client";

type CoverLetterPreviewProps = {
    content: string;
};

export default function CoverLetterPreview({
    content,
}: CoverLetterPreviewProps) {
    return (
        <div className="bg-white text-black p-8 leading-8 whitespace-pre-wrap">
            {content}
        </div>
    );
}
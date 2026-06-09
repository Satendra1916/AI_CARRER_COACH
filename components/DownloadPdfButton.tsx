"use client";

import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import { Button } from "@/components/ui/button";

export default function DownloadPdfButton() {

    const handleDownloadPDF = async () => {
        const element = document.getElementById("cover-letter");

        if (!element) return;

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
        });

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");

        const imgWidth = 210;
        const imgHeight =
            (canvas.height * imgWidth) / canvas.width;

        pdf.addImage(
            imgData,
            "PNG",
            0,
            0,
            imgWidth,
            imgHeight
        );

        pdf.save("cover-letter.pdf");
    };

    return (
        <Button
            className="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={handleDownloadPDF}
        >
            Download PDF
        </Button>
    );
}
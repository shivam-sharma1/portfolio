import React, { useState, useEffect } from "react";
import { FiDownload } from "react-icons/fi";
import pdf from "../../Assets/Shivam Sharma - Gen.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleDownload = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(pdf, { cache: "no-store" });
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = "Shivam Sharma.pdf";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.location.href = pdf;
    }
  };

  const handleLoadSuccess = ({ numPages: nextNumPages }) => {
    setNumPages(nextNumPages);
  };

  const pageWidth = Math.min(860, Math.max(width - 80, 260));

  return (
    <div className="resume">
      <a
        role="button"
        className="btn btn-primary"
        href={pdf}
        download="Shivam Sharma.pdf"
        onClick={handleDownload}
      >
        <FiDownload aria-hidden="true" /> Download Resume
      </a>

      <div className="resume-viewer">
        <Document file={pdf} onLoadSuccess={handleLoadSuccess} className="resume-document">
          {Array.from(new Array(numPages), (_, index) => (
            <div className="resume-page" key={`resume-page-${index + 1}`}>
              <Page pageNumber={index + 1} width={pageWidth} />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
}

export default ResumeNew;

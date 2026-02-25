import React from "react";

const CoverLetterPage = async (params: { id: any; }) => {
  const id=await params.id;
  return <div >CoverLetterPage:{id}</div>;
};

export default CoverLetterPage;
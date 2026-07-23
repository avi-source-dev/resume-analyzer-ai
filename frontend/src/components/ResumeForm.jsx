import { useState } from "react";
import api from "../api";

function ResumeForm({ setResult }) {

  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");

  const handleSubmit = async () => {

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {

      const response = await api.post("/resume", formData);

      setResult(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="upload-panel">

      <h2>Resume</h2>

      <input
        type="file"
        onChange={(e) => setResume(e.target.files[0])}
      />

      {
        resume && (

          <p className="file-name">

            📄 {resume.name}

          </p>

        )
      }

      <div className="job-section">

        <h3>Job Description</h3>

        <textarea

          placeholder="Paste Job Description..."

          value={jobDescription}

          onChange={(e) => setJobDescription(e.target.value)}

        />

        <button onClick={handleSubmit}>

          Analyze Resume

        </button>

      </div>

    </div>

  );

}

export default ResumeForm;
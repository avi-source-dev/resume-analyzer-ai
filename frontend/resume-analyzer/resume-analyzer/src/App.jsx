import { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="container">

      <div className="sidebar">
        <ResumeForm setResult={setResult} />
      </div>

      <div className="main-content">

        <div className="header">
          <h1>Resume Analyzer AI</h1>
          <p>Analyze your resume with AI and improve your ATS Score.</p>
        </div>

        <Result result={result} />

      </div>

    </div>
  );
}

export default App;
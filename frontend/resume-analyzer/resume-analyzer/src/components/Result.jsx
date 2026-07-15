function Result({ result }) {

  if (!result) return null;

  return (

    <div className="result-container">

      <div className="score-card">

        <h2>ATS Score</h2>

        <h1>{result.atsScore}%</h1>

      </div>

      <div className="cards">

        <div className="card">

          <h3>✅ Matched Skills</h3>

          <ul>

            {result.matchedSkills.map((skill, index) => (

              <li key={index}>{skill}</li>

            ))}

          </ul>

        </div>

        <div className="card">

          <h3>❌ Missing Skills</h3>

          <ul>

            {result.missingSkills.map((skill, index) => (

              <li key={index}>{skill}</li>

            ))}

          </ul>

        </div>

        <div className="card">

          <h3>💪 Strengths</h3>

          <ul>

            {result.strengths.map((item, index) => (

              <li key={index}>{item}</li>

            ))}

          </ul>

        </div>

        <div className="card">

          <h3>⚠ Weaknesses</h3>

          <ul>

            {result.weaknesses.map((item, index) => (

              <li key={index}>{item}</li>

            ))}

          </ul>

        </div>

      </div>

      <div className="summary-card">

        <h3>📝 Summary</h3>

        <p>{result.summary}</p>

      </div>

      <div className="suggestion-card">

        <h3>🚀 Suggestions</h3>

        <ul>

          {result.suggestions.map((item, index) => (

            <li key={index}>{item}</li>

          ))}

        </ul>

      </div>

    </div>

  );

}

export default Result;
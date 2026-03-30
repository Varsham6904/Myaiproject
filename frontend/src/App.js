import { useState } from "react";
import Editor from "@monaco-editor/react";

function App() {

  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [language, setLanguage] = useState("java");

  const analyzeCode = async () => {

    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        code: code,
        language: language
      })
    });

    const data = await response.json();
    setResult(data);
  };


  const explainCode = async () => {

    const response = await fetch("http://127.0.0.1:8000/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        code: code,
        language: language
      })
    });

    const data = await response.json();

    setResult({
      issues: [],
      complexity: "-",
      explanation: data.explanation,
      optimization: "-"
    });
  };


  const copyCode = () => {
    navigator.clipboard.writeText(code);
    alert("Code copied!");
  };


  const downloadCode = () => {
    const element = document.createElement("a");
    const file = new Blob([code], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "code.txt";
    document.body.appendChild(element);
    element.click();
  };


  return (

    <div className="flex h-screen bg-gray-900 text-white">

      {/* Sidebar */}

      <div className="w-60 bg-gray-800 p-6">

        <h1 className="text-2xl font-bold mb-8">
          AI Code Analyzer
        </h1>

        <ul className="space-y-4 text-gray-300">
          <li className="hover:text-white cursor-pointer">Dashboard</li>
          <li className="hover:text-white cursor-pointer">Analyzer</li>
          <li className="hover:text-white cursor-pointer">History</li>
          <li className="hover:text-white cursor-pointer">Settings</li>
        </ul>

      </div>

      {/* Main */}

      <div className="flex-1 flex flex-col">

        {/* Header */}

        <div className="flex justify-between items-center bg-gray-800 p-4 border-b border-gray-700">

          <h2 className="text-xl font-semibold">
            Code Analysis Dashboard
          </h2>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-black p-2 rounded"
          >
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="javascript">JavaScript</option>
          </select>

        </div>

        {/* Workspace */}

        <div className="flex flex-1">

          {/* Editor */}

          <div className="w-2/3 p-6">

            <div className="bg-gray-800 p-4 rounded-xl shadow-lg">

              <Editor
                height="450px"
                defaultLanguage={language}
                value={code}
                onChange={(value) => setCode(value)}
                theme="vs-dark"
              />

            </div>

            <div className="flex gap-4 mt-4">

              <button
                onClick={analyzeCode}
                className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg"
              >
                Analyze Code
              </button>

              <button
                onClick={explainCode}
                className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg"
              >
                Explain Code
              </button>

              <button
                onClick={copyCode}
                className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg"
              >
                Copy
              </button>

              <button
                onClick={downloadCode}
                className="bg-purple-500 hover:bg-purple-600 px-5 py-2 rounded-lg"
              >
                Download
              </button>

            </div>

            <p className="mt-4 text-gray-400">
              Lines of Code: {code.split("\n").length}
            </p>

          </div>

          {/* Result Panel */}

          <div className="w-1/3 p-6 border-l border-gray-700">

            <h2 className="text-xl mb-4">
              Analysis Result
            </h2>

            {result ? (

              <div className="space-y-4">

                {result.issues && result.issues.length > 0 ? (
                  result.issues.map((item, index) => (
                    <div key={index} className="bg-gray-800 p-4 rounded-lg">

                      <p className="font-semibold text-red-400">
                        {item.issue}
                      </p>

                      <p className="text-sm text-gray-300">
                        {item.explanation}
                      </p>

                      <p className="text-sm text-green-400">
                        Fix: {item.fix}
                      </p>

                    </div>
                  ))
                ) : (
                  <p className="text-green-400">
                    No issues detected
                  </p>
                )}

                <div className="bg-gray-800 p-4 rounded-lg">

                  <p>
                    <b>Time Complexity:</b> {result.complexity}
                  </p>

                  <p className="mt-2">
                    <b>Explanation:</b> {result.explanation}
                  </p>

                  <p className="mt-2">
                    <b>Optimization:</b> {result.optimization}
                  </p>

                </div>

              </div>

            ) : (

              <p className="text-gray-400">
                Run analysis to see results
              </p>

            )}

          </div>

        </div>

      </div>

    </div>

  );
}

export default App;
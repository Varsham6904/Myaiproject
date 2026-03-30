from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS for React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeInput(BaseModel):
    code: str
    language: str


@app.get("/")
def read_root():
    return {"message": "AI Code Analyzer Backend Running"}


@app.post("/analyze")
def analyze_code(data: CodeInput):

    code = data.code
    issues = []

    # simple bug detection
    if "for(" in code and code.count("for(") > 1:
        issues.append({
            "issue": "Nested loop detected",
            "explanation": "Nested loops can increase time complexity.",
            "fix": "Try reducing nested loops using better data structures."
        })

    if "==" not in code and "if(" in code:
        issues.append({
            "issue": "Possible comparison mistake",
            "explanation": "You may have used assignment instead of comparison.",
            "fix": "Use == to compare values."
        })

    complexity = "O(n)"
    explanation = "Single loop detected."

    if code.count("for") > 1:
        complexity = "O(n²)"
        explanation = "Nested loops detected which increases time complexity."

    optimization = "Try minimizing nested loops."

    return {
        "issues": issues,
        "complexity": complexity,
        "explanation": explanation,
        "optimization": optimization
    }


@app.post("/explain")
def explain_code(data: CodeInput):

    code = data.code

    explanation = "This code performs some operations."

    if "for" in code and "sum" in code:
        explanation = "This code loops through values and calculates a sum."

    elif "while" in code:
        explanation = "This code repeatedly executes instructions using a while loop."

    elif "if" in code:
        explanation = "This code uses a conditional statement."

    return {"explanation": explanation}
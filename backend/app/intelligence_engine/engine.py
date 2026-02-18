import json
import re

from app.intelligence_engine.llm_client import ask_llm
from app.intelligence_engine.context_builder import build_context


# =========================================================
# ANALYZE
# =========================================================

def run_reasoning_engine(code: str, language: str):
    try:
        prompt = f"""
You are an expert programmer.

Analyze the following {language} code.
Explain line by line what it does.
Point out errors if any.

Code:
{code}
"""

        response = ask_llm(prompt)
        return {"analysis": response}

    except Exception as e:
        return {"error": str(e)}


# =========================================================
# TEACH
# =========================================================

def run_teach_engine(code: str, language: str):
    try:
        prompt = f"""
Teach this {language} code in a simple way.

Code:
{code}
"""

        response = ask_llm(prompt)
        return {"explanation": response}

    except Exception as e:
        return {"error": str(e)}


# =========================================================
# REWRITE
# =========================================================

def run_rewrite_engine(code: str, language: str):
    try:
        prompt = f"""
Rewrite the following {language} code using best practices.

Code:
{code}
"""

        response = ask_llm(prompt)
        return {"fixed_code": response}

    except Exception as e:
        return {"error": str(e)}


# =========================================================
# PREDICT (LINE BY LINE ENGINE)
# =========================================================




def run_predictive_engine(code: str, language: str):
    try:
        context = build_context(code, language)

        prompt = f"""
You are SentinelCode, a real-time program reasoning engine.

Analyze this {language} program line by line.

Predict possible:
- Runtime crashes
- Logical bugs
- Security risks
- Performance traps

Return JSON in this format:

{{
  "predictions": [
    {{
      "line": 3,
      "type": "Runtime Error",
      "severity": "Critical",
      "message": "Division by zero",
      "cause": "b is zero",
      "suggestion": "Add check before dividing"
    }}
  ]
}}

Program:
{context}
"""

        raw = ask_llm(prompt)

        # Safe JSON extraction
        start = raw.find("{")
        end = raw.rfind("}") + 1

        if start == -1 or end == -1:
            return {"predictions": raw}

        json_text = raw[start:end]
        parsed = json.loads(json_text)

        return parsed

    except Exception as e:
        return {"error": str(e)}

from app.intelligence_engine.engine import run_reasoning_engine

def analyze_code(code: str, language: str):
    return run_reasoning_engine(code, language)

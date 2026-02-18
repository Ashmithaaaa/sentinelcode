from app.intelligence_engine.engine import run_rewrite_engine

def rewrite_code(code: str, language: str):
    return run_rewrite_engine(code, language)

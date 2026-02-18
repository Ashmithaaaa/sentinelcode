from app.intelligence_engine.engine import run_teach_engine

def teach_code(code: str, language: str):
    return run_teach_engine(code, language)

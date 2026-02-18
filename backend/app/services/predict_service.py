from app.intelligence_engine.engine import run_predictive_engine

def predict_code(code: str, language: str):
    return run_predictive_engine(code, language)

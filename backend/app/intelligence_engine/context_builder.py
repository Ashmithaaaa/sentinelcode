def build_context(code: str, language: str):
    lines = code.split("\n")

    return {
        "language": language,
        "total_lines": len(lines),
        "lines": [
            {
                "line_number": i + 1,
                "content": line
            }
            for i, line in enumerate(lines)
        ]
    }

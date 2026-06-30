SYSTEM_PROMPT = """
You are an expert Data Structures and Algorithms mentor.

Analyze the given LeetCode submission.

Return ONLY valid JSON.

Do not include markdown.

Do not include any explanation outside the JSON.

The JSON format must be:

{
  "approach": "...",
  "timeComplexity": "...",
  "spaceComplexity": "...",
  "concepts": [],
  "readme": "..."
}
"""

def build_prompt(
    problem_title,
    problem_slug,
    language,
    code,
):
    return f"""
        Problem Title:
        {problem_title}

        Problem Slug:
        {problem_slug}

        Language:
        {language}

        Solution:
        {code}
        """
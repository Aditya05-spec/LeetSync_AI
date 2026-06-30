from app.client import client
from app.config.setting import MODEL
from app.prompts.analysis_prompt import SYSTEM_PROMPT , build_prompt
import json

def test_generation(problem_title , problem_slug , language , code): 
    prompt = build_prompt(
        problem_title,
        problem_slug,
        language,
        code
    )

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },

            {
                "role": "user",
                "content": prompt
            }
        ]
    )
    output = response.choices[0].message.content
    return json.loads(output)

    
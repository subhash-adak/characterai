
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))
def generate_blog(articles):
    content = "\n\n".join([f"{a['title']} - {a['description']}" for a in articles])
    prompt = f"""Write a blog post using these news titles and summaries:\n{content}\nBe engaging and brief (250 words max)."""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    blog = response.choices[0].message.content
    return {
        "title": "Top Trends This Hour",
        "content": blog,
        "image": articles[0].get("image")  # First image as preview
    }


import requests
import os
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.getenv("NEWS_API_KEY")
def fetch_news_articles(keywords):
    all_articles = []
    for keyword in keywords:
        url = f"https://newsapi.org/v2/everything?q={keyword}&apiKey={API_KEY}&language=en"
        response = requests.get(url).json()
        for article in response.get("articles", []):
            all_articles.append({
                "title": article["title"],
                "description": article["description"],
                "image": article.get("urlToImage")  # <-- Grab image
            })
    return all_articles[:5]

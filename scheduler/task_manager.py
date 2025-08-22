
from apscheduler.schedulers.background import BackgroundScheduler
from agents.trends_agent import get_trending_keywords
from agents.news_agent import fetch_news_articles
from agents.summarizer_agent import generate_blog
from models.blog_model import save_blog_post

def task():
    print("Running scheduled task...")
    keywords = get_trending_keywords()
    articles = fetch_news_articles(keywords)
    blog = generate_blog(articles)
    save_blog_post(blog)

def start_scheduler():
    task() 
    scheduler = BackgroundScheduler()
    scheduler.add_job(task, 'interval', minutes=1)
    scheduler.start()

# from flask import Flask, request, jsonify
# from bs4 import BeautifulSoup
# import requests
# import re
# import datetime
# from PyPDF2 import PdfReader
# from pymongo import MongoClient
# from flask_cors import CORS

# app = Flask(__name__)
# CORS(app)  # Enable CORS for cross-origin requests

# # MongoDB connection setup
# def get_mongo_client():
#     client = MongoClient("mongodb+srv://subhash:f8TXT3UdZn9n5hbs@cluster.nts2j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster")
#     db = client['scraping_db']
#     return db

# def save_to_mongo(data):
#     db = get_mongo_client()
#     collection = db['scraping']
#     collection.insert_one(data)

# # Define scrape_web_data before it is used
# def scrape_web_data(urls):
#     success_messages, error_messages = [], []
#     for url in urls:
#         try:
#             response = requests.get(url, timeout=10)
#             response.raise_for_status()
#             soup = BeautifulSoup(response.content, 'html.parser')

#             is_wikipedia = 'wikipedia.org' in url
#             title = (soup.find('h1', {'class': 'firstHeading'}).text.strip() if is_wikipedia
#                      else soup.title.string if soup.title else "webpage")
#             title = re.sub(r'[<>:"/\\|?*]', '', title)

#             content = []
#             for element in soup(['script', 'style', 'footer', 'header', 'nav', 'aside']):
#                 element.decompose()

#             paragraphs = soup.find_all('p')
#             for p in paragraphs:
#                 text = p.text.strip()
#                 if is_wikipedia:
#                     text = re.sub(r'\[\d+\]', '', text)
#                 if text:
#                     content.append(text)

#             if content:
#                 data = {
#                     "title": title,
#                     "url": url,
#                     "content": content,
#                     "scraped_at": datetime.datetime.now()
#                 }
#                 save_to_mongo(data)
#                 success_messages.append(f'Data saved for: {title}')
#             else:
#                 error_messages.append(f'No content found in: {url}')
#         except requests.RequestException as e:
#             error_messages.append(f'Error processing {url}: {str(e)}')
#     return success_messages, error_messages

# def extract_text_from_pdf(pdf_file):
#     text_content = []
#     try:
#         pdf_reader = PdfReader(pdf_file)
#         for page in pdf_reader.pages:
#             text = page.extract_text()
#             if text:
#                 paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
#                 text_content.extend(paragraphs)
#         return '\n'.join(text_content)
#     except Exception as e:
#         return str(e)

# @app.route('/scrape', methods=['POST'])
# def scrape():
#     data = request.json
#     urls = data.get("urls", [])
    
#     # Filter out empty strings and whitespace-only URLs
#     urls = [url for url in urls if url.strip()]

#     # Proceed only if there are valid URLs to scrape
#     if not urls:
#         return jsonify({"success": [], "errors": ["No valid URLs provided."]}), 400

#     success_msgs, error_msgs = scrape_web_data(urls)
#     return jsonify({"success": success_msgs, "errors": error_msgs})
# @app.route('/upload_pdf', methods=['POST'])
# def upload_pdf():
#     if 'file' not in request.files:
#         return jsonify({"error": "No file provided"}), 400

#     success_msgs = []
#     error_msgs = []
    
#     # Process each uploaded PDF file
#     for pdf_file in request.files.getlist('file'):
#         text_data = extract_text_from_pdf(pdf_file)
#         if text_data:
#             save_to_mongo({
#                 "filename": pdf_file.filename,
#                 "content": text_data,
#                 "uploaded_at": datetime.datetime.now()
#             })
#             success_msgs.append(f"PDF data saved for: {pdf_file.filename}")
#         else:
#             error_msgs.append(f"No text extracted from {pdf_file.filename}")

#     return jsonify({"success": success_msgs, "errors": error_msgs})

# if __name__ == "__main__":
#     app.run(debug=True)





from flask import Flask, request, jsonify
from bs4 import BeautifulSoup
import requests
import re
import datetime
from PyPDF2 import PdfReader
from pymongo import MongoClient
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for cross-origin requests

# MongoDB connection setup
def get_mongo_client():
    client = MongoClient("mongodb+srv://subhash:f8TXT3UdZn9n5hbs@cluster.nts2j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster")
    db = client['scraping_db']
    return db

def save_to_mongo(data):
    db = get_mongo_client()
    collection = db['scraping']
    collection.insert_one(data)

def scrape_web_data(urls):
    success_messages, error_messages = [], []
    for url in urls:
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            soup = BeautifulSoup(response.content, 'html.parser')

            is_wikipedia = 'wikipedia.org' in url
            title = (soup.find('h1', {'class': 'firstHeading'}).text.strip() if is_wikipedia
                     else soup.title.string if soup.title else "webpage")
            title = re.sub(r'[<>:"/\\|?*]', '', title)

            content = []
            for element in soup(['script', 'style', 'footer', 'header', 'nav', 'aside']):
                element.decompose()

            paragraphs = soup.find_all('p')
            for p in paragraphs:
                text = p.text.strip()
                if is_wikipedia:
                    text = re.sub(r'\[\d+\]', '', text)
                if text:
                    content.append(text)

            if content:
                data = {
                    "title": title,
                    "url": url,
                    "content": content,
                    "scraped_at": datetime.datetime.now()
                }
                save_to_mongo(data)
                success_messages.append(f'Data saved for: {title}')
            else:
                error_messages.append(f'No content found in: {url}')
        except requests.RequestException as e:
            error_messages.append(f'Error processing {url}: {str(e)}')
    return success_messages, error_messages

def extract_text_from_pdf(pdf_file):
    text_content = []
    try:
        pdf_reader = PdfReader(pdf_file)
        for page in pdf_reader.pages:
            text = page.extract_text()
            if text:
                paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
                text_content.extend(paragraphs)
        return '\n'.join(text_content)
    except Exception as e:
        return str(e)

@app.route('/scrape', methods=['POST'])
def scrape():
    data = request.json
    urls = data.get("urls", [])
    urls = [url for url in urls if url.strip()]

    if not urls:
        return jsonify({"success": [], "errors": ["No valid URLs provided."]}), 400

    success_msgs, error_msgs = scrape_web_data(urls)
    return jsonify({"success": success_msgs, "errors": error_msgs})

@app.route('/upload_pdf', methods=['POST'])
def upload_pdf():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400

    success_msgs = []
    error_msgs = []

    for pdf_file in request.files.getlist('file'):
        text_data = extract_text_from_pdf(pdf_file)
        if text_data:
            save_to_mongo({
                "filename": pdf_file.filename,
                "content": text_data,
                "uploaded_at": datetime.datetime.now()
            })
            success_msgs.append(f"PDF data saved for: {pdf_file.filename}")
        else:
            error_msgs.append(f"No text extracted from {pdf_file.filename}")

    return jsonify({"success": success_msgs, "errors": error_msgs})

if __name__ == "__main__":
    app.run(debug=True)

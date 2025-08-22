import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [urls, setUrls] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [status, setStatus] = useState({ success: [], errors: [] });

  const handleScrapeUrls = async () => {
    try {
      const response = await axios.post('http://localhost:5000/scrape', { urls: urls.split('\n').map(url => url.trim()) });
      setStatus({ success: response.data.success, errors: response.data.errors });
    } catch (error) {
      setStatus({ success: [], errors: [error.message] });
    }
  };

  const handleUploadPdf = async () => {
    const formData = new FormData();
    formData.append('file', pdfFile);

    try {
      const response = await axios.post('http://localhost:5000/upload_pdf', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setStatus({ success: [response.data.success], errors: [] });
    } catch (error) {
      setStatus({ success: [], errors: [error.message] });
    }
  };

  return (
    <div className="App">
      <h1>Text Extractor</h1>
      <div>
        <h2>Enter URLs</h2>
        <textarea rows="5" value={urls} onChange={(e) => setUrls(e.target.value)} placeholder="Enter one URL per line" />
        <button onClick={handleScrapeUrls}>Scrape URLs</button>
      </div>

      <div>
        <h2>Upload PDF</h2>
        <input type="file" onChange={(e) => setPdfFile(e.target.files[0])} accept="application/pdf" />
        <button onClick={handleUploadPdf}>Upload PDF</button>
      </div>

      <div>
        <h2>Status</h2>
        {status.success.map((msg, index) => <p key={index} style={{ color: 'green' }}>{msg}</p>)}
        {status.errors.map((msg, index) => <p key={index} style={{ color: 'red' }}>{msg}</p>)}
      </div>
    </div>
  );
}

export default App;

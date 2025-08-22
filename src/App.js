import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [urls, setUrls] = useState('');
  const [pdfFiles, setPdfFiles] = useState([]);
  const [status, setStatus] = useState({ success: [], errors: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [showAttachText, setShowAttachText] = useState(false);

  const handleFileChange = (e) => {
    setPdfFiles([...pdfFiles, ...e.target.files]);
  };

  const removeFile = (index) => {
    const updatedFiles = pdfFiles.filter((_, i) => i !== index);
    setPdfFiles(updatedFiles);
  };

  const removeAllFiles = () => {
    setPdfFiles([]);
  };

  const submitFiles = async () => {
    if (!urls.trim() && pdfFiles.length === 0) {
      setStatus({
        success: [],
        errors: ["Please provide at least one URL or attach a PDF"],
      });
      return;
    }

    setIsLoading(true);
    setStatus({ success: [], errors: [] });
    const urlRequests = urls ? urls.split('\n').map((url) => url.trim()) : [];
    const formData = new FormData();
    pdfFiles.forEach((file) => formData.append('file', file));

    try {
      if (urlRequests.length > 0) {
        const urlResponse = await axios.post('http://localhost:5000/scrape', { urls: urlRequests });
        setStatus((prevStatus) => ({
          success: [...prevStatus.success, ...urlResponse.data.success],
          errors: [...prevStatus.errors, ...urlResponse.data.errors],
        }));
      }

      if (pdfFiles.length > 0) {
        const pdfResponse = await axios.post('http://localhost:5000/upload_pdf', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setStatus((prevStatus) => ({
          success: [...prevStatus.success, ...pdfResponse.data.success],
          errors: [...prevStatus.errors, ...pdfResponse.data.errors],
        }));
      }

      setUrls('');
      setPdfFiles([]);
      document.querySelector('input[type="file"]').value = '';
    } catch (error) {
      setStatus((prevStatus) => ({
        success: prevStatus.success,
        errors: [...prevStatus.errors, error.message],
      }));
    }
    setIsLoading(false);
  };

  return (
    <div className="App">
      <h1 class="text-extractor">Text Extractor</h1>


      <div className="input-container">
        <h3>Enter URLs and Attach PDFs</h3>

        <div className="textarea-container">
          <label
            htmlFor="pdf-upload"
            className="attach-icon"
            onMouseEnter={() => setShowAttachText(true)}
            onMouseLeave={() => setShowAttachText(false)}
            onClick={() => setShowAttachText(true)}
          >
            &#x1F4C4;
          </label>
          {showAttachText && <span className="attach-text">Attach PDFs</span>}

          <textarea
            rows="4"
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
            placeholder="Enter URLs (one per line)"
            className="url-textarea"
          />
        </div>

        <input
          type="file"
          multiple
          onChange={handleFileChange}
          accept="application/pdf"
          style={{ display: 'none' }}
          id="pdf-upload"
        />

        {pdfFiles.length > 0 && (
          <div className="file-list">
            {pdfFiles.map((file, index) => (
              <div key={index} className="file-item">
                <p className="file-name">{file.name}</p>
                <button className="remove-file" onClick={() => removeFile(index)}>
                  &#x2716;
                </button>
              </div>
            ))}
            <button className="remove-all" onClick={removeAllFiles}>Remove All</button>
          </div>
        )}
      </div>

      <button onClick={submitFiles} className="submit-button">Submit</button>

      {isLoading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Processing...</p>
        </div>
      )}

      <div className="status-container">
        <h2><u>Status</u></h2>
        {status.success.map((msg, index) => (
          <p key={index} className="success">
            {msg}
          </p>
        ))}
        {status.errors.map((msg, index) => (
          <p key={index} className="error">
            {msg}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;

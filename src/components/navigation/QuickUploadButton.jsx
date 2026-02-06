import React, { useState, useRef } from 'react';
import Icon from '../AppIcon';

const QuickUploadButton = ({ onUpload }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef?.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    if (file?.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setUploadProgress(100);
      
      if (onUpload) {
        onUpload(file);
      }

      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
        if (fileInputRef?.current) {
          fileInputRef.current.value = '';
        }
      }, 500);
    } catch (error) {
      console.error('Upload failed:', error);
      setIsUploading(false);
      setUploadProgress(0);
      alert('Upload failed. Please try again.');
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload PDF file"
      />
      
      <button
        onClick={handleButtonClick}
        disabled={isUploading}
        className="quick-upload-button"
        aria-label="Quick upload question paper"
      >
        {isUploading ? (
          <>
            <Icon name="Loader2" size={20} className="animate-spin" />
            <span className="text-sm font-medium">{uploadProgress}%</span>
          </>
        ) : (
          <>
            <Icon name="Upload" size={20} />
            <span className="text-sm font-medium hidden sm:inline">Upload Paper</span>
          </>
        )}
      </button>
    </>
  );
};

export default QuickUploadButton;
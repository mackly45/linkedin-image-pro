
import React from 'react';

interface ImageDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ generatedImage, isLoading, error }) => {
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'professional-photo.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center bg-gray-900/50 rounded-lg">
        <svg className="animate-spin h-10 w-10 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-gray-300">AI is working its magic...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-red-900/20 border border-red-500 rounded-lg p-4">
        <p className="text-red-400 text-center">{error}</p>
      </div>
    );
  }

  if (generatedImage) {
    return (
      <div className="w-full flex flex-col items-center gap-4">
        <img src={generatedImage} alt="Generated professional" className="w-full max-w-sm rounded-lg shadow-2xl" />
        <button
          onClick={handleDownload}
          className="w-full max-w-sm px-6 py-2 text-md font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          Download Image
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-64 flex items-center justify-center bg-gray-900/50 rounded-lg">
      <p className="text-gray-500">Your new photo will appear here</p>
    </div>
  );
};

export default ImageDisplay;


import React, { useState, useCallback } from 'react';
import { generateProfessionalImage } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ImageDisplay from './components/ImageDisplay';
import { SparklesIcon } from './components/icons/SparklesIcon';

interface ImageData {
  base64: string;
  mimeType: string;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageData: ImageData | null) => {
    setOriginalImage(imageData);
    setGeneratedImage(null);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const professionalImage = await generateProfessionalImage(originalImage.base64, originalImage.mimeType);
      setGeneratedImage(professionalImage);
    } catch (err) {
      console.error(err);
      setError('Failed to generate the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            AI LinkedIn Photo Enhancer
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Transform your selfie into a professional headshot with a single click.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col items-center gap-6 p-6 bg-gray-800/50 rounded-2xl border border-gray-700 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-200">1. Upload Your Image</h2>
            <ImageUploader onImageUpload={handleImageUpload} />
            <button
              onClick={handleGenerate}
              disabled={!originalImage || isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <SparklesIcon />
                  Enhance My Photo
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col items-center gap-6 p-6 bg-gray-800/50 rounded-2xl border border-gray-700 shadow-lg min-h-[400px] justify-center">
            <h2 className="text-2xl font-bold text-gray-200">2. Your Professional Photo</h2>
            <ImageDisplay
              generatedImage={generatedImage}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
        
        <footer className="text-center mt-12 text-gray-500">
          <p>Powered by Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

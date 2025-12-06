import React, { useRef, useState } from 'react';
import { MAX_FILE_SIZE_MB, SUPPORTED_MIME_TYPES } from '../constants';

interface UploadSectionProps {
  onImageSelected: (base64: string, mimeType: string) => void;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = (file: File) => {
    setError(null);

    if (!SUPPORTED_MIME_TYPES.includes(file.type)) {
      setError('Unsupported file type. Please upload JPEG, PNG, or WebP.');
      return;
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File size too large. Max size is ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelected(result, file.type);
    };
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto animate-fade-in-up">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Upload your selfie</h2>
        <p className="mt-2 text-zinc-400">
          For best results, use a clear photo with good lighting where your face is fully visible.
        </p>
      </div>

      <div
        className={`relative flex flex-col items-center justify-center w-full min-h-[300px] border-2 border-dashed rounded-3xl transition-all duration-300 ease-in-out cursor-pointer overflow-hidden group
          ${dragActive 
            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' 
            : 'border-zinc-700 bg-zinc-900/50 hover:border-zinc-500 hover:bg-zinc-800/50'
          }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={SUPPORTED_MIME_TYPES.join(',')}
          onChange={handleChange}
        />

        <div className="flex flex-col items-center justify-center p-6 text-center z-10">
          <div className={`mb-4 rounded-full bg-zinc-800 p-4 transition-transform duration-300 group-hover:scale-110 ${dragActive ? 'bg-indigo-600 text-white' : 'text-zinc-400'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-white">
            Click to upload or drag and drop
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            JPG, PNG or WEBP (Max {MAX_FILE_SIZE_MB}MB)
          </p>
        </div>

        {/* Decorative background blur */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-900/20 border border-red-900/50 text-red-200 text-sm flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 flex-shrink-0">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};

export default UploadSection;

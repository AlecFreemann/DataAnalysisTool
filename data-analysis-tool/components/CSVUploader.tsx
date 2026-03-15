'use client';

import React, { useRef, useState } from 'react';
import { parseCSV, getRequiredColumns, getSchemaDescription } from '@/lib/csvParser';
import { validateSchema, ToolType } from '@/lib/dataValidation';

interface CSVUploaderProps {
  toolType: ToolType;
  onDataLoaded: (data: Record<string, unknown>[]) => void;
  onError: (errors: string[]) => void;
}

export default function CSVUploader({
  toolType,
  onDataLoaded,
  onError,
}: CSVUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await processFile(files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file: File) => {
    // Validate file type
    if (!file.name.endsWith('.csv')) {
      onError(['Please upload a CSV file']);
      return;
    }

    setIsLoading(true);
    setFileName(file.name);

    try {
      // Parse CSV
      const parseResult = await parseCSV(file);

      if (parseResult.errors.length > 0) {
        onError(parseResult.errors);
        setIsLoading(false);
        return;
      }

      // Validate schema
      const validationResult = validateSchema(parseResult.data, toolType);

      if (!validationResult.valid) {
        onError(validationResult.errors);
        setIsLoading(false);
        return;
      }

      // Success
      onDataLoaded(parseResult.data);
      onError([]);
    } catch (err) {
      onError([
        `Unexpected error: ${err instanceof Error ? err.message : 'Unknown error'}`,
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const requiredColumns = getRequiredColumns(toolType);
  const schemaDescription = getSchemaDescription(toolType);

  return (
    <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
      <div>
        <h3 className="mb-2 font-semibold text-white">Upload CSV Data</h3>
        <p className="mb-3 text-sm text-slate-400">{schemaDescription}</p>

        <div className="mb-4 rounded bg-slate-900 p-3">
          <p className="text-xs font-mono text-slate-300">
            Required columns: {requiredColumns.join(', ')}
          </p>
        </div>
      </div>

      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          isDragging
            ? 'border-blue-400 bg-blue-500/10'
            : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="mx-auto mb-2 flex items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-slate-600"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          {isLoading ? 'Loading...' : 'Choose File'}
        </button>

        <p className="text-sm text-slate-400">
          {isDragging
            ? 'Drop your CSV file here'
            : 'or drag and drop a CSV file here'}
        </p>

        {fileName && (
          <p className="mt-2 text-sm text-green-400">
            ✓ Loaded: {fileName}
          </p>
        )}
      </div>
    </div>
  );
}

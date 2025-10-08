import { useCallback, useState } from 'react';
import { Upload, FileSpreadsheet } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import * as XLSX from 'xlsx';

interface FileUploaderProps {
  onDataParsed: (data: any) => void;
  title?: string;
  description?: string;
}

export function FileUploader({ onDataParsed, title, description }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file.name.match(/\.(xlsx|xls|csv)$/)) {
      alert('Please upload a valid Excel file (.xlsx, .xls, or .csv)');
      return;
    }

    setIsProcessing(true);
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        
        // Get the first sheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON with header row
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length < 1) {
          alert('The file appears to be empty');
          setIsProcessing(false);
          return;
        }

        // Extract headers and rows
        const headers = jsonData[0] as string[];
        const rows = jsonData.slice(1);

        // Filter out empty headers
        const validHeaders = headers.filter(h => h && h.toString().trim() !== '');

        if (validHeaders.length === 0) {
          alert('No valid column headers found in the file');
          setIsProcessing(false);
          return;
        }

        onDataParsed({
          fileName: file.name,
          headers: validHeaders,
          rows,
          rawData: jsonData
        });
      } catch (error) {
        console.error('Error parsing file:', error);
        alert('Error parsing file. Please ensure it is a valid Excel file.');
      } finally {
        setIsProcessing(false);
      }
    };

    reader.readAsBinaryString(file);
  }, [onDataParsed]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  return (
    <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 shadow-xl">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          border-3 border-dashed rounded-2xl p-12 text-center transition-all
          ${isDragging 
            ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 scale-105' 
            : 'border-gray-300 dark:border-gray-600'}
          ${isProcessing ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:border-purple-400 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-950/20 dark:hover:to-purple-950/20'}
        `}
      >
        <div className="flex flex-col items-center gap-4">
          {isProcessing ? (
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg animate-pulse">
              <FileSpreadsheet className="w-16 h-16 text-white" />
            </div>
          ) : (
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <Upload className="w-16 h-16 text-white" />
            </div>
          )}
          
          <div>
            <h3 className="mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {isProcessing ? 'Processing file...' : (title || 'Upload Excel File')}
            </h3>
            <p className="text-muted-foreground mb-4">
              {description || 'Drag and drop your file here, or click to browse'}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-950/30 dark:to-orange-950/30 rounded-lg border border-amber-300 dark:border-amber-700">
              <FileSpreadsheet className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <span className="text-amber-700 dark:text-amber-400">
                Supported: .xlsx, .xls, .csv
              </span>
            </div>
          </div>

          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileInput}
            className="hidden"
            id="file-upload-input"
            disabled={isProcessing}
          />
          
          <Button 
            asChild 
            disabled={isProcessing}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all px-8"
          >
            <label htmlFor="file-upload-input" className="cursor-pointer">
              Choose File
            </label>
          </Button>
        </div>
      </div>
    </Card>
  );
}
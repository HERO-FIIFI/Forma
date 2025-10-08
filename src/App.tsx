import { useState } from 'react';
import { UploadSteps } from './components/UploadSteps';
import { ColumnMapper } from './components/ColumnMapper';
import { DataPreview } from './components/DataPreview';
import { FileSpreadsheet } from 'lucide-react';

export default function App() {
  const [templateData, setTemplateData] = useState<any>(null);
  const [sourceData, setSourceData] = useState<any>(null);
  const [mappedData, setMappedData] = useState<any>(null);

  const handleTemplateUploaded = (data: any) => {
    setTemplateData(data);
  };

  const handleSourceDataUploaded = (data: any) => {
    setSourceData(data);
    setMappedData(null);
  };

  const handleMappingComplete = (data: any) => {
    setMappedData(data);
  };

  const handleReset = () => {
    setTemplateData(null);
    setSourceData(null);
    setMappedData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/50">
              <FileSpreadsheet className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Forma
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload your template and data files, map columns intelligently, and download the formatted result in seconds
          </p>
        </div>

        {!sourceData && (
          <UploadSteps 
            templateData={templateData}
            onTemplateUploaded={handleTemplateUploaded}
            onSourceDataUploaded={handleSourceDataUploaded}
            onReset={handleReset}
          />
        )}

        {sourceData && !mappedData && (
          <ColumnMapper 
            templateData={templateData}
            sourceData={sourceData} 
            onMappingComplete={handleMappingComplete}
            onCancel={handleReset}
          />
        )}

        {mappedData && (
          <DataPreview 
            mappedData={mappedData} 
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}

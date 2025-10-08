import { FileUploader } from './FileUploader';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle2, FileSpreadsheet, Database, ArrowRight } from 'lucide-react';

interface UploadStepsProps {
  templateData: any;
  onTemplateUploaded: (data: any) => void;
  onSourceDataUploaded: (data: any) => void;
  onReset: () => void;
}

export function UploadSteps({ 
  templateData, 
  onTemplateUploaded, 
  onSourceDataUploaded,
  onReset 
}: UploadStepsProps) {
  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 shadow-xl">
        <div className="flex items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all
              ${templateData 
                ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white' 
                : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'}
            `}>
              {templateData ? (
                <CheckCircle2 className="w-6 h-6" />
              ) : (
                <span className="text-lg">1</span>
              )}
            </div>
            <div>
              <div className={templateData ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'}>
                Upload Template
              </div>
              <div className="text-muted-foreground">Define output structure</div>
            </div>
          </div>

          <ArrowRight className="w-6 h-6 text-purple-400" />

          <div className="flex items-center gap-3">
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all
              ${!templateData 
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400' 
                : 'bg-gradient-to-br from-pink-500 to-rose-600 text-white'}
            `}>
              <span className="text-lg">2</span>
            </div>
            <div className={!templateData ? 'text-muted-foreground' : 'text-pink-600 dark:text-pink-400'}>
              <div>Upload Source Data</div>
              <div className="text-muted-foreground">Your data file</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Step 1: Template Upload */}
      {!templateData && (
        <div>
          <div className="mb-4 p-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950/50 dark:to-purple-950/50 border-2 border-indigo-200 dark:border-indigo-800">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-500 rounded-lg">
                <FileSpreadsheet className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-indigo-900 dark:text-indigo-100">Step 1: Upload Template File</h2>
            </div>
            <p className="text-indigo-700 dark:text-indigo-300">
              Upload an Excel file that defines the structure and column headers for your output. 
              The first row should contain the column names you want in the final result.
            </p>
          </div>
          <FileUploader 
            onDataParsed={onTemplateUploaded}
            title="Upload Template File"
            description="This file defines the output structure"
          />
        </div>
      )}

      {/* Step 2: Source Data Upload */}
      {templateData && (
        <div>
          <div className="mb-4 p-6 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-950/50 dark:to-rose-950/50 border-2 border-pink-200 dark:border-pink-800">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-pink-500 rounded-lg">
                <Database className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-pink-900 dark:text-pink-100">Step 2: Upload Source Data File</h2>
            </div>
            <p className="text-pink-700 dark:text-pink-300">
              Upload the Excel file containing your source data. 
              In the next step, you'll map these columns to your template.
            </p>
          </div>

          {/* Template Info Card */}
          <Card className="p-5 mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-300 dark:border-emerald-700 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg shadow-md">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-emerald-900 dark:text-emerald-100 mb-1">Template Loaded</h3>
                <p className="text-emerald-700 dark:text-emerald-300 mb-3">
                  {templateData.fileName} • {templateData.headers.length} columns
                </p>
                <div className="flex flex-wrap gap-2">
                  {templateData.headers.map((header: string, index: number) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-white dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-lg border-2 border-emerald-300 dark:border-emerald-700 shadow-sm"
                    >
                      {header}
                    </span>
                  ))}
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onReset}
                className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 dark:hover:text-emerald-100 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
              >
                Change Template
              </Button>
            </div>
          </Card>

          <FileUploader 
            onDataParsed={onSourceDataUploaded}
            title="Upload Source Data File"
            description="This file contains the data to be formatted"
          />
        </div>
      )}
    </div>
  );
}
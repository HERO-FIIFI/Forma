import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowRight, Check, X, FileSpreadsheet, Database } from 'lucide-react';

//Start
interface ColumnMapperProps {
  templateData: any;
  sourceData: any;
  onMappingComplete: (data: any) => void;
  onCancel: () => void;
}

export function ColumnMapper({ templateData, sourceData, onMappingComplete, onCancel }: ColumnMapperProps) {
  const [mapping, setMapping] = useState<Record<string, string>>({});

 // Auto-detect column mappings based on similarity
useEffect(() => {
  const autoMapping: Record<string, string> = {};
  
  templateData.headers.forEach((templateHeader: string) => {
    // Try to find exact match first
    let match = sourceData.headers.find((sourceHeader: string) => 
      sourceHeader.toLowerCase() === templateHeader.toLowerCase()
    );

    // If no exact match, try partial match
    if (!match) {
      match = sourceData.headers.find((sourceHeader: string) => 
        sourceHeader.toLowerCase().includes(templateHeader.toLowerCase()) ||
        templateHeader.toLowerCase().includes(sourceHeader.toLowerCase())
      );
    }

    // If still no match and templateHeader contains '/', try matching with either part
    if (!match && templateHeader.includes('/')) {
      const parts = templateHeader.split('/').map(part => part.trim());
      
      match = sourceData.headers.find((sourceHeader: string) => {
        const lowerSourceHeader = sourceHeader.toLowerCase();
        return parts.some(part => 
          lowerSourceHeader === part.toLowerCase() ||
          lowerSourceHeader.includes(part.toLowerCase()) ||
          part.toLowerCase().includes(lowerSourceHeader)
        );
      });
    }

    // If still no match and sourceHeader contains '/', try matching with either part
    if (!match) {
      match = sourceData.headers.find((sourceHeader: string) => {
        if (!sourceHeader.includes('/')) return false;
        
        const parts = sourceHeader.split('/').map(part => part.trim());
        const lowerTemplateHeader = templateHeader.toLowerCase();
        
        return parts.some(part => 
          part.toLowerCase() === lowerTemplateHeader ||
          part.toLowerCase().includes(lowerTemplateHeader) ||
          lowerTemplateHeader.includes(part.toLowerCase())
        );
      });
    }
    
    if (match) {
      autoMapping[templateHeader] = match;
    }
  });

  setMapping(autoMapping);
}, [templateData.headers, sourceData.headers]);

const handleMappingChange = (templateHeader: string, sourceColumn: string) => {
  setMapping(prev => ({
    ...prev,
    [templateHeader]: sourceColumn === 'none' ? '' : sourceColumn
  }));
};

  const handleSubmit = () => {
    // Check if at least one field is mapped
    const mappedCount = Object.values(mapping).filter(v => v).length;

    if (mappedCount === 0) {
      alert('Please map at least one column before processing');
      return;
    }

    // Transform the data according to the mapping
    const transformedRows = sourceData.rows.map((row: any[]) => {
      const transformedRow: Record<string, any> = {};
      
      templateData.headers.forEach((templateHeader: string) => {
        const sourceColumn = mapping[templateHeader];
        if (sourceColumn) {
          const sourceIndex = sourceData.headers.indexOf(sourceColumn);
          transformedRow[templateHeader] = row[sourceIndex] || '';
        } else {
          transformedRow[templateHeader] = '';
        }
      });

      return transformedRow;
    });

    onMappingComplete({
      templateHeaders: templateData.headers,
      rows: transformedRows,
      templateFileName: templateData.fileName,
      sourceFileName: sourceData.fileName
    });
  };

  return (
    <div className="space-y-6">
      {/* File Info Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-2 border-indigo-300 dark:border-indigo-700 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-500 rounded-lg shadow-md">
              <FileSpreadsheet className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="mb-1 text-indigo-900 dark:text-indigo-100">Template File</h3>
              <p className="text-indigo-700 dark:text-indigo-300 truncate">{templateData.fileName}</p>
              <p className="text-indigo-600 dark:text-indigo-400">{templateData.headers.length} columns</p>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 border-2 border-pink-300 dark:border-pink-700 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-pink-500 rounded-lg shadow-md">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="mb-1 text-pink-900 dark:text-pink-100">Source Data File</h3>
              <p className="text-pink-700 dark:text-pink-300 truncate">{sourceData.fileName}</p>
              <p className="text-pink-600 dark:text-pink-400">
                {sourceData.headers.length} columns • {sourceData.rows.length} rows
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-white/80 backdrop-blur-sm border-2 shadow-xl">
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-cyan-100 to-blue-100 dark:from-cyan-950/30 dark:to-blue-950/30 border-2 border-cyan-300 dark:border-cyan-700">
          <h2 className="mb-2 text-cyan-900 dark:text-cyan-100">Map Columns</h2>
          <p className="text-cyan-700 dark:text-cyan-300">
            Map your source data columns to the template columns. 
            Auto-detected mappings are pre-selected but you can adjust them.
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {templateData.headers.map((templateHeader: string, index: number) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-700 dark:text-indigo-300">{templateHeader}</span>
                </div>
                <span className="text-muted-foreground">Template column</span>
              </div>

              <ArrowRight className="w-5 h-5 text-purple-400 flex-shrink-0" />

              <div className="flex-1">
                <Select
                  value={mapping[templateHeader] || 'none'}
                  onValueChange={(value) => handleMappingChange(templateHeader, value)}
                >
                  <SelectTrigger className="border-2 border-gray-300 dark:border-gray-600">
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">
                      <span className="text-muted-foreground">Not mapped</span>
                    </SelectItem>
                    {sourceData.headers.map((header: string, idx: number) => (
                      <SelectItem key={idx} value={header}>
                        {header}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-6 flex-shrink-0">
                {mapping[templateHeader] && (
                  <div className="p-1 bg-emerald-100 dark:bg-emerald-900 rounded-full">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-end">
          <Button 
            variant="outline" 
            onClick={onCancel}
            className="border-2 hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-300 dark:hover:border-red-700"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <Check className="w-4 h-4 mr-2" />
            Process Data
          </Button>
        </div>
      </Card>
    </div>
  );
}

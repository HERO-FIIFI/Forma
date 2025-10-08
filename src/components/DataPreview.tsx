import { Card } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Download, RefreshCw, CheckCircle } from 'lucide-react';
import * as XLSX from 'xlsx';

interface DataPreviewProps {
  mappedData: any;
  onReset: () => void;
}

export function DataPreview({ mappedData, onReset }: DataPreviewProps) {
  const handleDownload = () => {
    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Prepare data for export
    const headers = mappedData.templateHeaders;
    const dataRows = mappedData.rows.map((row: any) => 
      mappedData.templateHeaders.map((header: string) => row[header] || '')
    );

    const wsData = [headers, ...dataRows];

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    const colWidths = mappedData.templateHeaders.map(() => ({ wch: 20 }));
    ws['!cols'] = colWidths;

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Processed Data');

    // Generate filename
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `filled_template_${timestamp}.xlsx`;

    // Download
    XLSX.writeFile(wb, filename);
  };

  // Show first 10 rows in preview
  const previewRows = mappedData.rows.slice(0, 10);
  const hasMoreRows = mappedData.rows.length > 10;

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-300 dark:border-emerald-700 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-lg">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-emerald-900 dark:text-emerald-100 mb-1">Processing Complete!</h3>
            <p className="text-emerald-700 dark:text-emerald-300">
              Successfully processed {mappedData.rows.length} rows. Review the data below and download when ready.
            </p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={onReset}
              className="border-2 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Start Over
            </Button>
            <Button 
              onClick={handleDownload}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Excel
            </Button>
          </div>
        </div>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm border-2 shadow-xl overflow-hidden">
        <div className="p-6 border-b-2 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-950/30 dark:to-purple-950/30">
          <h2 className="mb-1 text-violet-900 dark:text-violet-100">Data Preview</h2>
          <p className="text-violet-700 dark:text-violet-300">
            {hasMoreRows 
              ? `Showing first 10 of ${mappedData.rows.length} rows`
              : `Showing all ${mappedData.rows.length} rows`
            }
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50">
                <TableHead className="w-12 text-indigo-900 dark:text-indigo-200">#</TableHead>
                {mappedData.templateHeaders.map((header: string, index: number) => (
                  <TableHead key={index} className="text-indigo-900 dark:text-indigo-200">{header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {previewRows.map((row: any, index: number) => (
                <TableRow key={index} className="hover:bg-purple-50/50 dark:hover:bg-purple-950/20 transition-colors">
                  <TableCell className="text-purple-600 dark:text-purple-400">{index + 1}</TableCell>
                  {mappedData.templateHeaders.map((header: string, idx: number) => (
                    <TableCell key={idx}>
                      {row[header] || <span className="text-muted-foreground">—</span>}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {hasMoreRows && (
          <div className="p-4 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-950/30 dark:to-orange-950/30 text-center border-t-2 border-amber-300 dark:border-amber-700">
            <span className="text-amber-800 dark:text-amber-300">
              + {mappedData.rows.length - 10} more rows (all will be included in download)
            </span>
          </div>
        )}
      </Card>
    </div>
  );
}

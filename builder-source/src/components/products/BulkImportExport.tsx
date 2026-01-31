import { useState, useRef } from 'react';
import { Upload, Download, FileSpreadsheet, AlertCircle, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface BulkImportExportProps {
  storefrontId: string;
  products: Array<{
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    regular_price: number;
    sale_price: number | null;
    stock_quantity: number | null;
    stock_status: string;
    is_published: boolean;
    description: string | null;
    short_description: string | null;
    brand: string | null;
  }>;
}

export const BulkImportExport = ({ storefrontId, products }: BulkImportExportProps) => {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importResults, setImportResults] = useState<{
    success: number;
    failed: number;
    errors: string[];
  } | null>(null);

  const exportToCSV = () => {
    const headers = [
      'id',
      'name',
      'slug',
      'sku',
      'regular_price',
      'sale_price',
      'stock_quantity',
      'stock_status',
      'is_published',
      'description',
      'short_description',
      'brand',
    ];

    const csvContent = [
      headers.join(','),
      ...products.map(product => [
        product.id,
        `"${(product.name || '').replace(/"/g, '""')}"`,
        product.slug,
        product.sku || '',
        product.regular_price,
        product.sale_price || '',
        product.stock_quantity ?? '',
        product.stock_status,
        product.is_published,
        `"${(product.description || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`,
        `"${(product.short_description || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`,
        product.brand || '',
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `products_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    toast.success(`Exported ${products.length} products to CSV`);
  };

  const downloadTemplate = () => {
    const headers = [
      'name',
      'sku',
      'regular_price',
      'sale_price',
      'stock_quantity',
      'stock_status',
      'is_published',
      'description',
      'short_description',
      'brand',
    ];

    const exampleRow = [
      '"Example Product"',
      'SKU-001',
      '1500',
      '1200',
      '50',
      'in_stock',
      'true',
      '"Product description here"',
      '"Short description"',
      '"Brand Name"',
    ];

    const csvContent = [headers.join(','), exampleRow.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'products_import_template.csv';
    link.click();
  };

  const parseCSV = (text: string): Record<string, string>[] => {
    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const rows: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values: string[] = [];
      let current = '';
      let inQuotes = false;

      for (const char of lines[i]) {
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());

      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      rows.push(row);
    }

    return rows;
  };

  const generateSlug = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + '-' + Date.now().toString(36);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImportDialogOpen(true);
    setImporting(true);
    setImportProgress(0);
    setImportResults(null);

    try {
      const text = await file.text();
      const rows = parseCSV(text);

      if (rows.length === 0) {
        throw new Error('No data found in CSV file');
      }

      const results = { success: 0, failed: 0, errors: [] as string[] };

      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        setImportProgress(((i + 1) / rows.length) * 100);

        try {
          if (!row.name?.trim()) {
            throw new Error(`Row ${i + 2}: Product name is required`);
          }

          const productData = {
            storefront_id: storefrontId,
            name: row.name.trim(),
            slug: generateSlug(row.name),
            sku: row.sku?.trim() || null,
            regular_price: parseFloat(row.regular_price) || 0,
            sale_price: row.sale_price ? parseFloat(row.sale_price) : null,
            stock_quantity: row.stock_quantity ? parseInt(row.stock_quantity) : null,
            stock_status: row.stock_status || 'in_stock',
            is_published: row.is_published?.toLowerCase() === 'true',
            description: row.description?.trim() || null,
            short_description: row.short_description?.trim() || null,
            brand: row.brand?.trim() || null,
          };

          const { error } = await supabase.from('products').insert(productData);

          if (error) throw error;
          results.success++;

        } catch (err) {
          results.failed++;
          results.errors.push(err instanceof Error ? err.message : `Row ${i + 2}: Unknown error`);
        }
      }

      setImportResults(results);
      queryClient.invalidateQueries({ queryKey: ['products'] });

      if (results.success > 0) {
        toast.success(`Imported ${results.success} products successfully`);
      }

    } catch (error) {
      console.error('Import error:', error);
      toast.error('Failed to import products');
      setImportResults({
        success: 0,
        failed: 1,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
      });
    } finally {
      setImporting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileUpload}
      />

      <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
        <Upload className="h-4 w-4 mr-2" />
        Import
      </Button>

      <Button variant="outline" size="sm" onClick={exportToCSV}>
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>

      <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              Import Products
            </DialogTitle>
            <DialogDescription>
              {importing ? 'Importing products from CSV...' : 'Import results'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {importing && (
              <div className="space-y-2">
                <Progress value={importProgress} />
                <p className="text-sm text-center text-muted-foreground">
                  {Math.round(importProgress)}% complete
                </p>
              </div>
            )}

            {importResults && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                    <Check className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">{importResults.success}</p>
                      <p className="text-sm text-green-700">Successful</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">{importResults.failed}</p>
                      <p className="text-sm text-red-700">Failed</p>
                    </div>
                  </div>
                </div>

                {importResults.errors.length > 0 && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
                        {importResults.errors.slice(0, 5).map((error, i) => (
                          <li key={i}>{error}</li>
                        ))}
                        {importResults.errors.length > 5 && (
                          <li>...and {importResults.errors.length - 5} more errors</li>
                        )}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t">
              <Button variant="link" size="sm" onClick={downloadTemplate} className="text-xs">
                Download template
              </Button>
              <Button onClick={() => setImportDialogOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

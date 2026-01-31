import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ClipboardList, Plus, Trash2 } from 'lucide-react';

interface Specification {
  key: string;
  value: string;
}

interface SpecsEditorProps {
  specifications: Record<string, string>;
  onChange: (specs: Record<string, string>) => void;
}

export const SpecsEditor = ({ specifications, onChange }: SpecsEditorProps) => {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const specs: Specification[] = Object.entries(specifications).map(([key, value]) => ({
    key,
    value: String(value),
  }));

  const addSpec = () => {
    if (!newKey.trim() || !newValue.trim()) return;
    if (specifications[newKey.trim()]) return; // Prevent duplicate keys

    onChange({
      ...specifications,
      [newKey.trim()]: newValue.trim(),
    });
    setNewKey('');
    setNewValue('');
  };

  const updateSpec = (oldKey: string, newKeyValue: string, value: string) => {
    const newSpecs = { ...specifications };
    
    if (oldKey !== newKeyValue) {
      delete newSpecs[oldKey];
    }
    
    newSpecs[newKeyValue] = value;
    onChange(newSpecs);
  };

  const removeSpec = (key: string) => {
    const newSpecs = { ...specifications };
    delete newSpecs[key];
    onChange(newSpecs);
  };

  const commonSpecs = [
    'Material',
    'Weight',
    'Dimensions',
    'Color',
    'Manufacturer',
    'Country of Origin',
    'Warranty',
    'Model Number',
  ];

  const unusedCommonSpecs = commonSpecs.filter(
    (spec) => !specifications[spec]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <ClipboardList className="h-5 w-5" />
          Specifications
        </CardTitle>
        <CardDescription>
          Add technical details and product specifications
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add new spec */}
        <div className="flex gap-2">
          <Input
            placeholder="Specification name"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="Value"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="flex-1"
            onKeyDown={(e) => e.key === 'Enter' && addSpec()}
          />
          <Button
            type="button"
            onClick={addSpec}
            disabled={!newKey.trim() || !newValue.trim()}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Quick add suggestions */}
        {unusedCommonSpecs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">Quick add:</span>
            {unusedCommonSpecs.slice(0, 5).map((spec) => (
              <Button
                key={spec}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setNewKey(spec)}
              >
                {spec}
              </Button>
            ))}
          </div>
        )}

        {/* Specs table */}
        {specs.length > 0 && (
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Specification</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {specs.map((spec, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Input
                        value={spec.key}
                        onChange={(e) => updateSpec(spec.key, e.target.value, spec.value)}
                        className="border-0 p-0 h-auto focus-visible:ring-0"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={spec.value}
                        onChange={(e) => updateSpec(spec.key, spec.key, e.target.value)}
                        className="border-0 p-0 h-auto focus-visible:ring-0"
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeSpec(spec.key)}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {specs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <ClipboardList className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No specifications added yet</p>
            <p className="text-sm">Add product details like material, dimensions, etc.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { exportToCSV } from "@/lib/utils";

interface ExportCSVButtonProps {
  data: any[];
  filename: string;
}

export default function ExportCSVButton({ data, filename }: ExportCSVButtonProps) {
  return (
    <Button variant="outline" size="sm" onClick={() => exportToCSV(data, filename)}>
      <Download className="mr-2 h-4 w-4" />
      Export CSV
    </Button>
  );
}

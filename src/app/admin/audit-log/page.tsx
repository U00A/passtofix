import { getAdminAuditLogs } from "@/lib/actions/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import PaginationControls from "@/components/admin/PaginationControls";

interface PageProps {
  searchParams: { page?: string };
}

export default async function AdminAuditLogPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: logs, totalPages } = await getAdminAuditLogs(page);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Audit Log</h1>
        <p className="text-muted-foreground">
          Track all administrative actions performed on the platform.
        </p>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Admin</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target ID</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No audit logs found.
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {format(new Date(log.createdAt), 'MMM d, yyyy HH:mm')}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{log.admin.name}</span>
                      <span className="text-xs text-muted-foreground">{log.admin.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs font-semibold bg-muted px-2 py-1 rounded">
                      {log.action}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {log.targetId || '-'}
                  </TableCell>
                  <TableCell>
                    <pre className="text-xs text-muted-foreground overflow-auto max-w-[300px]">
                      {log.details ? JSON.stringify(log.details) : '-'}
                    </pre>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/admin/audit-log"
      />
    </div>
  );
}

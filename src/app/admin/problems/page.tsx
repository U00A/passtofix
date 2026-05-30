import { getAllReports } from "@/lib/actions/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import ReportStatusSelect from "@/components/admin/ReportStatusSelect";
import { AlertTriangle, User, Package, MessageSquare } from "lucide-react";
import PaginationControls from "@/components/admin/PaginationControls";

interface PageProps {
  searchParams: { page?: string };
}

export default async function ProblemReportsPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: reports, totalPages } = await getAllReports(page);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Moderation Reports</h1>
        <p className="text-muted-foreground">
          Review and resolve reports from users about content and other users.
        </p>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Reporter</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                  No reports found.
                </TableCell>
              </TableRow>
            ) : (
              reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       {report.type === 'USER' && <User className="h-4 w-4 text-blue-500" />}
                       {report.type === 'PROBLEM' && <MessageSquare className="h-4 w-4 text-amber-500" />}
                       {report.type === 'ITEM' && <Package className="h-4 w-4 text-purple-500" />}
                       {report.type === 'SPAM' && <AlertTriangle className="h-4 w-4 text-rose-500" />}
                       <span className="text-xs font-semibold">{report.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                       <span className="font-medium">{report.reason}</span>
                       <span className="text-xs text-muted-foreground line-clamp-1">{report.description}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                     <div className="flex flex-col">
                        <span className="text-sm font-medium">{report.reporter.name}</span>
                        <span className="text-xs text-muted-foreground">{report.reporter.email}</span>
                     </div>
                  </TableCell>
                  <TableCell>
                     <div className="text-xs">
                        {report.reportedUser && (
                           <div className="flex flex-col">
                              <span className="font-medium text-blue-600">User: {report.reportedUser.name}</span>
                              <span className="opacity-70">@{report.reportedUser.username}</span>
                           </div>
                        )}
                        {report.reportedProblem && (
                           <div className="flex flex-col">
                              <span className="font-medium text-amber-600">Problem: {report.reportedProblem.title}</span>
                              <span className="opacity-70">/{report.reportedProblem.slug}</span>
                           </div>
                        )}
                        {report.reportedItem && (
                           <div className="flex flex-col">
                              <span className="font-medium text-purple-600">Item: {report.reportedItem.title}</span>
                              <span className="opacity-70">/{report.reportedItem.slug}</span>
                           </div>
                        )}
                        {!report.reportedUser && !report.reportedProblem && !report.reportedItem && (
                           <span className="text-muted-foreground italic">General</span>
                        )}
                     </div>
                  </TableCell>
                  <TableCell>
                     <Badge 
                       variant={
                         report.status === 'PENDING' ? 'outline' : 
                         report.status === 'REVIEWING' ? 'secondary' :
                         report.status === 'RESOLVED' ? 'default' : 'destructive'
                       }
                     >
                        {report.status}
                     </Badge>
                  </TableCell>
                  <TableCell className="text-xs whitespace-nowrap">
                    {format(new Date(report.createdAt), 'MMM d, HH:mm')}
                  </TableCell>
                  <TableCell className="text-right">
                    <ReportStatusSelect reportId={report.id} currentStatus={report.status} />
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
        baseUrl="/admin/problems"
      />
    </div>
  );
}

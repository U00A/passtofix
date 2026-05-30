import { getExpertApplications } from "@/lib/actions/admin";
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
import ExpertVerifyButton from "@/components/admin/ExpertVerifyButton";
import { ShieldCheck, Calendar, Briefcase } from "lucide-react";
import PaginationControls from "@/components/admin/PaginationControls";

interface PageProps {
  searchParams: { page?: string };
}

export default async function ExpertVerificationsPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: applications, totalPages } = await getExpertApplications(page);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Expert Verifications</h1>
        <p className="text-muted-foreground">
          Review professional applications and verify expert credentials.
        </p>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Expert</TableHead>
              <TableHead>Experience</TableHead>
              <TableHead>Bio / Credentials</TableHead>
              <TableHead>Applied Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  No pending expert applications.
                </TableCell>
              </TableRow>
            ) : (
              applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <ShieldCheck className="h-5 w-5 text-primary" />
                       </div>
                       <div className="flex flex-col">
                          <span className="font-medium">{app.name}</span>
                          <span className="text-xs text-muted-foreground">{app.email}</span>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-sm">
                       <Briefcase className="h-4 w-4 text-muted-foreground" />
                       <span>{app.expertYearsExp} Years</span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-md">
                    <p className="text-sm line-clamp-2 italic">
                       "{app.expertBio}"
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                       <Calendar className="h-3.5 w-3.5" />
                       {format(new Date(app.createdAt), 'MMM d, yyyy')}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <ExpertVerifyButton userId={app.id} />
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
        baseUrl="/admin/experts"
      />
    </div>
  );
}

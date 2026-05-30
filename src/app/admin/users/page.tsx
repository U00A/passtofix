import { getAllUsers } from "@/lib/actions/admin";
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
import UserRoleSelect from "@/components/admin/UserRoleSelect";
import UserStatusToggle from "@/components/admin/UserStatusToggle";
import { UserRole } from "@prisma/client";
import UserSearch from "@/components/admin/UserSearch";
import PaginationControls from "@/components/admin/PaginationControls";
import ExportCSVButton from "@/components/admin/ExportCSVButton";

interface PageProps {
  searchParams: { q?: string; page?: string };
}

export default async function UserManagementPage({ searchParams }: PageProps) {
  const q = searchParams?.q || "";
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: users, totalPages } = await getAllUsers(q, page);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            Manage platform users and their roles.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <UserSearch initialQuery={q} />
          <ExportCSVButton data={users} filename="users" />
        </div>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Subscription</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{user.name || 'No Name'}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={user.role === 'ADMIN' ? 'destructive' : 'secondary'}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={user.isActive ? 'outline' : 'destructive'} className={user.isActive ? 'text-emerald-600 border-emerald-600' : ''}>
                    {user.isActive ? 'Active' : 'Suspended'}
                  </Badge>
                </TableCell>
                <TableCell>
                   <Badge variant="outline">
                    {user.subscriptionTier}
                  </Badge>
                </TableCell>
                <TableCell>
                  {format(new Date(user.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <UserRoleSelect userId={user.id} currentRole={user.role as UserRole} />
                    <UserStatusToggle userId={user.id} initiallyActive={user.isActive} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/admin/users"
      />
    </div>
  );
}

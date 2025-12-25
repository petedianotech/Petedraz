import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Document } from "@/lib/types";

const documents: Document[] = [
  { id: "doc-1", name: "Brand Style Guide", status: "Approved", version: "2.1", lastModified: "2023-10-18", author: "Olivia Martin" },
  { id: "doc-2", name: "API Documentation", status: "In Review", version: "1.0", lastModified: "2023-10-20", author: "Jackson Lee" },
  { id: "doc-3", name: "Mobile App UI Kit", status: "Draft", version: "0.3", lastModified: "2023-10-22", author: "Isabella Nguyen" },
  { id: "doc-4", name: "Security Protocols", status: "In Review", version: "1.5", lastModified: "2023-10-21", author: "William Kim" },
  { id: "doc-5", name: "Onboarding Manual", status: "Archived", version: "3.0", lastModified: "2022-05-10", author: "Sophia Rodriguez" },
];

const statusVariant: { [key in Document['status']]: "default" | "secondary" | "outline" | "destructive" } = {
  'Approved': 'default',
  'In Review': 'secondary',
  'Draft': 'outline',
  'Archived': 'destructive',
}

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-semibold md:text-3xl">Documents</h1>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/documents/new">
            <PlusCircle className="h-4 w-4" />
            New Document
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Standards Books</CardTitle>
          <CardDescription>Manage, edit, and track the status of all your documents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Author</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium">
                    <Link href={`/documents/${doc.id}`} className="hover:underline">
                      {doc.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[doc.status]}>{doc.status}</Badge>
                  </TableCell>
                  <TableCell>{doc.version}</TableCell>
                  <TableCell>{doc.lastModified}</TableCell>
                  <TableCell>{doc.author}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

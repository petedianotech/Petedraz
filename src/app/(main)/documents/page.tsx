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

const documents: Document[] = [];

const statusVariant: { [key in Document['status']]: "default" | "secondary" | "outline" | "destructive" } = {
  'Published': 'default',
  'Generating': 'secondary',
  'Draft': 'outline',
  'Archived': 'destructive',
  'Approved': 'default', 
  'In Review': 'secondary',
}

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-semibold md:text-3xl">All Projects</h1>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/documents/new">
            <PlusCircle className="h-4 w-4" />
            New Book
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Books</CardTitle>
          <CardDescription>Manage, edit, and track the status of all your books.</CardDescription>
        </CardHeader>
        <CardContent>
          {documents.length > 0 ? (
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
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold">No Books Found</h3>
              <p className="text-muted-foreground mt-2 mb-4">Get started by creating a new book.</p>
              <Button asChild>
                <Link href="/documents/new">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Create New Book
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

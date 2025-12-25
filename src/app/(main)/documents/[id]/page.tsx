import { DocumentEditor } from "@/components/documents/document-editor";

export default function DocumentPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col gap-6 h-full">
      <DocumentEditor documentId={params.id} />
    </div>
  );
}

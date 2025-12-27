import { DocumentEditor } from "@/components/documents/document-editor";
import { CreateStory } from "@/components/documents/create-story";

export default function DocumentPage({ params }: { params: { id: string } }) {
  if (params.id === 'new') {
    return <CreateStory />;
  }

  return (
    <div className="flex flex-col gap-6 h-full">
      <DocumentEditor documentId={params.id} />
    </div>
  );
}

import { DocumentEditor } from "@/components/documents/document-editor";
import { CreateStory } from "@/components/documents/create-story";

export default function DocumentPage({ params }: { params: { id: string } }) {
  if (params.id === 'new') {
    return <CreateStory />;
  }
  
  if (params.id === 'draft') {
    // This is a temporary route to show the drafted content.
    // In a real app, this would likely be the standard document editor
    // but with the generated content loaded.
    const DraftViewer = () => {
      if (typeof window === 'undefined') return null;
      const content = localStorage.getItem('bookDraft');
      const topic = localStorage.getItem('bookTopic');
      return (
         <div className="p-6">
           <h1 className="text-2xl font-bold mb-4">{topic || 'Generated Content'}</h1>
           <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content?.replace(/\n/g, '<br />') || "" }} />
         </div>
       );
    };
    return <DraftViewer />;
  }

  return (
    <div className="flex flex-col gap-6 h-full">
      <DocumentEditor documentId={params.id} />
    </div>
  );
}

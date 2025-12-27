export type Document = {
  id: string;
  name: string;
  status: 'Draft' | 'In Review' | 'Approved' | 'Archived' | 'Published' | 'Generating';
  version: string;
  lastModified: string;
  author: string;
};

export type Document = {
  id: string;
  name: string;
  status: 'Draft' | 'In Review' | 'Approved' | 'Archived';
  version: string;
  lastModified: string;
  author: string;
};

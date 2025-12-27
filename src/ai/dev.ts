import { config } from 'dotenv';
config();

import '@/ai/flows/check-content-for-compliance.ts';
import '@/ai/flows/draft-content-from-outline-and-research.ts';
import '@/ai/flows/generate-outline-from-topic.ts';
import '@/ai/flows/generate-title-from-topic.ts';

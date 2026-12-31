import { llmsPre } from '../../data/textos';
export const GET = () => new Response(llmsPre(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

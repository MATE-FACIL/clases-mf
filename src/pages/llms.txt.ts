import { llms } from '../data/textos';
export const GET = () => new Response(llms(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

import { llmsCompleto } from '../data/textos';
export const GET = () => new Response(llmsCompleto(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

import { llmsPreCompleto } from '../../data/textos';
export const GET = () => new Response(llmsPreCompleto(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

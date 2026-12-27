// The animation values of the homepage drawing, served as a stylesheet.
import { home } from '../brand/headline.js';

export const GET = () => new Response(home.css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });

// The animation values of the homepage drawing, served as a stylesheet: one per language.
import { home } from '../../brand/headline.js';
import { localePaths, useCopy } from '../../i18n/index.ts';

export const getStaticPaths = localePaths;

export const GET = ({ params }) => new Response(home(useCopy(params.locale).site).css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });

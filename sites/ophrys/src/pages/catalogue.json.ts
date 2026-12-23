import type { APIRoute } from 'astro';
import { allGowns, toItem } from '../lib/gowns';

export const GET: APIRoute = async () => Response.json((await allGowns()).map(toItem));

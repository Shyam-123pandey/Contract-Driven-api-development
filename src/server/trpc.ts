import {Context} from './context'
import { initTRPC } from '@trpc/server';
import { OpenApiMeta } from 'trpc-to-openapi';

const t = initTRPC.context<Context>().meta<OpenApiMeta>().create();
export const router = t.router;
export const publicProcedure = t.procedure;
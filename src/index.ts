import express, { type Request, type Response } from "express";
import * as trpcExpress from '@trpc/server/adapters/express';
import { createContext } from "./server/context";
import { generateOpenApiDocument , createOpenApiExpressMiddleware} from 'trpc-to-openapi';
import fs from 'fs/promises'

import { appRouter } from "./server";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

const openApiDocument = generateOpenApiDocument(appRouter, {
    title: 'Todo API',
    version: '1.0.0',
    description: 'API for managing todos',
    baseUrl: `http://localhost:${port}/api`,
})

app.get('/openapi.json', (req: Request, res: Response) => {
    return res.json(openApiDocument);
})

app.get('/api', createOpenApiExpressMiddleware({
    router: appRouter,
    createContext
}))

app.get("/health", (_req: Request, res: Response) => {
	res.status(200).json({ status: "ok" });
});

fs.writeFile('openapi.json', JSON.stringify(openApiDocument))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).send("Hello from Express!");
});

app.use(
  '/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
);

app.listen(port, () => {
	console.log(`Server listening on http://localhost:${port}`);
});
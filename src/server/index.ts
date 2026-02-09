import { todoRouter } from './routes/todo/todo.routes';
import { router } from './trpc';
 
export const appRouter = router({
   todos: todoRouter
});
 
export type AppRouter = typeof appRouter;
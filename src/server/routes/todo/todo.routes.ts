import { router, publicProcedure} from "../../trpc";
import { z } from "zod";
import { outputModel , Todo} from "./model";

const TODOS: Todo[] = [
    {
        id: "1",
        title: "Buy groceries",
        description: "Milk, Bread, Eggs, Butter", 
        completed: false
    }
]
export const todoRouter = router({
    getAll: publicProcedure
    .meta({
        openapi: {
            method: "GET",
            path: "/todos",
            description: "Get all todos",
            tags: ["Todos"],
        }
    })
    .input(z.undefined()).output(outputModel).query(() => {
        return {
            todos: TODOS
        }
    })
})
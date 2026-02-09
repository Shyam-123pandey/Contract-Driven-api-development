import {z} from 'zod'

export const todoModel = z.object({
    id: z.string().describe("Unique identifier for the todo item"),
    title: z.string().describe("Title of the todo item"),
    description: z.string().optional().describe("Detailed describe of the todo item"),
    completed: z.boolean().default(false).describe("Status of the todo item, whether it's completed or not"),
})

export type Todo = z.infer<typeof todoModel>
export const outputModel = z.object({
    todos: z.array(todoModel)
})
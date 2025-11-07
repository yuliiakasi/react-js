import type {IToDo} from "../types/todo.ts";

export const getToDo = async (): Promise<IToDo[]> => {
    return await fetch(import.meta.env.VITE_API_URL)
        .then(value => value.json());
}
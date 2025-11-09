import type {IPost} from "../model/model.ts";

export const getPosts = async (): Promise<IPost[]> => {
    const res = await fetch(import.meta.env.VITE_API_URL);
    const data = await res.json();
    return data.posts;
}
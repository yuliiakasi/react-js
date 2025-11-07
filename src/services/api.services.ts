import type {IPost} from "../model/model-post.ts";

export const getPosts = async ():Promise<IPost[]> => {
    return await fetch(import.meta.env.VITE_API_URL)
        .then(res => res.json())
}
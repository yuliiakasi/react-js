import {useEffect, useState} from "react";
import type {IPost} from "../../model/model-post.ts";
import {getPosts} from "../../services/api.services.ts";
import PostComponent from "../post-component/PostComponent.tsx";
import "./posts-component.css"

export const PostsComponent = () => {
    const [posts, setPosts] = useState<IPost[]>([]);
    useEffect(() => {
        getPosts()
            .then(response => {
                setPosts(response);
            });
    }, []);

    return (
        <div className='posts'>
            {posts.map((post: IPost) => (
                <PostComponent key={post.id} post={post}/>
            ))}
        </div>
    );
}
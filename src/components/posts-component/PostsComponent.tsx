import {useEffect, useState} from "react";
import {getPosts} from "../../services/services.ts";
import {PostComponent} from "../post-component/PostComponent.tsx";
import type {IPost} from "../../model/model.ts";
import "./posts-component.css"

export const PostsComponent = () => {
    const [posts, setPosts] = useState<IPost[]>([]);
    useEffect(() => {
        getPosts()
            .then((posts) => setPosts(posts))
    }, []);
    return (
        <div className='posts'>
            {posts.map((post) => (
                <PostComponent post={post}/>
            ))}

        </div>
    );
};
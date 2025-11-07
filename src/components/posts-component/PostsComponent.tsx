import {useEffect, useState} from 'react';
import {getPosts} from "../../services/api.services.ts";
import PostComponent from "../post-component/PostComponent.tsx";
import type {IPost} from "../../model/model.ts";
import "./posts-component.css"

const PostsComponent = () => {
    const [posts, setPosts] = useState<IPost[]>([]);
    useEffect(() => {
        getPosts()
        .then((posts) => setPosts(posts));
    }, []);
    return (
        <div className='posts'>
            {posts.map(post => (
                <PostComponent key={post.id} post={post}/>
            ))}

        </div>
    )
};

export default PostsComponent;
import type {IPost} from "../../model/model-post.ts";
import type {FC} from "react";
import "./post-component.css"

type postProps = {
    post:IPost
}

const PostComponent:FC<postProps> = ({post}) => {
    return (
        <div className='post'>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
        </div>
    )

};

export default PostComponent;
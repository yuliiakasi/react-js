import type {IPost} from "../../model/model.ts";
import type {FC} from "react";
import "./post-component.css"

type postProps = {
    post:IPost
}
const PostComponent:FC<postProps> = ({post}) => {
    return (
        <div className='comment'>

            <h3>{post.name}</h3>
            <p>{post.body}</p>
            <div>
                <p>{post.email}</p>
                <p>{post.postId}</p>
            </div>

        </div>
    )
};

export default PostComponent;
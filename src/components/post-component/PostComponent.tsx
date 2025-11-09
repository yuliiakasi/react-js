import type {IPost} from "../../model/model.ts";
import type {FC} from "react";
import "./post-component.css"

type postProps = {
    post:IPost;

};
export const PostComponent:FC<postProps> = ({post}) => {
    return (
        <article className="post">
            <h3 className="post__title">{post.title}</h3>

            <p className="post__body">{post.body}</p>

            <section className="post__stats" aria-label="Статистика поста">
                <div className="post__views">
                    <span aria-hidden>👁</span>
                    <span className="sr-only">Просмотры: </span>
                    {post.views}
                </div>

                <div className="post__reactions">
          <span className="post__likes">
            <span aria-hidden>👍</span>
            <span className="sr-only">Лайки: </span>
              {post.reactions.likes}
          </span>
                    <span className="post__dislikes">
            <span aria-hidden>👎</span>
            <span className="sr-only">Дизлайки: </span>
                        {post.reactions.dislikes}
          </span>
                </div>
            </section>

            {post.tags?.length > 0 && (
                <ul className="post__tags">
                    {post.tags.map((tag) => (
                        <li key={tag} className="post__tag">#{tag}</li>
                    ))}
                </ul>
            )}
        </article>
    );
};
import { memo } from "react";
import type { Comment } from "@tvmaze/shared";

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const CommentList = ({ comments }: { comments: Comment[] }) => {
  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <article key={comment.id} className="comment-card">
          <header>
            <div>
              <p className="comment-author">
                {comment.author || "Anonymous"}
              </p>
              <p className="comment-date">{formatDate(comment.createdAt)}</p>
            </div>
          </header>
          <p className="comment-body">{comment.body}</p>
        </article>
      ))}
    </div>
  );
};

const MemoizedCommentList = memo(CommentList);
MemoizedCommentList.displayName = "CommentList";

export default MemoizedCommentList;

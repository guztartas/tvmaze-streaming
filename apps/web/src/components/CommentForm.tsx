import { memo, useCallback } from "react";
import type { ChangeEvent, FormEvent } from "react";

type CommentFormProps = {
  author: string;
  body: string;
  errors: string[];
  isSubmitting: boolean;
  isDisabled?: boolean;
  onAuthorChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onSubmit: () => void;
};

const CommentForm = ({
  author,
  body,
  errors,
  isSubmitting,
  isDisabled = false,
  onAuthorChange,
  onBodyChange,
  onSubmit,
}: CommentFormProps) => {
  const handleAuthorChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onAuthorChange(event.currentTarget.value);
    },
    [onAuthorChange]
  );
  const handleBodyChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      onBodyChange(event.currentTarget.value);
    },
    [onBodyChange]
  );
  const handleSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      onSubmit();
    },
    [onSubmit]
  );

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>Display name (optional)</span>
        <input
          type="text"
          value={author}
          onChange={handleAuthorChange}
          placeholder="Sam"
          maxLength={60}
          disabled={isDisabled}
        />
      </label>
      <label className="form-field">
        <span>Your comment</span>
        <textarea
          rows={4}
          value={body}
          onChange={handleBodyChange}
          placeholder="Share your thoughts..."
          maxLength={500}
          disabled={isDisabled}
        />
      </label>
      {errors.length > 0 && (
        <div className="form-errors">
          {errors.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      )}
      <button
        className="primary-button"
        type="submit"
        disabled={isSubmitting || isDisabled}
      >
        {isSubmitting ? "Posting..." : "Post comment"}
      </button>
    </form>
  );
};

const MemoizedCommentForm = memo(CommentForm);
MemoizedCommentForm.displayName = "CommentForm";

export default MemoizedCommentForm;

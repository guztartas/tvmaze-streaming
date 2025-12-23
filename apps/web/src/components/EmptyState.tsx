import { memo } from "react";

const EmptyState = ({ title, description }: { title: string; description: string }) => {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const MemoizedEmptyState = memo(EmptyState);
MemoizedEmptyState.displayName = "EmptyState";

export default MemoizedEmptyState;

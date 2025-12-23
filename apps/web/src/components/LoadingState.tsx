import { memo } from "react";

const LoadingState = ({ title }: { title: string }) => {
  return (
    <div className="loading-state">
      <div className="loading-shape" />
      <div>
        <p className="loading-title">{title}</p>
        <p className="loading-subtitle">Fetching the latest data...</p>
      </div>
    </div>
  );
};

const MemoizedLoadingState = memo(LoadingState);
MemoizedLoadingState.displayName = "LoadingState";

export default MemoizedLoadingState;

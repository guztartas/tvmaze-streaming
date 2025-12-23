import { memo, useCallback } from "react";
import type { ChangeEvent } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
};

const SearchBar = ({ value, onChange, isLoading }: SearchBarProps) => {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value);
    },
    [onChange]
  );

  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search for a series"
        value={value}
        onChange={handleChange}
        aria-label="Search for a series"
      />
      <span className="search-status">
        {isLoading ? "Searching..." : "Powered by TV Maze"}
      </span>
    </div>
  );
};

const MemoizedSearchBar = memo(SearchBar);
MemoizedSearchBar.displayName = "SearchBar";

export default MemoizedSearchBar;

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ShowSummary } from "@tvmaze/shared";
import { VirtuosoGrid } from "react-virtuoso";
import SearchBar from "../components/SearchBar";
import ShowCard from "../components/ShowCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { searchShows } from "../infra/tvmaze";

const MIN_QUERY_LENGTH = 2;

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ShowSummary[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "ready">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebouncedValue(query, 420);
  const isLoading = status === "loading";
  const resultsLabel = useMemo(() => {
    if (results.length) {
      return `${results.length} shows found`;
    }
    return "Start typing to see series";
  }, [results.length]);
  const resultsClassName = useMemo(
    () => `results-grid${results.length === 1 ? " single" : ""}`,
    [results.length]
  );
  const shouldVirtualize = results.length > 24;
  const handleQueryChange = useCallback((value: string) => {
    setQuery(value);
  }, []);
  const renderResult = useCallback(
    (index: number) => {
      const show = results[index];
      return <ShowCard show={show} index={index} />;
    },
    [results]
  );

  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (trimmed.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setStatus("idle");
      setError(null);
      return;
    }

    let active = true;
    setStatus("loading");
    setError(null);

    searchShows(trimmed)
      .then((data) => {
        if (active) {
          setResults(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) {
          setError("We could not load results right now.");
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  return (
    <section className="search-page">
      <div className="hero">
        <div>
          <p className="hero-kicker">Interactive series hub</p>
          <h1>Find a show, explore every episode, and keep track.</h1>
          <p className="hero-subtitle">
            Search across TV Maze, then mark episodes as watched and leave
            comments for your team.
          </p>
        </div>
        <SearchBar
          value={query}
          onChange={handleQueryChange}
          isLoading={isLoading}
        />
      </div>

      <div className="results-panel">
        <div className="results-header">
          <div>
            <h2>Results</h2>
            <p>{resultsLabel}</p>
          </div>
          <span className="results-hint">Min 2 characters</span>
        </div>

        {isLoading && <LoadingState title="Searching series" />}
        {status === "error" && error && (
          <EmptyState title="Something went wrong" description={error} />
        )}
        {status === "ready" && results.length === 0 && (
          <EmptyState
            title="No series found"
            description="Try searching with a different title or keyword."
          />
        )}

        {status === "ready" && results.length > 0 && (
          <>
            {shouldVirtualize ? (
              <VirtuosoGrid
                useWindowScroll
                totalCount={results.length}
                listClassName={resultsClassName}
                itemContent={renderResult}
              />
            ) : (
              <div className={resultsClassName}>
                {results.map((show, index) => (
                  <ShowCard key={show.id} show={show} index={index} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default SearchPage;

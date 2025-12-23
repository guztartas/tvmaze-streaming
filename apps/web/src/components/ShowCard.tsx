import { memo } from "react";
import { Link } from "react-router-dom";
import type { ShowSummary } from "@tvmaze/shared";
import Poster from "./Poster";

type ShowCardProps = {
  show: ShowSummary;
  index: number;
};

const ShowCard = ({ show, index }: ShowCardProps) => {
  return (
    <Link
      to={`/show/${show.id}`}
      className="show-card"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <Poster src={show.posterUrl} title={show.title} className="show-poster" />
      <div className="show-card-body">
        <h3>{show.title}</h3>
        <p>{show.year ? `Premiered ${show.year}` : "Premiered date unknown"}</p>
      </div>
    </Link>
  );
};

const MemoizedShowCard = memo(ShowCard);
MemoizedShowCard.displayName = "ShowCard";

export default MemoizedShowCard;

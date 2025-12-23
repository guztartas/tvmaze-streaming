export const extractYear = (premiered?: string | null): number | null => {
  if (!premiered) {
    return null;
  }
  const year = Number(premiered.slice(0, 4));
  return Number.isFinite(year) ? year : null;
};

export const joinGenres = (genres: string[]) => {
  if (!genres.length) {
    return "";
  }
  return genres.join(" / ");
};

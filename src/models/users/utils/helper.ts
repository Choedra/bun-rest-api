export const parseId = (url: URL): number | null => {
  const id = Number(url.pathname.split("/")[2]);
  return Number.isNaN(id) ? null : id;
};
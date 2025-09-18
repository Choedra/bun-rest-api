export const handleError = (err: unknown): Response => {
  console.error("Error:", err);
  return new Response("Internal Server Error", { status: 500 });
};

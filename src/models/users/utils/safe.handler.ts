import { handleError } from "./error.handler";

export const safeHandler = <T extends (...args: any[]) => Promise<Response>>(
  handler: T
) => {
  return async (...args: Parameters<T>): Promise<Response> => {
    try {
      return await handler(...args);
    } catch (err) {
      return handleError(err);
    }
  };
};

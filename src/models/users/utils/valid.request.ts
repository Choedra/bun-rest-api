export const validateJson = async (req: Request, requiredFields: string[]) => {
  try {
    const rawBody = await req.json();

    // Assert that body is an object
    if (typeof rawBody !== "object" || rawBody === null) {
      return { valid: false, message: "Invalid JSON" };
    }

    const body = rawBody as Record<string, any>;

    for (const field of requiredFields) {
      if (!(field in body) || body[field] === undefined || body[field] === null) {
        return { valid: false, message: `${field} is required` };
      }
    }

    return { valid: true, body };
  } catch {
    return { valid: false, message: "Invalid JSON" };
  }
};

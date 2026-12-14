import { validationResult } from "express-validator";
import { ApiError } from "../utils/apiError.js";

/** Turns express-validator results into a 422 response. */
export function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const details = result.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));

  return next(ApiError.unprocessable("Please check the highlighted fields", details));
}

/** Rejects unexpected query/body keys that could be used for query injection. */
export function sanitizeRequest(req, res, next) {
  const clean = (value, depth = 0) => {
    if (depth > 6 || value === null || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map((item) => clean(item, depth + 1));

    const output = {};
    for (const [key, item] of Object.entries(value)) {
      if (key.startsWith("$") || key.includes(".")) continue;
      output[key] = clean(item, depth + 1);
    }
    return output;
  };

  if (req.body && typeof req.body === "object") req.body = clean(req.body);
  if (req.params && typeof req.params === "object") req.params = clean(req.params);
  next();
}

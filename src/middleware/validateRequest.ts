import { Request, Response, NextFunction } from "express";
import { ZodType, ZodError } from "zod";

export const validateRequest =
  (schema: ZodType<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body); // validate request body
      next(); // proceed if valid
    } catch (err: unknown) {
      if (err instanceof ZodError) {
        // Use 'issues' instead of 'errors' in Zod v5+
        const messages = err.issues.map(issue => issue.message);

        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: messages, // array of strings
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal server error",
        errors: [String(err)],
      });
    }
  };

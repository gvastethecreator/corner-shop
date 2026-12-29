import { AppError } from "./AppError.js";

export class ValidationError extends AppError {
  constructor(message) {
    super(400, message);
    this.name = "ValidationError";
  }
}

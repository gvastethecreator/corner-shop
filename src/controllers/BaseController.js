import { AppError } from "../errors/AppError.js";

export class BaseController {
  matches() {
    throw new Error("matches() must be implemented");
  }

  async handle() {
    throw new Error("handle() must be implemented");
  }

  async execute(request, url) {
    try {
      return await this.handle(request, url);
    } catch (error) {
      if (error instanceof AppError) {
        return this.json(error.status, { error: error.message });
      }
      return this.json(500, { error: "internal error" });
    }
  }

  json(status, value) {
    return { status, type: "application/json", body: JSON.stringify(value) };
  }

  async readBody(request) {
    let text = "";
    for await (const chunk of request) text += chunk;
    try {
      return JSON.parse(text);
    } catch {
      throw new AppError(400, "body must be JSON");
    }
  }
}

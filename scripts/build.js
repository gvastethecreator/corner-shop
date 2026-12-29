import { cpSync, rmSync } from "node:fs";

// Copies src to dist. Nothing reads dist since the 2.0 deploy.
rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });

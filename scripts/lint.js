import { readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

for (const dir of ["src", "test"]) {
  for (const file of readdirSync(dir, { recursive: true })) {
    if (file.endsWith(".js")) execFileSync(process.execPath, ["--check", `${dir}/${file}`]);
  }
}

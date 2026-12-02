import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const f of ["index.html", "style.css"]) cpSync(f, `dist/${f}`);
cpSync("assets", "dist/assets", { recursive: true });

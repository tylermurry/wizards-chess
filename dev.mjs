import { spawn } from "node:child_process";
const port = process.argv.includes("--port")
  ? process.argv[process.argv.indexOf("--port") + 1]
  : "8080";
const child = spawn(
  "python3",
  ["-m", "http.server", port, "--bind", "127.0.0.1", "--directory", "dist"],
  { stdio: "inherit" },
);
process.on("SIGTERM", () => child.kill());

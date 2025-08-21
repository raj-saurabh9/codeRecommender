import fs from "fs";
import path from "path";
import dotenv from "dotenv";

export type Secrets = { [key: string]: string };

// Load secrets from .env
export function loadEnvSecrets(filePath = ".env"): Secrets {
  dotenv.config({ path: filePath });
  return process.env as Secrets;
}

// Load secrets from JSON
export function loadJsonSecrets(filePath = "secrets.json"): Secrets {
  const absPath = path.resolve(filePath);
  if (!fs.existsSync(absPath)) {
    throw new Error(`Secrets file not found: ${absPath}`);
  }
  return JSON.parse(fs.readFileSync(absPath, "utf-8"));
}

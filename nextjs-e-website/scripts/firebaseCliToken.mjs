import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const CLI_CLIENT_ID = "563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com";
const CLI_CLIENT_SECRET = "j9iVZfS8kkCEFUPaAeJV0sAi";

const readCliTokens = () => {
  const configPath = join(homedir(), ".config", "configstore", "firebase-tools.json");
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  if (!config.tokens?.refresh_token) {
    throw new Error("Session Firebase CLI absente. Lance firebase login.");
  }
  return config.tokens;
};

export const getAccessToken = async () => {
  const tokens = readCliTokens();
  if (tokens.access_token && tokens.expires_at > Date.now() + 60_000) {
    return tokens.access_token;
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLI_CLIENT_ID,
      client_secret: CLI_CLIENT_SECRET,
      refresh_token: tokens.refresh_token,
      grant_type: "refresh_token",
    }),
  });

  if (!response.ok) {
    throw new Error(`Impossible de rafraîchir la session Firebase CLI (${response.status}).`);
  }

  const data = await response.json();
  return data.access_token;
};

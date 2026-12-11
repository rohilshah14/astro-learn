const fs = require("node:fs");
const crypto = require("node:crypto");
const path = require("node:path");

try {
  const filePath = path.join(
    process.cwd(),
    "secrets",
    "google-service-account.json",
  );

  console.log("JSON file exists:", fs.existsSync(filePath));

  const credentials = JSON.parse(fs.readFileSync(filePath, "utf8"));

  console.log("Account type:", credentials.type);
  console.log("Email exists:", Boolean(credentials.client_email));
  console.log("Private key exists:", Boolean(credentials.private_key));

  console.log(
    "PEM header:",
    credentials.private_key?.startsWith("-----BEGIN PRIVATE KEY-----"),
  );

  console.log(
    "PEM footer:",
    credentials.private_key?.includes("-----END PRIVATE KEY-----"),
  );

  const key = crypto.createPrivateKey(credentials.private_key);

  console.log("Key algorithm:", key.asymmetricKeyType);
  console.log("Private key validation: SUCCESS");
} catch (error) {
  console.error("Private key validation: FAILED");
  console.error(error.message);
}

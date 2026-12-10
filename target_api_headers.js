function buildTargetApiHeaders() {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.TARGET_API_KEY || ""}`
  };
  const clientId = String(process.env.TARGET_API_CF_ACCESS_CLIENT_ID || "").trim();
  const clientSecret = String(process.env.TARGET_API_CF_ACCESS_CLIENT_SECRET || "").trim();

  if (Boolean(clientId) !== Boolean(clientSecret)) {
    throw new Error("TARGET_API_CF_ACCESS_CLIENT_ID and TARGET_API_CF_ACCESS_CLIENT_SECRET must be set together");
  }

  if (clientId && clientSecret) {
    headers["CF-Access-Client-Id"] = clientId;
    headers["CF-Access-Client-Secret"] = clientSecret;
  }

  return headers;
}

module.exports = { buildTargetApiHeaders };

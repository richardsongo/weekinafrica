// Clerk (visitor sign in and sign up).
// The publishable key is public by design. Set CLERK_PUBLISHABLE_KEY in Netlify
// to switch to the production key (pk_live_...) without a code change.
const publishableKey =
  process.env.CLERK_PUBLISHABLE_KEY ||
  "pk_test_c2luY2VyZS1kZWVyLTQ2MzEuY2xlcmsuYWNjb3VudHMuZGV2JA";

// The key is "pk_<env>_" followed by the base64 Frontend API host and a "$".
const frontendApi = Buffer.from(publishableKey.split("_")[2], "base64")
  .toString("utf8")
  .replace(/\$$/, "");

module.exports = { publishableKey, frontendApi };

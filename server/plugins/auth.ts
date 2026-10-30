import { createAuthPlugin } from "@agent-native/core/server";

// Email/password auth with optional Google OAuth (enabled automatically when
// GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set).
export default createAuthPlugin({
  rootAuth: false, // auth is not serverd on / by default
  marketing: {
    appName: "CrimePulse",
    tagline: "Legal guidance in plain language",
    description:
      "Describe what happened and see the Act and Section that may apply, the punishment, and the documents you need to file a case.",
    features: [
      "Find applicable offences from a plain-language description",
      "Browse the offence library with punishments and bail status",
      "Get the forms and filing route for each case",
    ],
  },
});

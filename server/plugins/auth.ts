import { createAuthPlugin } from "@agent-native/core/server";

import { SIGN_IN_HTML } from "../sign-in-page";

// Email/password auth with optional Google OAuth (enabled automatically when
// GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set).
export default createAuthPlugin({
  rootAuth: false, // auth is not serverd on / by default
  loginHtml: SIGN_IN_HTML,
});

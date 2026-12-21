// Netlify build step: writes public/config.js from environment variables.
// The Supabase URL and the anon (publishable) key are meant to be public.
const fs = require("fs");
const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in the Netlify environment variables.");
  process.exit(1);
}
fs.writeFileSync("public/config.js", "window.APP_CONFIG=" + JSON.stringify({ SUPABASE_URL: url, SUPABASE_ANON_KEY: key }) + ";\n");
console.log("Wrote public/config.js");

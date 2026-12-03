
const SUPABASE_URL = "https://oeickivkjmbzjskvbgeq.supabase.co";

const SUPABASE_KEY = "sb_publishable__m2RvNYaBwQOQfuRFChS0g_16mTxxfg";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

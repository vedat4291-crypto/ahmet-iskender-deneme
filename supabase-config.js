import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://gmctkfbjjmbchaetuais.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Dw8WUEjm_E1DZ_xSdPpk4Q_mn4ShJWW";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

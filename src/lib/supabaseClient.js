
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL?.trim();
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

console.log("================================");
console.log("SUPABASE URL:", supabaseUrl);
console.log("CONTAINS REST/V1:", supabaseUrl?.includes("/rest/v1"));
console.log("================================");

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase environment variables missing");
}

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

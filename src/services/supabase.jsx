import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ecajgmcicevqtokpsuof.supabase.co";

const supabaseKey = "sb_publishable_2S5OElvYOlmiLoHscvqaNw_sgZ42bhc";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

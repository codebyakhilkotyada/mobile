const supabaseUrl = "https://yedudieywwqzqtpkhiga.supabase.co";
const supabaseKey = "sb_publishable_3dE3bxw6rxBCzHtM6FjFyQ_MrNuCRlu";

const supabaseClient = window.supabase.createClient(
  supabaseUrl,
  supabaseKey
);

// Make globally accessible
window.supabaseClient = supabaseClient;
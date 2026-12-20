import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://kusxwnicixzobymfanal.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt1c3h3bmljaXh6b2J5bWZhbmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ2NTQ2MzMsImV4cCI6MjEwMDIzMDYzM30.-LsCWaTsNxhQzi6hMPN7hRP27RLyUXwvhPY0uXcx56w";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

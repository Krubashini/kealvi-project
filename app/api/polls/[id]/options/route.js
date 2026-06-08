import { supabase } from "@/lib/supabase";

export async function GET(req, context) {
  const { params } = context; // NO await here

  const { id } = await params; // 🔥 IMPORTANT FIX

  const { data, error } = await supabase
    .from("poll_options")
    .select("*")
    .eq("poll_id", id);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(Array.isArray(data) ? data : []);
}

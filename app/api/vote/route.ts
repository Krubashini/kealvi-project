import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();

  const { poll_id, option_id } = body;

  if (!poll_id || !option_id) {
    return Response.json({ error: "Missing data" }, { status: 400 });
  }

  // insert vote
  const { error } = await supabase
    .from("votes")
    .insert([{ poll_id, option_id }]);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ success: true });
}

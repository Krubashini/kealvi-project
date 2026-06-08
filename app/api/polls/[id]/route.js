import { supabase } from "@/lib/supabase";

export async function GET(req, { params }) {
  const { id } = params;

  const { data, error } = await supabase
    .from("polls")
    .select(
      `
      id,
      question,
      poll_options (
        id,
        option_text
      )
    `,
    )
    .eq("id", id)
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

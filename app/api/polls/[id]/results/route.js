import { supabase } from "@/lib/supabase";

export async function GET() {
  // 1. Get polls
  const { data: polls, error } = await supabase
    .from("polls")
    .select("id, question, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  // 2. Build final structure
  const result = await Promise.all(
    (polls ?? []).map(async (poll) => {
      // get options
      const { data: options } = await supabase
        .from("poll_options")
        .select("id, option_text")
        .eq("poll_id", poll.id);

      // attach votes per option
      const formattedOptions = await Promise.all(
        (options ?? []).map(async (opt) => {
          const { count } = await supabase
            .from("votes")
            .select("*", { count: "exact", head: true })
            .eq("poll_id", poll.id)
            .eq("option_id", opt.id);

          return {
            option: opt.option_text,
            votes: count ?? 0,
          };
        }),
      );

      return {
        id: poll.id,
        question: poll.question,
        options: formattedOptions,
      };
    }),
  );

  return Response.json(result);
}

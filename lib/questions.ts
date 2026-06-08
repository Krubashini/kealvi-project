import { supabase } from "@/lib/supabase";

// GET QUESTIONS + VOTES (SAFE VERSION)
export async function getQuestionsPage(offset: number, limit: number) {
  const { data: questions, error } = await supabase
    .from("questions")
    .select("id, body, author, created_at")
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw new Error(error.message);

  // fetch votes separately (NO RELATIONSHIP NEEDED)
  const { data: votes } = await supabase
    .from("question_votes")
    .select("question_id");

  const rows = (questions ?? []).map((q) => {
    const count = votes?.filter((v) => v.question_id === q.id).length ?? 0;

    return {
      id: q.id,
      body: q.body,
      author: q.author,
      votes: count,
    };
  });

  return {
    questions: rows,
    hasMore: (questions?.length ?? 0) === limit,
  };
}

// SEARCH (KEEP SIMPLE)
export async function searchQuestions(q: string, limit: number) {
  const { data, error } = await supabase
    .from("questions")
    .select("id, body, author, created_at")
    .textSearch("body", q, { type: "websearch" })
    .limit(limit);

  if (error) throw new Error(error.message);

  return (data ?? []).map((row) => ({
    id: row.id,
    body: row.body,
    author: row.author,
    votes: 0,
  }));
}

import QuestionsList from "./questions-list";
import { getQuestionsPage } from "@/lib/questions";
import { supabase } from "@/lib/supabase";
import PollSection from "./PollSection";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

export default async function Page() {
  // QUESTIONS
  const { questions, hasMore } = await getQuestionsPage(0, PAGE_SIZE);

  // POLLS + OPTIONS
  const { data: polls, error } = await supabase
    .from("polls")
    .select(
      `
      id,
      question,
      created_at,
      poll_options (
        id,
        option_text
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Poll fetch error:", error.message);
  }

  // 🔥 GET ALL VOTES ONCE (IMPORTANT FIX)
  const { data: votes } = await supabase.from("votes").select("*");

  const formattedPolls =
    polls?.map((poll) => {
      const options = poll.poll_options.map((opt) => {
        const voteCount =
          votes?.filter((v) => v.poll_id === poll.id && v.option_id === opt.id)
            .length || 0;

        return {
          id: opt.id,
          option: opt.option_text,
          votes: voteCount,
        };
      });

      return {
        id: poll.id,
        question: poll.question,
        options,
      };
    }) || [];

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      {/* QUESTIONS */}
      <section className="mb-12">
        <QuestionsList
          initialQuestions={questions ?? []}
          initialHasMore={hasMore}
        />
      </section>

      {/* POLLS */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Live Polls</h2>

        <PollSection polls={formattedPolls} />
      </section>
    </main>
  );
}

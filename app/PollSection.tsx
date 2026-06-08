"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PollSection({ polls }) {
  const [loading, setLoading] = useState(null);

  const vote = async (pollId, optionId) => {
    setLoading(optionId);

    const { error } = await supabase.from("votes").insert([
      {
        poll_id: pollId,
        option_id: optionId,
      },
    ]);

    setLoading(null);

    if (error) {
      alert(error.message);
      return;
    }

    // refresh page data (simple way)
    window.location.reload();
  };

  return (
    <div className="space-y-10">
      {polls.map((poll) => (
        <div key={poll.id} className="border rounded-xl p-5 bg-white shadow">
          {/* QUESTION */}
          <h2 className="text-lg font-bold mb-4">{poll.question}</h2>

          {/* OPTIONS (CLICKABLE) */}
          <div className="space-y-2 mb-4">
            {poll.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => vote(poll.id, opt.id)}
                disabled={loading === opt.id}
                className="w-full flex justify-between px-3 py-2 border rounded hover:bg-gray-100"
              >
                <span>{opt.option}</span>
                <span className="font-semibold">{opt.votes}</span>
              </button>
            ))}
          </div>

          {/* BAR CHART */}
          <div className="w-full h-64">
            <ResponsiveContainer>
              <BarChart data={poll.options}>
                <XAxis dataKey="option" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="votes" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}

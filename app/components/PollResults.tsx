"use client";

import { useEffect, useState } from "react";

type Result = {
  option: string;
  votes: number;
};

export default function PollResults({ pollId }: { pollId: string }) {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      const res = await fetch(`/api/polls/${pollId}/results`);
      const data = await res.json();
      setResults(data);
      setLoading(false);
    }

    if (pollId) fetchResults();
  }, [pollId]);

  if (loading) return <p>Loading results...</p>;

  const totalVotes = results.reduce((sum, r) => sum + r.votes, 0);

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Poll Results</h2>

      {results.map((r, i) => {
        const percent = totalVotes === 0 ? 0 : (r.votes / totalVotes) * 100;

        return (
          <div key={i} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{r.option}</span>
              <span>{r.votes} votes</span>
            </div>

            <div
              style={{
                height: "10px",
                background: "#eee",
                borderRadius: "5px",
              }}
            >
              <div
                style={{
                  width: `${percent}%`,
                  height: "100%",
                  background: "blue",
                  borderRadius: "5px",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

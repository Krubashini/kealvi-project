"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type PollOption = {
  option: string;
  votes: number;
};

type Poll = {
  id: string;
  question: string;
  options: PollOption[];
};

type Props = {
  polls: Poll[];
};

export default function PollSection({ polls }: Props) {
  return (
    <div className="space-y-10">
      {polls.map((poll) => (
        <div key={poll.id} className="border rounded-xl p-5 bg-white shadow">
          <h2 className="text-lg font-bold mb-4">{poll.question}</h2>

          <div className="w-full h-64">
            <ResponsiveContainer>
              <BarChart data={poll.options}>
                <XAxis dataKey="option" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="votes" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            {poll.options.map((opt, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{opt.option}</span>
                <span className="font-semibold">{opt.votes} votes</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

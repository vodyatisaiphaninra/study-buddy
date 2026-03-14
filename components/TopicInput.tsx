"use client";

interface Props {
  topic: string;
  setTopic: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function TopicInput({ topic, setTopic, onSubmit, loading }: Props) {
  return (
    <div className="flex flex-col gap-4 w-full max-w-xl">
      <input
        type="text"
        placeholder="Enter a topic e.g. Photosynthesis"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="border-2 border-blue-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-blue-500 w-full"
      />
      <button
        onClick={onSubmit}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl text-lg transition disabled:opacity-50"
      >
        {loading ? "Generating explanation..." : "Explain Topic"}
      </button>
    </div>
  );
}
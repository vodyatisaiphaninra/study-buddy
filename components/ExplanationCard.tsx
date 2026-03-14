interface Props {
  topic: string;
  explanation: string;
}

export default function ExplanationCard({ topic, explanation }: Props) {
  return (
    <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6 w-full max-w-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-700 mb-3">📘 Topic: {topic}</h2>
      <p className="text-gray-700 text-base leading-relaxed whitespace-pre-wrap">
        {explanation}
      </p>
    </div>
  );
}
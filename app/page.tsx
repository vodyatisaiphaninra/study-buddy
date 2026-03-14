"use client";

import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExplain = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic to continue.");
      return;
    }

    setLoading(true);
    setError("");
    setExplanation("");

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setExplanation(data.explanation);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex flex-col items-center px-4 py-16">
      <h1 className="text-4xl font-bold text-blue-700 mb-2">📚 Study Buddy</h1>
      <p className="text-gray-500 mb-10 text-center text-lg">
        Enter any topic and get a simple AI-powered explanation instantly!
      </p>

      <TopicInput
        topic={topic}
        setTopic={setTopic}
        onSubmit={handleExplain}
        loading={loading}
      />

      {error && (
        <p className="mt-6 text-red-500 font-medium">{error}</p>
      )}

      {explanation && (
        <ExplanationCard topic={topic} explanation={explanation} />
      )}
    </main>
  );
}
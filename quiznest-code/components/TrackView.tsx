"use client";
import { useEffect } from "react";
// Registers one valid view (server dedupes per visitor/quiz/day and filters bots)
export default function TrackView({ quizId }: { quizId: string }) {
  useEffect(() => {
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ quizId }) }).catch(() => {});
  }, [quizId]);
  return null;
}

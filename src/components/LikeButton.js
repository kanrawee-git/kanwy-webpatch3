"use client";
import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="mt-3 text-lg text-rose-500 hover:text-rose-700"
    >
      ❤︎ ถูกใจ {likes}
    </button>
  );
}

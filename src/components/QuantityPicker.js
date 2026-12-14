"use client";
import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="mt-3 flex items-center gap-px">
      <button
        type="button"
        onClick={() => setQty(qty > 0 ? qty - 1 : 0)}
        className="h-7 w-7 rounded-lg border-2 border-zinc-700 text-black hover:bg-zinc-100"
      >
        −
      </button>
      <span className="w-6 text-center">{qty}</span>
      <button
        type="button"
        onClick={() => setQty(qty + 1)}
        className="h-7 w-7 rounded-lg border-2 border-zinc-700 text-black hover:bg-zinc-100"
      >
        +
      </button>
    </div>
  );
}

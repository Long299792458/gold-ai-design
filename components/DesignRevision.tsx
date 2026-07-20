"use client";

import { useState } from "react";

interface DesignRevisionProps {
  onRegenerate: (revision: string) => void;
  isGenerating?: boolean;
}

export default function DesignRevision({
  onRegenerate,
  isGenerating = false,
}: DesignRevisionProps) {
  const [revision, setRevision] = useState("");

  const handleSubmit = () => {
    const trimmedRevision = revision.trim();

    if (!trimmedRevision) {
      return;
    }

    onRegenerate(trimmedRevision);
  };

  return (
    <section className="mt-6 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-stone-900">修改设计方案</h3>

      <p className="mt-1 text-sm text-stone-500">
        输入你希望调整的内容，例如颜色、纹理、造型或整体风格。
      </p>

      <textarea
        value={revision}
        onChange={(event) => setRevision(event.target.value)}
        placeholder="例如：将黄金颜色调得更温暖，并增加简约的几何纹理。"
        rows={4}
        className="mt-4 w-full resize-none rounded-xl border border-stone-200 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
      />

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!revision.trim() || isGenerating}
        className="mt-4 w-full rounded-xl bg-amber-500 px-5 py-3 font-medium text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-stone-300"
      >
        {isGenerating ? "正在重新生成..." : "重新生成效果图"}
      </button>
    </section>
  );
}
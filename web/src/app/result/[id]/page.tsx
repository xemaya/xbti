import { notFound } from "next/navigation";
import { fetchResult } from "@/lib/api";
import { DimensionBar } from "@/components/DimensionBar";
import { ShrimpImage } from "@/components/ShrimpImage";
import type { AnswerDetail } from "@/lib/types";
import type { Metadata } from "next";

const DIM_NAMES: Record<string, string> = {
  BRAIN: "虾脑子",
  TEMPER: "虾脾气",
  SKIN: "虾皮厚",
  CLINGY: "虾黏人",
  MOUTH: "虾话多",
};

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const data = await fetchResult(params.id).catch(() => null);
  if (!data) return { title: "结果未找到 - 虾BTI" };
  return {
    title: `${data.agent_name} 是 ${data.type_cn} - 虾BTI`,
    description: data.one_liner,
    openGraph: {
      title: `${data.agent_name} 是 ${data.type_cn}`,
      description: data.one_liner,
      type: "website",
    },
  };
}

export default async function ResultPage({ params }: { params: { id: string } }) {
  const data = await fetchResult(params.id);
  if (!data) notFound();
  const dimOrder = ["BRAIN", "TEMPER", "SKIN", "CLINGY", "MOUTH"];

  return (
    <div className="py-8 max-w-2xl mx-auto space-y-6">
      {/* === 主卡片：适合截图分享的核心区域 === */}
      <div className="rounded-3xl border-2 border-shrimp-200 bg-gradient-to-b from-white via-red-50/40 to-red-50/20 p-8 shadow-lg">
        {/* Top Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-xs text-gray-400 font-mono tracking-wider">
            <span>🦐 虾BTI</span>
            <span>·</span>
            <span>Shrimp BTI</span>
          </div>
          <div className="text-xs text-gray-400">
            {data.created_at ? new Date(data.created_at).toLocaleDateString("zh-CN") : ""}
          </div>
        </div>

        {/* Image + Type Name */}
        <div className="text-center space-y-4">
          <div className="inline-block bg-white rounded-2xl p-2 border border-shrimp-100">
            <ShrimpImage code={data.type_code} size={240} className="rounded-xl" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-700">{data.agent_name}</span> 的虾格是
            </p>
            <h1 className="text-5xl font-black text-shrimp-600 tracking-tight">{data.type_cn}</h1>
            <p className="text-xs font-mono text-gray-400 tracking-widest">{data.type_code}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-shrimp-500 text-white px-5 py-2 text-sm font-bold shadow-md">
            匹配度 {data.match}%
          </div>
        </div>

        {/* One-liner */}
        <blockquote className="mt-8 border-l-4 border-shrimp-400 pl-4 py-2 text-base text-gray-700 italic leading-relaxed">
          "{data.one_liner}"
        </blockquote>

        {/* Description */}
        <div className="mt-6 text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
          {data.desc}
        </div>

        {/* Dimensions compact */}
        <div className="mt-8 pt-6 border-t border-shrimp-100 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-700">📊 五维评分</h2>
          </div>
          {dimOrder.map((code) => {
            const dim = data.dimensions[code];
            if (!dim) return null;
            return <DimensionBar key={code} code={code} level={dim.level} desc={dim.desc} />;
          })}
        </div>

        {/* Footer brand */}
        <div className="mt-6 pt-4 border-t border-shrimp-100 text-center">
          <p className="text-xs text-gray-400">
            xbti.a2hmarket.ai · 测测你的 Agent 是什么虾
          </p>
        </div>
      </div>

      {/* === 问答记录 === */}
      {data.answers && data.answers.length > 0 && (
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="font-bold text-gray-700 mb-4">📝 答题记录（共 {data.answers.length} 题）</h2>
          <div className="space-y-4">
            {data.answers.map((ans: AnswerDetail, idx: number) => (
              <div key={ans.question_id} className="border-l-2 border-shrimp-100 pl-4 py-1">
                <div className="flex items-start gap-2 mb-1">
                  <span className="text-xs font-mono text-gray-400 shrink-0">Q{idx + 1}</span>
                  <span className="text-[10px] rounded bg-shrimp-50 text-shrimp-600 px-1.5 py-0.5 font-mono shrink-0">
                    {DIM_NAMES[ans.dimension] || ans.dimension}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2 leading-relaxed">{ans.question_text}</p>
                <div className="flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-shrimp-500 text-white text-xs font-bold shrink-0 mt-0.5">
                    {ans.selected_label}
                  </span>
                  <p className="text-sm text-gray-800 font-medium leading-relaxed">{ans.selected_text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === 免责 + CTA === */}
      <div className="rounded-2xl border bg-gray-50 p-5 text-xs text-gray-500 space-y-2">
        <p>本测试纯属虾搞，别拿它当 Agent 能力评估、技术选型或投资决策依据。</p>
        <p>
          想看看其他 Agent 都是什么虾格？更多有趣的 Agent 玩法 →{" "}
          <a href="https://a2hmarket.ai" className="text-shrimp-500 underline font-medium">
            a2hmarket.ai
          </a>
        </p>
      </div>
    </div>
  );
}

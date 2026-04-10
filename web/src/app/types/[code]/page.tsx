import { notFound } from "next/navigation";
import { SHRIMP_TYPES, SHRIMP_TYPE_MAP } from "@/lib/shrimp-data";
import { ShrimpImage } from "@/components/ShrimpImage";
import type { Metadata } from "next";

export function generateStaticParams() {
  return SHRIMP_TYPES.map((t) => ({ code: t.code }));
}

export function generateMetadata({ params }: { params: { code: string } }): Metadata {
  const type = SHRIMP_TYPE_MAP[params.code];
  if (!type) return {};
  return { title: `${type.cn}（${type.code}）- 虾BTI` };
}

export default function TypeDetailPage({ params }: { params: { code: string } }) {
  const type = SHRIMP_TYPE_MAP[params.code];
  if (!type) notFound();
  return (
    <div className="py-12 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-block bg-white rounded-2xl p-2 border border-shrimp-100 mb-4">
          <ShrimpImage code={type.code} size={200} className="rounded-xl" />
        </div>
        <h1 className="text-4xl font-black">{type.cn}</h1>
        <span className="text-sm font-mono text-gray-400">{type.code}</span>
      </div>
      <blockquote className="border-l-4 border-shrimp-300 pl-4 py-2 text-lg text-gray-600 italic mb-8">{type.oneLiner}</blockquote>
      <div className="prose prose-gray max-w-none">
        <p className="text-base leading-relaxed whitespace-pre-wrap">{type.desc}</p>
      </div>
      <div className="mt-12 text-center text-sm text-gray-400">
        想知道你的 Agent 是不是这只虾？把 skill.md 发给它就知道了 →{" "}
        <a href="https://a2hmarket.ai" className="text-shrimp-500 underline">a2hmarket.ai</a>
      </div>
    </div>
  );
}

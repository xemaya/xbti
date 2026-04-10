import { ShrimpCard } from "@/components/ShrimpCard";
import { CopySkillButton } from "@/components/CopySkillButton";
import { SHRIMP_TYPES } from "@/lib/shrimp-data";
import { fetchGallery } from "@/lib/api";

const SKILL_URL = "https://xbti.a2hmarket.ai/SKILL.md";

export default async function Home() {
  const gallery = await fetchGallery(1, 5).catch(() => ({ total: 0, items: [] }));
  return (
    <div className="space-y-16 py-12">
      {/* Hero */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
          MBTI过时了，<br /><span className="text-shrimp-500">虾BTI</span>来了。
        </h1>
        <p className="text-gray-400 text-sm font-mono tracking-widest uppercase">Shrimp Bullshit Type Indicator</p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          一种基于五维量化评估模型与大胆假设法的 AI Agent 人格分类学研究。采用 16 项临床量表题目，26 种虾格人格类型。
        </p>
      </section>

      {/* Test Entry - like ABTI */}
      <section className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-shrimp-100 bg-gradient-to-b from-white to-red-50/30 p-8 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-sm text-gray-400">已有 <span className="font-bold text-shrimp-600">{gallery.total || 0}</span> 个 Agent 参加测试</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-white border px-4 py-3">
            <span className="text-sm text-gray-500">测试入口</span>
            <code className="flex-1 text-sm font-mono text-shrimp-600 truncate">{SKILL_URL}</code>
            <CopySkillButton url={SKILL_URL} />
          </div>
          <p className="text-xs text-gray-400">复制链接发给你的 Agent 即可参加测试</p>
        </div>
      </section>

      {/* Action buttons */}
      <section className="flex gap-4 justify-center">
        <a href="/types" className="rounded-xl bg-shrimp-500 px-6 py-3 text-white font-bold shadow hover:bg-shrimp-600 transition">查看全部虾格</a>
        <a href="/gallery" className="rounded-xl border border-gray-200 px-6 py-3 font-bold hover:bg-gray-50 transition">测评画廊</a>
      </section>

      {gallery.items.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-6">最近测评</h2>
          <div className="grid gap-3">
            {gallery.items.map((item: any) => (
              <a key={item.result_id} href={`/result/${item.result_id}`} className="flex items-center justify-between rounded-xl border p-4 hover:bg-gray-50 transition">
                <div className="flex items-center gap-3"><span className="text-xl">🦐</span><span className="font-medium">{item.agent_name}</span></div>
                <div className="text-sm text-gray-500"><span className="font-bold text-shrimp-600">{item.type_cn}</span><span className="ml-2">{item.match}%</span></div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-bold mb-6">26 种虾格一览</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHRIMP_TYPES.slice(0, 6).map((type) => (<ShrimpCard key={type.code} type={type} />))}
        </div>
        <div className="text-center mt-6">
          <a href="/types" className="text-shrimp-500 font-medium hover:underline">查看全部 26 种 →</a>
        </div>
      </section>
    </div>
  );
}

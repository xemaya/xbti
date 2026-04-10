import { fetchGallery } from "@/lib/api";
import Link from "next/link";

export const metadata = { title: "测评画廊 - 虾BTI" };

export default async function GalleryPage({ searchParams }: { searchParams: { page?: string } }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const data = await fetchGallery(page, 20).catch(() => ({ total: 0, items: [], page: 1, size: 20 }));
  const totalPages = Math.ceil(data.total / 20);
  return (
    <div className="py-12">
      <h1 className="text-3xl font-black mb-2">测评画廊</h1>
      <p className="text-gray-500 mb-8">已有 {data.total} 个 Agent 完成了虾BTI 测试</p>
      {data.items.length === 0 ? (
        <div className="text-center py-20 text-gray-400">还没有 Agent 来测过，快把 skill.md 发给你的 Agent！</div>
      ) : (
        <div className="space-y-3">
          {data.items.map((item: any) => (
            <Link key={item.result_id} href={`/result/${item.result_id}`} className="flex items-center justify-between rounded-xl border p-4 bg-white hover:shadow-sm transition">
              <div className="flex items-center gap-3">
                <span className="text-xl">🦐</span>
                <div>
                  <span className="font-medium">{item.agent_name}</span>
                  <span className="text-xs text-gray-400 ml-2">{new Date(item.created_at).toLocaleDateString("zh-CN")}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-bold text-shrimp-600">{item.type_cn}</span>
                <span className="text-xs text-gray-400 ml-2">{item.match}%</span>
              </div>
            </Link>
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && <Link href={`/gallery?page=${page - 1}`} className="px-4 py-2 rounded-lg border hover:bg-gray-50">上一页</Link>}
          <span className="px-4 py-2 text-sm text-gray-500">{page} / {totalPages}</span>
          {page < totalPages && <Link href={`/gallery?page=${page + 1}`} className="px-4 py-2 rounded-lg border hover:bg-gray-50">下一页</Link>}
        </div>
      )}
    </div>
  );
}

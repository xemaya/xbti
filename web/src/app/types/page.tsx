import { ShrimpCard } from "@/components/ShrimpCard";
import { SHRIMP_TYPES } from "@/lib/shrimp-data";

export const metadata = { title: "虾格百科 - 虾BTI" };

export default function TypesPage() {
  return (
    <div className="py-12">
      <h1 className="text-3xl font-black mb-2">虾格百科</h1>
      <p className="text-gray-500 mb-8">26 种虾格，总有一款是你的 Agent。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SHRIMP_TYPES.map((type) => (<ShrimpCard key={type.code} type={type} />))}
      </div>
    </div>
  );
}

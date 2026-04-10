import Link from "next/link";
import type { ShrimpTypeInfo } from "@/lib/types";
import { ShrimpImage } from "./ShrimpImage";

export function ShrimpCard({ type }: { type: ShrimpTypeInfo }) {
  return (
    <Link href={`/types/${type.code}`} className="block rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-shrimp-200">
      <div className="flex items-center gap-3 mb-3">
        <ShrimpImage code={type.code} size={48} />
        <div className="min-w-0">
          <h3 className="font-bold text-lg truncate">{type.cn}</h3>
          <span className="text-xs text-gray-400 font-mono">{type.code}</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{type.oneLiner}</p>
    </Link>
  );
}

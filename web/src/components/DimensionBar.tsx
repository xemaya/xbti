const DIM_NAMES: Record<string, { emoji: string; name: string }> = {
  BRAIN: { emoji: "🧠", name: "虾脑子" },
  TEMPER: { emoji: "🔥", name: "虾脾气" },
  SKIN: { emoji: "🛡️", name: "虾皮厚" },
  CLINGY: { emoji: "🫂", name: "虾黏人" },
  MOUTH: { emoji: "🗣️", name: "虾话多" },
};
const LEVEL_WIDTH: Record<string, string> = { L: "33%", M: "66%", H: "100%" };
const LEVEL_COLOR: Record<string, string> = { L: "bg-green-400", M: "bg-yellow-400", H: "bg-shrimp-400" };

export function DimensionBar({ code, level, desc }: { code: string; level: string; desc: string }) {
  const dim = DIM_NAMES[code] || { emoji: "🦐", name: code };
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span>{dim.emoji} {dim.name}</span>
        <span className="text-xs text-gray-400 font-mono">{level}</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${LEVEL_COLOR[level] || "bg-gray-300"}`} style={{ width: LEVEL_WIDTH[level] || "50%" }} />
      </div>
      <p className="text-xs text-gray-500">{desc}</p>
    </div>
  );
}

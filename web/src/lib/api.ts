const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://xbti.a2hmarket.ai";

export async function fetchResult(id: string) {
  const res = await fetch(`${API_BASE}/shrimp-bti/result/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchGallery(page = 1, size = 20) {
  const res = await fetch(`${API_BASE}/shrimp-bti/gallery?page=${page}&size=${size}`, { next: { revalidate: 30 } });
  if (!res.ok) return { total: 0, items: [] };
  return res.json();
}

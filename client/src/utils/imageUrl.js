export function getImageUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return 'https://placehold.co/600x700?text=Z%26F+Crafts';
  const value = url.trim();
  try {
    const parsed = new URL(value);
    if (parsed.hostname === 'drive.google.com') {
      const match = parsed.pathname.match(/^\/file\/d\/([^/]+)/);
      const id = match?.[1] || parsed.searchParams.get('id');
      if (id) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1200`;
    }
  } catch { return value; }
  return value;
}

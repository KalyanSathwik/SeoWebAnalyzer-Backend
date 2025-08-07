export default function insertKeywords(text, keywords) {
  if (!keywords || keywords.length === 0) return text;

  const words = text.split(' ');
  const updated = [...words];

  // Insert top 3 keywords randomly for now
  keywords.slice(0, 3).forEach((keyword, i) => {
    const insertAt = Math.min(i * 4 + 2, updated.length);
    updated.splice(insertAt, 0, keyword);
  });

  return updated.join(' ');
}

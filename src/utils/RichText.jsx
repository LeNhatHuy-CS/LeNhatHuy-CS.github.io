/**
 * Renders inline <strong>...</strong> segments safely without raw HTML injection.
 */
export default function RichText({ text }) {
  const parts = String(text).split(/(<strong>.*?<\/strong>)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('<strong>') && part.endsWith('</strong>')) {
      return <strong key={idx}>{part.slice(8, -9)}</strong>;
    }
    return part;
  });
}

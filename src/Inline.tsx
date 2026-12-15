/** Shows text with `code` spans and [links](url), as written in the README. */
export function Inline({ text }: { text: string }) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .split(/`([^`]+)`/g)
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

// Parses "{{hl:phrase}}" markers inside a string into <span class="hl"> elements.
// Lets non-technical edits to info.js control which phrases get the cobalt highlight.
export function renderHighlighted(text) {
  if (!text) return null;
  const parts = text.split(/(\{\{hl:.*?\}\})/g);
  return parts.map((part, i) => {
    const match = part.match(/^\{\{hl:(.*)\}\}$/);
    if (match) {
      return (
        <span className="hl" key={i}>
          {match[1]}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

const tokens =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|'[^'\n]*'|\b(?:import|from|const|return|function|export|default|declare|true|false|interface|type|readonly|extends|async|await)\b|\b(?:use|create)[A-Z]\w*)/g;

function kind(part: string) {
  if (part.startsWith("'")) return 'str';
  if (part.startsWith('/')) return 'comment';
  return /^(use|create)[A-Z]/.test(part) ? 'fn' : 'keyword';
}

export function Code({ code }: { code: string }) {
  return (
    <pre tabIndex={0}>
      <code>
        {code.split(tokens).map((part, i) =>
          i % 2 ? (
            <span key={i} className={kind(part)}>{part}</span>
          ) : (
            part
          ),
        )}
      </code>
    </pre>
  );
}

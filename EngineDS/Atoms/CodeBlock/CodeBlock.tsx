import "./codeblock.css";

export interface CodeBlockProps {
  code: string;
}

export const CodeBlock = ({ code }: CodeBlockProps) => {
  return (
    // Focusable, so long lines can be scrolled with a keyboard
    <pre className="engine-codeblock" tabIndex={0}>
      <code>{code}</code>
    </pre>
  );
};

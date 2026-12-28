import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export function getTheorySections(content: string) {
  return content.split('\n').flatMap((line) => {
    const match = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (!match) return [];
    const title = match[1].replace(/[*_`]/g, '').trim();
    return [{ title, id: getTheorySectionId(title) }];
  });
}

export function getTheorySectionId(title: string) {
  return `theory-${title.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')}`;
}

export function TheoryRenderer({ content }: { content: string }) {
  return (
    <article className="theory prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h2: ({ children, ...props }) => (
            <h2 id={getTheorySectionId(String(children))} {...props}>{children}</h2>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}

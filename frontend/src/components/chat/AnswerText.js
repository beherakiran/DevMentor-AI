import Markdown from "react-markdown";

const styles =
  "space-y-3 [&_a]:text-primary [&_a]:underline [&_code]:font-mono [&_code]:text-sm [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-canvas [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-5";

function toMarkdown(content, streaming) {
  const text = streaming ? content.replace(/\[[^\]\n]{0,12}$/, "") : content;
  return text.replace(/\s*\[Source (\d+)\]/g, "[$1](#source-$1)");
}

export default function AnswerText({ content, sources, streaming }) {
  function renderLink({ href, children }) {
    if (!href?.startsWith("#source-")) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }

    const number = Number(href.replace("#source-", ""));
    const source = sources?.find((item) => item.number === number);
    if (!source && !streaming) return null;

    return (
      <span
        title={source && `${source.title}, page ${source.page}`}
        className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-documents-soft px-1.5 align-text-bottom text-xs font-semibold text-documents"
      >
        <span className="sr-only">Source </span>
        {number}
      </span>
    );
  }

  return (
    <div className={styles}>
      <Markdown disallowedElements={["img"]} components={{ a: renderLink }}>
        {toMarkdown(content, streaming)}
      </Markdown>
    </div>
  );
}

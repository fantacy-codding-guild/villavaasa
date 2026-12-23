// Structured data for search engines and AI assistants; visitors do not see it. "<" is escaped so that no text
// can close the script tag.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

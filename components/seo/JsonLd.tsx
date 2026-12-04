import { serializeJsonLd, type SchemaNode } from '@/lib/structured-data';

/** Renders schema.org nodes as one JSON-LD graph. */
export function JsonLd({ data }: { data: readonly SchemaNode[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

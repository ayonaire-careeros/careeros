export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    // Escaping "<" stops text from closing the script tag early
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

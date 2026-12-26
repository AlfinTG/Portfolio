/**
 * Builds a heading letter by letter, one word at a time.
 * Each letter rises into place with a short spring. Words never break inside,
 * so the heading still wraps normally on a phone.
 */
export default function WordBuild({
  text,
  className = '',
  as: Tag = 'h1',
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  const words = text.split(' ');
  let index = 0;

  return (
    <Tag className={`wordbuild ${className}`} aria-label={text}>
      {words.map((word, wi) => {
        const start = index;
        const letters = Array.from(word);
        index += letters.length + 1.4; // small extra gap between words
        return (
          <span className="wb-word" key={`${word}-${wi}`} aria-hidden="true">
            {letters.map((ch, ci) => (
              <span className="wb-char" key={ci} style={{ ['--i' as string]: String(start + ci) }}>
                {ch}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

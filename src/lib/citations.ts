export interface CitationSource {
  id: string;
  authors: string;
  title: string;
  titleEn?: string;
  venue: string;
  kind: 'journal' | 'conference' | 'software';
  year: number;
  pages?: string;
  doi?: string;
  elibraryId?: string;
  url?: string;
  language: string;
}

export interface Citation {
  id: 'apa' | 'gost' | 'bibtex';
  label: string;
  text: string;
}

function apaAuthors(authors: string) {
  const names = authors
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean);

  const converted = names.map((name) => {
    const [surname, ...initials] = name.split(/\s+/);
    return initials.length > 0 ? `${surname}, ${initials.join(' ')}` : surname;
  });

  if (converted.length === 1) return converted[0];
  return `${converted.slice(0, -1).join(', ')}, & ${converted[converted.length - 1]}`;
}

function bibtexAuthors(authors: string) {
  return authors
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => {
      const [surname, ...initials] = name.split(/\s+/);
      return initials.length > 0 ? `${surname}, ${initials.join(' ')}` : surname;
    })
    .join(' and ');
}

function bibtexEscape(value: string) {
  return value.replace(/[{}]/g, '');
}

export function buildCitations(source: CitationSource): Citation[] {
  const englishTitle = source.titleEn ? ` [${source.titleEn}]` : '';
  const pages = source.pages ? `, pp. ${source.pages}` : '';
  const doi = source.doi ? ` https://doi.org/${source.doi}` : '';
  const link = source.url ?? (source.doi ? `https://doi.org/${source.doi}` : '');

  const apa = `${apaAuthors(source.authors)} (${source.year}). ${source.title}${englishTitle}. ${source.venue}${pages}.${doi}`;

  const gost = `${source.authors}. ${source.title} // ${source.venue}. ${source.year}.${source.pages ? ` Pp. ${source.pages}.` : ''}${source.doi ? ` DOI: ${source.doi}.` : ''}`;

  const entryType =
    source.kind === 'journal' ? 'article' : source.kind === 'conference' ? 'inproceedings' : 'misc';
  const venueField =
    source.kind === 'journal'
      ? 'journal'
      : source.kind === 'conference'
        ? 'booktitle'
        : 'howpublished';

  const lines = [
    `@${entryType}{${source.id},`,
    `  author    = {${bibtexEscape(bibtexAuthors(source.authors))}},`,
    `  title     = {${bibtexEscape(source.title)}},`,
    `  ${venueField.padEnd(9)} = {${bibtexEscape(source.venue)}},`,
    `  year      = {${source.year}},`,
  ];
  if (source.pages) lines.push(`  pages     = {${source.pages}},`);
  if (source.doi) lines.push(`  doi       = {${source.doi}},`);
  if (!source.doi && link) lines.push(`  url       = {${link}},`);
  if (source.elibraryId) lines.push(`  note      = {eLibrary ID ${source.elibraryId}},`);
  lines.push('}');

  return [
    { id: 'apa', label: 'APA', text: apa },
    { id: 'gost', label: 'GOST', text: gost },
    { id: 'bibtex', label: 'BibTeX', text: lines.join('\n') },
  ];
}

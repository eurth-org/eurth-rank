/**
 * The ladders as Markdown, for a post on the Eurth forum or any wiki that takes it: a heading
 * and a table a branch, and at the end the link that brings the whole force back. And the same
 * as JSON, for other tools.
 *
 * What a visitor typed is written literally (markdownText, and markdownTable's cells), so a
 * rank's name can't turn into markup.
 */
import { markdownTable, markdownText } from '@eurth/style';
import { elementsText } from './codec';
import { colourName, describeElements, summarise } from './describe';
import { gradeNames, metalNames, wearNames, type Force } from './model';

export function toMarkdown(force: Force, link: string): string {
  // The summary's own punctuation stays as it is; only what a visitor typed is written literally.
  const typed: Force = { nation: markdownText(force.nation), branches: force.branches.map((b) => ({ ...b, name: markdownText(b.name), ranks: b.ranks.map((r) => ({ ...r, name: markdownText(r.name) })) })) };
  const out = [`## ${force.nation ? `Ranks and insignia of ${markdownText(force.nation)}` : 'Ranks and insignia'}`, '', summarise(typed)];
  for (const branch of force.branches) {
    out.push('', `### ${markdownText(branch.name)}`, '', `Insignia in ${metalNames[branch.metal]} on ${colourName(branch.cloth)}${branch.piping ? `, edged in ${colourName(branch.piping)}` : ''}.`, '');
    out.push(
      branch.ranks.length
        ? markdownTable(
            ['NATO code', 'Rank', 'Abbreviation', 'Grade', 'Worn on', 'Insignia'],
            branch.ranks.map((r) => [r.code || '—', r.name || 'Unnamed rank', r.abbr || '—', gradeNames[r.grade], wearNames[r.wear], r.elements.length ? describeElements(r) : 'none']),
          )
        : 'No ranks yet.',
    );
  }
  out.push('', `[Open these ranks in Rank](${link})`);
  return `${out.join('\n')}\n`;
}

/** The force as data, with its link: every branch, and every rank with its insignia in words and in the short form. */
export function toJson(force: Force, link: string): string {
  return `${JSON.stringify(
    {
      nation: force.nation,
      link,
      branches: force.branches.map((b) => ({
        name: b.name,
        kind: b.kind,
        cloth: b.cloth,
        metal: b.metal,
        ...(b.piping ? { piping: b.piping } : {}),
        ranks: b.ranks.map((r) => ({ name: r.name, abbreviation: r.abbr, code: r.code, grade: r.grade, wornOn: r.wear, insignia: r.elements.length ? describeElements(r) : 'none', design: elementsText(r.elements) })),
      })),
    },
    null,
    2,
  )}\n`;
}

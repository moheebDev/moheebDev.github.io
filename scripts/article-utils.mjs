export const countWords = (blocks) =>
  blocks
    .map((x) => (x.type === 'list' ? x.items.join(' ') : x.text || ''))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

export const p = (text) => ({ type: 'p', text });
export const h = (text) => ({ type: 'h', text });
export const list = (items) => ({ type: 'list', items });
export const tip = (text) => ({ type: 'tip', text });

export function build(cfg) {
  const blocks = cfg.intro.map(p);
  for (const sec of cfg.sections) {
    blocks.push(h(sec.title));
    for (const para of sec.paras) blocks.push(p(para));
    if (sec.items?.length) blocks.push(list(sec.items));
  }
  blocks.push(tip(cfg.cta));
  return blocks;
}

export function ensureMinWords(blocks, min, fillers = []) {
  let w = countWords(blocks);
  let i = 0;
  while (w < min && i < fillers.length) {
    const tipBlock = blocks.pop();
    blocks.push(p(fillers[i++]));
    blocks.push(tipBlock);
    w = countWords(blocks);
  }
  return blocks;
}
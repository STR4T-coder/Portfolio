export async function calendar(profile: string) {
  const user = new URL(profile).pathname.slice(1);
  const response = await fetch(`https://github.com/users/${user}/contributions`, {
    headers: { 'Accept-Language': 'en-US' }, signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Contribution calendar: ${response.status}`);
  const html = await response.text();
  const counts = new Map<string, number>();
  for (const [, id, amount] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi)) {
    counts.set(id, amount.toLowerCase() === 'no' ? 0 : Number(amount.replaceAll(',', '')));
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? '');
    if (date && level && count !== undefined) days.push({date, level, count});
  }
  if (days.length < 365) throw new Error('Incomplete GitHub calendar');
  return days.sort((a,b) => a.date.localeCompare(b.date));
}

export function parseCSV(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (quoted || cell === "") quoted = !quoted;
      else throw new Error("Unexpected quote in CSV.");
    } else if (c === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((v) => v.trim())) rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (quoted) throw new Error("CSV has an unclosed quote.");
  row.push(cell);
  if (row.some((v) => v.trim())) rows.push(row);
  const headers = rows.shift()?.map((h) => h.trim()) || [];
  if (
    !headers.length ||
    new Set(headers).size !== headers.length ||
    headers.some((h) => !h)
  )
    throw new Error("Use unique, non-empty CSV headers.");
  return rows.map((values, i) => {
    if (values.length !== headers.length)
      throw new Error(
        `Row ${i + 2} has ${values.length} cells; expected ${headers.length}.`,
      );
    return Object.fromEntries(headers.map((h, j) => [h, values[j]]));
  });
}
export function toCSV(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const escape = (v: unknown) => {
    let s =
      v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  return [keys, ...rows.map((r) => keys.map((k) => r[k]))]
    .map((row) => row.map(escape).join(","))
    .join("\r\n");
}
export function downloadCSV(name: string, rows: Record<string, unknown>[]) {
  const url = URL.createObjectURL(
    new Blob([toCSV(rows)], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function pacificInput(iso: string | null) {
  if (!iso) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export function pacificISO(local: string) {
  if (!local) return null;
  const wall = Date.parse(local + "Z");
  if (!Number.isFinite(wall)) throw new Error("Choose a valid deadline.");
  let guess = wall;
  for (let i = 0; i < 3; i++) {
    const interpreted = Date.parse(
      pacificInput(new Date(guess).toISOString()) + "Z",
    );
    guess += wall - interpreted;
  }
  if (pacificInput(new Date(guess).toISOString()) !== local)
    throw new Error(
      "This local time does not exist in Pacific time. Choose another time.",
    );
  return new Date(guess).toISOString();
}

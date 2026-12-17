export const CodeChecker = () => {
  const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const THEMES = ["Dark", "Light", "Holiday", "Usermade", "Fluid", "Contrast", "Comfort"];
  const SINGLES = {
    0: "Text Size: Large",
    1: "Text Size: Extra Large",
    2: "Clock Size: Large",
    3: "Clock Size: Extra Large",
    4: "Timer Size: Large",
    5: "Timer Size: Extra Large",
    6: "Hints off",
    7: "Hints: all",
    8: "Date as DD/MM/YYYY",
    9: "Confetti off",
    10: "Hide the clock during lock",
    11: "Bold Text on",
    12: "24-hour time on",
    13: "Low Contrast on",
    14: "Reduce Animation on",
    15: "Simplify: Main Page",
    16: "Simplify: Schedule",
    17: "Simplify: Settings",
    18: "Simplify: Hide Schedule",
    19: "Lock until class ends",
  };
  const GROUPS = {
    21: [15, 16, 17, 18],
    22: [12, 8],
    23: [1, 3, 5, 11, 13, 14],
    24: [1, 3, 5],
    25: [0, 2, 4],
    26: [11, 13, 14],
  };
  const QUICK = {
    A: "Sets everything back to default.",
    B: "Makes everything simple.",
    C: "Makes things big and bold.",
  };

  const [input, setInput] = useState("");

  const check = (text) => {
    const clean = text.replace(/[\s-]/g, "").toUpperCase();
    if (!clean) return null;
    if (QUICK[clean]) return { ok: true, quick: QUICK[clean] };

    const bad = () => ({ ok: false });
    const values = [];
    for (const ch of clean) {
      const v = ALPHABET.indexOf(ch);
      if (v < 0) return bad();
      values.push(v);
    }

    let body = values;
    if (values.length >= 4) {
      body = values.slice(0, -1);
      let c = 0;
      body.forEach((v, i) => {
        c = (c + v * (i + 3)) % 32;
      });
      if (c !== values[values.length - 1]) return bad();
    } else if (values.length === 3) {
      return bad();
    }

    let i = 0;
    const next = () => (i < body.length ? body[i++] : undefined);
    const items = [];
    const colors = [];

    const head = next();
    if (head === undefined || head > 14) return bad();
    if (head === 0) {
      items.push("Theme: Dark (default)");
    } else {
      const custom = head >= 8;
      const mode = custom ? head - 8 : head - 1;
      const slot = next();
      if (slot === undefined) return bad();
      let label = "Theme: " + THEMES[mode] + ", preset " + (slot + 1);
      if (mode === 5 || mode === 6) {
        const base = next();
        if (base === undefined || base > 6) return bad();
        label += " (based on " + THEMES[base] + ")";
      }
      items.push(label);
      if (custom) {
        const names = ["Background", "Card", "Text", "Accent"];
        for (let k = 0; k < 4; k++) {
          let n = 0;
          for (let j = 0; j < 5; j++) {
            const v = next();
            if (v === undefined) return bad();
            n = n * 32 + v;
          }
          if (n > 0xffffff) return bad();
          colors.push([names[k], "#" + n.toString(16).padStart(6, "0").toUpperCase()]);
        }
      }
    }

    while (i < body.length) {
      const t = next();
      if (t <= 19) {
        items.push(SINGLES[t]);
      } else if (t === 20) {
        const m = next();
        if (m === undefined || m > 23) return bad();
        items.push("Lock time: " + (m + 1) * 5 + " minutes");
      } else if (GROUPS[t]) {
        GROUPS[t].forEach((s) => items.push(SINGLES[s]));
      } else {
        return bad();
      }
    }

    if (items.length === 1 && head === 0 && colors.length === 0) {
      items.push("Everything else stays at its default");
    }
    return { ok: true, items, colors };
  };

  const result = check(input);

  return (
    <div className="not-prose my-6 rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
      <label className="block text-sm font-medium text-gray-900 dark:text-gray-100">
        Paste a code
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ABCDE-12345"
          spellCheck={false}
          autoComplete="off"
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-base tracking-wider text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        />
      </label>

      {result && !result.ok && (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400">
          This code isn't valid. Check for typos, or make a new one.
        </p>
      )}

      {result && result.ok && result.quick && (
        <p className="mt-4 text-sm text-gray-900 dark:text-gray-100">
          This is a quick code. {result.quick}
        </p>
      )}

      {result && result.ok && result.items && (
        <div className="mt-4">
          <p className="text-sm text-gray-900 dark:text-gray-100">This code is valid. It sets:</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
            {result.items.map((item, n) => (
              <li key={n}>{item}</li>
            ))}
            {result.colors.map(([name, hex]) => (
              <li key={name} className="flex items-center gap-2">
                <span
                  className="inline-block h-4 w-4 rounded border border-gray-300 dark:border-gray-700"
                  style={{ backgroundColor: hex }}
                />
                {name}: {hex}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

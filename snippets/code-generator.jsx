export const CodeGenerator = () => {
  const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const GROUPS = [
    [23, [1, 3, 5, 11, 13, 14]],
    [21, [15, 16, 17, 18]],
    [22, [12, 8]],
    [24, [1, 3, 5]],
    [25, [0, 2, 4]],
    [26, [11, 13, 14]],
  ];

  const [theme, setTheme] = useState("dark");
  const [textSize, setTextSize] = useState("normal");
  const [clockSize, setClockSize] = useState("normal");
  const [timerSize, setTimerSize] = useState("normal");
  const [checks, setChecks] = useState({});
  const [copied, setCopied] = useState(false);

  const toggle = (id) => {
    setCopied(false);
    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const makeCode = () => {
    const wanted = new Set();
    if (textSize === "large") wanted.add(0);
    if (textSize === "xlarge") wanted.add(1);
    if (clockSize === "large") wanted.add(2);
    if (clockSize === "xlarge") wanted.add(3);
    if (timerSize === "large") wanted.add(4);
    if (timerSize === "xlarge") wanted.add(5);
    Object.keys(checks).forEach((id) => {
      if (checks[id]) wanted.add(Number(id));
    });

    const body = [];
    if (theme === "light") body.push(2, 0);
    else if (theme === "fluid") body.push(5, 0);
    else body.push(0);

    const covered = new Set();
    const chosen = [];
    GROUPS.forEach(([groupId, members]) => {
      const all = members.every((m) => wanted.has(m));
      const free = members.every((m) => !covered.has(m));
      if (all && free) {
        members.forEach((m) => covered.add(m));
        chosen.push(groupId);
      }
    });

    for (let id = 0; id <= 19; id++) {
      if (wanted.has(id) && !covered.has(id)) body.push(id);
    }

    chosen.sort((a, b) => a - b).forEach((g) => body.push(g));

    if (body.length >= 3) {
      let c = 0;
      body.forEach((v, i) => {
        c = (c + v * (i + 3)) % 32;
      });
      body.push(c);
    }

    const raw = body.map((v) => ALPHABET[v]).join("");
    return raw.match(/.{1,5}/g).join("-");
  };

  const code = makeCode();

  const copy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
    }
  };

  const labelClass = "block text-sm font-medium text-gray-900 dark:text-gray-100";
  const selectClass =
    "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100";

  const SizeSelect = ({ label, value, onChange }) => (
    <label className={labelClass}>
      {label}
      <select
        className={selectClass}
        value={value}
        onChange={(e) => {
          setCopied(false);
          onChange(e.target.value);
        }}
      >
        <option value="normal">Normal</option>
        <option value="large">Large</option>
        <option value="xlarge">Extra Large</option>
      </select>
    </label>
  );

  const switches = [
    [11, "Bold Text"],
    [13, "Low Contrast"],
    [14, "Reduce Animation"],
    [12, "24-hour time"],
    [8, "Date as DD/MM/YYYY"],
    [9, "Turn confetti off"],
    [6, "Turn hints off"],
    [15, "Simplify: Main"],
    [16, "Simplify: Schedule"],
    [17, "Simplify: Settings"],
    [18, "Simplify: Hide Schedule"],
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Theme
          <select
            className={selectClass}
            value={theme}
            onChange={(e) => {
              setCopied(false);
              setTheme(e.target.value);
            }}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="fluid">Fluid</option>
          </select>
        </label>
        <SizeSelect label="Text Size" value={textSize} onChange={setTextSize} />
        <SizeSelect label="Clock Size" value={clockSize} onChange={setClockSize} />
        <SizeSelect label="Timer Size" value={timerSize} onChange={setTimerSize} />
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {switches.map(([id, label]) => (
          <label
            key={id}
            className="flex cursor-pointer items-center gap-2 text-sm text-gray-900 dark:text-gray-100"
          >
            <input type="checkbox" checked={!!checks[id]} onChange={() => toggle(id)} />
            {label}
          </label>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">Your code:</span>
        <code className="rounded-lg bg-gray-100 px-3 py-2 text-lg font-semibold tracking-wider text-gray-900 dark:bg-gray-800 dark:text-gray-100">
          {code}
        </code>
        <button
          type="button"
          onClick={copy}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
};

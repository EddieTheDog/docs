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
  const HEADERS = {
    dark: [0],
    light: [2, 0],
    fluid: [5, 0],
    contrast: [6, 0, 0],
    comfort: [7, 0, 0],
  };
  const encode = (theme, wantedList) => {
    const wanted = new Set(wantedList);
    const body = [...(HEADERS[theme] || HEADERS.dark)];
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

  // Questions. Most are follow-ups that only show up for certain earlier answers,
  // so people see different questions.
  const big = (a) => a.readWhy === "small" || a.readWhy === "all";
  const classroom = (a) => a.use === "class";
  const simpler = (a) => a.simple === "less" || a.simple === "clock" || a.classSchedule === "no";
  const QUESTIONS = [
    {
      id: "use",
      text: "Where will you use Class Tracker?",
      options: [
        ["own", "On my own device"],
        ["class", "On a classroom screen"],
      ],
    },
    {
      id: "read",
      text: "How easy is it for you to read the clock's text?",
      options: [
        ["easy", "Easy"],
        ["bit", "A little hard"],
        ["hard", "Very hard"],
      ],
    },
    {
      id: "readWhy",
      show: (a) => a.read === "bit" || a.read === "hard",
      text: "What makes it hard to read?",
      options: [
        ["small", "The text is too small"],
        ["thin", "The letters are too thin"],
        ["colors", "The colors don't stand out"],
        ["all", "All of these"],
      ],
    },
    {
      id: "far",
      show: (a) => big(a) && !classroom(a) && a.read !== "hard",
      text: "Do you look at the clock from far away?",
      options: [
        ["yes", "Yes"],
        ["no", "No, I'm close to the screen"],
      ],
    },
    {
      id: "part",
      show: (a) => a.far === "no",
      text: "What's hardest to see?",
      options: [
        ["everything", "All the text"],
        ["clock", "The clock"],
        ["timer", "The countdown"],
      ],
    },
    {
      id: "thinBigger",
      show: (a) => a.readWhy === "thin",
      text: "Would bigger text help too?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "colorWay",
      show: (a) => a.readWhy === "colors" || a.readWhy === "all",
      text: "Should the colors be stronger or softer?",
      options: [
        ["strong", "Stronger, so things stand out"],
        ["soft", "Softer, so they're easy on my eyes"],
      ],
    },
    {
      id: "bright",
      show: (a) => a.read !== undefined && !a.colorWay && a.readWhy !== "colors" && a.readWhy !== "all",
      text: "Do bright screens bother your eyes?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "softText",
      show: (a) => a.bright === "yes" || a.colorWay === "soft",
      text: "Would softer text help too?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "look",
      show: (a) => a.bright === "no",
      text: "Which look do you like?",
      options: [
        ["dark", "Dark"],
        ["light", "Light"],
        ["fluid", "Colors that change through the day"],
      ],
    },
    {
      id: "motion",
      text: "Do moving things on the screen distract you?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "confetti",
      show: (a) => a.motion === "yes",
      text: "Do you want confetti when a class ends?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "hints",
      show: (a) => a.motion === "yes" && !classroom(a),
      text: "Do the hints that pop up on buttons get in your way?",
      options: [
        ["yes", "Yes, turn them off"],
        ["no", "No, keep them"],
      ],
    },
    {
      id: "simple",
      show: (a) => a.use !== undefined && !classroom(a),
      text: "How much do you want on the screen?",
      options: [
        ["all", "Everything"],
        ["less", "Fewer buttons"],
        ["clock", "Just the clock and current class"],
      ],
    },
    {
      id: "classSchedule",
      show: (a) => classroom(a),
      text: "Should the classroom screen show today's schedule?",
      options: [
        ["yes", "Yes"],
        ["no", "No, just the clock and current class"],
      ],
    },
    {
      id: "rename",
      show: (a) => simpler(a),
      text: "Will you rename your classes?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "basicSettings",
      show: (a) => simpler(a),
      text: "Do you only need the basic settings?",
      options: [
        ["yes", "Yes, hide the extra ones"],
        ["no", "No, show them all"],
      ],
    },
    {
      id: "time",
      text: "How do you like to see the time?",
      options: [
        ["12", "12-hour, like 2:30"],
        ["24", "24-hour, like 14:30"],
      ],
    },
    {
      id: "date",
      show: (a) => a.time === "24",
      text: "How do you like to see the date?",
      options: [
        ["mdy", "Month first, like 11/01/2026"],
        ["dmy", "Day first, like 01/11/2026"],
      ],
    },
  ];

  const fromAnswers = (a) => {
    const wanted = [];
    let theme = "dark";
    const extra = a.read === "hard" || a.far === "yes" || classroom(a);
    if (big(a)) {
      if (extra) wanted.push(1, 3, 5);
      else if (a.part === "clock") wanted.push(2);
      else if (a.part === "timer") wanted.push(4);
      else wanted.push(0, 2, 4);
    }
    if (a.thinBigger === "yes") {
      if (a.read === "hard") wanted.push(1, 3, 5);
      else wanted.push(0, 2, 4);
    }
    if (a.readWhy === "thin" || a.readWhy === "all") wanted.push(11);
    if (a.colorWay === "strong") theme = "contrast";
    else if (a.colorWay === "soft" || a.bright === "yes") theme = "comfort";
    else if (a.look) theme = a.look;
    if (a.softText === "yes") wanted.push(13);
    if (a.motion === "yes") wanted.push(14);
    if (a.confetti === "no") wanted.push(9);
    if (a.hints === "yes") wanted.push(6);
    if (a.simple === "less") wanted.push(15);
    if (a.simple === "clock" || a.classSchedule === "no") wanted.push(15, 18);
    if (a.rename === "no") wanted.push(16);
    if (a.basicSettings === "yes") wanted.push(17);
    if (a.time === "24") wanted.push(12);
    if (a.date === "dmy") wanted.push(8);
    return { theme, wanted };
  };

  // Use a quick code when the answers match what it does.
  const quickCode = ({ theme, wanted }) => {
    if (theme !== "dark") return null;
    const key = [...new Set(wanted)].sort((x, y) => x - y).join(",");
    if (key === "") return "A";
    if (key === "15,16,17,18") return "B";
    if (key === "1,3,5,11") return "C";
    return null;
  };

  const [mode, setMode] = useState("questions");
  const [answers, setAnswers] = useState({});
  const [theme, setTheme] = useState("dark");
  const [textSize, setTextSize] = useState("normal");
  const [clockSize, setClockSize] = useState("normal");
  const [timerSize, setTimerSize] = useState("normal");
  const [checks, setChecks] = useState({});
  const [copied, setCopied] = useState(false);

  // Only keep answers to questions that are still shown.
  const visible = [];
  const kept = {};
  QUESTIONS.forEach((q) => {
    if (!q.show || q.show(kept)) {
      visible.push(q);
      if (answers[q.id] !== undefined) kept[q.id] = answers[q.id];
    }
  });
  const current = visible.find((q) => kept[q.id] === undefined);
  const answered = visible.filter((q) => kept[q.id] !== undefined);
  const done = !current;

  const answer = (id, value) => {
    setCopied(false);
    setAnswers({ ...kept, [id]: value });
  };

  const manualWanted = () => {
    const wanted = [];
    if (textSize === "large") wanted.push(0);
    if (textSize === "xlarge") wanted.push(1);
    if (clockSize === "large") wanted.push(2);
    if (clockSize === "xlarge") wanted.push(3);
    if (timerSize === "large") wanted.push(4);
    if (timerSize === "xlarge") wanted.push(5);
    Object.keys(checks).forEach((id) => {
      if (checks[id]) wanted.push(Number(id));
    });
    return wanted;
  };

  const result = mode === "questions" ? fromAnswers(kept) : { theme, wanted: manualWanted() };
  const quick = mode === "questions" ? quickCode(result) : null;
  const code = quick || encode(result.theme, result.wanted);

  const copy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
    }
  };

  const labelClass = "block text-sm font-medium text-gray-900 dark:text-gray-100";
  const selectClass =
    "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100";
  const buttonClass =
    "rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800";
  const tabClass = (active) =>
    "rounded-lg px-3 py-2 text-sm " +
    (active
      ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
      : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800");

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
    [15, "Simplify: Main Page"],
    [16, "Simplify: Schedule"],
    [17, "Simplify: Settings"],
    [18, "Simplify: Hide Schedule"],
  ];

  const codeBox = (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <span className="text-sm text-gray-600 dark:text-gray-400">Your code:</span>
      <code className="rounded-lg bg-gray-100 px-3 py-2 text-lg font-semibold tracking-wider text-gray-900 dark:bg-gray-800 dark:text-gray-100">
        {code}
      </code>
      <button type="button" onClick={copy} className={buttonClass}>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );

  return (
    <div className="not-prose my-6 rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
      <div className="mb-5 flex gap-2">
        <button type="button" className={tabClass(mode === "questions")} onClick={() => setMode("questions")}>
          Answer questions
        </button>
        <button type="button" className={tabClass(mode === "manual")} onClick={() => setMode("manual")}>
          Pick settings myself
        </button>
      </div>

      {mode === "questions" ? (
        <div>
          {answered.length > 0 && (
            <button
              type="button"
              className="mb-2 text-sm text-gray-600 underline dark:text-gray-400"
              onClick={() => {
                const last = answered[answered.length - 1];
                const next = { ...kept };
                delete next[last.id];
                setCopied(false);
                setAnswers(next);
              }}
            >
              Back
            </button>
          )}

          {current ? (
            <div className="mt-4">
              <p className="text-base font-medium text-gray-900 dark:text-gray-100">{current.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {current.options.map(([value, label]) => (
                  <button key={value} type="button" className={buttonClass} onClick={() => answer(current.id, value)}>
                    {label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Question {answered.length + 1} of about {visible.length}
              </p>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                {quick ? "Here's a quick code to use." : "Your code is ready."}
              </p>
              {codeBox}
              <button
                type="button"
                className="mt-4 text-sm text-gray-600 underline dark:text-gray-400"
                onClick={() => {
                  setCopied(false);
                  setAnswers({});
                }}
              >
                Start over
              </button>
            </div>
          )}
        </div>
      ) : (
        <div>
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
                <option value="contrast">Contrast</option>
                <option value="comfort">Comfort</option>
              </select>
            </label>
            <SizeSelect label="Text Size" value={textSize} onChange={setTextSize} />
            <SizeSelect label="Clock Size" value={clockSize} onChange={setClockSize} />
            <SizeSelect label="Timer Size" value={timerSize} onChange={setTimerSize} />
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {switches.map(([id, label]) => (
              <label key={id} className="flex cursor-pointer items-center gap-2 text-sm text-gray-900 dark:text-gray-100">
                <input
                  type="checkbox"
                  checked={!!checks[id]}
                  onChange={() => {
                    setCopied(false);
                    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
                  }}
                />
                {label}
              </label>
            ))}
          </div>
          {codeBox}
        </div>
      )}
    </div>
  );
};

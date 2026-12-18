export const ThemeQuiz = () => {
  // Results. Each one names a style and, when there is one, a preset to pick.
  const RESULTS = {
    redGreen: { name: "Red-Green Safe", group: "accessible", about: "Colors that stay easy to tell apart if red and green look alike to you." },
    blueYellow: { name: "Blue-Yellow Safe", group: "accessible", about: "Colors that stay easy to tell apart if blue and yellow look alike to you." },
    grayscale: { name: "Grayscale", group: "accessible", about: "No colors at all, just shades of gray." },
    highContrast: { name: "High Contrast", group: "accessible", about: "Strong black and white, so everything stands out." },
    yellowOnBlack: { name: "Yellow on Black", group: "accessible", about: "Bright yellow text on a black background." },
    blackOnYellow: { name: "Black on Yellow", group: "accessible", about: "Black text on a yellow background." },
    greenPhosphor: { name: "Green Phosphor", group: "accessible", about: "Green text on a dark background, like an old computer screen." },
    amber: { name: "Amber Terminal", group: "accessible", about: "Warm colors with less blue light, nice for dim rooms." },
    peach: { name: "Peach Paper", group: "accessible", about: "A soft tint with less glare." },
    cream: { name: "Cream Reader", group: "accessible", about: "A calm, dyslexia-friendly look." },
    midnight: { name: "Midnight", group: "dark", about: "A dark look for everyday use." },
    slate: { name: "Slate", group: "dark", about: "A dark gray look." },
    ocean: { name: "Ocean", group: "dark", about: "A dark blue look." },
    forest: { name: "Forest", group: "dark", about: "A dark green look." },
    plum: { name: "Plum", group: "dark", about: "A dark purple look." },
    sand: { name: "Sand", group: "dark", about: "A dark look with warm, sandy colors." },
    lightPink: { name: "Light Pink", group: "light", about: "A bright, soft pink look." },
    lightOrange: { name: "Light Orange", group: "light", about: "A bright, soft orange look." },
    lightGreen: { name: "Light Green", group: "light", about: "A bright green look." },
    teaGreen: { name: "Tea Green", group: "light", about: "A soft, calm green look." },
    lightBlue: { name: "Light Blue", group: "light", about: "A bright, soft blue look." },
    lightLavender: { name: "Light Lavender", group: "light", about: "A bright, soft purple look." },
    fluid: { name: "Fluid", group: "fluid", about: "Colors that shift slowly from warm to cool through the day." },
    community: { name: "Community", group: "community", about: "Themes made by other people." },
    customColors: { name: "your own colors", group: "customColors", about: "You pick the background, surface, and accent colors." },
    image: { name: "a picture", group: "image", about: "Upload a picture and Class Tracker picks colors from it." },
  };
  const HOLIDAYS = {
    christmas: "Christmas",
    hanukkah: "Hanukkah",
    kwanzaa: "Kwanzaa",
    winter: "Winter",
    newYear: "New Year's",
    halloween: "Halloween",
    thanksgiving: "Thanksgiving",
    diwali: "Diwali",
    valentines: "Valentine's",
    stPatricks: "St. Patrick's",
    easter: "Easter",
    lunarNewYear: "Lunar New Year",
    fourth: "Fourth of July",
    earth: "Earth Tones",
  };

  // Questions. Most are follow-ups that only show up for certain earlier answers,
  // so people see different questions.
  const noNeeds = (a) => a.needs === "none";
  const notHoliday = (a) => a.holiday === "no";
  const QUESTIONS = [
    {
      id: "needs",
      text: "Is anything about screens hard for you?",
      options: [
        ["none", "No, I'm good"],
        ["colors", "Some colors look alike"],
        ["standOut", "Text doesn't stand out"],
        ["bright", "Bright screens bother my eyes"],
        ["reading", "Reading is tiring"],
      ],
    },
    {
      id: "colorPair",
      show: (a) => a.needs === "colors",
      text: "Which colors look alike to you?",
      options: [
        ["redGreen", "Red and green"],
        ["blueYellow", "Blue and yellow"],
        ["grayscale", "Lots of colors"],
      ],
    },
    {
      id: "contrastLook",
      show: (a) => a.needs === "standOut" || a.far === "yes",
      text: "Which of these is easiest for you to see?",
      options: [
        ["highContrast", "Black and white"],
        ["yellowOnBlack", "Yellow text on black"],
        ["blackOnYellow", "Black text on yellow"],
        ["greenPhosphor", "Green text on black"],
      ],
    },
    {
      id: "dim",
      show: (a) => a.needs === "bright",
      text: "Do you use Class Tracker in a dim room or at night?",
      options: [
        ["yes", "Yes"],
        ["no", "No, the room is bright"],
      ],
    },
    {
      id: "use",
      show: noNeeds,
      text: "Where will you use Class Tracker?",
      options: [
        ["own", "On my own device"],
        ["class", "On a classroom screen"],
      ],
    },
    {
      id: "far",
      show: (a) => a.use === "class",
      text: "Do people need to read it from across the room?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "holiday",
      show: (a) => a.use === "own" || a.far === "no",
      text: "Do you want a holiday or seasonal look?",
      options: [
        ["yes", "Yes"],
        ["no", "No"],
      ],
    },
    {
      id: "season",
      show: (a) => a.holiday === "yes",
      text: "Which time of year?",
      options: [
        ["winter", "Winter"],
        ["fall", "Fall"],
        ["spring", "Spring"],
        ["summer", "Summer"],
        ["any", "Any time"],
      ],
    },
    {
      id: "holidayPick",
      show: (a) => a.season === "winter",
      text: "Which one do you like?",
      options: [
        ["christmas", "Christmas"],
        ["hanukkah", "Hanukkah"],
        ["kwanzaa", "Kwanzaa"],
        ["winter", "Winter"],
        ["newYear", "New Year's"],
        ["lunarNewYear", "Lunar New Year"],
      ],
    },
    {
      id: "holidayPick",
      show: (a) => a.season === "fall",
      text: "Which one do you like?",
      options: [
        ["halloween", "Halloween"],
        ["thanksgiving", "Thanksgiving"],
        ["diwali", "Diwali"],
      ],
    },
    {
      id: "holidayPick",
      show: (a) => a.season === "spring",
      text: "Which one do you like?",
      options: [
        ["valentines", "Valentine's"],
        ["stPatricks", "St. Patrick's"],
        ["easter", "Easter"],
      ],
    },
    {
      id: "make",
      show: notHoliday,
      text: "Do you want to make your own look?",
      options: [
        ["no", "No, pick one for me"],
        ["colors", "Yes, with my own colors"],
        ["image", "Yes, from a picture"],
      ],
    },
    {
      id: "base",
      show: (a) => a.make === "no",
      text: "What kind of background do you like?",
      options: [
        ["dark", "Dark"],
        ["light", "Light"],
        ["change", "One that changes through the day"],
        ["community", "Something made by other people"],
      ],
    },
    {
      id: "darkColor",
      show: (a) => a.base === "dark",
      text: "Which color do you like best?",
      options: [
        ["midnight", "Plain dark"],
        ["slate", "Gray"],
        ["ocean", "Blue"],
        ["forest", "Green"],
        ["plum", "Purple"],
        ["sand", "Warm and sandy"],
      ],
    },
    {
      id: "lightColor",
      show: (a) => a.base === "light",
      text: "Which color do you like best?",
      options: [
        ["lightPink", "Pink"],
        ["lightOrange", "Orange"],
        ["green", "Green"],
        ["lightBlue", "Blue"],
        ["lightLavender", "Purple"],
      ],
    },
    {
      id: "greenShade",
      show: (a) => a.lightColor === "green",
      text: "Bright green or soft green?",
      options: [
        ["lightGreen", "Bright"],
        ["teaGreen", "Soft"],
      ],
    },
  ];

  const resultFor = (a) => {
    if (a.colorPair) return RESULTS[a.colorPair];
    if (a.contrastLook) return RESULTS[a.contrastLook];
    if (a.dim) return RESULTS[a.dim === "yes" ? "amber" : "peach"];
    if (a.needs === "reading") return RESULTS.cream;
    if (a.season === "summer") return { name: HOLIDAYS.fourth, group: "holiday" };
    if (a.season === "any") return { name: HOLIDAYS.earth, group: "holiday" };
    if (a.holidayPick) return { name: HOLIDAYS[a.holidayPick], group: "holiday", scenes: a.holidayPick === "christmas" || a.holidayPick === "winter" };
    if (a.make === "colors") return RESULTS.customColors;
    if (a.make === "image") return RESULTS.image;
    if (a.base === "change") return RESULTS.fluid;
    if (a.base === "community") return RESULTS.community;
    if (a.darkColor) return RESULTS[a.darkColor];
    if (a.greenShade) return RESULTS[a.greenShade];
    if (a.lightColor) return RESULTS[a.lightColor];
    return RESULTS.midnight;
  };

  const stepsFor = (r) => {
    switch (r.group) {
      case "accessible":
        return [
          "Under Appearance, select Contrast or Comfort in the Accessible group.",
          `Open Color Presets and select ${r.name}. If you don't see it, try the other accessible style.`,
        ];
      case "dark":
      case "light":
        return [
          `Under Appearance, select ${r.group === "dark" ? "Dark" : "Light"} in the Basic group.`,
          `Open Color Presets and select ${r.name}.`,
        ];
      case "holiday":
        return ["Under Appearance, select Holiday in the Themed group.", `Open Color Presets and select ${r.name}.`];
      case "fluid":
        return ["Under Appearance, select Fluid in the Themed group. There's nothing else to pick."];
      case "community":
        return ["Under Appearance, select Community in the Themed group.", "Open Color Presets and pick one you like."];
      case "customColors":
        return ["Under Appearance, select Colors in the Custom group.", "Choose a Background, a Surface, and an Accent."];
      case "image":
        return ["Under Appearance, select Image in the Custom group.", "Press Upload and choose a picture."];
      default:
        return [];
    }
  };

  const [answers, setAnswers] = useState({});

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
  const result = current ? null : resultFor(kept);

  const buttonClass =
    "rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800";
  const linkButtonClass = "text-sm text-gray-600 underline dark:text-gray-400";

  return (
    <div className="not-prose my-6 rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
      {answered.length > 0 && (
        <button
          type="button"
          className={"mb-2 " + linkButtonClass}
          onClick={() => {
            const last = answered[answered.length - 1];
            const next = { ...kept };
            delete next[last.id];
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
              <button
                key={value}
                type="button"
                className={buttonClass}
                onClick={() => setAnswers({ ...kept, [current.id]: value })}
              >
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
          <p className="text-sm text-gray-600 dark:text-gray-400">Your theme:</p>
          <p className="mt-1 text-xl font-semibold text-gray-900 dark:text-gray-100">
            {result.group === "customColors" || result.group === "image"
              ? `Make your own with ${result.name}`
              : result.name}
          </p>
          {result.about && <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{result.about}</p>}
          <p className="mt-4 text-sm font-medium text-gray-900 dark:text-gray-100">How to use it</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-gray-700 dark:text-gray-300">
            <li>Open Settings (the gear button), then the Colors tab.</li>
            {stepsFor(result).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {result.scenes && (
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              This theme also adds a Holiday tab in Settings with scenes and snow.
            </p>
          )}
          <button type="button" className={"mt-4 " + linkButtonClass} onClick={() => setAnswers({})}>
            Start over
          </button>
        </div>
      )}
    </div>
  );
};

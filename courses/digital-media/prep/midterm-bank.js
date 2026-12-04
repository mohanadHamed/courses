// The bank of the midterm practice exam (midterm-prep.qmd), Units 1–6.
// It follows the paper exam: Part A 11 multiple choice with three options
// (3, 3, 2, 2, 1 by unit), Part B a story in order (4 marks), Part C five
// short questions (15 marks): a story map, INT. or EXT., shot sizes, an
// animatic and a gameplay panel. Every question gives the meaning of its
// words, like the exam. The questions are like the exam's, never the same:
// other stories, other pictures, other numbers. The exam stays private.
// The engine is shared/sims/paper-prep.js.
(() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const any = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const q = (u, text, o, why) => ({ u, q: text, o, why });

  // ------------------------------------------------------------ Part A
  const A = [
    // Unit 1 · digital media and creative production
    q(1, "Which one is <b>not</b> digital media in a game?", ["The charger of the phone", "The sound of a coin", "The picture of the hero"], "Digital media are the text, pictures, sound, video and animation of the game. A charger is a thing, not media."),
    q(1, "The <b>sound effects</b> and the <b>music</b> of a game are …", ["digital media (audio)", "hardware", "the rules of the game"], "Audio is one kind of digital media."),
    q(1, "A coin makes a <b>happy sound</b> when the player takes it. Which job does the sound do?", ["Feedback: it tells the player the action worked", "Identity: the logo of the game", "Mood: it makes the player afraid"], "Media that answer an action do the job of feedback."),
    q(1, "<b>Dark music and fog</b> make the player feel afraid. Which job do these media do?", ["Mood", "Guidance", "Feedback"], "Media that set a feeling do the job of mood."),
    q(1, "A <b>yellow arrow</b> on the road shows the player where to drive. Which job does it do?", ["Guidance", "Mood", "Identity"], "Media that show the way do the job of guidance."),
    q(1, "Every screen of a game uses the <b>same logo, colours and font</b>. Which job is this?", ["Identity", "Feedback", "Story"], "The same look everywhere gives the game its identity."),
    q(1, "Pictures on the wall show <b>what happened to the village</b>. Which job do they do?", ["Story", "Feedback", "Guidance"], "Media that tell what happened do the job of story."),
    q(1, "The <b>elemental tetrad</b> has four parts. Which one is <b>not</b> one of them?", ["The price", "Mechanics", "Aesthetics"], "The tetrad: mechanics, story, aesthetics and technology."),
    q(1, "The <b>rules</b> of a game (run, jump, score) are its …", ["mechanics", "aesthetics", "story"], "Mechanics are the rules and the actions of the game."),
    q(1, "<b>How a game looks and sounds</b> is its …", ["aesthetics", "mechanics", "technology"], "Aesthetics are the look and the sound."),
    q(1, "The team <b>records the sounds and draws the art</b> of the game. Which stage is this?", ["Production (making the assets)", "Pre-production (planning)", "Testing"], "Production makes the media assets."),
    q(1, "After building, the team <b>fixes the colours and the sound</b> of the trailer. Which stage is this?", ["Post-production (finishing)", "Pre-production (planning)", "Production (making)"], "Post-production finishes and polishes what was made."),
    q(1, "The team <b>writes the plan and the ideas</b> before anything is built. Which stage is this?", ["Pre-production", "Post-production", "Testing"], "Planning before building is pre-production."),
    q(1, "Players <b>try the game to find problems</b> before it goes to the store. Which stage is this?", ["Testing", "Pre-production", "Writing"], "Testing comes after production: players find the problems."),
    // Unit 2 · story fundamentals
    q(2, "The <b>antagonist</b> of a story is …", ["the one who works against the hero", "the main character", "the place of the story"], "The antagonist stands against the protagonist."),
    q(2, "<b>\"Nour wants to win the race.\"</b> Who is the <b>protagonist</b>?", ["Nour", "The race", "The road"], "The protagonist is the main character: Nour."),
    q(2, "<b>\"A city under the sea, in the year 3000.\"</b> What is this?", ["The setting (where and when)", "The conflict", "The climax"], "The setting is the place and the time of the story."),
    q(2, "<b>\"A girl wants to save her cat, but the river is too deep.\"</b> The conflict is what stands in the way. What is the conflict?", ["The deep river", "The girl", "The cat"], "X wants Y, but Z: Z, the deep river, stands in the way."),
    q(2, "<b>\"If the knight loses, the village burns.\"</b> The <b>stakes</b> are what can be lost. What are the stakes?", ["The village", "The knight's horse", "The music"], "The stakes are what is lost if the hero fails: the village."),
    q(2, "<b>\"Sami wants to find his lost dog.\"</b> What is Sami's <b>goal</b>?", ["To find his dog", "To lose his dog", "To build a house"], "The goal is what the protagonist wants."),
    q(2, "The <b>inciting incident</b> is …", ["the event that starts the problem", "the happy end", "the name of the hero"], "The inciting incident starts the story's problem."),
    q(2, "The <b>climax</b> of a story is …", ["the biggest moment, near the end", "the first scene", "the title"], "The climax is the biggest, most tense moment."),
    q(2, "The <b>resolution</b> of a story is …", ["the end, after the climax", "the start of the problem", "the main character"], "The resolution shows the end, after the climax."),
    q(2, "The <b>three acts</b> of a story are …", ["the beginning, the middle and the end", "the sound, the music and the voice", "three levels of a game"], "Act 1 sets up, act 2 is the struggle, act 3 is the climax and the end."),
    q(2, "The <b>setting</b> of a story is …", ["the place, the time and the rules of its world", "the bad character", "the last line of dialogue"], "The setting is where and when the story happens, and its rules."),
    // Unit 3 · narrative in games
    q(3, "The player chooses to <b>help the thief or not</b>, and the ending changes. This narrative is …", ["branching", "linear", "a game with no story"], "Choices that change the story make a branching narrative."),
    q(3, "<b>Player agency</b> means …", ["the player's choices change what happens", "the player only watches", "the game has no sound"], "Agency: the player's choices matter."),
    q(3, "In <b>branch and bottleneck</b>, the paths of the story …", ["split, then meet again at key scenes", "never split", "never end"], "Branch and bottleneck joins the paths again at key scenes."),
    q(3, "Why do writers use <b>branch and bottleneck</b>?", ["A full tree of choices grows too fast", "It removes the story", "It makes the game linear"], "Every choice doubles the scenes of a full tree; joining the paths keeps the work small."),
    q(3, "<b>Old photos</b> on a wall and a <b>broken toy</b> tell the player what happened. This is …", ["environmental storytelling", "a cutscene", "dialogue"], "Places and objects that tell the story are environmental storytelling."),
    q(3, "In a <b>linear</b> game, every player gets …", ["the same events and the same ending", "a different ending", "no ending"], "Linear: one road, the same for everyone."),
    q(3, "A story has 2 choices, and after each one 2 more choices, with no paths meeting. How many <b>endings</b>?", ["4", "2", "3"], "2 × 2 = 4 endings in a full tree."),
    q(3, "Small <b>footprints in the snow</b> lead to a cave. The player follows them. What tells the story?", ["The place and its objects", "A long dialogue", "The music only"], "The world itself tells the story: environmental storytelling."),
    // Unit 4 · screenwriting
    q(4, "In a scene heading, <b>EXT.</b> means …", ["outside", "inside", "the end"], "EXT. (exterior) is outside; INT. (interior) is inside."),
    q(4, "Which line is a <b>scene heading</b>?", ["INT. KITCHEN – NIGHT", "SARA: Where are you?", "(quietly)"], "A scene heading gives inside or outside, the place and the time."),
    q(4, "An <b>action line</b> shows …", ["only what we can see or hear", "what the hero thinks in secret", "the price of the game"], "Action lines show only what the camera sees and the mic hears."),
    q(4, "A <b>parenthetical</b> (words in brackets under a name) tells …", ["how the line is said", "where the scene is", "when the game ends"], "(quietly), (angry): it tells how to say the line."),
    q(4, "A <b>bark</b> is …", ["a short line a character says during play, on a trigger", "a long cutscene", "the title of the game"], "Barks play during play, each on its trigger."),
    q(4, "A guard sees the player and shouts <b>\"There! Stop!\"</b>. What is this line?", ["A bark", "A scene heading", "A transition"], "A short line on a trigger during play is a bark."),
    q(4, "A <b>scene</b> is …", ["one place and one time", "the whole game", "one word"], "A new place or a new time starts a new scene."),
    q(4, "Good <b>game dialogue</b> is …", ["short, and each line does a job", "very long", "the same for every character"], "Short lines that do a job and show the character."),
    q(4, "Which one is a <b>cutscene</b>?", ["A short film before level 2; the player only watches", "The player jumps over a wall", "The player buys a sword"], "In a cutscene the player watches and does not play."),
    q(4, "In a screenplay, the <b>name of the character</b> is written …", ["above the line of dialogue, in capitals", "in the scene heading", "at the end of the page"], "The name stands above what the character says."),
    // Unit 5 · storyboarding
    q(5, "One drawing of a storyboard is a …", ["panel", "level", "script"], "A storyboard is a series of panels, one for each shot."),
    q(5, "A <b>wide shot</b> shows …", ["the whole place: where we are", "only the eyes", "only the hands"], "A wide shot shows where; a close-up shows how it feels."),
    q(5, "A <b>close-up</b> shows …", ["a face, to show the feeling", "the whole city", "the map of the level"], "A close-up shows how the character feels."),
    q(5, "A <b>medium shot</b> shows …", ["a person from the waist up: what happens", "the whole mountain", "only one eye"], "A medium shot shows what happens."),
    q(5, "The <b>rule of thirds</b>: where do you put the hero?", ["On a thirds line, not in the middle", "Always in the corner", "Outside the panel"], "Place the subject on a thirds line."),
    q(5, "<b>Lead room</b> is …", ["space in front of the character, where it looks or moves", "the room of the leader", "the last panel"], "Leave room in front of a moving or looking character."),
    q(5, "When do you draw a <b>new panel</b>?", ["At a new beat: a new place, action, speaker or feeling", "Never", "Only at the end"], "A new beat gets a new panel."),
    q(5, "A car drives to the <b>right</b> in panel 1. In panel 2, it should …", ["still drive to the right", "drive to the left", "fly up"], "Keep the screen direction from panel to panel."),
    q(5, "What is written <b>under a panel</b>?", ["A caption: what happens and the sound", "The price of the game", "The name of the phone"], "A caption tells what happens in the panel."),
  ];

  // ------------------------------------------------------------ Part B
  const STAGES = ["<b>The normal world</b> · life before the problem", "<b>The inciting incident</b> · the problem starts", "<b>A big obstacle</b> · it gets hard", "<b>The climax</b> · the biggest moment", "<b>The resolution</b> · the end"];
  const STORIES = [
    ["Maya and the Kite", ["Maya flies her red kite in the park every day.", "A strong wind takes the kite to the top of a tall tree.", "Maya climbs, but a branch breaks under her foot.", "Maya reaches the top and pulls the kite free.", "Maya flies her kite again with her friends."]],
    ["Omar the Baker", ["Omar bakes bread for his small town every morning.", "His oven breaks the day before a big wedding.", "No shop in the town sells the broken part.", "Omar bakes all the bread in his neighbour's oven, just in time.", "The wedding has bread, and the town thanks Omar."]],
    ["The Little Robot", ["A small robot cleans the streets of a quiet city.", "A storm cuts the power of the whole city.", "The robot's battery is almost empty.", "The robot fixes the power station with its last energy.", "The lights come back, and the people charge the robot."]],
    ["Lina and the Dragon", ["Lina lives on a farm near the mountains.", "A dragon takes the sheep of the farm.", "Snow closes the road to the mountain.", "Lina faces the dragon at the top of the mountain.", "The dragon gives back the sheep, and Lina goes home."]],
    ["Yusuf the Goalkeeper", ["Yusuf trains with his school team every day.", "The coach is ill before the final match.", "Yusuf leads the team, but they lose the first half.", "Yusuf stops the last penalty of the match.", "The team wins the cup and visits the coach."]],
    ["The Space Cat", ["A cat lives on a space station and sleeps all day.", "An alarm rings: a rock hits the station.", "The doors close, and the cat is alone in the dark.", "The cat presses the big button that fixes the air.", "The crew comes back, and the cat gets a big dinner."]],
    ["Hana's Garden", ["Hana grows flowers in her grandmother's garden.", "Insects start to eat the flowers.", "The spray from the shop does not work.", "Hana brings ladybirds, and they eat all the insects.", "The garden is full of flowers again."]],
    ["The Night Train", ["Karim drives the night train between two cities.", "A rock falls on the track ahead.", "The radio is broken, so Karim cannot call for help.", "Karim stops the train just before the rock.", "The passengers arrive safely in the morning."]],
  ];
  const Bq = () => {
    const [title, ev] = any(STORIES);
    const L = ["A", "B", "C", "D", "E"];
    const mix = shuffle([0, 1, 2, 3, 4]); // card i shows the event mix[i]
    const cardOf = (stage) => mix.indexOf(stage);
    const table = `<div class="pp-facts-box"><table><thead><tr><th>Card</th><th>What happens</th></tr></thead><tbody>${mix.map((e, i) => `<tr><td><b>${L[i]}</b></td><td>${ev[e]}</td></tr>`).join("")}</tbody></table></div>`;
    return {
      u: 2,
      lead: `The cards of the story <b>${title}</b> are mixed. Choose the card of each stage. Stage 1 is done for you.${table}`,
      items: [{ kind: "rows", choices: L, rows: STAGES.map((t, s) => ({ t: `Stage ${s + 1}: ${t}`, a: cardOf(s), given: s === 0 })), each: 1 }],
      steps: STAGES.map((t, s) => `Stage ${s + 1}: <b>${L[cardOf(s)]}</b> (${ev[s]})`).join("<br>"),
    };
  };

  // ------------------------------------------------------------ Part C
  // C1 · a story map with choices (branch and bottleneck)
  const MAPS = [
    [["1"], ["2a", "2b"], ["3"], ["4a", "4b", "4c"]],
    [["1"], ["2a", "2b", "2c"], ["3"], ["4a", "4b"]],
    [["1"], ["2"], ["3a", "3b"], ["4"], ["5a", "5b"]],
    [["1"], ["2a", "2b"], ["3"], ["4"], ["5a", "5b", "5c"]],
    [["1"], ["2a", "2b", "2c"], ["3"], ["4a", "4b", "4c"]],
    [["1"], ["2"], ["3a", "3b", "3c"], ["4"], ["5a", "5b"]],
  ];
  function mapSVG(cols) {
    const W = 120 + cols.length * 120, H = 250, bw = 92, bh = 38;
    const pos = cols.map((c, i) => c.map((_, j) => [60 + i * 120, H / 2 + (j - (c.length - 1) / 2) * 70]));
    let g = "";
    for (let i = 0; i + 1 < cols.length; i++) pos[i].forEach(([x1, y1]) => pos[i + 1].forEach(([x2, y2]) => {
      g += `<line x1="${x1 + bw / 2}" y1="${y1}" x2="${x2 - bw / 2 - 6}" y2="${y2}" stroke="#495057" stroke-width="2" marker-end="url(#ah)"/>`;
    }));
    cols.forEach((c, i) => c.forEach((n, j) => {
      const [x, y] = pos[i][j];
      g += `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="8" fill="#f8f0fc" stroke="#9C36B5" stroke-width="2.5"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" text-anchor="middle" fill="#3b0a45">Scene ${n}</text>`;
      if (i === cols.length - 1) g += `<text x="${x + bw / 2 + 6}" y="${y + 5}" font-size="13" font-style="italic" fill="#9C36B5">ending</text>`;
    }));
    return `<svg class="pp-fig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="A story map"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#495057"/></marker></defs>${g}</svg>`;
  }
  const C1 = () => {
    const cols = any(MAPS);
    const ends = cols[cols.length - 1].length, all = cols.reduce((s, c) => s + c.length, 0);
    const meetI = cols.findIndex((c, i) => i > 0 && c.length === 1 && cols[i - 1].length > 1);
    const meet = "Scene " + cols[meetI][0];
    const others = shuffle(["Scene " + cols[0][0], "Scene " + cols[meetI - 1][0], "Scene " + cols[cols.length - 1][0]]).filter((x) => x !== meet).slice(0, 2);
    return {
      u: 3,
      lead: "This map shows the scenes of a story with choices. Look at the boxes.",
      fig: mapSVG(cols),
      items: [
        { kind: "num", text: "<b>a)</b> How many <b>endings</b> are there?", answer: ends, marks: 1 },
        { kind: "pick", text: "<b>b)</b> The roads <b>meet again</b> at one scene. Which scene?", options: [meet, ...others], marks: 1 },
        { kind: "num", text: "<b>c)</b> How many <b>scenes</b> are there in all?", answer: all, marks: 1 },
      ],
      steps: `a) The boxes with the word "ending": <b>${ends}</b>.<br>b) The roads split, then meet at <b>${meet}</b> (branch and bottleneck).<br>c) All the boxes: <b>${all}</b> scenes.`,
    };
  };
  // C2 · INT. or EXT.
  const PLACES = [
    ["Lina runs on the <b>beach</b> at sunset.", 1], ["Omar waits in the <b>kitchen</b> of his house.", 0], ["The hero climbs a <b>mountain</b> in the snow.", 1],
    ["A girl reads in the school <b>library</b>.", 0], ["The team meets in an <b>office</b> on the third floor.", 0], ["A boy plays football in the <b>park</b>.", 1],
    ["The king sits in the <b>hall</b> of his castle.", 0], ["A cat sleeps on the <b>roof</b> of a house, under the stars.", 1], ["A doctor works in a <b>hospital room</b>.", 0],
    ["Soldiers march across the <b>desert</b>.", 1], ["Sam cooks in a small <b>restaurant</b>.", 0], ["A pilot walks on the <b>runway</b> of the airport.", 1],
    ["Two friends sit in the <b>cinema</b>.", 0], ["A farmer works in his <b>field</b> in the rain.", 1], ["A girl buys bread <b>inside a bakery</b>.", 0], ["A bus stops at a <b>street corner</b>.", 1],
  ];
  const C2 = () => {
    let rows; do { rows = shuffle(PLACES).slice(0, 3); } while (new Set(rows.map((r) => r[1])).size < 2);
    return {
      u: 4,
      lead: "A screenplay starts each scene with <b>INT.</b> (inside) or <b>EXT.</b> (outside). Choose INT. or EXT. for each scene.",
      items: [{ kind: "rows", choices: ["INT.", "EXT."], rows: rows.map(([t, a], i) => ({ t: `Scene ${i + 1}: ${t}`, a })), each: 1 }],
      steps: rows.map(([t, a], i) => `Scene ${i + 1}: <b>${a ? "EXT." : "INT."}</b>`).join(" · "),
      why: "Outside (a beach, a street, a field) is EXT.; inside (a room, a shop, a hall) is INT.",
    };
  };
  // C3 · shot sizes
  function shotSVG(kind, t, x0) {
    const w = 200, h = 140, cx = x0 + w / 2;
    let g = `<rect x="${x0}" y="0" width="${w}" height="${h}" fill="${t.sky}"/>`;
    const face = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc9a9" stroke="#5c3317" stroke-width="2"/><path d="M${x - r} ${y - r * 0.2} Q ${x} ${y - r * 1.35} ${x + r} ${y - r * 0.2}" fill="${t.hair}"/><circle cx="${x - r * 0.35}" cy="${y + r * 0.05}" r="${Math.max(1.6, r * 0.09)}" fill="#222"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.05}" r="${Math.max(1.6, r * 0.09)}" fill="#222"/><path d="M${x - r * 0.3} ${y + r * 0.45} Q ${x} ${y + r * 0.65} ${x + r * 0.3} ${y + r * 0.45}" fill="none" stroke="#5c3317" stroke-width="${Math.max(1.2, r * 0.07)}"/>`;
    if (kind === 0) { // wide: the whole place, a small person
      g += `<rect x="${x0}" y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="${t.ground}"/>`;
      g += `<rect x="${x0 + 18}" y="${h * 0.38}" width="42" height="40" fill="#ffe8cc" stroke="#5c3317" stroke-width="1.5"/><path d="M${x0 + 12} ${h * 0.4} L${x0 + 39} ${h * 0.2} L${x0 + 66} ${h * 0.4} Z" fill="#e8590c"/>`;
      g += `<rect x="${x0 + 150}" y="${h * 0.42}" width="8" height="30" fill="#8d5524"/><circle cx="${x0 + 154}" cy="${h * 0.36}" r="18" fill="#40c057"/>`;
      g += `<rect x="${cx - 4}" y="${h * 0.62}" width="8" height="16" fill="${t.shirt}"/>` + face(cx, h * 0.57, 5);
    } else if (kind === 1) { // medium: from the waist up
      g += `<rect x="${x0}" y="${h * 0.75}" width="${w}" height="${h * 0.25}" fill="${t.ground}"/>`;
      g += `<path d="M${cx - 42} ${h} L${cx - 36} ${h * 0.58} Q ${cx} ${h * 0.48} ${cx + 36} ${h * 0.58} L${cx + 42} ${h} Z" fill="${t.shirt}" stroke="#333" stroke-width="2"/>` + face(cx, h * 0.33, 22);
    } else { // close-up: the face
      g += `<path d="M${cx - 50} ${h} L${cx - 44} ${h * 0.92} L${cx + 44} ${h * 0.92} L${cx + 50} ${h} Z" fill="${t.shirt}"/>` + face(cx, h * 0.5, 64);
    }
    return `<clipPath id="pp-cp${x0}"><rect x="${x0}" y="0" width="${w}" height="${h}"/></clipPath><g clip-path="url(#pp-cp${x0})">${g}</g><rect x="${x0}" y="0" width="${w}" height="${h}" fill="none" stroke="#333" stroke-width="3"/>`;
  }
  const THEMES = [
    { sky: "#d0ebff", ground: "#8ce99a", shirt: "#9C36B5", hair: "#5c3317" },
    { sky: "#fff3bf", ground: "#ffd8a8", shirt: "#1971c2", hair: "#212529" },
    { sky: "#e6fcf5", ground: "#b2f2bb", shirt: "#e03131", hair: "#862e9c" },
    { sky: "#f3f0ff", ground: "#ced4da", shirt: "#2b8a3e", hair: "#495057" },
  ];
  const SHOTS = ["wide shot", "medium shot", "close-up"];
  const C3 = () => {
    let order; do { order = shuffle([0, 1, 2]); } while (order.join() === "0,1,2");
    const t = any(THEMES);
    const svg = `<svg class="pp-fig" viewBox="0 0 640 170" width="640" role="img" aria-label="Three panels of a storyboard">${order.map((k, i) => shotSVG(k, t, i * 220)).join("")}${order.map((_, i) => `<text x="${i * 220 + 100}" y="162" font-size="15" font-weight="700" text-anchor="middle">Panel ${i + 1}</text>`).join("")}</svg>`;
    return {
      u: 5,
      lead: "Look at the three panels of a storyboard. Choose the <b>shot size</b> of each panel: <b>wide shot</b> (the whole place), <b>medium shot</b> (a person from the waist up), <b>close-up</b> (the face).",
      fig: svg,
      items: [{ kind: "rows", choices: SHOTS, rows: order.map((k, i) => ({ t: `Panel ${i + 1}`, a: k })), each: 1 }],
      steps: order.map((k, i) => `Panel ${i + 1}: <b>${SHOTS[k]}</b>`).join(" · "),
    };
  };
  // C4 · an animatic
  const C4 = () => {
    const n = R(5, 7);
    let times; do { times = Array.from({ length: n }, () => R(1, 5)); } while (times.join() === "2,3,3,2,4,1");
    const kind = any(["read", "read", "slow"]);
    let p;
    if (kind === "read") { p = R(2, n); times[p - 1] = 1; } else { p = R(2, n); times[p - 1] = R(10, 12); }
    const sum = times.reduce((a, b) => a + b, 0);
    const b = kind === "read"
      ? { text: `Panel ${p} shows a long sign with words, for only <b>1 second</b>. What is the problem?`, options: ["It is too short to read the words", "The colours are too bright", "The sound is too quiet"], why: "Text needs time: the pacing is too fast for this panel." }
      : { text: `Panel ${p} lasts <b>${times[p - 1]} seconds</b>, and nothing moves in it. What is the problem?`, options: ["It is too slow: the player gets bored", "It is too short to read", "The panel is too small"], why: "A long panel with no action makes the pacing too slow." };
    return {
      u: 6,
      lead: `An <b>animatic</b> plays the panels of a storyboard, each for some seconds. ${n} panels have <b>${times.slice(0, -1).join(", ")}</b> and <b>${times[n - 1]}</b> seconds.`,
      items: [
        { kind: "num", text: "<b>a)</b> How long is the whole animatic?", answer: sum, unit: "seconds", marks: 2 },
        { kind: "pick", text: `<b>b)</b> ${b.text}`, options: b.options, marks: 1 },
      ],
      steps: `a) ${times.join(" + ")} = <b>${sum} seconds</b>.<br>b) <b>${b.options[0]}</b>. ${b.why}`,
    };
  };
  // C5 · a gameplay panel: the HUD, the player input and the fail state
  const callout = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#e8590c" stroke-width="2.5"/><circle cx="${tx}" cy="${ty}" r="13" fill="#e8590c"/><text x="${tx}" y="${ty + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;
  const finger = (x, y) => `<rect x="${x - 9}" y="${y}" width="18" height="38" rx="9" fill="#ffc9a9" stroke="#5c3317" stroke-width="2"/>`;
  const GAMES = [
    { name: "a runner game", draw: (nb) => `
      <rect x="20" y="20" width="600" height="290" rx="14" fill="#fff4e6" stroke="#333" stroke-width="3"/>
      <rect x="23" y="230" width="594" height="77" fill="#ced4da"/>
      <rect x="60" y="120" width="70" height="110" fill="#ffd8a8" stroke="#868e96"/><rect x="420" y="100" width="90" height="130" fill="#ffd8a8" stroke="#868e96"/>
      <rect x="40" y="36" width="140" height="32" rx="8" fill="#fff" stroke="#868e96"/><circle cx="60" cy="52" r="9" fill="#fab005" stroke="#e67700" stroke-width="2"/><text x="118" y="58" font-size="16" font-weight="700" text-anchor="middle">Coins: 12</text>
      <rect x="215" y="180" width="18" height="40" rx="4" fill="#9C36B5"/><circle cx="224" cy="168" r="12" fill="#ffc9a9" stroke="#5c3317" stroke-width="2"/>
      <rect x="330" y="200" width="44" height="30" fill="#a0522d" stroke="#5c3317" stroke-width="2"/><text x="352" y="188" font-size="15" font-weight="700" fill="#e03131" text-anchor="middle">Ouch! −1 life</text>
      ${finger(540, 225)}<path d="M540 215 L540 175 M530 186 L540 172 L550 186" fill="none" stroke="#4dabf7" stroke-width="3"/><text x="540" y="168" font-size="12" fill="#1971c2" text-anchor="middle">swipe up</text>
      ${callout(180, 52, 230, 52, nb[0])}${callout(540, 200, 590, 140, nb[1])}${callout(352, 200, 300, 120, nb[2])}`,
      rows: ["The coins in the top corner", "The finger swipes up to jump", "The runner hits a box: \"Ouch! −1 life\""] },
    { name: "a space game", draw: (nb) => `
      <rect x="20" y="20" width="600" height="290" rx="14" fill="#1b1f3b" stroke="#333" stroke-width="3"/>
      ${[[80, 120], [200, 260], [300, 90], [470, 250], [560, 130], [150, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join("")}
      <rect x="40" y="36" width="170" height="30" rx="8" fill="#fff" stroke="#868e96"/><text x="58" y="57" font-size="14" font-weight="700">Shield</text><rect x="112" y="44" width="86" height="14" rx="4" fill="#e9ecef" stroke="#868e96"/><rect x="112" y="44" width="52" height="14" rx="4" fill="#40c057"/>
      <path d="M300 220 L330 160 L360 220 Z" fill="#74c0fc" stroke="#fff" stroke-width="2"/>
      <circle cx="420" cy="140" r="22" fill="#868e96" stroke="#495057" stroke-width="2"/><text x="420" y="110" font-size="15" font-weight="700" fill="#ff8787" text-anchor="middle">Hit! −1 shield</text>
      ${finger(330, 250)}<path d="M355 294 L425 294 M365 286 L353 294 L365 302 M415 286 L427 294 L415 302" fill="none" stroke="#ffd43b" stroke-width="3"/><text x="390" y="282" font-size="12" fill="#ffd43b" text-anchor="middle">drag</text>
      ${callout(210, 51, 260, 51, nb[0])}${callout(339, 262, 470, 250, nb[1])}${callout(420, 160, 500, 200, nb[2])}`,
      rows: ["The shield bar in the top corner", "The finger drags left and right", "A rock hits the ship: \"Hit! −1 shield\""] },
    { name: "a garden game", draw: (nb) => `
      <rect x="20" y="20" width="600" height="290" rx="14" fill="#ebfbee" stroke="#333" stroke-width="3"/>
      <rect x="23" y="240" width="594" height="67" fill="#8ce99a"/>
      ${[[90, 230], [180, 225], [470, 232]].map(([x, y]) => `<rect x="${x - 2}" y="${y}" width="4" height="${250 - y + 10}" fill="#2b8a3e"/><circle cx="${x}" cy="${y - 6}" r="11" fill="#f783ac"/><circle cx="${x}" cy="${y - 6}" r="4" fill="#fab005"/>`).join("")}
      <rect x="440" y="36" width="160" height="32" rx="8" fill="#fff" stroke="#868e96"/><text x="520" y="58" font-size="16" font-weight="700" text-anchor="middle">Honey: 6 · 0:40</text>
      <ellipse cx="260" cy="150" rx="20" ry="14" fill="#fab005" stroke="#5c3317" stroke-width="2"/><ellipse cx="256" cy="134" rx="10" ry="7" fill="#e7f5ff" stroke="#868e96"/>
      <circle cx="360" cy="140" r="34" fill="none" stroke="#adb5bd" stroke-width="2"/><circle cx="360" cy="140" r="20" fill="none" stroke="#adb5bd" stroke-width="2"/><text x="360" y="95" font-size="15" font-weight="700" fill="#e03131" text-anchor="middle">Stuck! −5 seconds</text>
      ${finger(120, 120)}<circle cx="120" cy="114" r="16" fill="none" stroke="#4dabf7" stroke-width="2" stroke-dasharray="4 3"/><text x="120" y="92" font-size="12" fill="#1971c2" text-anchor="middle">tap</text>
      ${callout(440, 52, 390, 52, nb[0])}${callout(129, 135, 70, 180, nb[1])}${callout(380, 170, 440, 200, nb[2])}`,
      rows: ["The honey and the time in the top corner", "The finger taps the screen to fly", "The bee flies into a web: \"Stuck! −5 seconds\""] },
  ];
  const PARTS = ["HUD", "player input", "fail state"];
  const C5 = () => {
    const g = any(GAMES), nums = shuffle([1, 2, 3]); // the part k has the number nums[k]
    const byNum = [0, 1, 2].sort((a, b) => nums[a] - nums[b]);
    return {
      u: 6,
      lead: `This is a <b>gameplay panel</b> of ${g.name}. Choose the name of each numbered part: <b>HUD</b> (lives, score or time on the screen), <b>player input</b> (what the player does), <b>fail state</b> (what the game shows when the player fails).`,
      fig: `<svg class="pp-fig" viewBox="0 0 640 330" width="560" role="img" aria-label="A gameplay panel with three numbered parts">${g.draw(nums)}</svg>`,
      items: [{ kind: "rows", choices: PARTS, rows: byNum.map((k) => ({ t: `<b>${nums[k]}</b> · ${g.rows[k]}`, a: k })), each: 1 }],
      steps: byNum.map((k) => `${nums[k]}: <b>${PARTS[k]}</b>`).join(" · "),
    };
  };

  window.PREP_BANK = {
    key: "dm-midterm-prep-v1",
    total: 30,
    minutes: 50,
    units: {
      1: "Unit 1 · Digital media and production",
      2: "Unit 2 · Story fundamentals",
      3: "Unit 3 · Narrative in games",
      4: "Unit 4 · Screenwriting",
      5: "Unit 5 · Storyboarding",
      6: "Unit 6 · Gameplay boards and animatics",
    },
    words: [
      ["pre-production", "مرحلة ما قبل الإنتاج"], ["protagonist", "البطل (الشخصية الرئيسية)"],
      ["setting", "البيئة (المكان والزمان)"], ["conflict", "الصراع"],
      ["linear narrative", "السرد الخطّي"], ["branching narrative", "السرد المتفرّع"],
      ["environmental storytelling", "السرد عبر البيئة"], ["cutscene", "المشهد السينمائي"],
      ["scene heading", "عنوان المشهد"], ["storyboard", "اللوحة القصصية (ستوري بورد)"],
      ["panel", "الإطار (لوحة مفردة)"], ["wide shot", "اللقطة الواسعة"],
      ["medium shot", "اللقطة المتوسطة"], ["close-up", "اللقطة القريبة"],
      ["animatic", "الأنيماتيك (لوحة قصصية متحركة)"], ["HUD", "واجهة العرض العلوية"],
      ["player input", "مدخلات اللاعب"], ["fail state", "حالة الإخفاق"],
    ],
    parts: [
      { id: "A", title: "Choose the right answer", note: "Tap one answer in each question. Each question has 1 mark.", kind: "mcq", pick: { 1: 3, 2: 3, 3: 2, 4: 2, 5: 1 }, pool: A },
      { id: "B", title: "Put the story in order", marks: 4, note: "Choose the card of each stage. Stage 1 is done for you. Each right card has 1 mark.", pool: [Bq] },
      { id: "C", title: "Short questions", marks: 15, note: "Type or tap the answers. Each question shows its marks.", slots: [[C1], [C2], [C3], [C4], [C5]] },
    ],
  };
})();

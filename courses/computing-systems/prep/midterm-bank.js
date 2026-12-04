// The bank of the midterm practice exam (midterm-prep.qmd), Units 1–6.
// It follows the paper exam: Part A 11 multiple choice (4, 2, 2, 1, 1, 1 by
// unit), Part B Android or iOS (3 marks), Part C five short questions
// (16 marks). The questions are like the exam's, never the same: other
// situations and new numbers each time. The exam itself stays private.
// The engine is shared/sims/paper-prep.js.
(() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const any = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const q = (u, text, o, why) => ({ u, q: text, o, why });

  // ------------------------------------------------------------ Part A
  const A = [
    // Unit 1 · computing systems and digital platforms
    q(1, "A player <b>deletes</b> a big game from the phone. Which part gets more free space?", ["The storage", "The RAM", "The cache", "The GPU"], "The game was kept in storage, so deleting it frees storage."),
    q(1, "The phone is <b>turned off</b>. Where does the saved game stay?", ["In the storage", "In the RAM", "In the CPU", "On the screen"], "Storage keeps data without power; the RAM loses it."),
    q(1, "Which part <b>runs the instructions</b> of a game?", ["The CPU", "The storage", "The speaker", "The battery"], "The CPU (processor) runs instructions, one after another."),
    q(1, "The CPU has <b>fetched</b> an instruction. What does it do <b>next</b>?", ["It decodes it", "It executes it", "It saves it", "It deletes it"], "The cycle is fetch, decode, execute: after fetch comes decode."),
    q(1, "Which step of the instruction cycle <b>does the work</b> of the instruction?", ["Execute", "Fetch", "Decode", "Store"], "Fetch gets it, decode reads what it means, execute does it."),
    q(1, "A CPU has a clock rate of <b>3 GHz</b>. What does this tell you?", ["How many cycles it makes every second", "How much RAM it has", "How big the screen is", "How long the battery lasts"], "GHz is the clock rate: about 3 billion cycles every second."),
    q(1, "A computing system does four jobs. Which one is <b>not</b> one of them?", ["Charging other phones", "Input", "Processing", "Output"], "The four jobs are input, processing, storage and output."),
    q(1, "A player taps the <b>Jump</b> button on the screen. Which job of a computing system is this?", ["Input", "Output", "Storage", "Processing"], "The tap goes into the system: it is input."),
    q(1, "Which one is a <b>digital platform</b>?", ["Android phones with Google Play", "A game controller", "A Wi-Fi router", "A USB cable"], "A platform is devices, a system, tools and a store with its rules."),
    q(1, "What does the <b>store</b> of a platform do before it sells a game?", ["It checks the game against its rules", "It adds RAM to the phones", "It writes the game code", "It makes the screen bigger"], "Every store has rules, and it checks a game before it sells it."),
    q(1, "A studio sells one game on <b>iPhone</b> and on <b>Windows PCs</b>. How many builds does it need?", ["Two: one for each platform", "One build for both", "Four builds", "No build"], "One project, but one build for each platform."),
    q(1, "Which device class is played at a <b>desk</b>, with a <b>keyboard and a mouse</b>?", ["A PC", "A phone", "A handheld console", "A smart watch"], "A PC is played at a desk with a keyboard and a mouse."),
    q(1, "Which device class needs a <b>battery plan</b> and short play sessions?", ["A phone", "A PC at a desk", "A home console on a TV", "A cloud server"], "A phone runs on its battery, so a game plans its power."),
    // Unit 2 · CPU, memory and storage
    q(2, "Which list goes from the <b>fastest</b> memory to the <b>slowest</b>?", ["Cache, RAM, storage", "Storage, RAM, cache", "RAM, cache, storage", "Cache, storage, RAM"], "From fast and small to slow and big: cache, RAM, storage."),
    q(2, "Which one holds the <b>most</b> data?", ["Storage", "RAM", "Cache", "A CPU register"], "Storage is the biggest and the slowest."),
    q(2, "What does the <b>cache</b> keep?", ["Data that the CPU uses again and again", "The photos of the player", "The whole game, all the time", "The battery charge"], "The cache keeps the data that the game uses again and again, next to the CPU."),
    q(2, "A phone has <b>8 cores</b>, but the game is not 8 times faster. Why?", ["The main thread of the game runs on one core", "The other cores are turned off forever", "Cores only work at night", "The screen is too small"], "A core runs one thread; the main thread uses one core, so cores do not add up."),
    q(2, "Why does a game show a <b>loading screen</b>?", ["It loads the game from storage into the RAM", "It charges the battery", "It cleans the screen", "It deletes old files"], "Launching loads the game from storage into the RAM."),
    q(2, "A phone has <b>faster storage</b>. What becomes shorter?", ["The loading time", "The battery", "The screen", "The game's story"], "The speed of storage sets the loading time."),
    q(2, "A player taps <b>Clear storage</b> for a game. What is lost?", ["The player's data: saves and settings", "Only the cache", "Nothing", "The phone's operating system"], "Clear storage deletes the player's data. Clear cache keeps the saves."),
    q(2, "A game is <b>running</b> now. Where is it, so that the CPU can use it?", ["In the RAM", "Only in the storage", "In the store", "In the charger"], "A running game is in the RAM, where the CPU reads it."),
    q(2, "What happens to the data in the <b>RAM</b> when the power goes off?", ["It is lost", "It moves to the cache", "It stays forever", "It goes to the store"], "RAM needs power; storage keeps data without power."),
    q(2, "How many threads does <b>one core</b> run at a time?", ["One", "Eight", "All of them", "None"], "A core runs one thread at a time."),
    // Unit 3 · input, output, GPU
    q(3, "Which device is <b>output only</b>?", ["A speaker", "A microphone", "A keyboard", "A touch screen"], "A speaker only gives sound out. A touch screen is input and output."),
    q(3, "Which device is <b>input only</b>?", ["A microphone", "A speaker", "A screen", "A vibration motor"], "A microphone only takes sound in."),
    q(3, "The <b>stick</b> of a gamepad can be pushed a little or a lot. What kind of input is it?", ["Analog: many values", "Digital: only on or off", "Output", "Storage"], "Sticks are analog; buttons and keys are digital."),
    q(3, "The phone <b>vibrates</b> when the car crashes. What is this?", ["Haptic feedback: an output", "An input", "A sensor", "Storage"], "Haptic feedback is vibration: the game talks back to the player."),
    q(3, "A screen refreshes <b>60 times a second</b> (60 Hz). The game makes 90 fps. How many frames can the player see each second?", ["At most 60", "90", "150", "30"], "The screen shows at most its refresh rate."),
    q(3, "Which part <b>draws the pixels</b> of every frame?", ["The GPU", "The storage", "The modem", "The battery"], "The GPU draws the frames with thousands of small cores."),
    q(3, "The CPU is ready for <b>50 frames</b> a second, the GPU for 80. What is the frame rate?", ["50 fps", "80 fps", "130 fps", "30 fps"], "The slower of the CPU and the GPU sets the frame rate."),
    q(3, "An <b>integrated GPU</b> keeps its textures where?", ["In the RAM, shared with the CPU", "In its own VRAM", "In the speaker", "In the store"], "An integrated GPU shares the RAM; a graphics card has its own VRAM."),
    q(3, "A player sets the <b>resolution lower</b>. What happens to the frame rate?", ["It goes up: fewer pixels to draw", "It goes down", "It does not change", "The game closes"], "Fewer pixels means less work for the GPU, so more frames a second."),
    q(3, "What is in the <b>VRAM</b> of a graphics card?", ["Textures and frames for the GPU", "The player's photos", "The operating system", "The battery"], "VRAM is the memory of the graphics card."),
    q(3, "Why can a GPU work on <b>many pixels at the same time</b>?", ["It has thousands of small cores in parallel", "It has one very big core", "It uses the storage", "It turns off the screen"], "Thousands of small cores do the same small job for many pixels in parallel."),
    // Unit 4 · smartphone architecture
    q(4, "What is in the <b>SoC</b> of a phone?", ["The CPU cores, the GPU and the modem on one chip", "Only the battery", "Only the screen", "The SIM card and the case"], "SoC = system on a chip: CPU, GPU and modem together."),
    q(4, "A game turns the camera when the player <b>turns</b> (rotates) the phone. Which sensor?", ["The gyroscope", "The GPS", "The microphone", "The speaker"], "The gyroscope measures turning."),
    q(4, "A game shows the player's <b>place on a map</b>. Which sensor?", ["The GPS", "The gyroscope", "The touch screen", "The speaker"], "The GPS gives the position."),
    q(4, "A dice game rolls the dice when the player <b>shakes</b> the phone. Which sensor?", ["The accelerometer", "The GPS", "The camera", "The modem"], "The accelerometer measures movement, tilt and shaking."),
    q(4, "How does a <b>touch screen</b> find the finger?", ["It finds the electric charge of the finger", "It hears the finger", "It weighs the finger", "It uses the GPS"], "A capacitive touch screen finds the finger's charge, many times a second."),
    q(4, "The touch sampling rate is <b>240 Hz</b>. What does it mean?", ["The screen checks for touches 240 times a second", "The screen has 240 pixels", "The battery lasts 240 minutes", "The game has 240 levels"], "The sampling rate is how many times a second the screen reads touches."),
    q(4, "In which unit is the <b>battery capacity</b> written?", ["mAh", "GHz", "MB", "fps"], "Battery capacity is in milliampere-hours (mAh)."),
    q(4, "The SoC gets <b>very hot</b>. What does the phone do?", ["It slows the chip down: thermal throttling", "It makes the game faster", "It adds RAM", "It turns on the GPS"], "A hot SoC slows down to protect itself."),
    q(4, "A game runs at <b>30 fps</b> instead of 60 fps. What does it save?", ["Battery and heat", "Storage space", "The player's saves", "Nothing"], "Fewer frames means less work: less power and less heat."),
    // Unit 5 · the operating system
    q(5, "What does the <b>operating system</b> do for a game?", ["It manages the hardware and gives services to the apps", "It draws the art of the game", "It writes the story", "It sells the game"], "The OS manages processes, memory, files, devices and permissions."),
    q(5, "What is a <b>process</b>?", ["A program that is running", "A file in a folder", "A part of the screen", "A cable"], "A process is a running program with its own memory."),
    q(5, "What is a <b>time slice</b>?", ["The short time a process gets on a core", "The time to charge the battery", "The length of a level", "The time a file is kept"], "The scheduler gives each process a short time slice, in turn."),
    q(5, "Which app gets <b>the most CPU time</b>?", ["The app on the screen (foreground)", "An app in the background", "A deleted app", "Every app the same"], "The scheduler gives the app on the screen the most time."),
    q(5, "The RAM is <b>full</b>. What does the OS do?", ["It closes background apps", "It deletes the photos", "It makes the screen darker", "It adds a new RAM chip"], "Memory management: the OS closes background apps to free RAM."),
    q(5, "<b>Saves/level3.dat</b>: what does <b>.dat</b> tell you?", ["The type of the file (its extension)", "The folder of the file", "The size of the file", "The date"], "The extension at the end of the name tells the type of the file."),
    q(5, "What is a <b>file path</b>?", ["The folders that lead to a file", "The size of a file", "The speed of a file", "The owner of the phone"], "A path gives the folders, one inside the other, down to the file."),
    q(5, "A player connects a new <b>gamepad</b>. What does the OS load to use it?", ["A device driver", "A new kernel", "A screenshot", "A video"], "The OS finds the device and loads its driver."),
    q(5, "Many apps seem to run <b>at the same time</b> on 4 cores. What is this called?", ["Multitasking", "Throttling", "Loading", "Charging"], "The OS shares the cores between many processes: multitasking."),
    // Unit 6 · mobile operating systems
    q(6, "Which layer of a mobile OS is at the <b>top</b>?", ["The apps", "The kernel", "The libraries", "The hardware"], "From the bottom: kernel, libraries, app framework, apps."),
    q(6, "Which layer is <b>between</b> the libraries and the apps?", ["The app framework", "The kernel", "The hardware", "The battery"], "The stack: kernel, libraries, app framework, apps."),
    q(6, "What does the <b>sandbox</b> of an app do?", ["It keeps each app in its own space, away from other apps", "It makes the app faster", "It charges the phone", "It shows ads"], "Every app has its own sandbox: it cannot read other apps' files."),
    q(6, "A game wants to use the <b>camera</b>. What must it ask for?", ["A permission", "A new kernel", "More cores", "A cable"], "Hardware is used only with the player's permission."),
    q(6, "The player gets a phone call during a game. What should the game do?", ["Pause and save", "Keep playing loudly", "Delete the saves", "Restart the phone"], "When a game leaves the foreground it pauses and saves: the OS may end it later."),
    q(6, "Which kernel does <b>Android</b> use?", ["Linux", "Windows", "No kernel", "The GPU"], "Android is built on the Linux kernel."),
    q(6, "A game is made for <b>iPhone</b>. What is its package?", [".ipa", ".apk", ".exe", ".txt"], "iOS uses .ipa; Android uses .apk or .aab."),
    q(6, "Which system runs <b>only on Apple's</b> phones?", ["iOS", "Android", "Linux on a PC", "Windows"], "iOS is Apple's own system, only on iPhones."),
  ];

  // ------------------------------------------------------------ Part B
  const LINES = [
    ["Its main store is <b>Google Play</b>.", 0], ["Its game package is an <b>.apk</b> or an <b>.aab</b> file.", 0], ["Samsung, Xiaomi and many other makers put it on their phones.", 0], ["It is built on <b>Linux</b>.", 0], ["Google makes it.", 0],
    ["Its main store is the <b>App Store</b>.", 1], ["It runs only on <b>iPhones</b>.", 1], ["Its game package is an <b>.ipa</b> file.", 1], ["Apple makes it.", 1], ["Its games draw their graphics with <b>Metal</b>.", 1],
  ];
  const Bq = () => {
    let rows; do { rows = shuffle(LINES).slice(0, 3); } while (new Set(rows.map((r) => r[1])).size < 2);
    return {
      u: 6,
      lead: "Is each line about <b>Android</b> or <b>iOS</b>? Tap one for each line.",
      items: [{ kind: "rows", choices: ["Android", "iOS"], rows: rows.map(([t, a]) => ({ t, a })), each: 1 }],
      steps: rows.map(([t, a]) => `${t} → <b>${a ? "iOS" : "Android"}</b>`).join("<br>"),
      why: "Android is Google's system on the Linux kernel, on the phones of many makers (.apk or .aab, Google Play). iOS is Apple's own system, only on iPhones (.ipa, the App Store, Metal).",
    };
  };

  // ------------------------------------------------------------ Part C
  const C1 = () => {
    let gb, sp;
    do { gb = R(1, 4); sp = any([128, 256, 512, 1024]); } while ((gb === 2 && sp === 256) || gb * 1024 / sp > 32 || gb * 1024 / sp < 2);
    const what = any([`A new level pack is <b>${gb} GB</b>`, `A game is <b>${gb} GB</b>`, `An update is <b>${gb} GB</b>`, `A video for the game is <b>${gb} GB</b>`]);
    const mb = gb * 1024, t = mb / sp;
    return {
      u: 2,
      lead: `${what}. The phone reads <b>${sp} MB per second</b>.`,
      items: [
        { kind: "num", text: `<b>a)</b> How many MB is ${gb} GB? (1 GB = 1024 MB)`, answer: mb, unit: "MB", marks: 2 },
        { kind: "num", text: "<b>b)</b> How many seconds does the phone need to read all of it?", answer: t, unit: "seconds", marks: 2 },
      ],
      steps: `a) ${gb} × 1024 = <b>${mb} MB</b>.<br>b) ${mb} ÷ ${sp} = <b>${t} seconds</b>.`,
    };
  };
  const C2 = () => {
    let f, need, up;
    do { up = Math.random() < 0.7; f = any(up ? [60, 70, 90, 100, 120, 80] : [20, 25, 30, 35, 40]); need = any([30, 60]); } while ((up && f === 80 && need === 60));
    const r = up ? f / 2 : f * 2;
    const ok = r >= need;
    const lead = up
      ? `A game runs at <b>${f} fps</b> at <b>720p</b> on a phone. 1080p has about <b>twice</b> as many pixels, so the GPU draws about <b>half</b> as many frames per second.`
      : `A game runs at <b>${f} fps</b> at <b>1080p</b> on a phone. 720p has about <b>half</b> as many pixels, so the GPU draws about <b>twice</b> as many frames per second.`;
    return {
      u: 3,
      lead,
      items: [
        { kind: "num", text: `<b>a)</b> About how many fps does the game reach at ${up ? "1080p" : "720p"}?`, answer: r, unit: "fps", marks: 2 },
        { kind: "pick", text: `<b>b)</b> The game needs <b>${need} fps</b> to feel smooth. Is ${up ? "1080p" : "720p"} good for this phone?`, options: ok ? ["Yes", "No"] : ["No", "Yes"], order: ok ? [0, 1] : [1, 0], marks: 1 },
      ],
      steps: `a) ${f} ${up ? "÷" : "×"} 2 = <b>${r} fps</b>.<br>b) ${r} is ${ok ? "at least" : "less than"} ${need}: <b>${ok ? "Yes" : "No"}</b>.`,
    };
  };
  const C3B = [
    { text: "After 20 minutes the chip is <b>hot</b>, and the frame rate falls. What is this called?", options: ["Thermal throttling", "Low storage", "A weak signal"], why: "A hot SoC slows down: thermal throttling." },
    { text: "The player wants the battery to last <b>longer</b>. Which setting helps?", options: ["30 fps instead of 60 fps", "A brighter screen", "More apps in the background"], why: "Fewer frames is less work: less power and less heat." },
    { text: "The phone gets hot in the sun and the game becomes <b>slow</b>. Why?", options: ["The SoC slows down to cool (thermal throttling)", "The storage is full", "The GPS is off"], why: "A hot SoC slows down: thermal throttling." },
  ];
  const C3 = () => {
    let b, i;
    do { b = any([3000, 3600, 4000, 4500, 5000, 6000]); i = any([500, 600, 750, 1000, 1200, 1500]); } while ((b === 4000 && i === 800) || (b / i) % 0.5 !== 0 || b / i < 2 || b / i > 10);
    const h = b / i, part = any(C3B);
    return {
      u: 4,
      lead: `A phone battery has <b>${b} mAh</b>. A game draws <b>${i} mA</b>.`,
      items: [
        { kind: "num", text: "<b>a)</b> About how many hours can the player play?", answer: h, unit: "hours", marks: 2, tol: 0.05 },
        { kind: "pick", text: `<b>b)</b> ${part.text}`, options: part.options, marks: 1 },
      ],
      steps: `a) ${b} ÷ ${i} = <b>${h} hours</b>.<br>b) <b>${part.options[0]}</b>. ${part.why}`,
    };
  };
  const C4 = () => {
    let total, os, game, bgs, nw;
    do {
      total = any([3, 4, 6, 8]);
      os = any([1, 1.5, 2]); game = any([1, 1.2, 1.5, 2, 2.5]);
      bgs = [[any(["A browser", "A music app", "A chat app", "A photo app"]), any([0.4, 0.5, 0.6, 0.8]), any([5, 10, 20, 30])]];
      if (Math.random() < 0.5) bgs.push([any(["A video app", "A maps app", "A shop app"]), any([0.3, 0.5, 0.7]), bgs[0][2] + any([15, 30, 45])]);
      nw = any([0.5, 0.8, 1, 1.2]);
    } while (bgs.length === 2 && bgs[0][0] === bgs[1][0]);
    const sum = Math.round((os + game + bgs.reduce((s, x) => s + x[1], 0) + nw) * 10) / 10;
    const oldest = bgs.reduce((a, x) => (x[2] > a[2] ? x : a));
    if (!(sum > total) || Math.round((sum - oldest[1]) * 10) / 10 > total) return C4();
    const newName = any(["camera app", "map app", "video call app", "shop app"]);
    const rows = [["The OS", os, "Always running"], ["A game", game, "On the screen (foreground)"], ...bgs.map(([n, g, m]) => [n, g, `In the background, used ${m} minutes ago`])];
    const table = `<div class="pp-facts-box"><table><thead><tr><th>App</th><th>RAM</th><th>Where it is</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]} GB</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`;
    const names = rows.slice(1).map((r) => r[0].replace(/^A /, "The ")).concat([`The ${newName}`]);
    const right = oldest[0].replace(/^A /, "The ");
    return {
      u: 5,
      lead: `A phone has <b>${total} GB</b> of RAM. This is in the RAM now:${table}Now the player opens a <b>${newName}</b> of <b>${nw} GB</b>.`,
      items: [
        { kind: "num", text: `<b>a)</b> How much RAM do they all need, with the new app? Is it more than ${total} GB?`, answer: sum, unit: "GB", marks: 2, tol: 0.05 },
        { kind: "pick", text: "<b>b)</b> Which app does the OS <b>close</b>?", options: [right, ...names.filter((n) => n !== right)].slice(0, 3), marks: 1 },
      ],
      steps: `a) ${[os, game, ...bgs.map((x) => x[1]), nw].join(" + ")} = <b>${sum} GB</b>: more than ${total} GB.<br>b) The OS closes the background app that was used longest ago: <b>${right}</b>. The app on the screen and the new app stay.`,
    };
  };
  const STATES = ["foreground", "background", "ended"];
  const STORIES = [
    ["Omar", [["Omar races in level 4. The game is on the screen.", 0], ["Omar presses the Home button to read the news. The game is not on the screen.", 1], ["The phone needs RAM for the news videos, so the OS removes the game from RAM.", 2]]],
    ["Lina", [["Lina opens the game and plays.", 0], ["Her friend calls her, and she answers. She cannot see the game.", 1], ["After the call, Lina goes back to the game and plays again.", 0]]],
    ["Yousef", [["Yousef opens his chat app over the game. The game is behind it.", 1], ["He goes back to the game and finishes the level.", 0], ["He swipes the game away in the app switcher. It is closed.", 2]]],
    ["Hala", [["Hala plays a puzzle on the screen.", 0], ["She switches to the camera to take a photo.", 1], ["She takes 200 photos. RAM gets low, and the OS ends the game.", 2]]],
    ["Ziad", [["Ziad watches a video while the game waits behind it.", 1], ["The OS needs RAM and removes the game.", 2], ["Ziad opens the game again. It starts and is on the screen.", 0]]],
  ];
  const C5 = () => {
    const [name, steps] = any(STORIES);
    return {
      u: 6,
      lead: `${name} plays a game on the phone. Choose the <b>state</b> of the game at each step: <b>foreground</b> (on the screen), <b>background</b> (open, not on the screen) or <b>ended</b> (removed from RAM).`,
      items: [{ kind: "rows", choices: STATES, rows: steps.map(([t, a], i) => ({ t: `<b>${i + 1}.</b> ${t}`, a })), each: 1 }],
      steps: steps.map(([, a], i) => `${i + 1}: <b>${STATES[a]}</b>`).join(" · "),
      why: "On the screen: foreground. Open but not seen: background. Removed from RAM (by the OS or the player): ended.",
    };
  };

  window.PREP_BANK = {
    key: "cs-midterm-prep-v1",
    total: 30,
    minutes: 50,
    units: {
      1: "Unit 1 · Computing systems and platforms",
      2: "Unit 2 · CPU, memory and storage",
      3: "Unit 3 · Input, output and the GPU",
      4: "Unit 4 · Smartphone architecture",
      5: "Unit 5 · The operating system",
      6: "Unit 6 · Android and iOS",
    },
    parts: [
      { id: "A", title: "Choose the right answer", note: "Tap one answer in each question. Each question has 1 mark.", kind: "mcq", pick: { 1: 4, 2: 2, 3: 2, 4: 1, 5: 1, 6: 1 }, pool: A },
      { id: "B", title: "Android or iOS?", marks: 3, note: "Choose Android or iOS for each line. Each line has 1 mark.", pool: [Bq] },
      { id: "C", title: "Short questions: find the answers", marks: 16, note: "Work on paper, step by step, then type or tap the answers. Each question shows its marks. On the paper exam you write every step.", slots: [[C1], [C2], [C3], [C4], [C5]] },
    ],
  };
})();

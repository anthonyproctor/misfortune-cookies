// Misfortune Cookies. A parody. Nothing here sends, stores or charges anything.
(() => {
  const MISFORTUNES = [
    "That thing you're putting off? The deadline was yesterday.",
    "Your coffee will be exactly the wrong temperature all day.",
    "Someone is describing you right now. They got your height wrong.",
    "That embarrassing thing you did five years ago? Someone just remembered it.",
    "Your next post will be liked by exactly the wrong person.",
    "The warranty on your most expensive thing expires tomorrow.",
    "Your phone will die at 4%. It will feel personal.",
    "You will forget why you walked into the next room.",
    "A song you hate will be stuck in your head until Thursday.",
    "Your next sneeze will happen in a meeting with your camera on.",
    "You will reply all. You will realize it one second too late.",
    "Your shoelace is about to come untied in a crosswalk.",
    "The person ahead of you in line has a very complicated return.",
    "You will step on a toy brick in the dark. You don't own toy bricks.",
    "Your Wi-Fi will drop the second you say something important.",
    "You will wave back at someone who was waving at the person behind you.",
    "Your sock will slowly slide off inside your shoe today.",
    "A stranger will see you singing in your car at a red light.",
    "The update you skipped will now take 47 minutes.",
    "You will say “you too” when the server says “enjoy your meal.”",
    "Your favorite show will be canceled on a cliffhanger.",
    "The last slice will be gone when you get there.",
    "You will push a door marked pull while someone watches.",
    "A spider is closer than you think.",
    "Your next good idea will arrive in the shower, with no pen.",
    "You will bite into something you thought was chocolate. It's raisin.",
    "The elevator will stop on every floor. Every single one.",
    "You will remember the perfect comeback in about three days.",
    "Your package is out for delivery. It will remain out for delivery.",
    "You will get the shopping cart with the haunted wheel.",
    "Your pen will run out mid signature.",
    "You will laugh at a joke, then realize it wasn't a joke.",
    "The charger you need is in the other bag.",
    "Your autocorrect has plans for your next text.",
    "You will find the perfect parking spot. It's a fire lane.",
    "A meeting that could have been an email will run long. You'll be asked to present.",
    "You will drop your toast. You know which side lands first.",
    "Your password expired. The new one can't match the last 24.",
    "Someone will spoil the ending. Casually. Without remorse.",
    "You will run into your ex while carrying exactly one item: a giant tub of ice cream.",
    "Your hiccups will start right before you have to talk.",
    "The paper cut you're about to get will be from an envelope.",
    "You will open the snack bag from the wrong side and it will explode.",
    "That “quick question” will take two hours.",
    "Your plant knows what you did.",
    "Your name will be spelled wrong on your cup. Confidently.",
    "A fitted sheet will defeat you this week.",
    "You'll take the trash out right as the truck turns the corner.",
    "One earbud will die. The other will keep going out of spite.",
    "The recipe will say “marinate overnight” in step four.",
    "You will send the email that says “see attached.” Nothing is attached.",
    "Your umbrella is dry, safe, and at home by the door.",
    "Your laptop will start an update five minutes into your presentation.",
    "You'll type a long, thoughtful text. They'll reply “lol.”",
    "The tag in your shirt will itch for one entire day.",
    "You'll find the thing you lost the day after you buy a new one.",
    "Someone will put the empty ice cube tray back in the freezer.",
    "A neighbor will see you taking out the trash in your pajamas. They'll want to chat.",
    "Every green light ahead of you will turn yellow on cue.",
    "The card reader will say “remove card” while you're removing the card."
  ];
  const RARE = {
    empty: "(This slip is blank. Even your misfortune couldn't be bothered.)",
    thirteen: "Thirteen cookies deep. You don't need a fortune. You need a hobby.",
    out: "You've read every misfortune we have. Somehow that's the worst one."
  };

  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = $("stage"), slip = $("slip"), text = $("fortune"), nums = $("nums");
  const btn = $("crack"), copy = $("copy"), count = $("count");
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const unlucky = () => shuffle([4, 9, 13, 17, 23, 39, 44, 66, 99, 666]).slice(0, 4).sort((a, b) => a - b).join(" · ");

  let deck = shuffle([...MISFORTUNES]);
  let n = 0, busy = false, emptyDone = false, outShown = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  function nextFortune() {
    if (n === 13) return { t: RARE.thirteen, rare: true };
    if (!emptyDone && n >= 4 && Math.random() < 0.12) { emptyDone = true; return { t: RARE.empty, rare: true, blank: true }; }
    if (!deck.length) {
      if (!outShown) { outShown = true; return { t: RARE.out, rare: true }; }
      deck = shuffle([...MISFORTUNES]);
    }
    return { t: deck.pop() };
  }

  async function crack() {
    if (busy) return;
    busy = true;
    if (stage.classList.contains("open")) {
      stage.classList.remove("open");
      await wait(420);
    }
    n++;
    const f = nextFortune();
    stage.classList.add("shake");
    await wait(420);
    stage.classList.remove("shake");
    stage.classList.add("open");
    slip.classList.remove("empty", "pull", "rare");
    void slip.offsetWidth;
    slip.classList.add("pull");
    slip.classList.toggle("rare", !!f.rare);
    text.textContent = f.t;
    nums.textContent = f.blank ? "none, sorry" : unlucky();
    btn.textContent = "Crack another";
    stage.setAttribute("aria-label", "Crack another cookie");
    copy.disabled = false;
    const left = deck.length;
    count.textContent = `${n} misfortune${n === 1 ? "" : "s"} dealt. ${left ? `${left} left before they repeat.` : "That's all of them. They start over now."}`;
    busy = false;
  }
  stage.addEventListener("click", crack);
  btn.addEventListener("click", crack);

  let tt;
  function toast(m) {
    const t = $("toast");
    t.textContent = m;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("show"), 4000);
  }
  const COPIED = ["Copied. Forward responsibly.", "Copied. Drop it in the group chat and see who goes quiet."];
  let c = 0;
  copy.addEventListener("click", async () => {
    const s = `“${text.textContent}” (Misfortune Cookies)`;
    try { await navigator.clipboard.writeText(s); toast(COPIED[c++ % COPIED.length]); }
    catch { toast("Your clipboard is cursed. Select the slip and copy it the old way."); }
  });
  const SUBS = [
    (p) => `${p}? Bold. Nothing was charged, this is a parody. Your luck stays exactly as bad as it was.`,
    () => "Congrats, you subscribed to nothing. Parody site, $0 charged. The bad luck is free and already on its way.",
    () => "Your fate is sealed. Your card is not. Nothing was charged, it's a parody."
  ];
  let s = 0;
  document.querySelectorAll("[data-plan]").forEach((b) =>
    b.addEventListener("click", () => toast(SUBS[s++ % SUBS.length](b.dataset.plan)))
  );
})();

// Local calculations only. With JavaScript off the study table and camp steps stay readable.
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const plan = document.querySelector("[data-chapters]");
  const rows = JSON.parse(plan.dataset.chapters);
  const tuition = Number(plan.dataset.tuition);
  const chapter = byId("chapter");
  const cover = byId("cover");
  const read = () => rows.find(row => row.level === Number(chapter.value));
  const levels = n => n + (n === 1 ? " level" : " levels");
  const quote = () => {
    const row = read();
    const n = Number(cover.value);
    const more = n * tuition;
    byId("craft-xp").textContent = row.level + " XP levels";
    byId("recipe").textContent = row.craft;
    byId("desk-xp").textContent = (row.level - n) + " XP levels";
    byId("desk-marks").textContent = "1 book + " + (row.base + more) + " marks";
    byId("proof").textContent = "File “" + row.survey + "” or “" + row.trial + "”.";
    byId("plan-help").textContent = !row.limit ?
      "Guided study unlocks for Chapter 4. Both routes currently cost the same XP." :
      n ? "You save " + levels(n) + " of XP for " + more + " extra marks. The total includes the base " + row.base + " marks." :
        "Pay up to " + row.limit * tuition + " extra marks to cover " + levels(row.limit) + " of XP.";
  };
  const select = () => {
    const limit = read().limit;
    cover.replaceChildren();
    for (let n = 0; n <= limit; n++) cover.add(new Option(levels(n), String(n)));
    cover.disabled = limit === 0;
    quote();
  };
  chapter.addEventListener("change", select);
  cover.addEventListener("change", quote);
  select();
  plan.hidden = false;
  const tasks = Array.from(document.querySelectorAll(".checklist input"));
  const key = "ra.minecraft.camp.031";
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) tasks.forEach(t => t.checked = saved.includes(t.name));
  } catch (_) { /* No browser storage is needed to check a step. */ }
  const tally = () => {
    const done = tasks.filter(t => t.checked).map(t => t.name);
    byId("camp-tally").textContent = done.length + " of " + tasks.length + " complete";
    return done;
  };
  tasks.forEach(t => t.addEventListener("change", () => {
    const done = tally();
    try { localStorage.setItem(key, JSON.stringify(done)); } catch (_) {}
  }));
  tally();
  // Only one demonstration should play at a time.
  const films = Array.from(document.querySelectorAll("video"));
  films.forEach(f => f.addEventListener("play", () => {
    films.forEach(v => { if (v !== f && !v.paused) v.pause(); });
  }));
})();

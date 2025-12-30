AOS.init({
    duration: 650,
    once: true,
    offset: 70
});

/**
 * CTFL v4.0 — Statement (Instruction) coverage lab
 * On considère ici 5 instructions exécutables : S1, S2, S3, S4, S5
 */
const EXECUTABLE = ["S1", "S2", "S3", "S4", "S5"];
const executed = new Set();

const els = {
    lines: document.querySelectorAll(".line"),
    coverage: document.getElementById("coverage"),
    meterBar: document.getElementById("meterBar"),
    executedCount: document.getElementById("executedCount"),
    totalCount: document.getElementById("totalCount"),
    lastTest: document.getElementById("lastTest"),
    testRows: document.getElementById("testRows"),
    totalStmts: document.getElementById("totalStmts"),
    runT1: document.getElementById("runT1"),
    runT2: document.getElementById("runT2"),
    reset: document.getElementById("reset"),
};

els.totalCount.textContent = String(EXECUTABLE.length);
els.totalStmts.textContent = String(EXECUTABLE.length);

// Helpers UI
function markExecuted(ids) {
    ids.forEach(id => executed.add(id));
    render();
}

function setLineState() {
    els.lines.forEach(line => {
        const id = line.dataset.id;
        // Important : S2b = ligne "}" → jamais comptée
        if (EXECUTABLE.includes(id) && executed.has(id)) {
            line.classList.add("executed");
        } else {
            line.classList.remove("executed");
        }
    });
}

function computeCoverage() {
    const execCount = EXECUTABLE.filter(id => executed.has(id)).length;
    const pct = Math.round((execCount / EXECUTABLE.length) * 100);
    return { execCount, pct };
}

function addTestRow(title, input, executedIds, note) {
    const div = document.createElement("div");
    div.className = "row";
    div.innerHTML = `
    <div><b>${title}</b> — Entrées : <span style="color: rgba(255,255,255,0.82)">${input}</span></div>
    <div style="margin-top:6px; color: rgba(255,255,255,0.70)">
      Exécuté : <b>${executedIds.join(", ")}</b>
      ${note ? `<div style="margin-top:6px; color: rgba(255,255,255,0.62)">${note}</div>` : ""}
    </div>
  `;
    // clear muted first message
    if (els.testRows.querySelector(".row.muted")) els.testRows.innerHTML = "";
    els.testRows.prepend(div);
}

function render() {
    setLineState();

    const { execCount, pct } = computeCoverage();
    els.executedCount.textContent = String(execCount);
    els.coverage.textContent = `${pct}%`;
    els.meterBar.style.width = `${pct}%`;
}

// Tests
function runT1() {
    // T1 : price=100, isVip=false
    // Exécution : S1, S2, S4, S5 (S3 non exécutée)
    els.lastTest.textContent = "T1 (isVip=false)";
    markExecuted(["S1", "S2", "S4", "S5"]);
    addTestRow(
        "T1",
        "price=100, isVip=false",
        ["S1", "S2", "S4", "S5"],
        "Couverture < 100% car S3 n’a pas été exécutée."
    );
}

function runT2() {
    // T2 : price=100, isVip=true
    // Exécution : S1, S2, S3, S4, S5
    els.lastTest.textContent = "T2 (isVip=true)";
    markExecuted(["S1", "S2", "S3", "S4", "S5"]);
    addTestRow(
        "T2",
        "price=100, isVip=true",
        ["S1", "S2", "S3", "S4", "S5"],
        "Avec T1 + T2, on atteint 100% de couverture des instructions."
    );
}

function resetAll() {
    executed.clear();
    els.lastTest.textContent = "—";
    els.testRows.innerHTML = `<div class="row muted">Clique sur T1 ou T2 pour voir l’exécution.</div>`;
    render();
}

// Bind
els.runT1.addEventListener("click", runT1);
els.runT2.addEventListener("click", runT2);
els.reset.addEventListener("click", resetAll);

// Initial render
render();

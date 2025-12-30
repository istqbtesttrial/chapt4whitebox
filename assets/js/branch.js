AOS.init({
    duration: 650,
    once: true,
    offset: 70
});

/**
 * CTFL v4.0 — Branch coverage lab
 * On considère 2 branches à couvrir : B1 (True) et B2 (False)
 */
const BRANCHES = ["B1", "B2"];
const coveredBranches = new Set();

const els = {
    branchBlocks: document.querySelectorAll(".branch"),
    coverage: document.getElementById("coverage"),
    meterBar: document.getElementById("meterBar"),
    executedCount: document.getElementById("executedCount"),
    totalCount: document.getElementById("totalCount"),
    lastTest: document.getElementById("lastTest"),
    testRows: document.getElementById("testRows"),
    totalBranches: document.getElementById("totalBranches"),
    runT1: document.getElementById("runT1"),
    runT2: document.getElementById("runT2"),
    reset: document.getElementById("reset"),
};

els.totalCount.textContent = String(BRANCHES.length);
els.totalBranches.textContent = String(BRANCHES.length);

function setBranchState() {
    els.branchBlocks.forEach(b => {
        const id = b.dataset.branch;
        if (BRANCHES.includes(id) && coveredBranches.has(id)) b.classList.add("executed");
        else b.classList.remove("executed");
    });
}

function computeCoverage() {
    const count = BRANCHES.filter(b => coveredBranches.has(b)).length;
    const pct = Math.round((count / BRANCHES.length) * 100);
    return { count, pct };
}

function addTestRow(title, input, branchId, note) {
    const div = document.createElement("div");
    div.className = "row";
    div.innerHTML = `
    <div><b>${title}</b> — Entrées : <span style="color: rgba(255,255,255,0.82)">${input}</span></div>
    <div style="margin-top:6px; color: rgba(255,255,255,0.70)">
      Branche exécutée : <b>${branchId}</b>
      ${note ? `<div style="margin-top:6px; color: rgba(255,255,255,0.62)">${note}</div>` : ""}
    </div>
  `;
    if (els.testRows.querySelector(".row.muted")) els.testRows.innerHTML = "";
    els.testRows.prepend(div);
}

function render() {
    setBranchState();
    const { count, pct } = computeCoverage();
    els.executedCount.textContent = String(count);
    els.coverage.textContent = `${pct}%`;
    els.meterBar.style.width = `${pct}%`;
}

// Tests
function runT1() {
    // T1 : amount=60 -> D1 True -> B1
    els.lastTest.textContent = "T1 (amount=60)";
    coveredBranches.add("B1");
    addTestRow(
        "T1",
        "amount=60",
        "B1 (True)",
        "Couverture partielle : B2 (False) n’a pas été exécutée."
    );
    render();
}

function runT2() {
    // T2 : amount=20 -> D1 False -> B2
    els.lastTest.textContent = "T2 (amount=20)";
    coveredBranches.add("B2");
    addTestRow(
        "T2",
        "amount=20",
        "B2 (False)",
        "Avec T1 + T2, on atteint 100% de couverture des branches."
    );
    render();
}

function resetAll() {
    coveredBranches.clear();
    els.lastTest.textContent = "—";
    els.testRows.innerHTML = `<div class="row muted">Clique sur T1 ou T2 pour voir l’exécution.</div>`;
    render();
}

els.runT1.addEventListener("click", runT1);
els.runT2.addEventListener("click", runT2);
els.reset.addEventListener("click", resetAll);

render();

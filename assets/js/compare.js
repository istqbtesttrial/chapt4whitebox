AOS.init({
    duration: 650,
    once: true,
    offset: 70
});

/**
 * Mini démonstration (CTFL v4.0)
 * - Instructions à couvrir : S2, S3 (2)
 * - Branches à couvrir : B1, B2 (2)
 *
 * Scénarios :
 * 1) "Viser 100% instructions" : on illustre un focus sur instructions
 *    -> on exécute une seule branche (B1) dans le scénario : instructions couvertes partiellement
 *    (c’est volontairement pédagogique : montrer qu’on peut avoir une couverture d’instructions qui ne prouve pas la branche opposée)
 *
 * 2) "Viser 100% branches" : exécuter B1 et B2 -> donc S2 et S3 sont aussi couvertes
 */

const stmtCovered = new Set();
const brCovered = new Set();

const els = {
    scenario: document.getElementById("scenario"),
    stmtPct: document.getElementById("stmtPct"),
    brPct: document.getElementById("brPct"),
    stmtBar: document.getElementById("stmtBar"),
    brBar: document.getElementById("brBar"),
    stmtCount: document.getElementById("stmtCount"),
    brCount: document.getElementById("brCount"),
    explainRows: document.getElementById("explainRows"),

    branches: document.querySelectorAll(".branch"),
    stmtLines: document.querySelectorAll('.line[data-line="S2"], .line[data-line="S3"]'),

    demoStatements: document.getElementById("demoStatements"),
    demoBranches: document.getElementById("demoBranches"),
    reset: document.getElementById("reset"),
};

const STMT_TOTAL = 2; // S2, S3
const BR_TOTAL = 2;   // B1, B2

function clearUI() {
    els.branches.forEach(b => b.classList.remove("executed"));
    els.stmtLines.forEach(l => l.classList.remove("executed"));
}

function highlightBranch(id) {
    els.branches.forEach(b => {
        if (b.dataset.branch === id) b.classList.add("executed");
    });
}

function highlightStmt(id) {
    els.stmtLines.forEach(l => {
        if (l.dataset.line === id) l.classList.add("executed");
    });
}

function addExplainRow(title, text) {
    const div = document.createElement("div");
    div.className = "row";
    div.innerHTML = `<div><b>${title}</b></div><div style="margin-top:6px; color: rgba(255,255,255,0.72)">${text}</div>`;
    if (els.explainRows.querySelector(".row.muted")) els.explainRows.innerHTML = "";
    els.explainRows.prepend(div);
}

function render() {
    const stmtCount = stmtCovered.size;
    const brCount = brCovered.size;

    const stmtPct = Math.round((stmtCount / STMT_TOTAL) * 100);
    const brPct = Math.round((brCount / BR_TOTAL) * 100);

    els.stmtCount.textContent = String(stmtCount);
    els.brCount.textContent = String(brCount);

    els.stmtPct.textContent = `${stmtPct}%`;
    els.brPct.textContent = `${brPct}%`;

    els.stmtBar.style.width = `${stmtPct}%`;
    els.brBar.style.width = `${brPct}%`;
}

/**
 * Scénario 1 : "Viser instructions"
 * On exécute un test qui passe par B1 (True) -> couvre B1 et instruction S2.
 * C’est volontaire : ça montre que couvrir des instructions ne garantit pas toutes les branches.
 */
function runStatementsScenario() {
    clearUI();
    stmtCovered.clear();
    brCovered.clear();

    els.scenario.textContent = "Focus Instructions";

    // Exécution : B1 + S2 uniquement
    brCovered.add("B1");
    stmtCovered.add("S2");

    highlightBranch("B1");
    highlightStmt("S2");

    addExplainRow(
        "Scénario : 1 test (amount=60)",
        "La décision D1 est True ⇒ exécution de la branche B1 et de l’instruction S2. " +
        "Résultat : branches = 50% (B2 manquante), instructions = 50% (S3 manquante)."
    );

    render();
}

/**
 * Scénario 2 : "Viser branches"
 * On exécute deux tests : amount=60 (B1) et amount=20 (B2)
 * -> branches 100% et donc S2 et S3 sont exécutées => instructions 100%.
 */
function runBranchesScenario() {
    clearUI();
    stmtCovered.clear();
    brCovered.clear();

    els.scenario.textContent = "Focus Branches";

    // Test A : amount=60 -> B1 + S2
    brCovered.add("B1");
    stmtCovered.add("S2");

    // Test B : amount=20 -> B2 + S3
    brCovered.add("B2");
    stmtCovered.add("S3");

    highlightBranch("B1");
    highlightBranch("B2");
    highlightStmt("S2");
    highlightStmt("S3");

    addExplainRow(
        "Scénario : 2 tests (amount=60 puis amount=20)",
        "On exécute B1 et B2 ⇒ couverture des branches = 100%. " +
        "Comme chaque branche contient une instruction différente (S2, S3), on obtient aussi 100% instructions."
    );

    render();
}

function resetAll() {
    clearUI();
    stmtCovered.clear();
    brCovered.clear();
    els.scenario.textContent = "—";
    els.explainRows.innerHTML = `<div class="row muted">Clique sur un bouton pour lancer un scénario (et voir ce qui est couvert).</div>`;
    render();
}

els.demoStatements.addEventListener("click", runStatementsScenario);
els.demoBranches.addEventListener("click", runBranchesScenario);
els.reset.addEventListener("click", resetAll);

resetAll();

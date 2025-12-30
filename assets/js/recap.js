AOS.init({
    duration: 650,
    once: true,
    offset: 70
});

const answers = {
    q1: "b",
    q2: "b"
};

function getSelected(name) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : null;
}

function setFeedback(q, isOk, msg) {
    const box = document.getElementById(`fb-${q}`);
    box.classList.remove("ok", "bad");
    box.classList.add(isOk ? "ok" : "bad");
    box.innerHTML = msg;
}

function explain(q) {
    if (q === "q1") {
        return {
            ok: "✅ Correct. La couverture des instructions mesure la proportion d’instructions exécutables exécutées.",
            bad: "❌ Incorrect. La couverture des instructions = (instructions exécutées / instructions exécutables) × 100."
        };
    }
    if (q === "q2") {
        return {
            ok: "✅ Correct. 100% branches ⇒ 100% instructions (mais pas l’inverse).",
            bad: "❌ Incorrect. La bonne règle est : 100% branches ⇒ 100% instructions."
        };
    }
    return { ok: "✅ Correct.", bad: "❌ Incorrect." };
}

document.querySelectorAll("[data-check]").forEach(btn => {
    btn.addEventListener("click", () => {
        const q = btn.dataset.check;
        const sel = getSelected(q);

        if (!sel) {
            setFeedback(q, false, "⚠️ Choisis une réponse avant de valider.");
            return;
        }

        const isOk = sel === answers[q];
        const ex = explain(q);
        setFeedback(q, isOk, isOk ? ex.ok : ex.bad);
    });
});

document.getElementById("resetQuiz").addEventListener("click", () => {
    ["q1", "q2"].forEach(q => {
        document.querySelectorAll(`input[name="${q}"]`).forEach(i => (i.checked = false));
        const box = document.getElementById(`fb-${q}`);
        box.classList.remove("ok", "bad");
        box.style.display = "none";
        box.innerHTML = "";
    });

    // Remet display (car on utilise display:none par défaut)
    // On laisse les classes gérer l’affichage ensuite.
    document.querySelectorAll(".feedback").forEach(b => (b.style.display = ""));
});

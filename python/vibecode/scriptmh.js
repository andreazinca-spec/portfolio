// ================= GESTIONE DELLO STATO APPLICAZIONE (LOCALSTORAGE) =================
let portfolioData = JSON.parse(localStorage.getItem('portfolioHubData')) || [];
let budgetData = JSON.parse(localStorage.getItem('budgetHubData')) || [];

// Istante globali per i grafici di Chart.js onde evitare sovrapposizioni e memory leak
let portfolioChartInstance = null;
let budgetChartInstance = null;

// ================= QUIZ COMPLETO SUL PROFILO DI RISCHIO (7 DOMANDE) =================
const quizQuestions = [
    {
        q: "Qual è il tuo principale orizzonte temporale per gli investimenti?",
        options: [
            { text: "Breve termine (Meno di 2 anni)", score: 1 },
            { text: "Medio termine (Tra 2 e 7 anni)", score: 3 },
            { text: "Lungo termine (Oltre i 7 anni)", score: 5 }
        ]
    },
    {
        q: "Se il mercato azionario dovesse crollare del 20%, come reagiresti emotivamente?",
        options: [
            { text: "Liquiderei subito tutto il portafoglio per panico", score: 1 },
            { text: "Sarei preoccupato ma manterrei le posizioni intatte", score: 3 },
            { text: "Sarei felice di poter ricomprare asset a prezzi scontati", score: 5 }
        ]
    },
    {
        q: "Qual è il tuo livello attuale di esperienza con gli investimenti?",
        options: [
            { text: "Nullo: non ho mai acquistato uno strumento finanziario", score: 1 },
            { text: "Intermedio: possiedo o conosco ETF e fondi comuni", score: 3 },
            { text: "Avanzato: compro regolarmente stock singole o derivati", score: 5 }
        ]
    },
    {
        q: "Che tipo di oscillazione del portafoglio tolleri in un singolo anno?",
        options: [
            { text: "Minima o nulla: voglio stabilità assoluta", score: 1 },
            { text: "Moderata: accetto cali temporanei del 5-10%", score: 3 },
            { text: "Elevata: fluttuazioni del 20-30% non mi spaventano", score: 5 }
        ]
    },
    {
        q: "Qual è la tua principale fonte di reddito e stabilità finanziaria?",
        options: [
            { text: "Instabile o minima (lavori saltuari/studenti)", score: 1 },
            { text: "Stabile e prevedibile (lavoro dipendente a tempo indeterminato)", score: 3 },
            { text: "Elevata o con forti entrate costanti (imprenditori consolidati)", score: 5 }
        ]
    },
    {
        q: "Qual è lo scopo ultimo di questo capitale investito?",
        options: [
            { text: "Proteggere i soldi dall'inflazione senza rischiare", score: 1 },
            { text: "Costruire un capitale integrativo per il futuro", score: 3 },
            { text: "Massimizzare la crescita speculativa a lungo termine", score: 5 }
        ]
    },
    {
        q: "Quale combinazione di Rischio/Rendimento preferisci?",
        options: [
            { text: "Rendimento basso (1-2%) ma sicurezza garantita", score: 1 },
            { text: "Rendimento medio (5-7%) bilanciando bond e azioni", score: 3 },
            { text: "Rendimento alto (10%+) accettando perdite potenziali drastiche", score: 5 }
        ]
    }
];

let currentQuizIndex = 0;
let quizTotalScore = 0;

// ================= INIZIALIZZAZIONE LOGICHE MAIN =================
document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initPortfolio();
    initRiskCalculator();
    initQuiz();
    initBudget();
});

// ================= CORE DI NAVIGAZIONE A TABELLE (SINGLE PAGE) =================
function initTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-tab");

            buttons.forEach(b => b.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(target).classList.add("active");

            // Aggiorna i grafici per evitare che le dimensioni si azzerino all'interno delle tab nascoste
            if (target === 'portfolio') updatePortfolioChart();
            if (target === 'budget') updateBudgetChart();
        });
    });
}

// ================= FUNCTIONS SEZIONE 1: PORTFOLIO TRACKER =================
function initPortfolio() {
    const form = document.getElementById("asset-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const qty = parseFloat(document.getElementById("asset-qty").value);
        const buyPrice = parseFloat(document.getElementById("asset-buy-price").value);
        const currentPrice = parseFloat(document.getElementById("asset-current-price").value);

        // Calcoli automatici immediati strutturati nell'oggetto
        const asset = {
            id: Date.now(),
            name: document.getElementById("asset-name").value,
            category: document.getElementById("asset-category").value,
            date: document.getElementById("asset-date").value,
            qty: qty,
            buyPrice: buyPrice,
            currentPrice: currentPrice
        };

        portfolioData.push(asset);
        saveAndRenderPortfolio();
        form.reset();
    });

    renderPortfolio();
}

function saveAndRenderPortfolio() {
    localStorage.setItem('portfolioHubData', JSON.stringify(portfolioData));
    renderPortfolio();
}

function renderPortfolio() {
    const tbody = document.querySelector("#portfolio-table tbody");
    tbody.innerHTML = "";

    let totalInvested = 0;
    let totalCurrent = 0;

    portfolioData.forEach(asset => {
        // Formule richieste esplicitate
        const investedValue = asset.qty * asset.buyPrice;
        const currentValue = asset.qty * asset.currentPrice;
        const plEuros = currentValue - investedValue;
        const plPercent = investedValue !== 0 ? (plEuros / investedValue) * 100 : 0;

        totalInvested += investedValue;
        totalCurrent += currentValue;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${asset.name}</strong></td>
            <td><span class="text-secondary">${asset.category}</span></td>
            <td>${asset.date}</td>
            <td>${asset.qty}</td>
            <td>€${asset.buyPrice.toFixed(2)}</td>
            <td>€${asset.currentPrice.toFixed(2)}</td>
            <td>€${investedValue.toFixed(2)}</td>
            <td>€${currentValue.toFixed(2)}</td>
            <td class="${plEuros >= 0 ? 'text-green' : 'text-red'}">€${plEuros.toFixed(2)}</td>
            <td class="${plEuros >= 0 ? 'text-green' : 'text-red'}">${plPercent.toFixed(2)}%</td>
            <td><button class="btn-delete" onclick="deleteAsset(${asset.id})">Elimina</button></td>
        `;
        tbody.appendChild(tr);
    });

    // Aggiornamento BOX di riepilogo in alto
    document.getElementById("total-portfolio-value").innerText = `€${totalCurrent.toFixed(2)}`;
    const totalPL = totalCurrent - totalInvested;
    const totalPLPercent = totalInvested !== 0 ? (totalPL / totalInvested) * 100 : 0;
    
    const plElement = document.getElementById("total-portfolio-pl");
    plElement.innerText = `€${totalPL.toFixed(2)} (${totalPLPercent.toFixed(2)}%)`;
    plElement.className = totalPL >= 0 ? "text-green" : "text-red";

    updatePortfolioChart();
}

function deleteAsset(id) {
    portfolioData = portfolioData.filter(item => item.id !== id);
    saveAndRenderPortfolio();
}

function updatePortfolioChart() {
    const canvas = document.getElementById('portfolioChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Raggruppamento valori correnti degli asset per categoria
    const categoryTotals = {};
    portfolioData.forEach(asset => {
        const value = asset.qty * asset.currentPrice;
        categoryTotals[asset.category] = (categoryTotals[asset.category] || 0) + value;
    });

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    if (portfolioChartInstance) {
        portfolioChartInstance.destroy();
    }

    if (labels.length === 0) return;

    portfolioChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels.map(l => l.toUpperCase()),
            datasets: [{
                data: data,
                backgroundColor: ['#00b37e', '#3a86ff', '#ffb703', '#f75a68']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#f1f1f4' } } }
        }
    });
}

// ================= FUNCTIONS SEZIONE 2: RISK CALCULATOR & POSITION SIZING =================
function initRiskCalculator() {
    const inputs = ['total-capital', 'risk-percent', 'entry-price', 'stop-loss'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener("input", runPositionSizingCalculations);
    });
}

function runPositionSizingCalculations() {
    const capital = parseFloat(document.getElementById("total-capital").value) || 0;
    const riskPercent = parseFloat(document.getElementById("risk-percent").value) || 0;
    const entry = parseFloat(document.getElementById("entry-price").value) || 0;
    const stop = parseFloat(document.getElementById("stop-loss").value) || 0;

    const warningBox = document.getElementById("risk-warning");
    const containerCard = document.getElementById("position-sizing-card");

    if (capital > 0 && riskPercent > 0 && entry > stop && stop > 0) {
        // Formule matematiche richieste
        const riskPerShare = entry - stop;
        const maxRiskEuros = capital * (riskPercent / 100);
        const maxQty = maxRiskEuros / riskPerShare;

        document.getElementById("risk-per-share").innerText = `€${riskPerShare.toFixed(2)}`;
        document.getElementById("max-risk-euros").innerText = `€${maxRiskEuros.toFixed(2)}`;
        document.getElementById("max-qty").innerText = Math.floor(maxQty);

        // Se la percentuale impostata supera la soglia del 2% evidenzia in rosso e mostra alert
        if (riskPercent > 2) {
            warningBox.classList.remove("hide");
            containerCard.classList.add("border-danger-alert");
        } else {
            warningBox.classList.add("hide");
            containerCard.classList.remove("border-danger-alert");
        }
    } else {
        document.getElementById("risk-per-share").innerText = "€0.00";
        document.getElementById("max-risk-euros").innerText = "€0.00";
        document.getElementById("max-qty").innerText = "0";
        warningBox.classList.add("hide");
        containerCard.classList.remove("border-danger-alert");
    }
}

// ================= FUNCTIONS SEZIONE 2b: RISK QUIZ LOGIC =================
function initQuiz() {
    currentQuizIndex = 0;
    quizTotalScore = 0;
    document.getElementById("quiz-result").classList.add("hide");
    document.getElementById("quiz-container").classList.remove("hide");
    renderQuizQuestion();

    document.getElementById("restart-quiz-btn").onclick = () => initQuiz();
}

function renderQuizQuestion() {
    const container = document.getElementById("quiz-container");
    container.innerHTML = "";

    if (currentQuizIndex < quizQuestions.length) {
        const step = quizQuestions[currentQuizIndex];
        
        const qTitle = document.createElement("h4");
        qTitle.className = "quiz-q";
        qTitle.innerText = `Domanda ${currentQuizIndex + 1} di ${quizQuestions.length}: ${step.q}`;
        container.appendChild(qTitle);

        step.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "quiz-ans-btn";
            btn.innerText = opt.text;
            btn.onclick = () => {
                quizTotalScore += opt.score;
                currentQuizIndex++;
                renderQuizQuestion();
            };
            container.appendChild(btn);
        });
    } else {
        evaluateQuizProfile();
    }
}

function evaluateQuizProfile() {
    document.getElementById("quiz-container").classList.add("hide");
    const resultDiv = document.getElementById("quiz-result");
    resultDiv.classList.remove("hide");

    let profile = "";
    let desc = "";
    let allocation = "";

    // Valutazione matematica dei punteggi accumulati sulle 7 domande
    if (quizTotalScore <= 13) {
        profile = "Conservativo";
        desc = "Dai priorità assoluta alla protezione del capitale. Non sopporti forti ribassi e preferisci crescite stabili e garantite nel tempo.";
        allocation = "70% obbligazioni / 20% ETF globali / 10% cash";
    } else if (quizTotalScore <= 26) {
        profile = "Bilanciato";
        desc = "Cerchi un perfetto equilibrio tra crescita a lungo termine e contenimento delle perdite di breve periodo.";
        allocation = "40% ETF globali / 40% obbligazioni / 10% cash / 10% commodities";
    } else {
        profile = "Aggressivo";
        desc = "Punti alla massima capitalizzazione possibile. Accetti forti scossoni di mercato e alta volatilità pur di raggiungere i tuoi obiettivi.";
        allocation = "60% azioni single / 20% ETF globali / 15% cripto / 5% cash";
    }

    document.getElementById("profile-type").innerText = profile;
    document.getElementById("profile-description").innerText = desc;
    document.getElementById("profile-allocation").innerText = allocation;
}

// ================= FUNCTIONS SEZIONE 3: BUDGET MENSILE LOGIC =================
function initBudget() {
    const form = document.getElementById("budget-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const item = {
            id: Date.now(),
            type: document.getElementById("budget-type").value,
            category: document.getElementById("budget-category").value,
            amount: parseFloat(document.getElementById("budget-amount").value)
        };

        budgetData.push(item);
        saveAndRenderBudget();
        form.reset();
    });

    renderBudget();
}

function saveAndRenderBudget() {
    localStorage.setItem('budgetHubData', JSON.stringify(budgetData));
    renderBudget();
}

function renderBudget() {
    const tbody = document.querySelector("#budget-table tbody");
    tbody.innerHTML = "";

    let totalIncome = 0;
    let totalExpenses = 0;
    let investmentsSpent = 0;

    budgetData.forEach(item => {
        if (item.type === "entrata") {
            totalIncome += item.amount;
        } else {
            totalExpenses += item.amount;
            if (item.category === "investimenti") {
                investmentsSpent += item.amount;
            }
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><span class="${item.type === 'entrata' ? 'text-green' : 'text-red'}" style="font-weight:bold;">${item.type.toUpperCase()}</span></td>
            <td>${item.category.toUpperCase()}</td>
            <td>€${item.amount.toFixed(2)}</td>
            <td><button class="btn-delete" onclick="deleteBudgetItem(${item.id})">Elimina</button></td>
        `;
        tbody.appendChild(tr);
    });

    // Calcoli automatici finanziari
    const balance = totalIncome - totalExpenses;
    const investmentRate = totalIncome > 0 ? (investmentsSpent / totalIncome) * 100 : 0;

    document.getElementById("total-income").innerText = `€${totalIncome.toFixed(2)}`;
    document.getElementById("total-expenses").innerText = `€${totalExpenses.toFixed(2)}`;
    
    const balanceEl = document.getElementById("monthly-balance");
    balanceEl.innerText = `€${balance.toFixed(2)}`;
    balanceEl.className = balance >= 0 ? "text-green" : "text-red";

    document.getElementById("investment-rate").innerText = `${investmentRate.toFixed(2)}%`;

    // Box dinamico con la dicitura esatta basata sul saldo positivo
    const investableBox = document.getElementById("investable-box");
    if (balance > 0) {
        investableBox.innerHTML = `💰 <strong>Questo mese puoi investire: ${balance.toFixed(2)} €</strong>`;
        investableBox.classList.remove("hide");
    } else {
        investableBox.classList.add("hide");
    }

    updateBudgetChart();
}

function deleteBudgetItem(id) {
    budgetData = budgetData.filter(item => item.id !== id);
    saveAndRenderBudget();
}

function updateBudgetChart() {
    const canvas = document.getElementById('budgetChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Raggruppamento spese per categoria (escluse le entrate dal grafico a torta spese)
    const expenseCategories = {};
    budgetData.forEach(item => {
        if (item.type === "spesa") {
            expenseCategories[item.category] = (expenseCategories[item.category] || 0) + item.amount;
        }
    });

    const labels = Object.keys(expenseCategories);
    const data = Object.values(expenseCategories);

    if (budgetChartInstance) {
        budgetChartInstance.destroy();
    }

    if (labels.length === 0) return;

    budgetChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels.map(l => l.toUpperCase()),
            datasets: [{
                data: data,
                backgroundColor: ['#3a86ff', '#ffb703', '#f75a68', '#9b5de5', '#00f5d4', '#ff006e', '#00b37e']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#f1f1f4' } } }
        }
    });
}
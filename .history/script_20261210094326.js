

let produced = 0;
let rejected = 0;
const goal = 1000;
let productionRunning = false;
let productionInterval = null;


const producedElement = document.getElementById("produced");
const rejectedElement = document.getElementById("rejected");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const progressDescription = document.getElementById("progressDescription");


const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const addButton = document.getElementById("addButton");
const rejectButton = document.getElementById("rejectButton");


function updateDashboard() {
    const percentage = Math.min((produced / goal) * 100, 100);


    producedElement.textContent = produced;
    rejectedElement.textContent = rejected;
    progressText.textContent = percentage.toFixed(1) + "%";
    progressBar.style.width = percentage + "%";


    progressDescription.textContent =
        ${produced} de ${goal} peças produzidas;
}


function addEvent(message) {
    const eventLog = document.getElementById("eventLog");
    const item = document.createElement("li");


    const time = new Date().toLocaleTimeString("pt-BR");


    item.textContent = [${time}] ${message};


    eventLog.prepend(item);


    // Mantém apenas os 10 eventos mais recentes.
    while (eventLog.children.length > 10) {
        eventLog.removeChild(eventLog.lastElementChild);
    }
}


function updateButtons() {
    startButton.disabled = productionRunning;
    stopButton.disabled = !productionRunning;
    addButton.disabled = !productionRunning;
    rejectButton.disabled = !productionRunning;
}


function startProduction() {
    if (productionRunning) return;


    if (produced >= goal) {
        addEvent("Meta de produção já atingida.");
        return;
    }


    productionRunning = true;


    updateButtons();


    document.getElementById("systemStatus").textContent =
        "Produção em andamento";


    addEvent("Linha de produção iniciada.");


    productionInterval = setInterval(() => {
        if (produced < goal) {
            produced++;
            updateDashboard();


            if (produced === goal) {
                stopProduction();
                addEvent("Meta de produção atingida!");
            }
        }
    }, 2000);
}


function stopProduction() {
    if (!productionRunning) return;


    clearInterval(productionInterval);
    productionInterval = null;


    productionRunning = false;


    updateButtons();


    document.getElementById("systemStatus").textContent =
        "Produção parada";


    addEvent("Linha de produção parada.");
}


function registerPiece() {
    if (!productionRunning) return;


    if (produced >= goal) {
        stopProduction();
        addEvent("Meta de produção atingida!");
        return;
    }


    produced++;
    updateDashboard();


    addEvent("Peça produzida manualmente.");


    if (produced >= goal) {
        stopProduction();
        addEvent("Meta de produção atingida!");
    }
}


function registerReject() {
    if (!productionRunning) return;


    rejected++;
    updateDashboard();


    addEvent("Peça rejeitada registrada.");
}


function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString("pt-BR");
}


startButton.addEventListener("click", startProduction);
stopButton.addEventListener("click", stopProduction);
addButton.addEventListener("click", registerPiece);
rejectButton.addEventListener("click", registerReject);


updateDashboard();
updateButtons();
updateClock();


setInterval(updateClock, 1000);
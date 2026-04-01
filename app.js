const PDF_CLIENTS = [
    { nome: "PrevMotoCar", meta: 4, dia: "20", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Fábio Cell", meta: 4, dia: "20", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "LifeTech", meta: 4, dia: "20", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Kerginaldo", meta: 4, dia: "20", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "PrevCar", meta: 4, dia: "21", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Via Med.", meta: 4, dia: "21", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Tomix", meta: 4, dia: "21", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Grigório", meta: 2, dia: "21", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "AutoPosto", meta: 4, dia: "SEM DATA FIXA", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Thyago Nunes", meta: 4, dia: "SEM DATA FIXA", turno: "tarde", obs: "", status: "a_produzir" }, // Default turno
    { nome: "Asc", meta: 4, dia: "SEM DATA FIXA", turno: "tarde", obs: "", status: "a_produzir" },
    { nome: "Arena Prime", meta: 2, dia: "SEM DATA FIXA", turno: "noite", obs: "NOITE", status: "a_produzir" },
    { nome: "JF Mota", meta: 4, dia: "22", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "CMC", meta: 4, dia: "22", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Madeireira 3 ir.", meta: 2, dia: "22", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Inova Odonto", meta: 4, dia: "ÚLTIMO SÁBADO DO MÊS", turno: "manha", obs: "SÁBADO(MANHÃ) JAGUARIBE", status: "a_produzir" },
    { nome: "BotoPremium", meta: 8, dia: "22", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "São Lucas", meta: 4, dia: "ÚLTIMA SEMANA DO MÊS", turno: "tarde", obs: "PAU DOS FERROS", status: "a_produzir" },
    { nome: "Odonto Icó", meta: 2, dia: "23", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Super Vale", meta: 8, dia: "23", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "AABB", meta: 4, dia: "23", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "BatePapo", meta: 2, dia: "23", turno: "noite", obs: "NOITE", status: "a_produzir" },
    { nome: "Dio", meta: 4, dia: "24", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Icó Balas", meta: 2, dia: "24", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "FarmaFórmula", meta: 4, dia: "SEM DATA", turno: "tarde", obs: "", status: "a_produzir" },
    { nome: "Super Farma", meta: 8, dia: "ÚLTIMA SEMANA DO MÊS", turno: "tarde", obs: "LAVRAS DA MANGABEIRA", status: "a_produzir" },
    { nome: "Óptica Visão", meta: 4, dia: "27", turno: "tarde", obs: "IGUATU/ICÓ", status: "a_produzir" },
    { nome: "Ícone Store", meta: 4, dia: "27", turno: "tarde", obs: "TARDE", status: "a_produzir" },
    { nome: "Pop Cone", meta: 2, dia: "29", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Zé Paraibano", meta: 4, dia: "27", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "Agrodrone", meta: 4, dia: "ÚLTIMA SEMANA DO MÊS", turno: "tarde", obs: "CEDRO", status: "a_produzir" },
    { nome: "Thigoline", meta: 2, dia: "29", turno: "manha", obs: "MANHÃ", status: "a_produzir" },
    { nome: "MXS", meta: 4, dia: "SÓ EDIÇÃO", turno: "tarde", obs: "SÓ EDIÇÃO", status: "em_producao" },
    { nome: "Norberdson", meta: 4, dia: "MANHÃ", turno: "manha", obs: "IGUATU", status: "a_produzir" }
];

/* SETUP GLOBAL E DADOS */
const MESES = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
let dataStore = {};
let currentMonth = "Janeiro";
let draggedCustomer = null;

document.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("teraLoggedUser");
    if(savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            if(AUTH_USERS[currentUser.username]) {
                showApp();
            }
        } catch(e) {}
    }

    initData();

    const isDark = localStorage.getItem("teraTheme") === "dark";
    if(isDark) document.documentElement.classList.add("dark");
    document.getElementById("darkModeBtn").addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
        localStorage.setItem("teraTheme", document.documentElement.classList.contains("dark") ? "dark" : "light");
    });

    const selector = document.getElementById("monthSelector");
    MESES.forEach(m => {
        const opt = document.createElement("option");
        opt.value = opt.textContent = m;
        selector.appendChild(opt);
    });
    const today = new Date();
    currentMonth = MESES[today.getMonth()];
    selector.value = currentMonth;
    
    selector.addEventListener("change", (e) => {
        currentMonth = e.target.value;
        renderMonth();
    });

    document.getElementById("customerForm").addEventListener("submit", handleCustomerSubmit);
    
    document.getElementById("searchInput").addEventListener("input", (e) => {
        renderCustomers(e.target.value.toLowerCase());
        renderProductionTable(e.target.value.toLowerCase());
    });

    renderMonth();
});

/* --- SPA VIEW LOGIC --- */
function switchView(viewId, menuBlock) {
    document.querySelectorAll('.view-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(item => {
        item.className = "menu-item flex items-center justify-between px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors";
    });
    document.getElementById(viewId).classList.add('active');
    if(menuBlock) {
        menuBlock.className = "menu-item flex items-center justify-between px-4 py-2.5 rounded-xl bg-primary text-slate-900 font-bold transition-colors shadow-sm";
    }
}

/* --- LOGIN LOGIC --- */
let AUTH_USERS = {};

function initSystemUsers() {
    const saved = localStorage.getItem("teraUsersData");
    if(saved) {
        AUTH_USERS = JSON.parse(saved);
        if(!AUTH_USERS["carlos@teramarketing.com"]) {
            // Safe fallback just in case data clears
            setupDefaultUsers();
        }
    } else {
        setupDefaultUsers();
    }
}

function setupDefaultUsers() {
    AUTH_USERS = {
        "carlos@teramarketing.com": { email: "carlos@teramarketing.com", nome: "Carlos Gletison", cargo: "Administrador", pass: "Tera@Admin2026", role: "admin", avatar: "" },
        "anderson@teramarketing.com": { email: "anderson@teramarketing.com", nome: "Anderson", cargo: "Administrador", pass: "Tera@Admin2026", role: "admin", avatar: "" },
        "hugo@teramarketing.com": { email: "hugo@teramarketing.com", nome: "Hugo", cargo: "Video Maker e Editor", pass: "Tera#Edit2026", role: "editor", avatar: "" },
        "lucas@teramarketing.com": { email: "lucas@teramarketing.com", nome: "Lucas", cargo: "Video Maker e Editor", pass: "Tera#Edit2026", role: "editor", avatar: "" }
    };
    localStorage.setItem("teraUsersData", JSON.stringify(AUTH_USERS));
}

initSystemUsers();
let currentUser = null;

function renderUserProfile() {
    if (!currentUser) return;
    document.getElementById("sidebarName").innerHTML = currentUser.nome.replace(' ', '<br>');
    document.getElementById("sidebarRole").innerText = currentUser.cargo;
    
    const avatarUrl = currentUser.avatar ? currentUser.avatar : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.nome)}&background=random`;
    document.getElementById("sidebarAvatar").src = avatarUrl;
    
    // Hide menu items
    if(currentUser.role !== 'admin') {
        document.getElementById('menuTeam').style.display = 'none';
        if(document.getElementById('view-team').classList.contains('active')) {
            switchView('view-dashboard', document.getElementById('menuDashboard'));
        }
    } else {
        document.getElementById('menuTeam').style.display = 'flex';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const userInput = document.getElementById('email').value.trim().toLowerCase();
    const passwordInput = document.getElementById('password').value;
    const errorMsg = document.getElementById('loginError');
    
    if (AUTH_USERS[userInput] && AUTH_USERS[userInput].pass === passwordInput) {
        currentUser = AUTH_USERS[userInput];
        currentUser.email = userInput;
        localStorage.setItem('teraLoggedUser', JSON.stringify(currentUser));
        
        errorMsg.classList.add("hidden");
        showApp();
        showToast("Bem-vindo ao Tera Gestão!");
    } else {
        errorMsg.classList.remove("hidden");
        errorMsg.innerText = "E-mail ou senha inválidos.";
    }
}

function showApp() {
    renderUserProfile();
    renderTeamGrid();
    document.getElementById('loginScreen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('appScreen').style.display = 'flex';
        setTimeout(() => {
            document.getElementById('appScreen').classList.add('active');
            const defaultMenu = document.querySelector('[onclick*="view-customers"]');
            if (defaultMenu) {
                switchView('view-customers', defaultMenu);
            }
        }, 50);
    }, 400);
}

function logoutUser() {
    localStorage.removeItem('teraLoggedUser');
    currentUser = null;
    document.getElementById('appScreen').classList.remove('active');
    setTimeout(() => {
        document.getElementById('appScreen').style.display = 'none';
        document.getElementById('loginScreen').style.display = 'flex';
        setTimeout(() => document.getElementById('loginScreen').style.opacity = '1', 50);
    }, 500);
}

/* --- PERSISTÊNCIA DADOS (JSON 12 MESES) --- */
function initData() {
    const saved = localStorage.getItem("teraGestaoData");
    
    // Auto-wipe old dummy data to ensure PDF_CLIENTS loads without user needing to clear browser cache manually
    let parsedSaved = null;
    let totalClientes = 0;
    try {
        if(saved) {
            parsedSaved = JSON.parse(saved);
            MESES.forEach(m => {
                if(parsedSaved.meses && parsedSaved.meses[m] && parsedSaved.meses[m].clientes) {
                    totalClientes += parsedSaved.meses[m].clientes.length;
                }
            });
        }
    } catch(e) {}

    // Force initialization if the data structure seems incredibly small (less than 10 total clients meaning they didn't get the PDF ones)
    if (parsedSaved && totalClientes > 10) {
        dataStore = parsedSaved;
        // Migration to ensure status fields exist
        MESES.forEach(m => {
            if(!dataStore.meses[m]) dataStore.meses[m] = { clientes: [] };
            dataStore.meses[m].clientes.forEach(c => {
                if(!c.status) c.status = "a_produzir";
            });
        });
        saveData();
    } else {
        const defaultData = { ano: 2026, meses: {} };
        MESES.forEach(mes => {
            defaultData.meses[mes] = { clientes: [] };
            
            // Injeta a base bruta do PDF predefinida para ABSOLUTAMENTE TODOS OS MESES
            defaultData.meses[mes].clientes = PDF_CLIENTS.map(c => ({...c, id: generateId()}));
        });
        
        dataStore = defaultData;
        saveData();
    }
}
function saveData() { localStorage.setItem("teraGestaoData", JSON.stringify(dataStore)); }
function generateId() { return Math.random().toString(36).substr(2, 9); }

/* --- RENDERING --- */
function renderMonth() {
    document.getElementById("searchInput").value = "";
    renderCustomers();
    updateMetrics();
    renderProductionTable();
}

function renderCustomers(filterText = "") {
    const columns = { a_produzir: [], em_producao: [], produzido: [] };
    const clientes = dataStore.meses[currentMonth].clientes || [];

    clientes.forEach(c => {
        if (!filterText || c.nome.toLowerCase().includes(filterText) || (c.obs && c.obs.toLowerCase().includes(filterText))) {
            if (c.status === "em_producao") {
                columns["em_producao"].push(c);
            } else if (c.status === "produzido") {
                columns["produzido"].push(c);
            } else {
                columns["a_produzir"].push(c);
            }
        }
    });

    Object.keys(columns).forEach(statusGroup => {
        const container = document.getElementById(`dropzone-${statusGroup}`);
        if(!container) return;
        container.innerHTML = "";
        
        const countB = document.getElementById(`count-${statusGroup}`);
        if(countB) countB.textContent = columns[statusGroup].length;

        columns[statusGroup].forEach(cliente => {
            container.appendChild(createCustomerCard(cliente));
        });
    });
}

function createCustomerCard(cliente) {
    const div = document.createElement("div");
    // Clean white card structure matching screenshot
    div.className = "customer-card bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 relative group flex flex-col gap-2";
    div.draggable = true;
    div.dataset.id = cliente.id;
    div.addEventListener("dragstart", handleDragStart);
    div.addEventListener("dragend", handleDragEnd);

    let displayTurn = cliente.turno === 'manha' ? 'Manhã' : (cliente.turno === 'tarde' ? 'Tarde' : 'Noite');
    
    // Status visual elements matching screenshot design constraints
    let statusLabel = {
        "a_produzir": "A Fazer",
        "em_producao": "Em Progresso",
        "produzido": "Finalizado"
    };

    let titleText = cliente.nome.toUpperCase();
    let subtitle = cliente.obs ? cliente.obs : "Audiovisual";

    let serviceBadgeColor = {
        "edição": "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/50",
        "gravação": "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/50",
        "ambos": "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-500 border border-yellow-200/50 dark:border-yellow-800/50"
    };
    const tipo = cliente.tipoServico || 'ambos';
    const tipoDisplay = tipo === 'ambos' ? 'Edição e Gravação' : (tipo.charAt(0).toUpperCase() + tipo.slice(1));

    div.innerHTML = `
        <div class="flex justify-between items-start mb-1">
            <div class="flex gap-2">
                <span class="${serviceBadgeColor[tipo]} font-bold text-[10px] px-2 py-0.5 rounded shadow-sm">${tipoDisplay}</span>
                ${cliente.status === 'produzido' ? '<span class="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 font-bold text-[10px] px-2 py-0.5 rounded">Entregue</span>' : ''}
            </div>
            <div class="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 -mt-1 -mr-1">
                <button onclick="openModal('${cliente.id}')" class="p-1 hover:text-primary text-slate-400 transition-colors"><span class="material-symbols-outlined text-[16px]">edit</span></button>
                <button onclick="deleteCustomer('${cliente.id}')" class="p-1 hover:text-red-500 text-slate-400 transition-colors"><span class="material-symbols-outlined text-[16px]">delete</span></button>
            </div>
        </div>
        
        <div class="mt-1">
            <h4 class="font-bold text-slate-900 dark:text-slate-100 text-[14px] leading-tight mb-1 truncate" title="${titleText}">${titleText}</h4>
            <p class="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">${subtitle.charAt(0).toUpperCase() + subtitle.slice(1).toLowerCase()}</p>
        </div>

        <div class="mt-2 mb-2">
            <span class="inline-block bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px] px-2 py-1 rounded truncate max-w-full">
                Meta: ${cliente.meta} Vídeos | ${displayTurn}
            </span>
        </div>

        <div class="mt-auto pt-2 flex items-end justify-between">
            <div class="flex items-center gap-2 overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(cliente.nome)}&background=random" class="w-5 h-5 rounded-full object-cover shrink-0">
                <span class="text-[11px] font-semibold text-slate-600 dark:text-slate-400 truncate">${cliente.nome}</span>
            </div>
            <span class="text-[10px] font-bold text-slate-400 dark:text-slate-500 shrink-0 ml-2">
                ${cliente.dia}
            </span>
        </div>
    `;
    return div;
}

function updateMetrics() {
    const clientes = dataStore.meses[currentMonth].clientes || [];
    let metrics = { a_produzir: 0, em_producao: 0, produzido: 0, vids_produzidos: 0, total_vids: 0 };
    
    clientes.forEach(c => { 
        metrics[c.status]++; 
        metrics.total_vids += parseInt(c.meta || 0);
        if(c.status === 'produzido') metrics.vids_produzidos += parseInt(c.meta || 0);
    });

    // Update Customer Flow Dashboard Elements
    if(document.getElementById("metrics-videos")) document.getElementById("metrics-videos").textContent = metrics.total_vids;
    if(document.getElementById("metrics-clients")) document.getElementById("metrics-clients").textContent = clientes.length;

    // Custom metrics for specific divs
    if(document.getElementById("dash-aproduzir")) document.getElementById("dash-aproduzir").textContent = metrics.a_produzir;
    if(document.getElementById("dash-emproducao")) document.getElementById("dash-emproducao").textContent = metrics.em_producao;
    if(document.getElementById("dash-produzido")) document.getElementById("dash-produzido").textContent = metrics.produzido;

    // Calculate percentage complete for Health metric
    let pct = "0%";
    if(metrics.total_vids > 0) {
        pct = Math.round((metrics.vids_produzidos / metrics.total_vids) * 100) + "%";
    }
    if(document.getElementById("dash-health")) document.getElementById("dash-health").textContent = pct;
}

function renderProductionTable(filterText = "") {
    const tableBody = document.getElementById("productionTableBody");
    if(!tableBody) return;
    
    tableBody.innerHTML = "";
    const clientes = dataStore.meses[currentMonth].clientes || [];

    const statusLabels = {
        "a_produzir": '<span class="px-2 py-1 rounded text-[10px] font-bold bg-slate-100 text-slate-500 uppercase tracking-wide">A Fazer</span>',
        "em_producao": '<span class="px-2 py-1 rounded text-[10px] font-bold bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-500 uppercase tracking-wide">Em Progresso</span>',
        "produzido": '<span class="px-2 py-1 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-500 uppercase tracking-wide">Finalizado</span>'
    };

    clientes.forEach(c => {
        if (!filterText || c.nome.toLowerCase().includes(filterText)) {
            const tr = document.createElement("tr");
            tr.className = "border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors";
            
            let dt = "-";
            if (c.status === "produzido" && c.dataConclusao) {
                dt = c.dataConclusao;
            }

            const tipo = c.tipoServico || 'ambos';
            const tipoDisplay = tipo === 'ambos' ? 'Edição e Gravação' : (tipo.charAt(0).toUpperCase() + tipo.slice(1));

            tr.innerHTML = `
                <td class="p-4 font-bold text-slate-800 dark:text-slate-200 text-sm">
                    ${c.nome}
                    <br><span class="font-normal text-[11.5px] text-slate-500">${c.obs ? c.obs + ' • ' : ''}${tipoDisplay}</span>
                </td>
                <td class="p-4 text-center font-bold text-slate-700 dark:text-slate-300 border-x border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30">
                    ${c.meta}
                </td>
                <td class="p-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    ${c.dia}
                </td>
                <td class="p-4 font-mono text-xs font-bold ${c.dataConclusao && c.status === 'produzido' ? 'text-emerald-600 dark:text-emerald-500' : 'text-slate-400 dark:text-slate-500'}">
                    ${dt}
                </td>
                <td class="p-4">${statusLabels[c.status]}</td>
                <td class="p-4">
                    <select onchange="updateClientStatus('${c.id}', this.value)" class="text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded p-1.5 outline-none font-medium text-slate-600 dark:text-slate-300 focus:border-primary shadow-sm">
                        <option value="a_produzir" ${c.status === 'a_produzir' ? 'selected' : ''}>A Fazer</option>
                        <option value="em_producao" ${c.status === 'em_producao' ? 'selected' : ''}>Em Progresso</option>
                        <option value="produzido" ${c.status === 'produzido' ? 'selected' : ''}>Finalizado</option>
                    </select>
                </td>
            `;
            tableBody.appendChild(tr);
        }
    });
}

function updateClientStatus(id, newStatus) {
    const c = dataStore.meses[currentMonth].clientes.find(x => x.id === id);
    if(c) {
        c.status = newStatus;
        if(newStatus === 'produzido') {
            const d = new Date();
            c.dataConclusao = d.toLocaleDateString('pt-BR');
        } else {
            c.dataConclusao = null;
        }
        saveData();
        renderMonth();
        showToast("Status atualizado!");
    }
}

/* --- CRUD AÇÕES MODAL KANBAN --- */
function openModal(id = null) {
    const modal = document.getElementById("customerModal");
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("active"), 10);
    const form = document.getElementById("customerForm");
    
    if (id) {
        document.getElementById("modalTitle").textContent = "Editar Cliente";
        const c = dataStore.meses[currentMonth].clientes.find(x => x.id === id);
        if (c) {
            document.getElementById("customerId").value = c.id;
            document.getElementById("custName").value = c.nome;
            document.getElementById("custShift").value = c.turno;
            document.getElementById("custGoal").value = c.meta;
            document.getElementById("custDay").value = c.dia;
            document.getElementById("custObs").value = c.obs || "";
            document.getElementById("custServiceType").value = c.tipoServico || "ambos";
        }
    } else {
        document.getElementById("modalTitle").textContent = "Novo Cliente";
        form.reset();
        document.getElementById("customerId").value = "";
        document.getElementById("custServiceType").value = "ambos";
    }
}
function closeModal() {
    const modal = document.getElementById("customerModal");
    modal.classList.remove("active");
    setTimeout(() => modal.style.display = "none", 200);
}

function handleCustomerSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("customerId").value;
    const payload = {
        nome: document.getElementById("custName").value.trim(),
        turno: document.getElementById("custShift").value,
        meta: parseInt(document.getElementById("custGoal").value),
        dia: document.getElementById("custDay").value.trim(),
        obs: document.getElementById("custObs").value.trim(),
        tipoServico: document.getElementById("custServiceType").value
    };
    if (id) {
        const idx = dataStore.meses[currentMonth].clientes.findIndex(c => c.id === id);
        if (idx > -1) {
            dataStore.meses[currentMonth].clientes[idx] = { ...dataStore.meses[currentMonth].clientes[idx], ...payload };
            showToast("Cliente atualizado.");
        }
    } else {
        payload.id = generateId();
        payload.status = "a_produzir";
        dataStore.meses[currentMonth].clientes.push(payload);
        showToast("Novo cliente salvo!");
    }
    saveData(); closeModal(); renderMonth();
}

function deleteCustomer(id) {
    if (confirm("Remover este cliente internamente?")) {
        const idx = dataStore.meses[currentMonth].clientes.findIndex(c => c.id === id);
        if (idx > -1) {
            dataStore.meses[currentMonth].clientes.splice(idx, 1);
            saveData(); renderMonth(); showToast("Removido.");
        }
    }
}
function duplicarMes() {
    const prevIndex = MESES.indexOf(currentMonth) - 1;
    if (prevIndex < 0) return alert("Janeiro é o primeiro mês. Não há mês anterior.");
    const pData = dataStore.meses[MESES[prevIndex]].clientes;
    if (pData.length === 0) return showToast(`Não há clientes em ${MESES[prevIndex]}.`);
    if (confirm(`Importar ${MESES[prevIndex]} para ${currentMonth}?`)) {
        pData.forEach(c => dataStore.meses[currentMonth].clientes.push({...c, id: generateId(), status: 'a_produzir', dataConclusao: null}));
        saveData(); renderMonth(); showToast(`Dados duplicados!`);
    }
}

/* --- DRAG DROP --- */
function handleDragStart(e) {
    draggedCustomer = this;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.dataset.id);
    setTimeout(() => this.classList.add('dragging'), 0);
}
function handleDragEnd() {
    this.classList.remove('dragging');
    draggedCustomer = null;
    document.querySelectorAll('[data-shift]').forEach(c => c.classList.remove('drag-over', 'ring-2', 'ring-primary'));
}
function allowDrop(e) { e.preventDefault(); }
function handleDragEnter(e) { e.preventDefault(); const d = e.target.closest('[data-shift]'); if(d) d.classList.add('drag-over', 'ring-2', 'ring-primary'); }
function handleDragLeave(e) {
    const d = e.target.closest('[data-shift]');
    if (d) {
        const rect = d.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top || e.clientY >= rect.bottom) { d.classList.remove('drag-over', 'ring-2', 'ring-primary'); }
    }
}
function handleDrop(e) {
    e.preventDefault();
    const d = e.target.closest('[data-shift]');
    if (d && draggedCustomer) {
        d.classList.remove('drag-over', 'ring-2', 'ring-primary');
        const newStatus = d.dataset.shift; // expected: a_produzir, em_producao, produzido
        const cId = draggedCustomer.dataset.id;
        const c = dataStore.meses[currentMonth].clientes.find(x => x.id === cId);
        if (c) {
            if (newStatus === 'a_produzir') {
                c.status = 'a_produzir';
                c.dataConclusao = null;
            } else if (newStatus === 'em_producao') {
                c.status = 'em_producao';
                c.dataConclusao = null;
            } else if (newStatus === 'produzido') {
                c.status = 'produzido';
                const date = new Date();
                c.dataConclusao = date.toLocaleDateString('pt-BR');
            }
            saveData(); 
            renderMonth();
        }
    }
}

/* --- CSV EXPORT --- */
function exportToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Mes,Nome,Turno,Meta (Videos),Dia Fixado,Status,Data Conclusao,Obs\n";
    
    MESES.forEach(mes => {
        const clientes = dataStore.meses[mes].clientes || [];
        clientes.forEach(c => {
            const statusStr = c.status === 'produzido' ? "Produzido" : (c.status === 'em_producao' ? "Em Producao" : "A Produzir");
            let row = [
                mes,
                c.nome || "",
                c.turno || "",
                c.meta || 0,
                c.dia || "",
                statusStr,
                c.dataConclusao || "",
                (c.obs || "").replace(/;/g,"-") // prevent csv collision
            ];
            csvContent += row.join(",") + "\n";
        });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Tera_Marketing_Relatorio.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Download do relatório CSV gerado!");
}

/* --- UI HELPER --- */
function showToast(msg) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMsg").textContent = msg;
    toast.classList.remove("opacity-0", "translate-y-20");
    setTimeout(() => toast.classList.add("opacity-0", "translate-y-20"), 3000);
}

/* --- GERENCIAMENTO DE EQUIPE --- */
function renderTeamGrid() {
    const grid = document.getElementById("teamGrid");
    grid.innerHTML = "";
    Object.keys(AUTH_USERS).forEach(email => {
        const u = AUTH_USERS[email];
        // Admins can edit others. Everyone can edit themselves.
        const canEdit = currentUser.role === 'admin' || currentUser.email === email;
        const btnEdit = canEdit ? `<button onclick="openProfileModal('${email}')" class="text-xs text-primary font-bold hover:underline transition-all active:scale-95 px-3 py-1 bg-primary/10 rounded-lg">Editar</button>` : '';
        
        const avatarUrl = u.avatar ? u.avatar : `https://ui-avatars.com/api/?name=${encodeURIComponent(u.nome)}&background=random`;

        grid.innerHTML += `
        <div class="bg-white dark:bg-slate-800 border ${currentUser.email === email ? 'border-primary shadow-md' : 'border-slate-200 dark:border-slate-700'} rounded-2xl p-5 hover:shadow-lg transition-all flex items-center gap-4 group">
            <div class="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0 shadow-inner group-hover:ring-2 group-hover:ring-primary/50 transition-all">
                <img src="${avatarUrl}" class="w-full h-full object-cover">
            </div>
            <div class="flex-1 overflow-hidden">
                <h4 class="font-bold text-slate-800 dark:text-white truncate">${u.nome}</h4>
                <p class="text-[11.5px] text-slate-500 truncate mt-0.5">${u.cargo}</p>
                <div class="mt-2.5 flex justify-between items-center gap-2">
                    <span class="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${u.role === 'admin' ? 'bg-primary/20 text-primary dark:text-primaryLight' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}">${u.role}</span>
                    ${btnEdit}
                </div>
            </div>
        </div>`;
    });
}

function openProfileModal(targetEmail) {
    const u = AUTH_USERS[targetEmail];
    if(!u) return;

    document.getElementById("profOriginalEmail").value = targetEmail;
    document.getElementById("profName").value = u.nome;
    document.getElementById("profEmail").value = u.email;
    document.getElementById("profCargo").value = u.cargo;
    document.getElementById("profRole").value = u.role;
    document.getElementById("profPass").value = u.pass;
    document.getElementById("profAvatar").value = u.avatar || "";

    // Bloqueios (Apenas Admin edita e-mail, cargo e função dos outros. O usuário só edita nome, foto e senha dele mesmo)
    const isAdmin = currentUser.role === 'admin';
    document.getElementById("profEmail").disabled = !isAdmin;
    document.getElementById("profCargo").disabled = !isAdmin;
    document.getElementById("profRole").disabled = !isAdmin;

    const modal = document.getElementById("profileModal");
    modal.style.display = "flex";
    setTimeout(() => document.getElementById("profileModalContent").classList.add("scale-100", "opacity-100"), 10);
}

function closeProfileModal() {
    const modalContent = document.getElementById("profileModalContent");
    modalContent.classList.remove("scale-100", "opacity-100");
    setTimeout(() => document.getElementById("profileModal").style.display = "none", 300);
}

function handleProfileSubmit(e) {
    e.preventDefault();
    const oldEmail = document.getElementById("profOriginalEmail").value;
    const newEmail = document.getElementById("profEmail").value.trim().toLowerCase();
    
    // Atualiza base
    const updated = {
        email: newEmail,
        nome: document.getElementById("profName").value.trim(),
        cargo: document.getElementById("profCargo").value.trim(),
        role: document.getElementById("profRole").value,
        pass: document.getElementById("profPass").value,
        avatar: document.getElementById("profAvatar").value.trim()
    };

    if(oldEmail !== newEmail) {
        delete AUTH_USERS[oldEmail];
    }
    AUTH_USERS[newEmail] = updated;
    localStorage.setItem("teraUsersData", JSON.stringify(AUTH_USERS));

    // Reflete ao usuário ativo se for o dele
    if(currentUser.email === oldEmail) {
        currentUser = updated;
        localStorage.setItem("teraLoggedUser", JSON.stringify(currentUser));
        renderUserProfile();
    }

    closeProfileModal();
    if(document.getElementById('view-team').classList.contains('active')) {
        renderTeamGrid();
    }
    showToast("Perfil atualizado!");
}

const produtosBase = [
    {id:1,  nome:"Placa Fotovoltáica 10W",      categoria:"estrutura",   preco:36.00,  imagem:"midia/PlacaSolar.png", quantidade:4},
    {id:2,  nome:"Motor Nema 17",               categoria:"motor",       preco:28.50,  imagem:"midia/Nema17.png",     quantidade:2},
    {id:3,  nome:"Sensor LDR",                  categoria:"sensor",      preco:1.20,   imagem:"midia/LDR.png",        quantidade:10},
    {id:4,  nome:"Sensor DS18B20",              categoria:"sensor",      preco:6.60,   imagem:"midia/DS18B20.png",    quantidade:5},
    {id:5,  nome:"Sensor ACS712",               categoria:"sensor",      preco:16.30,  imagem:"midia/ACS712.png",     quantidade:3},
    {id:6,  nome:"Sensor ZMPT101B",             categoria:"sensor",      preco:12.90,  imagem:"midia/ZMPT101B.png",   quantidade:3},
    {id:7,  nome:"ESP32",                       categoria:"controlador", preco:40.50,  imagem:"midia/esp32.png",      quantidade:2},
    {id:8,  nome:"Módulo Cartão SD",            categoria:"controlador", preco:8.40,   imagem:"midia/microsd.png",    quantidade:4},
    {id:9,  nome:"Driver L9110s (Ponte H)",     categoria:"eletronica",  preco:6.50,   imagem:"midia/PonteH.png",     quantidade:2},
    {id:10, nome:"Resistor 4K7",                categoria:"eletronica",  preco:0.80,   imagem:"midia/4k7.png",        quantidade:20},
    {id:11, nome:"Perfil Metalon 20x20",        categoria:"estrutura",   preco:120.00, imagem:"midia/EstruturA.png",  quantidade:6}
];

// Carrega carrinho persistido e filtra itens inválidos
let carrinho = JSON.parse(localStorage.getItem("solarlab_cart") || "[]");
carrinho = carrinho.filter(item =>
    item && item.id && item.quantidade > 0 && produtosBase.find(p => p.id === item.id)
);

// Reconstrói o estoque sempre a partir do valor base menos o que está no carrinho.
// Isso garante consistência mesmo se o localStorage ficou corrompido ou desatualizado.
let estoque = {};
produtosBase.forEach(p => {
    const noCarrinho = carrinho.find(i => i.id === p.id);
    const qtdNoCarrinho = noCarrinho ? noCarrinho.quantidade : 0;
    estoque[p.id] = p.quantidade - qtdNoCarrinho;
});

// Salva tudo recalculado
localStorage.setItem("solarlab_estoque", JSON.stringify(estoque));
localStorage.setItem("solarlab_cart",    JSON.stringify(carrinho));

let filtroAtivo = "todos";

// --- Utilitários ---

function salvarTudo() {
    localStorage.setItem("solarlab_cart",    JSON.stringify(carrinho));
    localStorage.setItem("solarlab_estoque", JSON.stringify(estoque));
    document.dispatchEvent(new Event("cartUpdated"));
}

function totalCarrinho() {
    // Soma as quantidades de cada item no carrinho
    return carrinho.reduce((soma, item) => soma + item.quantidade, 0);
}

function atualizarContador() {
    document.getElementById("cartCount").textContent = totalCarrinho();
}

// --- Renderização ---

function renderizar() {
    const grid = document.getElementById("produtosGrid");
    const lista = filtroAtivo === "todos"
        ? produtosBase
        : produtosBase.filter(p => p.categoria === filtroAtivo);

    grid.innerHTML = lista.map(p => {
        const qtdDisponivel = estoque[p.id] ?? p.quantidade;
        return `
        <div class="product-card">
            <div class="product-image">
                <img src="${p.imagem}" alt="${p.nome}" style="object-fit:contain;padding:.75rem;">
            </div>
            <div class="product-info">
                <p class="product-category">${p.categoria}</p>
                <p class="product-name">${p.nome}</p>
                <p class="product-price">R$ ${p.preco.toFixed(2)}</p>
                <p class="product-stock" id="stock-${p.id}">Quantidade disponível: ${qtdDisponivel}</p>
                <div class="product-actions">
                    <button class="btn-add" style="width:100%"
                        ${qtdDisponivel === 0 ? "disabled" : ""}
                        onclick="adicionar(${p.id})">
                        ${qtdDisponivel === 0 ? "Esgotado" : "+ Adicionar ao Carrinho"}
                    </button>
                </div>
            </div>
        </div>`;
    }).join("");
}

// --- Adicionar ao carrinho ---

function adicionar(id) {
    const produto = produtosBase.find(x => x.id === id);
    if (!produto || estoque[id] <= 0) return;

    // Decrementa estoque
    estoque[id]--;

    // Verifica se o produto já está no carrinho
    const noCarrinho = carrinho.find(i => i.id === id);
    if (noCarrinho) {
        noCarrinho.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    salvarTudo();
    atualizarContador();
    renderizar();

    // Animação no estoque
    const estoqueEl = document.getElementById(`stock-${id}`);
    if (estoqueEl) {
        estoqueEl.classList.add("stock-update");
        setTimeout(() => estoqueEl.classList.remove("stock-update"), 300);
    }

    // Notificação
    const notif = document.createElement("div");
    notif.className = "product-added";
    notif.textContent = "✓ " + produto.nome + " adicionado!";
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// --- Filtros ---

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        filtroAtivo = btn.dataset.filter;
        renderizar();
    });
});

// --- Botão carrinho (legado — mantido oculto, substituído pelo ícone no menu) ---
var cartBtnEl = document.getElementById("cartBtn");
if (cartBtnEl) {
    cartBtnEl.addEventListener("click", function() {
        window.location.href = "carrinho.html";
    });
}

// --- Init ---

atualizarContador();
renderizar();

let carrinho = JSON.parse(localStorage.getItem("solarlab_cart") || "[]");
let estoque  = JSON.parse(localStorage.getItem("solarlab_estoque") || "{}");

// ─── Cupons disponíveis ────────────────────────────────────────────────────
// tipo: "produto"  → desconto % sobre o subtotal dos produtos
// tipo: "frete"    → desconto % sobre o valor do frete
const CUPONS = {
    "SOLAR10":  { desconto: 0.10, tipo: "produto", label: "10% off nos produtos"         },
    "IFSP20":   { desconto: 0.20, tipo: "produto", label: "20% off nos produtos"         },
    "LAB15":    { desconto: 0.15, tipo: "produto", label: "15% off nos produtos"         },
    "ENERGIA5": { desconto: 0.05, tipo: "produto", label: "5% off nos produtos"          },
    "FRETEGRATIS": { desconto: 1.00, tipo: "frete", label: "Frete grátis!"               },
};

// ─── Estado ────────────────────────────────────────────────────────────────
let cupomAtivo    = null;   // objeto do cupom aplicado
let freteValor    = 0;      // gerado uma vez por sessão

// ─── Frete aleatório por pedido ────────────────────────────────────────────
// Gera um frete entre R$8 e R$45, salvo na sessão para não mudar ao renderizar
function gerarFrete() {
    const salvo = sessionStorage.getItem("solarlab_frete");
    if (salvo !== null) return parseFloat(salvo);
    const valor = parseFloat((Math.random() * (45 - 8) + 8).toFixed(2));
    sessionStorage.setItem("solarlab_frete", valor);
    return valor;
}

freteValor = carrinho.length > 0 ? gerarFrete() : 0;

// ─── Formatação ────────────────────────────────────────────────────────────
function fmt(v) {
    return "R$ " + v.toFixed(2).replace(".", ",");
}

// ─── Persistência ──────────────────────────────────────────────────────────
function salvarTudo() {
    localStorage.setItem("solarlab_cart",    JSON.stringify(carrinho));
    localStorage.setItem("solarlab_estoque", JSON.stringify(estoque));
}

// ─── Totais ────────────────────────────────────────────────────────────────
function calcTotals() {
    const sub = carrinho.reduce((s, p) => s + p.preco * p.quantidade, 0);

    // Desconto nos produtos
    const descProduto = (cupomAtivo?.tipo === "produto")
        ? sub * cupomAtivo.desconto : 0;

    // Desconto no frete
    const descFrete = (cupomAtivo?.tipo === "frete")
        ? freteValor * cupomAtivo.desconto : 0;

    const freteComDesconto = Math.max(0, freteValor - descFrete);
    const total = sub - descProduto + freteComDesconto;

    document.getElementById("subtotal").textContent  = fmt(sub);
    document.getElementById("desconto").textContent  = fmt(descProduto);
    document.getElementById("frete").textContent     = freteValor > 0
        ? (descFrete > 0 ? fmt(freteComDesconto) + " ✓" : fmt(freteValor))
        : "—";
    document.getElementById("total").textContent     = fmt(total);
}

// ─── Renderização do carrinho ──────────────────────────────────────────────
function renderizar() {
    const lista = document.getElementById("carrinhoLista");
    const vazio = document.getElementById("carrinhoVazio");

    if (carrinho.length === 0) {
        lista.innerHTML = "";
        vazio.style.display = "";
        freteValor = 0;
        sessionStorage.removeItem("solarlab_frete");
        calcTotals();
        return;
    }

    vazio.style.display = "none";

    lista.innerHTML = carrinho.map(p => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${p.imagem}" alt="${p.nome}" style="object-fit:contain;padding:.5rem;">
            </div>
            <div class="cart-item-info">
                <p class="cart-item-name">${p.nome}</p>
                <p class="cart-item-category">${p.categoria}</p>
                <p class="cart-item-price">${fmt(p.preco * p.quantidade)}</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="ajustarQty(${p.id}, -1)">&#8722;</button>
                <span class="qty-value">${p.quantidade}</span>
                <button class="qty-btn" onclick="ajustarQty(${p.id}, +1)">+</button>
                <button class="remove-btn" onclick="removerTodos(${p.id})" title="Remover">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                    </svg>
                </button>
            </div>
        </div>`).join("");

    calcTotals();
}

// ─── Ajustar quantidade ────────────────────────────────────────────────────
function ajustarQty(id, delta) {
    const item = carrinho.find(p => p.id === id);
    if (!item) return;

    if (delta > 0) {
        if ((estoque[id] ?? 0) <= 0) { alert("Estoque insuficiente!"); return; }
        item.quantidade++;
        estoque[id]--;
    } else {
        item.quantidade--;
        estoque[id] = (estoque[id] ?? 0) + 1;
        if (item.quantidade <= 0) carrinho = carrinho.filter(p => p.id !== id);
    }

    salvarTudo();
    renderizar();
}

// ─── Remover todos ─────────────────────────────────────────────────────────
function removerTodos(id) {
    const item = carrinho.find(p => p.id === id);
    if (item) estoque[id] = (estoque[id] ?? 0) + item.quantidade;
    carrinho = carrinho.filter(p => p.id !== id);
    salvarTudo();
    renderizar();
}

// ─── Cupom ─────────────────────────────────────────────────────────────────
function aplicarCupom() {
    const codigo = document.getElementById("cupomInput").value.trim().toUpperCase();
    const cupom  = CUPONS[codigo];
    const msgEl  = document.getElementById("cupomMsg");

    if (!cupom) {
        msgEl.textContent = "❌ Cupom inválido.";
        msgEl.style.color = "var(--danger, #e74c3c)";
        cupomAtivo = null;
    } else {
        cupomAtivo = cupom;
        msgEl.textContent = "✅ " + cupom.label;
        msgEl.style.color = "var(--success, #27ae60)";
    }

    calcTotals();
}

// ─── Finalizar → redireciona para checkout ─────────────────────────────────
function finalizar() {
    if (carrinho.length === 0) { alert("Seu carrinho está vazio!"); return; }

    // Salva o valor do desconto na sessão para o checkout usar
    const sub      = carrinho.reduce((s, p) => s + p.preco * p.quantidade, 0);
    const desconto = cupomAtivo?.tipo === "produto" ? sub * cupomAtivo.desconto : 0;
    sessionStorage.setItem("solarlab_desconto", desconto.toFixed(2));

    window.location.href = "checkout.html";
}

// ─── Init ──────────────────────────────────────────────────────────────────
renderizar();

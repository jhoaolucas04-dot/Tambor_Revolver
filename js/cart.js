// Carrinho: guarda apenas IDs e quantidades. Os preços vêm do catálogo.
const chaveSacola = 'tambor-revolver-sacola-v1';
let sacola = {};
let produtosSacola = [];
try {
    const salvo = JSON.parse(localStorage.getItem(chaveSacola) || '{}');
    if (salvo && typeof salvo === 'object' && !Array.isArray(salvo)) sacola = salvo;
} catch { /* O site funciona mesmo se o armazenamento estiver bloqueado. */ }
function iniciarSacola(albuns) {
    produtosSacola = albuns;
    sacola = Object.fromEntries(albuns.filter(a => Number.isInteger(sacola[a.id]) && sacola[a.id] > 0).map(a => [a.id, Math.min(99, sacola[a.id])]));
    atualizarSacola();
    document.getElementById('clearCart').onclick = () => { sacola = {}; atualizarSacola(); };
    document.getElementById('checkout').onclick = () => {
        if (!Object.keys(sacola).length) return;
        sacola = {}; atualizarSacola();
        document.getElementById('checkoutStatus').textContent = 'Pedido demonstrativo concluído! Nenhuma cobrança foi realizada.';
    };
}
function adicionarSacola(album) {
    sacola[album.id] = Math.min(99, (sacola[album.id] || 0) + 1);
    atualizarSacola();
    document.getElementById('toastText').textContent = `${album.titulo} adicionado à sacola.`;
    if (window.bootstrap?.Toast) bootstrap.Toast.getOrCreateInstance(document.getElementById('cartToast')).show();
}
function atualizarSacola() {
    try { localStorage.setItem(chaveSacola, JSON.stringify(sacola)); } catch { /* armazenamento opcional */ }
    const lista = document.getElementById('cartItems');
    lista.replaceChildren();
    document.getElementById('checkoutStatus').textContent = '';
    let total = 0, quantidade = 0;
    produtosSacola.forEach(album => {
        const n = sacola[album.id] || 0;
        if (!n) return;
        total += Math.round(album.preco * 100) * n; quantidade += n;
        const linha = document.createElement('div'); linha.className = 'cart-item';
        const titulo = document.createElement('strong'); titulo.textContent = album.titulo;
        const valor = document.createElement('p'); valor.textContent = moeda.format(album.preco * n); valor.className = 'mb-2 text-body-secondary';
        const controles = document.createElement('div'); controles.className = 'd-flex gap-2 align-items-center flex-wrap';
        const contador = document.createElement('span'); contador.textContent = n;
        function botao(texto, acao, label) {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'btn button-outline btn-sm py-1 px-2'; b.textContent = texto; b.setAttribute('aria-label', label); b.onclick = acao; return b;
        }
        const menos = botao('−', () => { if (n === 1) delete sacola[album.id]; else sacola[album.id] = n - 1; atualizarSacola(); }, `Diminuir quantidade de ${album.titulo}`);
        const mais = botao('+', () => { sacola[album.id] = Math.min(99,n+1); atualizarSacola(); }, `Aumentar quantidade de ${album.titulo}`); mais.disabled = n >= 99;
        const remover = botao('Remover', () => { delete sacola[album.id]; atualizarSacola(); }, `Remover ${album.titulo}`);
        controles.append(menos, contador, mais, remover); linha.append(titulo, valor, controles); lista.append(linha);
    });
    if (!quantidade) lista.textContent = 'Sua sacola está vazia. Explore a coleção!';
    document.getElementById('cartCount').textContent = quantidade;
    document.getElementById('cartTotal').textContent = moeda.format(total / 100);
    document.getElementById('checkout').disabled = !quantidade;
    document.getElementById('clearCart').disabled = !quantidade;
}

// Elementos que usaremos para criar o catálogo e preencher o modal.
const catalogo = document.getElementById("album-list");
const modelo = document.getElementById("album-template");
const statusCatalogo = document.getElementById("catalogo-status");
const modal = document.getElementById("albumModal");
const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency", currency: "BRL"
});

// Busca os dados no JSON usando HTTP.
async function carregarAlbuns() {
    try {
        const resposta = await fetch("data/albums.json");
        if (!resposta.ok) {
            throw new Error(`Falha ao carregar o JSON: HTTP ${resposta.status}`);
        }
        const albuns = await resposta.json();
        if (!Array.isArray(albuns) || albuns.length === 0) {
            throw new Error("O JSON deve conter um array de álbuns.");
        }
        iniciarSacola(albuns);
        configurarModal(albuns);
        renderizarAlbuns(albuns);
        statusCatalogo.hidden = true;

        // Mensagem visível caso o JavaScript do Bootstrap não tenha carregado.
        if (typeof window.bootstrap?.Modal !== "function") {
            statusCatalogo.hidden = false;
            statusCatalogo.classList.add("erro");
            statusCatalogo.textContent = "Bootstrap não carregado: a sacola lateral pode falhar, mas os detalhes dos discos continuam disponíveis.";

        }
    } catch (erro) {
        console.error(erro);
        statusCatalogo.hidden = false;
        statusCatalogo.classList.add("erro");
        statusCatalogo.textContent = "Não foi possível carregar o catálogo. Confira data/albums.json e o console (F12).";
    }
}

// Clona o mesmo modelo HTML para cada objeto do array.
function renderizarAlbuns(albuns) {
    catalogo.replaceChildren();
    albuns.forEach(album => {
        const card = modelo.content.cloneNode(true);
        const imagem = card.querySelector(".album-cover");
        definirCapa(imagem, album);
        imagem.alt = `Capa do álbum ${album.titulo}`;

        // textContent insere os dados como texto, não como código HTML.
        card.querySelector(".album-info").textContent = `${album.ano} | ${album.genero}`;
        card.querySelector(".card-title").textContent = album.titulo;
        card.querySelector(".album-artista").textContent = album.artista;
        card.querySelector(".card-text").textContent = album.descricao;
        card.querySelector(".album-preco").textContent = moeda.format(album.preco);

        // O ID permite identificar o álbum quando seu botão abrir o modal.
        const conhecer = card.querySelector(".conhecer-album");
        conhecer.dataset.id = album.id;
        conhecer.addEventListener("click", () => abrirAlbum(album));
        card.querySelector(".comprar-album").addEventListener("click", () => {
            adicionarSacola(album);
        });
        catalogo.appendChild(card);
    });
}

// O diálogo nativo abre diretamente pelo clique, sem depender do Bootstrap.
function abrirAlbum(album) {
    try {
        preencherModal(album);
        if (!modal.open) modal.showModal();
        modal.querySelector('.modal-body').scrollTop = 0;
    } catch (erro) {
        console.error('Falha ao abrir álbum:', erro);
        statusCatalogo.textContent = 'Erro ao abrir o disco. Veja o console (F12).';
        statusCatalogo.hidden = false;
    }
}
function configurarModal() {
    modal.querySelectorAll('[data-fechar-album]').forEach(botao => {
        botao.addEventListener('click', () => modal.close());
    });
    modal.addEventListener('close', () => limparSpotify());
}

// Atualiza o único modal com os dados do álbum escolhido.
function preencherModal(album) {
    const imagem = document.getElementById("modalImagem");
    definirCapa(imagem, album);
    imagem.alt = `Capa do álbum ${album.titulo}`;
    document.getElementById("modalTitulo").textContent = album.titulo;
    document.getElementById("modalArtista").textContent = album.artista;
    document.getElementById("modalInfo").textContent = `${album.ano} | ${album.genero}`;
    document.getElementById("modalPreco").textContent = moeda.format(album.preco);
    document.getElementById("modalHistoria").textContent = album.historia?.trim() || "A história deste álbum está sendo preparada.";

    document.getElementById('modalProducao').textContent = album.producao;
    document.getElementById('modalCuriosidade').textContent = album.curiosidade;
    const fontes = document.getElementById('modalFontes');
    fontes.replaceChildren();
    (Array.isArray(album.fontes) ? album.fontes : []).forEach(url => {
        try {
        if (!/^https?:\/\//i.test(url)) return;
        const li = document.createElement('li'), a = document.createElement('a');
        a.href = url; a.textContent = new URL(url).hostname; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.append(a); fontes.append(li);
        } catch { /* Referência inválida não impede abrir o disco. */ }
    });
    // Limpa a lista anterior e cria uma linha para cada faixa.
    const lista = document.getElementById("modalFaixas");
    const faixas = Array.isArray(album.faixas) ? album.faixas : [];
    lista.replaceChildren();
    document.getElementById("faixasStatus").hidden = faixas.length > 0;
    faixas.forEach(faixa => {
        const item = document.createElement("li");
        item.textContent = faixa;
        const ouvir = document.createElement('a');
        ouvir.href = 'https://music.youtube.com/search?q=' + encodeURIComponent(album.artista + ' ' + faixa);
        ouvir.target = '_blank'; ouvir.rel = 'noopener noreferrer'; ouvir.textContent = 'Ouvir ↗'; ouvir.className = 'track-link';
        item.append(ouvir);
        lista.appendChild(item);
    });

    // Carrega o player do álbum selecionado.
    try { carregarSpotify(album); } catch (erro) {
        console.error(erro);
        document.getElementById("spotify-player").textContent = "Player indisponível. Use os links de cada faixa abaixo.";
    }

    // onclick substitui a ação anterior, evitando compras do álbum errado.
    document.getElementById("modalComprar").onclick = () => adicionarSacola(album);
}

// Se a capa original não estiver disponível, mostramos uma ilustração local.
function definirCapa(imagem, album) {
    // A capa local tem prioridade. Se faltar, tenta a fonte online.
    const opcoes = [album.imagem, album.imagemOnline, 'assets/images/placeholder.svg'].filter(Boolean);
    let indice = 0;
    imagem.onerror = () => {
        indice++;
        if (indice < opcoes.length) imagem.src = opcoes[indice];
        else imagem.onerror = null;
    };
    imagem.src = opcoes[0];
}

carregarAlbuns();

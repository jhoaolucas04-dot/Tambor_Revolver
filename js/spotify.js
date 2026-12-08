// Players oficiais. Somente um iframe permanece ativo de cada vez.
function limparSpotify() {
    document.getElementById('spotify-player').replaceChildren();
}
function carregarSpotify(album) {
    limparSpotify();
    const container = document.getElementById('spotify-player');
    const apple = album.appleUrl ? new URL(album.appleUrl) : null;
    const servicos = [
        ...(apple ? [{ nome: 'Apple Music · prévias', url: apple.href, embed: `https://embed.music.apple.com${apple.pathname}`, altura: 450 }] : []),
        { nome: 'Spotify', url: `https://open.spotify.com/album/${album.spotifyId}`, embed: `https://open.spotify.com/embed/album/${album.spotifyId}`, altura: 352 }
    ];
    const controles = document.createElement('div');
    controles.className = 'd-flex flex-wrap gap-2 mb-3';
    const area = document.createElement('div');
    const links = document.createElement('div');
    links.className = 'd-flex flex-wrap gap-3';
    function mostrar(servico) {
        area.replaceChildren();
        controles.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === servico.nome)));
        const player = document.createElement('iframe');
        player.src = servico.embed;
        player.title = `${servico.nome} — ${album.titulo}`;
        player.className = 'spotify-frame';
        player.style.height = `${servico.altura}px`;
        player.allow = 'autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture';
        player.allowFullscreen = true;
        area.append(player);
    }
    servicos.forEach(servico => {
        const botao = document.createElement('button');
        botao.type = 'button'; botao.className = 'btn button-outline'; botao.textContent = servico.nome;
        botao.addEventListener('click', () => mostrar(servico)); controles.append(botao);
        const link = document.createElement('a'); link.href = servico.url;
        link.target = '_blank'; link.rel = 'noopener noreferrer'; link.className = 'spotify-link';
        link.textContent = `Abrir no ${servico.nome.split(' ·')[0]} ↗`; links.append(link);
    });
    const youtube = document.createElement('a');
    youtube.href = 'https://music.youtube.com/search?q=' + encodeURIComponent(album.artista + ' ' + album.titulo);
    youtube.target = '_blank'; youtube.rel = 'noopener noreferrer'; youtube.className = 'spotify-link'; youtube.textContent = 'Buscar no YouTube Music ↗'; links.append(youtube);
    container.append(controles, links, area);
    area.className = "mt-3";
    mostrar(servicos.find(s => s.nome === 'Spotify') || servicos[0]);
}

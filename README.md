# Tambor Revolver — V1.2

Loja fictícia de discos. Atividade de Front-End, com HTML5, CSS3, Bootstrap 5 local, JavaScript e JSON. A introdução mantém a frase e os textos originais; a busca, os filtros e a ordenação foram removidos. A logo e o favicon estão em `assets/brand/`.

## Executar

No Linux, dentro da pasta que contém `index.html`:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Abra http://127.0.0.1:8080/ no Chrome ou Firefox. A versão aparece no rodapé. Não execute o servidor na pasta pessoal.

## Capas

Os seis arquivos locais têm prioridade. Coloque-os em `assets/images/`:

- `sgtppr.jpg`
- `thdarkside.jpg`
- `thdoors.jpg`
- `deeppurple.jpg`
- `queennig.jpg`
- `ledzeppelin.jpg`

Se não estiverem presentes, o navegador tenta as URLs de referência em `data/albums.json` (`imagemOnline`). Caso a fonte externa falhe, mostra uma capa ilustrativa local. As capas originais do estudante não estão disponíveis no ambiente em que esta versão foi construída. Para uso offline, copie as capas para os caminhos acima. O atualizador separado preserva os arquivos locais e pode recuperar cópias de pastas antigas.

Fontes alternativas das capas: Dominic Winter Auctions (Beatles), RareVinyl (Pink Floyd), Apple Music (The Doors), ProStudioMasters (Deep Purple), Spotify (Queen) e eBay (Led Zeppelin). Os URLs específicos constam no JSON. Direitos das capas pertencem aos respectivos titulares; verifique as permissões antes de publicar fora do contexto acadêmico.

## Organização

- `index.html`: estrutura, modelo dos cards, diálogo de detalhes e carrinho.
- `css/style.css`: identidade visual e ajustes de responsividade. O grid Bootstrap usa 1 coluna em telas pequenas, 2 a partir de 576px e 3 a partir de 992px.
- `data/albums.json`: seis álbuns, descrições, preços fictícios, histórias, faixas, fontes e IDs dos players.
- `js/app.js`: catálogo e diálogo nativo.
- `js/spotify.js`: players oficiais Spotify e Apple Music e links externos. A reprodução depende da internet, navegador e disponibilidade das plataformas; não é garantida. Fechar o diálogo remove o iframe. A lista de faixas é local.
- `js/cart.js`: carrinho demonstrativo com LocalStorage e checkout simulado.
- `vendor/bootstrap/`: Bootstrap 5 e licença. Não precisa modificar.

Não há pagamento real, conta de usuário, servidor de dados ou chave secreta. Os textos históricos podem ser substituídos pela pesquisa do estudante. Links em `fontes` fazem parte da referência histórica e musical.

# Tambor Revolver — Loja de Vinil

## Sobre o projeto

A Tambor Revolver é uma loja virtual fictícia de discos de vinil, desenvolvida como atividade avaliativa da disciplina de Front-End.

O projeto tem como proposta apresentar álbuns clássicos do rock, permitindo que o usuário conheça suas histórias, consulte suas faixas, escute músicas por meio de plataformas de streaming e simule a compra dos produtos.

O nome Tambor Revolver foi inspirado no álbum *Revolver*, lançado pelos Beatles em 1966, estabelecendo uma relação visual entre o tambor de um revólver e o formato circular de um disco de vinil.

A identidade visual combina elementos retrô e modernos, inspirados na cultura musical das décadas de 1960 e 1970.

## Objetivos

- Aplicar os conhecimentos adquiridos na disciplina de Front-End.
- Desenvolver uma interface responsiva, organizada e interativa.
- Trabalhar com componentes do Bootstrap 5.
- Compreender a manipulação dinâmica de elementos HTML com JavaScript.
- Integrar serviços externos de reprodução musical.
- Aplicar boas práticas de organização e documentação de código.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica da aplicação |
| CSS3 | Estilização e identidade visual |
| Bootstrap 5 | Componentes e responsividade |
| JavaScript | Interatividade e manipulação do DOM |
| JSON | Armazenamento das informações dos álbuns |
| Fetch API | Carregamento dos dados do catálogo |
| LocalStorage | Persistência do carrinho de compras |
| Spotify Embed | Integração musical |
| Apple Music Embed | Alternativa de reprodução musical |
| Git e GitHub | Versionamento do código-fonte |

## Catálogo

A loja apresenta seis álbuns que marcaram a história do rock.

| Álbum | Artista | Lançamento |
|---|---|---|
| Sgt. Pepper's Lonely Hearts Club Band | The Beatles | 1967 |
| The Dark Side of the Moon | Pink Floyd | 1973 |
| The Doors | The Doors | 1967 |
| Machine Head | Deep Purple | 1972 |
| A Night at the Opera | Queen | 1975 |
| Led Zeppelin IV | Led Zeppelin | 1971 |

## Funcionalidades

- Catálogo de produtos gerado dinamicamente.
- Apresentação das informações e dos preços dos álbuns.
- Consulta de histórias, curiosidades e faixas musicais.
- Integração com players oficiais de plataformas de streaming.
- Carrinho de compras demonstrativo.
- Adição e remoção de produtos.
- Alteração da quantidade de produtos.
- Cálculo automático do valor total.
- Armazenamento local do carrinho.
- Interface adaptável a computadores, tablets e celulares.

## Funcionamento da aplicação

### Catálogo dinâmico

As informações dos produtos são armazenadas em um arquivo JSON, separado da estrutura HTML.

Por meio da Fetch API, o JavaScript realiza a leitura desses dados e gera dinamicamente os cards dos produtos utilizando componentes do Bootstrap 5.

Essa abordagem permite adicionar ou modificar produtos sem a necessidade de repetir estruturas HTML.

### Manipulação do DOM

O JavaScript é responsável pela atualização dos elementos da interface de acordo com as ações realizadas pelo usuário.

Ao selecionar um álbum, a aplicação identifica o produto correspondente e apresenta suas informações em uma janela de detalhes reutilizável.

### Integração musical

A aplicação utiliza players incorporados do Spotify e do Apple Music por meio de elementos iframe criados dinamicamente.

Cada álbum possui suas próprias referências musicais, permitindo que o player correspondente seja carregado durante a interação do usuário.

Ao fechar a janela de detalhes, o player é removido para evitar que a reprodução permaneça ativa.

### Carrinho de compras

O carrinho utiliza JavaScript para gerenciar os produtos selecionados, atualizar suas quantidades e calcular o valor total da compra.

O LocalStorage permite preservar os produtos selecionados mesmo após a atualização da página.

### Responsividade

O sistema de grid do Bootstrap 5 organiza os produtos de acordo com o tamanho da tela.

| Dispositivo | Organização |
|---|---|
| Celular | 1 produto por linha |
| Tablet | 2 produtos por linha |
| Computador | 3 produtos por linha |

O CSS personalizado complementa o framework, garantindo a identidade visual e a adaptação dos demais elementos da interface.

## Organização do projeto

    tambor-revolver/
    ├── index.html
    ├── README.md
    ├── assets/
    │   ├── brand/
    │   └── images/
    ├── css/
    │   └── style.css
    ├── data/
    │   └── albums.json
    ├── js/
    │   ├── app.js
    │   ├── spotify.js
    │   └── cart.js
    └── vendor/
        └── bootstrap/

### Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| index.html | Estrutura principal da aplicação |
| style.css | Identidade visual, estilização e responsividade |
| albums.json | Dados dos produtos |
| app.js | Renderização do catálogo e gerenciamento dos detalhes |
| spotify.js | Integração com plataformas musicais |
| cart.js | Gerenciamento do carrinho de compras |
| vendor/ | Bibliotecas externas utilizadas no projeto |
| assets/ | Recursos visuais da aplicação |

A separação dos arquivos facilita a leitura, a manutenção e a evolução do código.

## Como executar o projeto

### 1. Clonar o repositório

    git clone https://github.com/jhoaolucas04-dot/Tambor_Revolver.git

### 2. Acessar o diretório

    cd Tambor_Revolver

### 3. Iniciar o servidor local

Com o Python 3 instalado, execute:

    python3 -m http.server 8080 --bind 127.0.0.1

### 4. Acessar a aplicação

Abra o navegador no seguinte endereço:

http://127.0.0.1:8080/

O servidor local permite o carregamento adequado do arquivo JSON através da Fetch API.

## Documentação do código

O código-fonte é organizado em blocos de responsabilidade, utilizando comentários explicativos para facilitar a compreensão das estruturas, funções e principais operações.

A aplicação utiliza conceitos como:

- Programação assíncrona.
- Manipulação do DOM.
- Eventos JavaScript.
- Arrays e objetos.
- Funções reutilizáveis.
- Armazenamento local.
- Separação de responsabilidades.
- Variáveis CSS.
- Media Queries.
- Flexbox e Grid.

## Referências técnicas

- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)
- [Spotify for Developers](https://developer.spotify.com/documentation/embeds)
- [Apple Music](https://music.apple.com/)
- [GitHub Docs](https://docs.github.com/)

## Considerações finais

A Tambor Revolver é um projeto de finalidade acadêmica, desenvolvido para aplicar conceitos de desenvolvimento Front-End em uma situação que simula uma loja virtual.

Os preços e as operações de compra são fictícios. A aplicação não realiza transações financeiras reais.

A reprodução musical depende da conexão com a internet, da disponibilidade das plataformas externas e da compatibilidade do navegador.

## Aluno

Jhoão Lucas Nascimento de Lima - Sistemas de Informação - 4MA
Matrícula: 01848181



[GitHub — jhoaolucas04-dot](https://github.com/jhoaolucas04-dot)
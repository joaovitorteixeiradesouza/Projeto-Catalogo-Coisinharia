document.addEventListener('DOMContentLoaded', () => {
    carregarConteudo();
    configurarMenuHamburguer();
});

// Carrega e exibe todo o conteúdo inicial da página a partir de dados.json
async function carregarConteudo() {
    try {
        const response = await fetch('dados.json');
        const dados = await response.json();
        exibirProdutos(dados.produtos);
        preencherFiltroCategorias(dados.produtos);
        exibirNovidades(dados.novidades);
    } catch (error) {
        console.error('Erro ao carregar o conteúdo da página:', error);
    }
}

// Exibe os cards dos produtos na página
function exibirProdutos(produtos) {
    const container = document.getElementById('card-container');
    container.innerHTML = ''; // Limpa o container antes de adicionar novos cards
    if (produtos.length == 0) {
        container.innerHTML = '<p>Nenhum produto encontrado.</p>';
        return;
    }

    produtos.forEach(produto => {
        const card = `
            <div class="card">
                <img src="${produto.imagem_url}" alt="Foto de ${produto.nome}">
                <div class="card-content">
                    <h3>${produto.nome}</h3>
                    <p class="price">${produto.preco}</p>
                    <p>${produto.descricao}</p>
                    <a href="${produto.link_compra}" target="_blank" class="card-link">Saiba mais</a>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Inicia a busca por produtos conforme o texto digitado e a categoria selecionada
async function iniciarBusca() {
    const termoBusca = document.getElementById('search-input').value.toLowerCase();
    
    // Pega o botão que está ativo no momento
    const botaoAtivo = document.querySelector('.category-btn.active');
    const categoriaSelecionada = botaoAtivo ? botaoAtivo.dataset.categoria : 'todos';

    try {
        const response = await fetch('dados.json');
        const dados = await response.json();
        
        const produtosFiltrados = dados.produtos.filter(produto => {
            const matchTexto = produto.nome.toLowerCase().includes(termoBusca);
            const matchCategoria = categoriaSelecionada === 'todos' || produto.categoria === categoriaSelecionada;
            return matchTexto && matchCategoria;
        });

        exibirProdutos(produtosFiltrados);
    } catch (error) {
        console.error('Erro ao buscar ou filtrar dados dos produtos:', error);
    }
}

// Preenche o select de categorias dinamicamente com base nos produtos disponíveis
function preencherFiltroCategorias(produtos) {
    const container = document.getElementById('filtro-categorias-container');
    container.innerHTML = ''; // Limpa container

    // Categorias únicas + opção 'todos' no início
    const categoriasUnicas = [...new Set(produtos.map(p => p.categoria))];
    const todasCategorias = ['todos', ...categoriasUnicas];

    todasCategorias.forEach(categoria => {
        const btn = document.createElement('button');
        btn.textContent = categoria === 'todos' ? 'Todos' : categoria;
        btn.classList.add('category-btn');
        btn.dataset.categoria = categoria; // Guarda o valor original no atributo data

        // Define 'Todos' como ativo inicialmente
        if (categoria === 'todos') btn.classList.add('active');

        // Adiciona evento de click
        btn.addEventListener('click', () => {
            // Remove a classe active de todos e adiciona no clicado
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            iniciarBusca(); // Refaz a busca
        });

        container.appendChild(btn);
    });
}

// Exibe as novidades na seção correspondente
function exibirNovidades(novidades) {
    const container = document.querySelector('.news-container');
    container.innerHTML = ''; // Limpa o container
    novidades.forEach(novidade => {
        const item = `
            <article class="news-item">
                <h3>${novidade.titulo}</h3>
                <p>${novidade.conteudo}</p>
            </article>
        `;
        container.innerHTML += item;
    });
}

// Configura o menu hamburguer para abrir/fechar em telas menores
function configurarMenuHamburguer() {
    const menuHamburger = document.querySelector('.menu-hamburger');
    const navLinks = document.getElementById('nav-links');
    menuHamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um item
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

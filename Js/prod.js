(() => {

    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    const adicionarProduto = (produto) => {

        carrinho.push(produto);

        localStorage.setItem(
            'carrinho',
            JSON.stringify(carrinho)
        );

        alert(`${produto.nome} adicionado ao carrinho!`);
    };

    const botoes = document.querySelectorAll('.carrinho');

    botoes.forEach((botao) => {

        botao.addEventListener('click', () => {

            const produto = {
                nome: botao.dataset.nome,
                preco: Number(botao.dataset.preco)
            };

            adicionarProduto(produto);

        });

    });

})();
(() => {

    let carrinho = [];

    const lista = document.getElementById('listaCarrinho');

    const totalElemento = document.getElementById('total');

    const botaoLimpar = document.querySelector('.clean');

    const mostrarCarrinho = () => {

        carrinho = JSON.parse(
            localStorage.getItem('carrinho')
        ) || [];

        let total = 0;

        lista.innerHTML = '';

        if (carrinho.length === 0) {

            lista.innerHTML = `
                <li class="lista2">
                    Carrinho vazio
                </li>
            `;

            totalElemento.textContent = '0,00';

            return;
        }


        carrinho.forEach((produto, indice) => {

            total += Number(produto.preco);

            lista.innerHTML += `
                <li class="lista2">

                    ${produto.nome} - R$ ${Number(produto.preco).toFixed(2).replace('.', ',')}

                    <button
                        type="button"
                        class="remove"
                        data-indice="${indice}"
                        aria-label="Remover produto"
                    >
                        <i class="bi bi-trash"></i>
                    </button>

                </li>
            `;

        });


        totalElemento.textContent = total.toFixed(2).replace('.', ',');

    };

    const removerProduto = (indice) => {

        carrinho = JSON.parse(
            localStorage.getItem('carrinho')
        ) || [];

        carrinho.splice(indice, 1);

        localStorage.setItem(
            'carrinho',
            JSON.stringify(carrinho)
        );

        mostrarCarrinho();

    };

    const limparCarrinho = () => {

        localStorage.removeItem('carrinho');

        carrinho = [];

        mostrarCarrinho();

    };

    lista.addEventListener('click', (evento) => {

        const botao = evento.target.closest('.remove');

        if (botao) {

            const indice = Number(botao.dataset.indice);

            removerProduto(indice);

        }

    });

    botaoLimpar.addEventListener('click', () => {

        limparCarrinho();

    });

    mostrarCarrinho();

})();
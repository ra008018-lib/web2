const preco = prompt("Digite o preco do produto: ");

    const valorVista = Number(preco) * 0.90;
    const valorParcela = Number(preco) / 3;

    alert(`Preco: R$ ${Number(preco).toFixed(2)}a Vista: R$ ${valorVista.toFixed(2)}Ou 3x de R$ ${valorParcela.toFixed(2)}`);
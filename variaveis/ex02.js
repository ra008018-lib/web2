 const valor_pizza = prompt("qual o valor da conta das pizzas? ");
    const numero_pessoas = prompt("qual o numero de pessoas? ");
    const valor_por_pessoa = Number(valor_pizza) / Number(numero_pessoas);
    alert(`O valor da conta e: R$ ${valor_pizza}\nO numero de pessoas e: ${numero_pessoas}\nO valor por pessoa e: R$ ${valor_por_pessoa.toFixed(2)}`)
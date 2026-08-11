const nota1 = prompt("Digite a pri nota: ");
    const nota2 = prompt("Digite a seg nota: ");

    const media = (Number(nota1) + Number(nota2)) / 2;

    alert(`pri Nota: ${Number(nota1).toFixed(1)} seg Nota: ${Number(nota2).toFixed(1)} Media: ${media.toFixed(1)}`)
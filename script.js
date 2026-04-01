function calcular(){
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);
    const Desconto = parseFloat(document.getElementById('desconto').value);

    const valorTaxa = preco * (taxaPorcentagem/100);
    const lucroBruto = (preco - Desconto) - valorTaxa;
    const lucroBrutoArredondado = Math.floor(lucroBruto);

    document.getElementById('out-taxa').innerText = "R$" + valorTaxa.toFixed(2);
    document.getElementById('out-desconto').innerText = "R$" + Desconto.toFixed(2);
        document.getElementById('out-lucro').innerText = "R$" + lucroBruto.toFixed(2);

    valorFinal= document.getElementById('out-lucro');
    valorFinal.innerText="R$" + lucroBrutoArredondado.toFixed(2);

    if (lucroBrutoArredondado <50) {
        valorFinal.style.color = "red";
    }else {
        valorFinal.style.color = "green";
    }
    
    document.getElementById('resultado').classList.remove('hidden');
}
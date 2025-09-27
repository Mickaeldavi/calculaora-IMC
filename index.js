const altura = document.querySelector('#height');
const peso = document.querySelector('#weight');
const btnCalcular = document.querySelector('#btnCalcular');
const resultado = document.querySelector('#result');

btnCalcular.addEventListener('click', function(){
    if(altura.value !== '' && peso.value !== ''){
        let imc = 'Seu IMC é: ' + (peso.value / (altura.value * altura.value)).toFixed(2);
        resultado.innerHTML = imc;
        resultado.style.color = 'white';
        resultado.style.textAlign = 'center';
        resultado.style.marginTop = '20px';
        
    }else{
        resultado.innerHTML = 'Preencha todos os campos!';
        //resultado.style.color = 'red';
    }
});
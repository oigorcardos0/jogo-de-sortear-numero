
function exibirTextoNaTela(tag,texto){

let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.2});
}

exibirTextoNaTela('p', 'Numeros sorteados: Nenhum ate agora');
function sortear(){
    let qtd = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    let numero;
    let sorteios = [] ;
  for(let i= 0;i<qtd; i++){
    
    numero = numeroAleatorio(de, ate);
    while ( sorteios.includes(numero)){
        numero= numeroAleatorio(de,ate);
    }
    sorteios.push(numero);
 
   document.getElementById('btn-reiniciar').removeAttribute('disabled');
    
  }
   let palavraNumeros = qtd > 1 ? 'numeros' : 'numero';
   let palavraSorteados =qtd>1 ? 'sorteados' : 'sorteado';
      let mensagemnumero = `${palavraNumeros} ${palavraSorteados}: ${sorteios} `;
     exibirTextoNaTela('p', mensagemnumero);
     
  
}
function numeroAleatorio(min,max){

  return Math.floor(Math.random()* (max-min)+ min);
 
  }
function limparCampo(){
  (document.getElementById('quantidade').value='');
  (document.getElementById('de').value='');
  (document.getElementById('ate').value='');
}




function reiniciar(){

    numero = numeroAleatorio();
     limparCampo();

    exibirTextoNaTela('p', 'Numeros sorteados: Nenhum ate agora');
    document.getElementById('btn-reiniciar').setAttribute('disabled', true);
}

function mudarCor(){
    //obter o elemento quadrado
    let quadrado = document.getElementById('quadrado')

    //modificando elemento
    quadrado.style.backgroundColor = 'red'
}

function mudarForma(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.borderRadius = "50%"
}

function voltar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.backgroundColor = 'lightblue'
    quadrado.style.borderRadius = '0'
    quadrado.style.height = '300px'
    quadrado.style.width = '300px'
    quadrado.style.transform = 'none'
    quadrado.style.backgroundImage = 'none'
}
function aumentar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.height = '600px'
    quadrado.style.width = '600px'
}
function diminuir(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.height = '100px'
    quadrado.style.width = '100px'
}
function girar(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.transform = 'rotate(40deg)'
}
function surpresa(){
    let quadrado = document.getElementById('quadrado')
    quadrado.style.backgroundImage = 'url(https://i.pinimg.com/originals/e5/be/42/e5be4293590321ef3a141fc0480247ca.gif)'
    quadrado.style.backgroundSize = '100% 100%'
}


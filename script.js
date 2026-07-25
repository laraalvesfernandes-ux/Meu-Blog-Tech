// Botão de trocar tema

const botaoTema = document.querySelector("#botao-tema");


botaoTema.addEventListener("click", function () {

    document.body.classList.toggle("tema-escuro");

});




// Curtidas e joinhas

const botoes = document.querySelectorAll(".curtir");


botoes.forEach(function (botao) {


    let curtiu = false;


    botao.addEventListener("click", function () {


        const contador = botao.querySelector("span");


        if (!curtiu) {


            contador.textContent =
            Number(contador.textContent) + 1;


            curtiu = true;


        } else {


            contador.textContent =
            Number(contador.textContent) - 1;


            curtiu = false;


        }


    });


});
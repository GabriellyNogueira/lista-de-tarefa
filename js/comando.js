

let contador = 0;
let input =  document.getElementById('tarefaInput');
let btnAdd = document.getElementById('btnAdd');
let main = document.getElementById('areaLista');

function addTarefa() {
    //pegar o valor digitado no input
    let valorInput = input.value;

    //se não for vazio, nem nulo nem indefinido
    if((valorInput !== "") && (valorInput !== null) && (valorInput !== undefined))  {

       ++contador;

        let novoItem = `<div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone" >
               <img class="sai" id="img_${contador}"  width="35" height="35" src="https://img.icons8.com/ios/50/circled.png" alt="circled"/>
            </div>
            <div onclick="marcarTarefa(${contador})" class="item-nome">${valorInput}</div>
            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete"><img  width="40" height="40" src="https://img.icons8.com/color/48/cancel--v1.png" alt="cancel--v1"/></button>
            </div>
        </div>`;
        // adicionar novo item no main
        main.innerHTML += novoItem;

        //zerar o input
        input.value = "";
        input.focus();
    }   
    }

    function deletar(id) {
        var tarefa = document.getElementById(id);
        tarefa.remove();
    }

function marcarTarefa(id) {
    var item = document.getElementById(id);
    var icone = document.getElementById('img_' + id);

    if(item.classList.contains("itemClicado")) {
        // desmarca
        item.classList.remove("itemClicado");
        icone.src = "https://img.icons8.com/ios/50/circled.png"; // volta para círculo

        

    } else {
        // marca
        item.classList.add("itemClicado");
        icone.src = "https://img.icons8.com/pulsar-gradient/48/filled-circle.png"; // troca para preenchido

        item.parentNode.appendChild(item); // move para o final da lista
    }
}

    input.addEventListener("keyup", function(event) {
        //13 é o código da tecla enter
        if(event.keyCode === 13) {
            event.preventDefault();
            addTarefa();
        }
    });
// adicionar task
// eliminar task
// task realizadas marcar como concluido

// adicionar task - funcao

// criar Elememntos
// asociar os elemento o seu parent

var inTarefas = document.querySelector("#inAdicionarTask");
var btApagar = document.querySelector("#apagarTask");
var outTarefas = document.querySelector("#outTarefas");

let tarefasAdicionadas = [];
let ultimaTask;
let pegarIndex;
let nova = "";
function adicionarTarefas() {
  var tarefa = inTarefas.value;
  if (tarefa == "") {
    alert("Nenhuma tarefa foi adicionada");
    inTarefas.focus();
    return;
  }

  let aside = document.createElement("aside");
  let paragrafo = document.createElement("p");
  let divisao = document.createElement("div");
  let imgCheck = document.createElement("img");
  let imgClose = document.createElement("img");

  verificarDuplicacaoTask(tarefa);

  if (nova == "") {
    aside.appendChild(paragrafo);
    aside.appendChild(divisao);
    divisao.appendChild(imgCheck);
    divisao.appendChild(imgClose);

    imgCheck.src = "./check.png";
    imgClose.src = "./close.png";
    imgCheck.className = "imgCheck";
    imgClose.className = "imgClose";

    paragrafo.className = "p";
    ultimaTask = paragrafo.textContent = tarefa;

    let taskCriada = outTarefas.appendChild(aside);
    tarefasAdicionadas.push(taskCriada);
    inTarefas.value = "";
    inTarefas.focus();
    // armazneamento()
  } else {
    return;
  }

  armazneamento()

  var buttonClose = document.querySelectorAll(".imgClose");
  buttonClose.forEach((elemento, index) => {
    elemento.addEventListener("click", eliminarTasks);
    pegarIndex = index;
    ultimaTask = "";
  });

  var check = document.querySelectorAll(".imgCheck");
  check.forEach((elemento, index) => {
    elemento.addEventListener("click", TasksConcluida);
    pegarIndex = index;
    ultimaTask = "";
  });
}

var btAdicionar = document.querySelector("#adicionarTask");
btAdicionar.addEventListener("click", adicionarTarefas);

// eliminar task

// o item selecionado eliminar da lista ao clicar no x
// deve pegar elemento
// verificar depois eliminar

function eliminarTasks(clicado) {
  pegarIndex;
  var elementoAPagar1 = clicado.target;
  elementoAPagar1.parentElement.parentElement.remove();
  tarefasAdicionadas.splice(pegarIndex);
  local()
}

// task concluida

// deve marcar sublinhado
// e mudar a cor
function TasksConcluida(clicado) {
  var elementoAPagar2 = clicado.target;

  var classElemento = elementoAPagar2.parentElement.parentElement.className = "sublinado";

  var classElemento = elementoAPagar2.parentElement.parentElement
  console.log(classElemento)

  // localStorage.setItem("sublinado", )

  // tarefasAdicionadas[pegarIndex].remove()
    local()
}

// verifica tarefa duplicada

function verificarDuplicacaoTask(tarefaPrincipal) {
  nova = "";
  outTarefas.querySelectorAll("aside").forEach((event, index) => {
    event.querySelectorAll("p").forEach((element) => {
      let verificarTask = element.textContent;

      if (tarefaPrincipal == verificarTask) {
        alert("Tarefa ja existe");
        nova = "Nova";
        inTarefas.value = "";
        inTarefas.focus();
      }
    });
  });

}

// armazenamento no local host

function armazneamento() {
  var item = "";
  for (var i = 0; i < tarefasAdicionadas.length; i++) {
    var e = tarefasAdicionadas[i];
    item += e.childNodes[0].textContent + ";";
  }

  localStorage.setItem("adicionar", item);
}

function itemArmazenado() {
if((!!localStorage.getItem("adicionar")) == undefined ){
alert("Nenhuma task aramzenada no LocalStorage")
}else{

  if((!!localStorage.getItem("adicionar")) == true ){

 var items = localStorage.getItem("adicionar").split(";");
    
    for (var k = 0; k < items.length; k++) {
    if (items[k] == "") {
      items.pop();
    } else {
      var tarefa = items[k];
      let aside = document.createElement("aside");
      let paragrafo = document.createElement("p");
      let divisao = document.createElement("div");
      let imgCheck = document.createElement("img");
      let imgClose = document.createElement("img");
      
      aside.appendChild(paragrafo);
      aside.appendChild(divisao);
      divisao.appendChild(imgCheck);
      divisao.appendChild(imgClose);
      
      imgCheck.src = "./check.png";
      imgClose.src = "./close.png";
      imgCheck.className = "imgCheck";
      imgClose.className = "imgClose";
      
      paragrafo.className = "p";
      ultimaTask = paragrafo.textContent = tarefa;
      
      let taskCriada = outTarefas.appendChild(aside);
      tarefasAdicionadas.push(taskCriada);
      inTarefas.value = "";
      inTarefas.focus();
    }
  }
}
  var buttonClose = document.querySelectorAll(".imgClose");
  buttonClose.forEach((elemento, index) => {
    elemento.addEventListener("click", eliminarTasks);
    pegarIndex = index;
    ultimaTask = "";
  });

  var check = document.querySelectorAll(".imgCheck");
  check.forEach((elemento, index) => {
    elemento.addEventListener("click", TasksConcluida);
    pegarIndex = index;
    ultimaTask = "";
  });
}
}


itemArmazenado();

function local(){


  var itemsApagar
  var item
  for (var i = 0; i < tarefasAdicionadas.length; i++) {
    itemsApagar = localStorage.getItem("adicionar").split(";");
    item = itemsApagar.splice(pegarIndex)
    var removeItem = itemsApagar[pegarIndex]
    localStorage.removeItem("adicionar")
  }
  localStorage.setItem("adicionar", item)
}
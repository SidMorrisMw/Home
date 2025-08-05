

let button=document.getElementById("mybutton");

let input=document.getElementById("input");

let tbody=document.getElementById("tbody");

function addTask(){

    let tr=document.createElement("tr");
    let td=document.createElement("td");

    if(input.value.trim()!==""){
      td.textContent=input.value;
      input.value="";
        tr.appendChild(td);
    tbody.appendChild(tr);
    }
    else{
        alert("Taskbox empty");
    }
      
}

function removeTask(){
    tbody.innerHTML="";
}
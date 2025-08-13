const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function addTask(){
    if(inputBox.value === ''){
        alert("Please add a goal in the search bar!");
}
else{
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
   
}
inputBox.value === "";
saveData(); 
}
listContainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
        alert(`Congratulation`);
    }

    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false); 

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

function displayMotivationalMessage(progress) {
    const motivationContainer = document.getElementById('motivation');
    motivationContainer.innerHTML = ''; // Clear previous message

    let message = '';

    if (progress == 0) {
        message = "Let's get started!";
    } else if (progress < 50) {
        message = "You're making progress, keep going!";
    } else if (progress < 100) {
        message = "You're more than halfway there!";
    } else {
        message = "Congratulations! You've achieved your goal!";
    }

    motivationContainer.innerHTML = `<p>${message}</p>`;
}

const myArray=["hello","welcome" ,"to the new word  pronounciation"]

let countEl = document.getElementById("count-el");
let count = 0;
let totalCount = 0;
let saveEl = document.getElementById("save-el");
let totalEl = document.getElementById("total-el");



function increment() {
    totalCount += 1;
    count += 1;
    countEl.innerText = count;  
    totalEl.textContent ="Total entries : " + totalCount;
}

function save() {
    let countStr = count + " - ";
    saveEl.textContent += countStr;// saveEl.textContent =saveEl.textContent + countStr 
    count = 0;// gia na midenizei otan patame save
    countEl.textContent = count;

    
}
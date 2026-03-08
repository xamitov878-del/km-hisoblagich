// let elInp = document.querySelector(".inp");
// let elBtn = document.querySelector(".btn");
// let elBold = document.querySelector(".strong");
// let elBold2 = document.querySelector(".strong2");
// let elBold3 = document.querySelector(".strong3");
// let elBold4 = document.querySelector(".strong4");

// elBtn.addEventListener("click", (e) => {

//     e.preventDefault()

//     let tezlikP = 3.6
//     let tezlikV = 20.1
//     let tezlikM = 70
//     let tezlikS = 800

//     let elInpVa = +elInp.value

//     elBold.textContent = elInpVa / tezlikP
//     elBold2.textContent = elInpVa / tezlikV
//     elBold3.textContent = elInpVa / tezlikM
//     elBold4.textContent = elInpVa / tezlikS

//     let piyodaMinut = ((elBold.textContent % 1) * 60).toFixed(0)
//     let velosipedMinut = ((elBold2.textContent % 1) * 60).toFixed(0)
//     let mashinaMinut = ((elBold3.textContent % 1) * 60).toFixed(0)
//     let samolyotMinut = ((elBold4.textContent % 1) * 60).toFixed(0)
    
//     elBold.textContent = `${(tezlikP).toFixed(0)} soat ${piyodaMinut} daqiqa`
//     elBold2.textContent = `${(tezlikV).toFixed(0)} soat ${velosipedMinut} daqiqa`
//     elBold3.textContent = `${(tezlikM).toFixed(0)} soat ${mashinaMinut} daqiqa`
//     elBold4.textContent = `${(tezlikS).toFixed(0)} soat ${samolyotMinut} daqiqa`
// })

let elInp = document.querySelector(".inp");
let elBtn = document.querySelector(".btn");
let elBold = document.querySelector(".strong");
let elBold2 = document.querySelector(".strong2");
let elBold3 = document.querySelector(".strong3");
let elBold4 = document.querySelector(".strong4");

elBtn.addEventListener("click", (e) => {
    e.preventDefault();

    let masofa = +elInp.value; 

    // Tezliklar (km/soat)
    let tezlikP = 3.6;
    let tezlikV = 20.1;
    let tezlikM = 70;
    let tezlikS = 800;

    function vaqtniHisobla(dist, speed, element) {
        let umumiySoat = dist / speed; 
        let soat = Math.floor(umumiySoat); 
        let minut = Math.round((umumiySoat % 1) * 60); 

        element.textContent = `${soat} soat ${minut} daqiqa`;
    }

    vaqtniHisobla(masofa, tezlikP, elBold);
    vaqtniHisobla(masofa, tezlikV, elBold2);
    vaqtniHisobla(masofa, tezlikM, elBold3);
    vaqtniHisobla(masofa, tezlikS, elBold4);
});


let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

 let homecount = 0

function addHomeOne(){
  homecount++
  homeEl.textContent = homecount
}

function addHomeTwo(){
 homecount+=2
  homeEl.textContent = homecount
}

function addHomeThree(){
    homecount+=3
  homeEl.textContent = homecount
}

let guestcount = 0
function addGuestOne(){
  guestcount++
  guestEl.textContent = guestcount
}

function addGuestTwo(){
 guestcount+=2
  guestEl.textContent = guestcount
}

function addGuestThree(){
    guestcount+=3
  guestEl.textContent = guestcount
}


function restart(){
    homeEl.textContent = 0
    guestEl.textContent = 0
}

function changeText(){

let popup = document.createElement("div");

popup.className="popup";

popup.innerHTML=`

<div class="popup-content">

<img src="https://cataas.com/cat/cute" alt="Котик">

<h2>🐱 Котик передає вам привіт також!</h2>

<button onclick="closePopup()">
Закрити
</button>

</div>

`;

document.body.appendChild(popup);

}

function closePopup(){

document.querySelector(".popup").remove();

}
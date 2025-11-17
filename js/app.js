function changeStatus(id) {
    let clickedGame = document.getElementById(`game-${id}`);
    let gameImage = clickedGame.querySelector(".dashboard__item__img");
    let buttonStatus = clickedGame.querySelector(".dashboard__item__button");
    let gameName = clickedGame.querySelector(".dashboard__item__name");

    if (gameImage.classList.contains('dashboard__item__img--rented')) {
        if (confirm(`Are you sure you want to return the game ${gameName.textContent}?`)) {
        gameImage.classList.remove('dashboard__item__img--rented');
        buttonStatus.classList.remove('dashboard__item__button--return');
        buttonStatus.innerHTML = 'Rent';
       }        
    } else {
        gameImage.classList.add('dashboard__item__img--rented');
        buttonStatus.classList.add('dashboard__item__button--return');
        buttonStatus.innerHTML = 'Return';
    }
}
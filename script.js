const mode = document.querySelector('#dark');

mode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');    
    mode.textContent = body.classList.contains('dark-mode') ? '☀️' : '🌙';
    mode.style.backgroundColor = body.classList.contains('dark-mode') ? 'white' : 'black';
});

function showPopUp() {
    const popUp = document.querySelector('.popUp');
    popUp.style.display = 'block';
}
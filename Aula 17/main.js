const animes = ['pers1', 'pers2', 'pers3', 'pers4', 'pers5', 'pers6'];

// estados 
let primeira = null;
let travado = false;
let jogadas = 0;
let acertos = 0;


// referencias
const movesEl = document.getElementById('moves');
const matchEl = document.getElementById('matches');
const area = document.getElementById('game');

// Embaralhar array
function embaralhar(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function criarCarta(nome) {
    const c = document.getElementById('button');
    c.className = 'card';
    c.dataset.person = nome;
    c.textContent = '?';
    c.onclick = () => virar(c);
    return c;
}

function atualizar() {
    movesEl.textContent = jogadas;
    matchEl.textContent = acertos;
}

function iniciar() {
    area.innerHTML = '';
    primeira = null;
    travado = false;
    jogadas = 0;
    acertos = 0;
    atualizar();
    embaralhar([...animes, ...animes])
        .forEach(h => area.appendChild(criarCarta(h)));
}
function virar(c) {
    if (travado || c.classList.contains('revelada')) ||
        c.classList.contains('acerta')) return;

    c.classList.add('revelada');
    c.innerHTML = `<img src=images/animes/${c.dataset.
        person}.png" alt="${c.dataset.person}"
    style="max.width:70%;">`;
}

if (!primeira) {
    primeira = c;
    return;
}

jogadas++;
atualizar();

if (primeira.dataset.person == c.dataset.person) {
    primeira.classList.add('certa');
    c.classList.add('certa');
    acretos++;
    primeira = null;
    atualizar();
    if (acertos == animes.length) {
        setTimeout(() => alert(`Fim! voce concluiu
        em ${jogadas} tentativas.`), 200);
    }
} else {
    travado = true;
    setTimeout(() => {
        esconder(primeira);
        esconder(c);
        primeira = null;
        travado = false;
    }, 800);
  } 
}

function esconder(c) {
    c.classList.remove('remove');
    c.textContent = '?';
}
document.getElementById('restarBtn').onclick =
iniciar;
window.addEventListener('DOMContentLoaded', iniciar);


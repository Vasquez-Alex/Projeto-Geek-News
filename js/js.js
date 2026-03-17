let contar = 1;

document.getElementById("radio1").checked = true;

setInterval(function(){
    nextImage();
}, 5000 )

function nextImage(){
    contar++;
    if(contar > 4){
        contar = 1;
    }

    document.getElementById("radio"+contar).checked = true;
}

// Navegação suave e destaque temporário dos destinos do menu #HELP
document.querySelectorAll('.header-nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event){
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (!target) return;

        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.add('highlight-temporaria');

        setTimeout(() => {
            target.classList.remove('highlight-temporaria');
        }, 1400);

        if (history.replaceState){
            history.replaceState(null, '', targetId);
        } else {
            window.location.hash = targetId;
        }
    })
});


    // Modo escuro #HELP
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('click', () => {
    // Verifica qual o tema atual
    const currentTheme = htmlElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'light');
        themeToggle.innerText = '🌙 Dark Mode';
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        themeToggle.innerText = '☀️ Light Mode';
    }
});


// Utilizei uma estrategia aprendida pela Etec, no qual envolve o básico para demonstrar a data e hora atual, e o clima de forma simples, sem API, para não correr o risco de não funcionar por conta do prazo curto.
function atualizarTempo() {
    const agora = new Date();
    const opcoesData = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dataFormatada = agora.toLocaleDateString('pt-BR', opcoesData);
    const horaFormatada = agora.toLocaleTimeString('pt-BR');

    document.getElementById('data-atual').innerText = dataFormatada.charAt(0).toUpperCase() + dataFormatada.slice(1);
    document.getElementById('hora-atual').innerText = ` | 🕒 ${horaFormatada}`;
}

setInterval(atualizarTempo, 1000);
atualizarTempo();


/// Agora o temporal sem API porque o przo está curto

const hora = new Date().getHours();
const climaSpan = document.getElementById('clima-atual');

if (hora >= 6 && hora < 12) {
    climaSpan.innerText = ' | 🌤️ São Paulo: 22°C';
} else if (hora >= 12 && hora < 18) {
    climaSpan.innerText = ' | ☀️ São Paulo: 28°C';
} else if (hora >= 18 && hora < 22) {
    climaSpan.innerText = ' | 🌆 São Paulo: 24°C';
} else {
    climaSpan.innerText = ' | 🌙 São Paulo: 20°C';
}

























/* document.querySelectorAll('.header-nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (!target) return;

        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.add('highlight-temporaria');

        setTimeout(() => {
            target.classList.remove('highlight-temporaria');
        }, 1400);

        if (history.replaceState) {
            history.replaceState(null, '', targetId);
        } else {
            window.location.hash = targetId;
        }
    });
}); */
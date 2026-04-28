// 1. Define a estrutura do Cabeçalho
const headerHTML = `
    <header>
        <nav>
            <div class="logo">
                <a href="index.html" class="cabeçario">
                    <img src="selo.png" alt="Selo" style="width: 64px; height: auto;"> 
                    Raiz Cultural
                </a>
            </div>
            <ul class="nav-list">
                <li><a href="#home" class="nav-item">Início</a></li>
                <li><a href="#about" class="nav-item">Sobre</a></li>
                <li><a href="#posts" class="nav-item">Posts</a></li>
                <li><a href="#equipe" class="nav-item">Equipe</a></li>
            </ul>
        </nav>
    </header>
`;

// 2. Insere o cabeçalho no topo da página
document.body.insertAdjacentHTML('afterbegin', headerHTML);

// 3. Script de Animação (Scroll Suave) para os links com "#"
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Verifica se o link é apenas um "#" (sem destino) para não quebrar o clique
        if (this.getAttribute('href') === '#') return;

        e.preventDefault(); // Previne o pulo seco

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Ajuste o -80 se o seu menu for mais alto ou baixo
                behavior: 'smooth'
            });
        }
    });
});

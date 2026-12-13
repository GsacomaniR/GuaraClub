// Alternar Tema (Claro / Escuro)
const savedTheme = localStorage.getItem('guaraclub-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.dataset.theme = savedTheme;
}

const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('guaraclub-theme', nextTheme);
  });
}

const searchOpenButtons = document.querySelectorAll('[data-search-open]');
if (searchOpenButtons.length) {
  const searchDialog = document.createElement('dialog');
  searchDialog.className = 'search-dialog';
  searchDialog.setAttribute('aria-labelledby', 'search-dialog-title');
  searchDialog.innerHTML = `
    <h2 id="search-dialog-title">Pesquisar no GuaraClub</h2>
    <form method="dialog">
      <input type="search" name="query" placeholder="O que você está procurando?" aria-label="Texto para pesquisar">
      <div class="search-dialog-actions">
        <button type="button" data-search-close>Fechar</button>
        <button type="submit">Pesquisar</button>
      </div>
    </form>
  `;
  document.body.appendChild(searchDialog);

  const searchInput = searchDialog.querySelector('input');
  searchOpenButtons.forEach((button) => {
    button.addEventListener('click', () => {
      searchDialog.showModal();
      searchInput.focus();
    });
  });
  searchDialog.querySelector('[data-search-close]').addEventListener('click', () => {
    searchDialog.close();
  });
  searchDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      searchDialog.close();
    }
  });
  searchDialog.addEventListener('click', (event) => {
    if (event.target === searchDialog) searchDialog.close();
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.getElementById('main-nav');

if (menuToggle && navMenu) {
  function setMenuOpen(isOpen) {
    navMenu.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  }

  menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  navMenu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });
}

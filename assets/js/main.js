/* main.js — comportamento progressivo (site funciona sem JS) */

/* Copy-to-clipboard para o botão de e-mail na seção Contato */
document.addEventListener('DOMContentLoaded', () => {
  const copyBtns = document.querySelectorAll('[data-copy]');

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      const copiedLabel = btn.dataset.copiedLabel || 'Copiado!';
      const originalLabel = btn.textContent;

      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = copiedLabel;
        btn.setAttribute('aria-pressed', 'true');
        setTimeout(() => {
          btn.textContent = originalLabel;
          btn.removeAttribute('aria-pressed');
        }, 2000);
      });
    });
  });
});

/* Menu de currículos no Hero */
const cvMenu = document.querySelector('[data-cv-menu]');

if (cvMenu) {
  const trigger = cvMenu.querySelector('button');
  const options = cvMenu.querySelector('[role="menu"]');
  const items = [...options.querySelectorAll('[role="menuitem"]')];

  const closeMenu = (restoreFocus = false) => {
    trigger.setAttribute('aria-expanded', 'false');
    options.hidden = true;
    if (restoreFocus) trigger.focus();
  };

  const openMenu = (index) => {
    options.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    items[index].focus();
  };

  trigger.addEventListener('click', () => {
    if (options.hidden) openMenu(0);
    else closeMenu();
  });

  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      openMenu(event.key === 'ArrowDown' ? 0 : items.length - 1);
    }
  });

  options.addEventListener('keydown', (event) => {
    const index = items.indexOf(event.target);
    const nextIndex = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];

    if (nextIndex !== undefined) {
      event.preventDefault();
      items[nextIndex].focus();
    }
  });

  cvMenu.addEventListener('keydown', (event) => {
    if (options.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
    }
    if (event.key === 'Tab') closeMenu(true);
  });

  options.addEventListener('click', () => closeMenu(true));

  cvMenu.addEventListener('focusout', (event) => {
    if (!cvMenu.contains(event.relatedTarget)) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!cvMenu.contains(event.target)) closeMenu();
  });

  trigger.hidden = false;
}

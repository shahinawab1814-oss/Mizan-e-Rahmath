(() => {
  const addInstallButton = () => {
    const controls = document.querySelector('header .self-start');
    if (!controls || document.getElementById('pwaInstallButton')) return;
    const button = document.createElement('button');
    button.id = 'pwaInstallButton';
    button.type = 'button';
    button.textContent = 'Install App';
    button.className = 'bg-white hover:bg-teal-50 text-teal-950 text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl shadow transition cursor-pointer border border-amber-300';
    button.hidden = true;
    controls.prepend(button);
    button.addEventListener('click', async () => {
      if (window.__mizanInstallPrompt) {
        window.__mizanInstallPrompt.prompt();
        const choice = await window.__mizanInstallPrompt.userChoice;
        window.__mizanInstallPrompt = null;
        button.hidden = true;
        if (choice && choice.outcome === 'accepted') showNotice('Mizan-e-Rahmath installation started.');
      } else {
        showNotice('To install: use your browser menu and choose “Install app” or “Add to Home Screen”.');
      }
    });
  };
  function showNotice(message) {
    let n = document.getElementById('pwaNotice');
    if (!n) {
      n = document.createElement('div');
      n.id = 'pwaNotice';
      n.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] max-w-[90vw] bg-teal-950 text-white text-sm px-4 py-3 rounded-xl shadow-xl';
      document.body.appendChild(n);
    }
    n.textContent = message;
    n.hidden = false;
    clearTimeout(window.__mizanNoticeTimer);
    window.__mizanNoticeTimer = setTimeout(() => { n.hidden = true; }, 5000);
  }
  document.addEventListener('DOMContentLoaded', addInstallButton);
  let installButton;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    window.__mizanInstallPrompt = event;
    installButton = document.getElementById('pwaInstallButton');
    if (installButton) installButton.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    const b = document.getElementById('pwaInstallButton');
    if (b) b.hidden = true;
    showNotice('Mizan-e-Rahmath has been installed.');
  });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').catch(err => console.warn('Service worker registration failed:', err));
    });
  }
  // Show install guidance on browsers that do not expose the install prompt event.
  window.addEventListener('load', () => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    const b = document.getElementById('pwaInstallButton');
    if (b && !standalone && !window.__mizanInstallPrompt) b.hidden = false;
  });
})();
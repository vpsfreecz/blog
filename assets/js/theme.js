(() => {
  const storageKey = 'vpsfree-blog.theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      root.dataset.theme = theme;
      return theme;
    }

    delete root.dataset.theme;
    return 'auto';
  }

  function savedTheme() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  applyTheme(savedTheme());

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('theme-picker');
    const radios = picker.querySelectorAll('input[type="radio"]');

    function syncTheme() {
      const theme = applyTheme(savedTheme());
      for (const radio of radios) radio.checked = radio.value === theme;
    }

    syncTheme();

    picker.addEventListener('change', (event) => {
      const theme = applyTheme(event.target.value);
      try {
        if (theme === 'auto') {
          window.localStorage.removeItem(storageKey);
        } else {
          window.localStorage.setItem(storageKey, theme);
        }
      } catch {
        // The current page can use the selection when storage is unavailable.
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== storageKey && event.key !== null) return;
      try {
        if (event.storageArea === window.localStorage) {
          syncTheme();
        }
      } catch {
        // Reading the storage object itself may be blocked.
      }
    });

    picker.hidden = false;
  }, { once: true });
})();

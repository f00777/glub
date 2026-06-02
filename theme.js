// =====================================================
// theme.js — Centralized Dark Mode for Glub
// Defines CSS custom properties for light/dark themes.
// Include this script in every HTML page.
// =====================================================

(function () {
  'use strict';

  // --- CSS Variable Definitions ---
  const themeStyles = `
    :root {
      /* Surface & Background */
      --glub-background: #fcf9f7;
      --glub-surface: #fcf9f7;
      --glub-surface-foam: #CAF0F8;
      --glub-surface-dim: #dcd9d8;
      --glub-surface-container-lowest: #ffffff;
      --glub-surface-container-low: #f6f3f1;
      --glub-surface-container: #f0edeb;
      --glub-surface-container-high: #eae8e6;
      --glub-surface-container-highest: #e5e2e0;
      --glub-surface-variant: #e5e2e0;

      /* On-Surface */
      --glub-on-surface: #1b1c1b;
      --glub-on-surface-variant: #3d494d;
      --glub-on-background: #1b1c1b;

      /* Primary */
      --glub-primary: #00677d;
      --glub-primary-container: #00b4d8;
      --glub-on-primary: #ffffff;
      --glub-on-primary-container: #00414f;

      /* Secondary */
      --glub-secondary: #006878;
      --glub-secondary-container: #69e5ff;
      --glub-on-secondary: #ffffff;
      --glub-on-secondary-container: #006575;

      /* Outline */
      --glub-outline: #6d797e;
      --glub-outline-variant: #bcc9ce;

      /* Inverse */
      --glub-inverse-surface: #31302f;
      --glub-inverse-on-surface: #f3f0ee;

      /* Glass & Overlays */
      --glub-glass-bg: rgba(255, 255, 255, 0.7);
      --glub-glass-border: rgba(255, 255, 255, 0.8);
      --glub-glass-shadow: rgba(0, 103, 125, 0.08);
      --glub-dropdown-bg: rgba(255, 255, 255, 0.7);
      --glub-dropdown-border: rgba(255, 255, 255, 0.2);
      --glub-mobile-menu-bg: rgba(252, 249, 247, 0.95);
      --glub-header-bg: rgba(252, 249, 247, 0.7);
      --glub-header-border: rgba(255, 255, 255, 0.2);

      /* Cards with white bg */
      --glub-card-bg: #ffffff;
      --glub-card-border: rgba(255, 255, 255, 0.5);

      /* Wave fills */
      --glub-wave-fill: #fcf9f7;
      --glub-wave-shape-fill: #ffffff;
    }

    .dark {
      /* Surface & Background — deep oceanic tones */
      --glub-background: #0d1b21;
      --glub-surface: #111f26;
      --glub-surface-foam: #0a2a35;
      --glub-surface-dim: #0d1b21;
      --glub-surface-container-lowest: #08141a;
      --glub-surface-container-low: #0f1f27;
      --glub-surface-container: #142830;
      --glub-surface-container-high: #1a3039;
      --glub-surface-container-highest: #213842;
      --glub-surface-variant: #1e3340;

      /* On-Surface */
      --glub-on-surface: #dde4e8;
      --glub-on-surface-variant: #9fb4bd;
      --glub-on-background: #dde4e8;

      /* Primary — brighter in dark mode */
      --glub-primary: #4cd6fb;
      --glub-primary-container: #004e5f;
      --glub-on-primary: #00344a;
      --glub-on-primary-container: #b3ebff;

      /* Secondary */
      --glub-secondary: #58d6f1;
      --glub-secondary-container: #004e5b;
      --glub-on-secondary: #00344a;
      --glub-on-secondary-container: #a7edff;

      /* Outline */
      --glub-outline: #587a85;
      --glub-outline-variant: #374a53;

      /* Inverse */
      --glub-inverse-surface: #e2e3e1;
      --glub-inverse-on-surface: #1b1c1b;

      /* Glass & Overlays */
      --glub-glass-bg: rgba(17, 31, 38, 0.75);
      --glub-glass-border: rgba(76, 214, 251, 0.12);
      --glub-glass-shadow: rgba(0, 0, 0, 0.3);
      --glub-dropdown-bg: rgba(20, 40, 48, 0.85);
      --glub-dropdown-border: rgba(76, 214, 251, 0.15);
      --glub-mobile-menu-bg: rgba(17, 31, 38, 0.95);
      --glub-header-bg: rgba(13, 27, 33, 0.8);
      --glub-header-border: rgba(76, 214, 251, 0.1);

      /* Cards */
      --glub-card-bg: #142830;
      --glub-card-border: rgba(76, 214, 251, 0.1);

      /* Wave fills */
      --glub-wave-fill: #0d1b21;
      --glub-wave-shape-fill: #0a2a35;
    }

    /* --- Apply CSS Variables to Tailwind-styled elements --- */

    /* Body / Root backgrounds */
    .dark body,
    body.dark-mode {
      background-color: var(--glub-background) !important;
      color: var(--glub-on-surface) !important;
    }

    /* Header */
    .dark header.bg-surface\\/70,
    .dark .bg-surface\\/70 {
      background-color: var(--glub-header-bg) !important;
      border-color: var(--glub-header-border) !important;
    }

    /* Surface backgrounds */
    .dark .bg-surface { background-color: var(--glub-surface) !important; }
    .dark .bg-surface\\/50 { background-color: transparent !important; }
    .dark .bg-background { background-color: var(--glub-background) !important; }
    .dark .bg-surface-foam { background-color: var(--glub-surface-foam) !important; }
    .dark .bg-surface-container-low { background-color: var(--glub-surface-container-low) !important; }
    .dark .bg-surface-container { background-color: var(--glub-surface-container) !important; }
    .dark .bg-surface-container-high { background-color: var(--glub-surface-container-high) !important; }
    .dark .bg-surface-container-highest { background-color: var(--glub-surface-container-highest) !important; }
    .dark .bg-surface-container-lowest { background-color: var(--glub-surface-container-lowest) !important; }

    /* Text colors */
    .dark .text-on-surface { color: var(--glub-on-surface) !important; }
    .dark .text-on-background { color: var(--glub-on-background) !important; }
    .dark .text-background { color: var(--glub-background) !important; }
    .dark .dark-text-white { color: #ffffff !important; }
    .dark .text-on-surface-variant { color: var(--glub-on-surface-variant) !important; }
    .dark .text-primary { color: var(--glub-primary) !important; }
    .dark .text-secondary { color: var(--glub-secondary) !important; }
    .dark .text-outline { color: var(--glub-outline) !important; }

    /* Primary colors */
    .dark .bg-primary { background-color: var(--glub-primary) !important; }
    .dark .text-primary-container { color: var(--glub-primary-container) !important; }
    .dark .bg-primary-container { background-color: var(--glub-primary-container) !important; }

    /* Glass cards */
    .dark .glass-card,
    .dark .glass-panel {
      background: var(--glub-glass-bg) !important;
      border-color: var(--glub-glass-border) !important;
      box-shadow: 0 8px 32px var(--glub-glass-shadow) !important;
    }

    /* Dropdowns */
    .dark .group-hover\\:visible,
    .dark .bg-white\\/70 {
      background: var(--glub-dropdown-bg) !important;
      border-color: var(--glub-dropdown-border) !important;
    }

    /* Mobile menu */
    .dark .bg-surface\\/95,
    .dark #mobile-menu {
      background-color: var(--glub-mobile-menu-bg) !important;
    }

    /* Surface foam areas */
    .dark .bg-surface-foam\\/30,
    .dark .bg-surface-foam\\/20,
    .dark .bg-surface-foam\\/40,
    .dark .bg-surface-foam\\/50 {
      background-color: rgba(10, 42, 53, 0.4) !important;
    }

    /* White bg cards */
    .dark .bg-white {
      background-color: var(--glub-card-bg) !important;
    }

    /* Border colors */
    .dark .border-white\\/20,
    .dark .border-white\\/40,
    .dark .border-white\\/50,
    .dark .border-white {
      border-color: var(--glub-glass-border) !important;
    }

    .dark .border-outline-variant\\/30 {
      border-color: var(--glub-outline-variant) !important;
    }

    .dark .border-surface-variant {
      border-color: var(--glub-surface-variant) !important;
    }

    /* Gradient adjustments */
    .dark .from-surface-foam {
      --tw-gradient-from: var(--glub-surface-foam) !important;
    }

    .dark .to-background,
    .dark .to-transparent {
      --tw-gradient-to: var(--glub-background) !important;
    }

    .dark .from-primary-fixed {
      --tw-gradient-from: #1a3a48 !important;
    }

    .dark .to-surface-foam {
      --tw-gradient-to: var(--glub-surface-foam) !important;
    }

    .dark .bg-gradient-to-b.from-surface-foam {
      background: linear-gradient(to bottom, var(--glub-surface-foam), var(--glub-background)) !important;
    }

    /* Section bg overrides */
    .dark .bg-surface-foam\\/30 {
      background-color: rgba(10, 42, 53, 0.3) !important;
    }

    /* Outline variant */
    .dark .border-primary {
      border-color: var(--glub-primary) !important;
    }

    /* Shadow adjustments for dark mode */
    .dark .shadow-sm { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3) !important; }
    .dark .shadow-lg { box-shadow: 0 10px 15px rgba(0, 0, 0, 0.4) !important; }
    .dark .shadow-xl { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.4) !important; }
    .dark .shadow-2xl { box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5) !important; }

    /* Card-specific: buoyant hover cards with bg-white */
    .dark .bg-white.shadow-xl {
      background-color: var(--glub-card-bg) !important;
      box-shadow: 0 20px 25px rgba(0, 0, 0, 0.4) !important;
    }

    /* Wave SVGs & Dividers */
    .dark .fill-background { fill: var(--glub-background) !important; }
    .dark .fill-surface { fill: var(--glub-surface) !important; }
    .dark .fill-surface-container-low { fill: var(--glub-surface-container-low) !important; }
    .dark .fill-surface-container-high { fill: var(--glub-surface-container-high) !important; }
    .dark .fill-surface-foam { fill: var(--glub-surface-foam) !important; }

    /* Override hardcoded white waves/stripes to a dark blue (surface-foam) in dark mode */
    .dark .text-white.fill-current,
    .dark svg.text-white.fill-current {
      color: var(--glub-surface-foam) !important;
      fill: var(--glub-surface-foam) !important;
    }

    .dark .shape-fill,
    .dark [fill="#ffffff"],
    .dark [fill="#fcf9f7"],
    .dark [style*="fill: rgb(255, 255, 255)"],
    .dark [style*="fill:rgb(255, 255, 255)"] {
      fill: var(--glub-surface-foam) !important;
    }

    /* Override currentColor if it's on a white shape */
    .dark path[fill="currentColor"] {
      /* This is safe because most standalone paths with currentColor in this project are waves */
      fill: var(--glub-surface-foam) !important;
    }
    
    /* Exempt icons from the currentColor override */
    .dark .material-symbols-outlined,
    .dark span[data-icon] {
      fill: currentColor !important;
    }

    /* Specific text color classes used on dark surface */
    .dark .text-on-secondary-container { color: var(--glub-on-secondary-container) !important; }

    /* Surface-container-low overrides */
    .dark .bg-surface-container-low {
      background-color: var(--glub-surface-container-low) !important;
    }
    .dark .fill-surface-container-low { fill: var(--glub-surface-container-low) !important; }

    /* Dark mode for bg-wave-pattern */
    .dark .bg-wave-pattern {
      background-color: var(--glub-surface) !important;
    }

    /* --- Dark Mode Toggle Switch Styles --- */
    .theme-toggle {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      padding: 4px;
      border-radius: 9999px;
      background: rgba(0, 103, 125, 0.08);
      border: 1px solid rgba(0, 103, 125, 0.12);
      transition: all 0.3s ease;
      user-select: none;
    }

    .dark .theme-toggle {
      background: rgba(76, 214, 251, 0.1);
      border-color: rgba(76, 214, 251, 0.2);
    }

    .theme-toggle-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      font-size: 18px;
    }

    .theme-toggle-icon.active {
      background: #00677d;
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(0, 103, 125, 0.3);
      transform: scale(1.05);
    }

    .dark .theme-toggle-icon.active {
      background: #4cd6fb;
      color: #00344a;
      box-shadow: 0 2px 8px rgba(76, 214, 251, 0.3);
    }

    .theme-toggle-icon:not(.active) {
      color: #6d797e;
    }

    .dark .theme-toggle-icon:not(.active) {
      color: #587a85;
    }

    .theme-toggle:hover {
      border-color: rgba(0, 103, 125, 0.25);
      box-shadow: 0 2px 8px rgba(0, 103, 125, 0.1);
    }

    .dark .theme-toggle:hover {
      border-color: rgba(76, 214, 251, 0.3);
      box-shadow: 0 2px 8px rgba(76, 214, 251, 0.1);
    }

    /* Mobile toggle variant */
    .theme-toggle-mobile {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 12px;
      background: rgba(0, 103, 125, 0.06);
      border: 1px solid rgba(0, 103, 125, 0.1);
      cursor: pointer;
      transition: all 0.3s ease;
      margin-bottom: 8px;
    }

    .dark .theme-toggle-mobile {
      background: rgba(76, 214, 251, 0.08);
      border-color: rgba(76, 214, 251, 0.15);
    }

    .theme-toggle-mobile .theme-toggle-label {
      font-family: 'Quicksand', sans-serif;
      font-size: 14px;
      font-weight: 600;
      color: #3d494d;
      transition: color 0.3s ease;
    }

    .dark .theme-toggle-mobile .theme-toggle-label {
      color: #9fb4bd;
    }
  `;

  // --- Inject styles ---
  const styleEl = document.createElement('style');
  styleEl.id = 'glub-theme-styles';
  styleEl.textContent = themeStyles;
  document.head.appendChild(styleEl);

  // --- Theme Logic ---
  function getStoredTheme() {
    try {
      return localStorage.getItem('glub-theme');
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem('glub-theme', theme);
    } catch (e) {
      // silently fail
    }
  }

  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
    }
    updateToggleIcons(theme);
  }

  function updateToggleIcons(theme) {
    // Update all toggle buttons on the page
    document.querySelectorAll('.theme-toggle-sun').forEach(function(el) {
      if (theme === 'light') {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
    document.querySelectorAll('.theme-toggle-moon').forEach(function(el) {
      if (theme === 'dark') {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
    // Update mobile label
    document.querySelectorAll('.theme-toggle-label').forEach(function(el) {
      el.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro';
    });
    // Update mobile icon
    document.querySelectorAll('.theme-toggle-mobile-icon').forEach(function(el) {
      el.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
    });
  }

  function getCurrentTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  // Global toggle function
  window.toggleGlubTheme = function () {
    var current = getCurrentTheme();
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setStoredTheme(next);
  };

  // --- Initialize on load ---
  var stored = getStoredTheme();
  if (stored === 'dark' || stored === 'light') {
    applyTheme(stored);
  } else {
    // Default to light
    applyTheme('light');
  }

  // Re-apply after DOM load to ensure toggle icons are updated
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyTheme(getCurrentTheme());
    });
  }
})();

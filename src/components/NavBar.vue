<template>
  <nav class="navbar" :class="{ 'navbar-scrolled': scrolled }">
    <div class="container navbar-inner">
      <router-link to="/" class="navbar-brand" id="nav-home">
        <Icon name="Plant03Icon" :size="24" color="var(--green-600)" />
        <span class="navbar-title">KrishiMitra</span>
      </router-link>

      <div class="navbar-links" :class="{ 'navbar-links-open': menuOpen }">
        <router-link to="/recommend" class="nav-link" id="nav-recommend" @click="menuOpen = false">
          <Icon name="AiBrain01Icon" :size="18" />
          <span>{{ t('nav.recommend') }}</span>
        </router-link>
        <router-link to="/advisory" class="nav-link" id="nav-advisory" @click="menuOpen = false">
          <Icon name="ClipboardIcon" :size="18" />
          <span>{{ t('nav.advisory') }}</span>
        </router-link>
        <router-link to="/market" class="nav-link" id="nav-market" @click="menuOpen = false">
          <Icon name="ChartIncreaseIcon" :size="18" />
          <span>{{ t('nav.market') }}</span>
        </router-link>
        <router-link to="/schemes" class="nav-link" id="nav-schemes" @click="menuOpen = false">
          <Icon name="IndiaGateIcon" :size="18" />
          <span>{{ t('nav.schemes') }}</span>
        </router-link>
      </div>

      <div class="navbar-actions">
        <!-- Language Toggle -->
        <div class="lang-toggle" @click="toggleLanguage" :title="state.lang === 'en' ? 'Switch to Assamese' : 'Switch to English'">
          <span :class="{ 'active': state.lang === 'en' }">En</span>
          <div class="toggle-track">
            <div class="toggle-thumb" :class="{ 'as': state.lang === 'as' }"></div>
          </div>
          <span :class="{ 'active': state.lang === 'as' }">As</span>
        </div>

        <button class="navbar-toggle" id="nav-toggle" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
          <span class="toggle-bar" :class="{ 'open': menuOpen }"></span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script>
import Icon from './Icon.vue'
import { state, toggleLanguage, t } from '../i18n/languageStore'

export default {
  name: 'NavBar',
  components: { Icon },
  setup() {
    return { state, toggleLanguage, t }
  },
  data() {
    return {
      scrolled: false,
      menuOpen: false
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 10
    }
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  z-index: 100;
  transition: all var(--transition-base);
}

.navbar-scrolled {
  border-bottom-color: var(--border-color);
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--text-primary);
  font-weight: 700;
  font-size: var(--font-lg);
  text-decoration: none;
}

.navbar-brand:hover {
  color: var(--text-primary);
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0.5rem 0.875rem;
  font-size: var(--font-sm);
  font-weight: 450;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--slate-100);
}

.nav-link.router-link-active {
  color: var(--accent);
  background: var(--accent-light);
  font-weight: 500;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

/* Language Toggle */
.lang-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-full);
  background: var(--slate-100);
  border: 1px solid var(--border-color);
  user-select: none;
  transition: all var(--transition-base);
}

.lang-toggle:hover {
  background: var(--slate-200);
}

.lang-toggle span {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  transition: color 0.2s;
}

.lang-toggle span.active {
  color: var(--green-700);
}

.toggle-track {
  width: 32px;
  height: 16px;
  background: var(--slate-300);
  border-radius: 10px;
  position: relative;
  transition: background 0.3s;
}

.toggle-thumb {
  width: 12px;
  height: 12px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

.toggle-thumb.as {
  transform: translateX(16px);
}

.lang-toggle:hover .toggle-track {
  background: var(--slate-400);
}

.navbar-toggle {
  display: none;
  width: 2.25rem;
  height: 2.25rem;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.toggle-bar,
.toggle-bar::before,
.toggle-bar::after {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: all var(--transition-base);
}

.toggle-bar {
  position: relative;
}

.toggle-bar::before,
.toggle-bar::after {
  content: '';
  position: absolute;
  left: 0;
}

.toggle-bar::before {
  top: -6px;
}

.toggle-bar::after {
  top: 6px;
}

.toggle-bar.open {
  background: transparent;
}

.toggle-bar.open::before {
  transform: rotate(45deg);
  top: 0;
}

.toggle-bar.open::after {
  transform: rotate(-45deg);
  top: 0;
}

@media (max-width: 768px) {
  .navbar-toggle {
    display: flex;
  }

  .navbar-links {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(12px);
    flex-direction: column;
    padding: var(--space-md);
    gap: var(--space-xs);
    border-bottom: 1px solid var(--border-color);
    transform: translateY(-100%);
    opacity: 0;
    pointer-events: none;
    transition: all var(--transition-base);
  }

  .navbar-links-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }

  .nav-link {
    width: 100%;
    padding: 0.75rem 1rem;
  }
}
</style>

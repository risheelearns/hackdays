<template>
  <div class="page">
    <div class="container">
      <!-- Hero Section -->
      <section class="hero animate-in" id="hero-section">
        <div class="hero-content">
          <div class="hero-badge">
            <Icon name="AiBrain01Icon" :size="16" /> {{ t('home.hero_badge') }}
          </div>
          <h1 class="hero-title">
            {{ t('home.hero_title_1') }}<br />
            <span class="hero-accent">{{ t('home.hero_title_2') }}</span>
          </h1>
          <p class="hero-desc">
            {{ t('home.hero_desc') }}
          </p>
          <div class="hero-actions">
            <router-link to="/recommend" class="btn btn-primary btn-lg" id="hero-start-btn">
              <Icon name="Plant03Icon" :size="18" color="#fff" /> {{ t('home.btn_find_crop') }}
            </router-link>
            <router-link to="/advisory" class="btn btn-secondary btn-lg" id="hero-advisory-btn">
              <Icon name="ClipboardIcon" :size="18" /> {{ t('home.btn_what_to_do') }}
            </router-link>
          </div>

          <!-- Trust signals -->
          <div class="trust-row">
            <div class="trust-item">
              <Icon name="CheckmarkCircle01Icon" :size="14" color="var(--green-500)" />
              <span>{{ t('home.trust_free') }}</span>
            </div>
            <div class="trust-item">
              <Icon name="CheckmarkCircle01Icon" :size="14" color="var(--green-500)" />
              <span>{{ t('home.trust_crops') }}</span>
            </div>
            <div class="trust-item">
              <Icon name="CheckmarkCircle01Icon" :size="14" color="var(--green-500)" />
              <span>{{ t('home.trust_personalized') }}</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card-stack stagger">
            <div class="hero-float-card hfc-1 animate-in">
              <Icon name="Target01Icon" :size="28" color="var(--green-600)" />
              <div>
                <div class="hfc-title">{{ t('home.card_best_crop') }}</div>
                <div class="hfc-sub">{{ t('home.card_best_crop_sub') }}</div>
              </div>
            </div>
            <div class="hero-float-card hfc-2 animate-in">
              <Icon name="ProfitIcon" :size="28" color="var(--earth-600)" />
              <div>
                <div class="hfc-title">{{ t('home.card_profit') }}</div>
                <div class="hfc-sub">{{ t('home.card_profit_sub') }}</div>
              </div>
            </div>
            <div class="hero-float-card hfc-3 animate-in">
              <Icon name="CheckListIcon" :size="28" color="var(--blue-500)" />
              <div>
                <div class="hfc-title">{{ t('home.card_plan') }}</div>
                <div class="hfc-sub">{{ t('home.card_plan_sub') }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- What You Get -->
      <section class="what-you-get animate-in" style="animation-delay: 200ms" id="what-you-get">
        <h2 class="section-title">{{ t('home.wyg_title') }}</h2>
        <div class="grid grid-4 stagger">
          <div v-for="item in translatedWhatYouGet" :key="item.title" class="wyg-card card animate-in">
            <div class="wyg-icon-wrap" :style="{ background: item.bg, borderColor: item.border }">
              <Icon :name="item.icon" :size="24" :color="item.color" />
            </div>
            <h3 class="wyg-title">{{ item.title }}</h3>
            <p class="wyg-desc">{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="how-section" id="how-section">
        <h2 class="section-title animate-in">{{ t('home.how_title') }}</h2>
        <div class="steps stagger">
          <div v-for="(step, i) in translatedSteps" :key="i" class="step-item animate-in">
            <div class="step-number">{{ i + 1 }}</div>
            <div class="step-content">
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-desc">{{ step.desc }}</p>
            </div>
          </div>
        </div>
        <div class="how-cta animate-in" style="animation-delay: 250ms">
          <router-link to="/recommend" class="btn btn-primary btn-lg">
            <Icon name="AiBrain01Icon" :size="18" color="#fff" /> {{ t('home.how_btn_start') }}
          </router-link>
        </div>
      </section>

      <!-- Features -->
      <section class="features-section" id="features-section">
        <h2 class="section-title animate-in">{{ t('home.features_title') }}</h2>
        <div class="grid grid-3 stagger">
          <router-link
            v-for="feature in translatedFeatures"
            :key="feature.title"
            :to="feature.link"
            class="feature-card card card-clickable animate-in"
            :id="feature.id"
          >
            <Icon :name="feature.icon" :size="32" color="var(--green-600)" class="feature-icon" />
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.desc }}</p>
            <span class="feature-link">{{ feature.cta }} <Icon name="ArrowRight01Icon" :size="14" /></span>
          </router-link>
        </div>
      </section>

      <!-- Helpline -->
      <section class="helpline-section animate-in">
        <div class="helpline-card card">
          <Icon name="Call02Icon" :size="24" color="var(--green-600)" />
          <div>
            <h3>{{ t('home.helpline_title') }}</h3>
            <p>{{ t('home.helpline_desc') }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'HomeView',
  components: { Icon },
  setup() {
    return { state, t }
  },
  computed: {
    translatedWhatYouGet() {
      return [
        {
          icon: 'Target01Icon',
          title: this.t('home.wyg_best_crop'),
          desc: this.t('home.wyg_best_crop_desc'),
          color: 'var(--green-600)',
          bg: 'var(--green-50)',
          border: 'var(--green-200)'
        },
        {
          icon: 'ProfitIcon',
          title: this.t('home.wyg_profit'),
          desc: this.t('home.wyg_profit_desc'),
          color: 'var(--earth-600)',
          bg: 'var(--earth-50)',
          border: 'var(--earth-200)'
        },
        {
          icon: 'DangerIcon',
          title: this.t('home.wyg_risk'),
          desc: this.t('home.wyg_risk_desc'),
          color: 'var(--red-500)',
          bg: 'var(--red-50)',
          border: 'rgba(239,68,68,0.2)'
        },
        {
          icon: 'CheckListIcon',
          title: this.t('home.wyg_plan'),
          desc: this.t('home.wyg_plan_desc'),
          color: 'var(--blue-500)',
          bg: 'var(--blue-50)',
          border: 'rgba(59,130,246,0.2)'
        }
      ]
    },
    translatedSteps() {
      return [
        { title: this.t('home.how_step1_title'), desc: this.t('home.how_step1_desc') },
        { title: this.t('home.how_step2_title'), desc: this.t('home.how_step2_desc') },
        { title: this.t('home.how_step3_title'), desc: this.t('home.how_step3_desc') }
      ]
    },
    translatedFeatures() {
      return [
        {
          id: 'feature-recommend',
          icon: 'AiBrain01Icon',
          title: this.t('home.feat_finder_title'),
          desc: this.t('home.feat_finder_desc'),
          cta: this.t('home.feat_finder_cta'),
          link: '/recommend'
        },
        {
          id: 'feature-advisory',
          icon: 'ClipboardIcon',
          title: this.t('home.feat_advisory_title'),
          desc: this.t('home.feat_advisory_desc'),
          cta: this.t('home.feat_advisory_cta'),
          link: '/advisory'
        },
        {
          id: 'feature-market',
          icon: 'ChartIncreaseIcon',
          title: this.t('home.feat_market_title'),
          desc: this.t('home.feat_market_desc'),
          cta: this.t('home.feat_market_cta'),
          link: '/market'
        },
        {
          id: 'feature-schemes',
          icon: 'IndiaGateIcon',
          title: this.t('home.feat_schemes_title'),
          desc: this.t('home.feat_schemes_desc'),
          cta: this.t('home.feat_schemes_cta'),
          link: '/schemes'
        },
        {
          id: 'feature-profit',
          icon: 'ProfitIcon',
          title: this.t('home.feat_profit_title'),
          desc: this.t('home.feat_profit_desc'),
          cta: this.t('home.feat_profit_cta'),
          link: '/recommend'
        },
        {
          id: 'feature-tips',
          icon: 'Leaf01Icon',
          title: this.t('home.feat_tips_title'),
          desc: this.t('home.feat_tips_desc'),
          cta: this.t('home.feat_tips_cta'),
          link: '/advisory'
        }
      ]
    }
  }
}
</script>

<style scoped>
/* Hero */
.hero {
  display: flex;
  align-items: center;
  gap: var(--space-3xl);
  padding: var(--space-2xl) 0;
  min-height: 420px;
}

.hero-content {
  flex: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.375rem 0.875rem;
  background: var(--green-50);
  color: var(--green-700);
  font-size: var(--font-sm);
  font-weight: 500;
  border-radius: var(--radius-full);
  border: 1px solid var(--green-200);
  margin-bottom: var(--space-lg);
}

.hero-title {
  font-size: 2.75rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: var(--space-lg);
  letter-spacing: -0.02em;
}

.hero-accent {
  color: var(--green-600);
}

.hero-desc {
  font-size: var(--font-lg);
  color: var(--text-secondary);
  max-width: 520px;
  margin-bottom: var(--space-xl);
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
  margin-bottom: var(--space-lg);
}

/* Trust signals */
.trust-row {
  display: flex;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-xs);
  color: var(--text-muted);
  font-weight: 500;
}

/* Hero visual */
.hero-visual {
  flex: 0 0 320px;
}

.hero-card-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.hero-float-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  transition: transform var(--transition-base);
}

.hero-float-card:hover {
  transform: translateX(-4px);
}

.hfc-1 { border-left: 3px solid var(--green-500); }
.hfc-2 { border-left: 3px solid var(--earth-500); }
.hfc-3 { border-left: 3px solid var(--blue-400); }

.hfc-title {
  font-weight: 600;
  font-size: var(--font-sm);
}

.hfc-sub {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

/* What You Get */
.what-you-get {
  padding: var(--space-2xl) 0;
}

.wyg-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-sm);
  padding: var(--space-xl);
}

.wyg-icon-wrap {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-xl);
  border: 1px solid;
  margin-bottom: var(--space-xs);
}

.wyg-title {
  font-size: var(--font-base);
  font-weight: 600;
}

.wyg-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Section */
.section-title {
  font-size: var(--font-2xl);
  font-weight: 700;
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.features-section {
  padding: var(--space-2xl) 0;
}

.feature-card {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
}

.feature-icon {
  margin-bottom: var(--space-md);
}

.feature-title {
  font-size: var(--font-base);
  margin-bottom: var(--space-sm);
}

.feature-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  flex: 1;
  line-height: 1.65;
}

.feature-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: var(--space-md);
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--accent);
}

/* Steps */
.how-section {
  padding: var(--space-2xl) 0;
}

.steps {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.step-item {
  display: flex;
  gap: var(--space-lg);
  align-items: flex-start;
}

.step-number {
  flex: 0 0 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--green-600);
  color: white;
  font-weight: 700;
  font-size: var(--font-sm);
  border-radius: var(--radius-full);
}

.step-content {
  flex: 1;
  padding-top: 2px;
}

.step-title {
  font-size: var(--font-base);
  margin-bottom: 4px;
}

.step-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

.how-cta {
  text-align: center;
  margin-top: var(--space-xl);
}

/* Helpline */
.helpline-section {
  padding: var(--space-xl) 0;
}

.helpline-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-lg);
  background: var(--green-50);
  border-color: var(--green-200);
}

.helpline-card h3 {
  font-size: var(--font-base);
  margin-bottom: 4px;
}

.helpline-card p {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    gap: var(--space-xl);
    padding: var(--space-lg) 0;
    min-height: auto;
  }

  .hero-title {
    font-size: var(--font-3xl);
  }

  .hero-visual {
    flex: none;
    width: 100%;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .trust-row {
    justify-content: center;
  }
}
</style>

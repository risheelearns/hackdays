<template>
  <div class="page">
    <div class="container">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>{{ t('advisory.loading') }}</p>
      </div>

      <template v-else-if="advisory">
        <div class="page-header animate-in">
          <h1 class="page-title"><Icon name="ClipboardIcon" :size="32" color="var(--green-600)" /> {{ t('advisory.title') }}</h1>
          <p class="page-subtitle">
            {{ advisory.currentMonth }} — <strong>{{ t('recommend.seasons.' + advisory.currentSeason.toLowerCase()) }}</strong> {{ t('advisory.season_activities').split(' ')[0] }}
          </p>
        </div>

        <!-- Season banner -->
        <div class="season-banner card animate-in" style="animation-delay: 100ms">
          <div class="season-badge" :class="seasonClass">
            {{ t('recommend.seasons.' + advisory.currentSeason.toLowerCase()) }}
          </div>
          <div class="season-info">
            <h2>{{ t('recommend.seasons.' + advisory.currentSeason.toLowerCase()) }} {{ t('advisory.season_activities') }}</h2>
            <p>{{ t('advisory.season_desc') }}</p>
          </div>
        </div>

        <!-- Activities -->
        <section class="advisory-section animate-in" style="animation-delay: 200ms">
          <h2 class="section-heading"><Icon name="Flag01Icon" :size="22" color="var(--green-600)" /> {{ t('advisory.key_activities') }}</h2>
          <div class="checklist card">
            <div v-for="(act, i) in advisory.activities" :key="i" class="checklist-item">
              <Icon name="CheckmarkCircle01Icon" :size="16" color="var(--green-500)" />
              <span>{{ act }}</span>
            </div>
          </div>
        </section>

        <!-- Tips -->
        <section class="advisory-section animate-in" style="animation-delay: 300ms">
          <h2 class="section-heading"><Icon name="Idea01Icon" :size="22" color="var(--earth-500)" /> {{ t('advisory.expert_tips') }}</h2>
          <div class="tips-grid grid grid-2">
            <div v-for="(tip, i) in advisory.tips" :key="i" class="tip-card card">
              <span class="tip-num">{{ i + 1 }}</span>
              <p>{{ tip }}</p>
            </div>
          </div>
        </section>

        <!-- Upcoming crops -->
        <section class="advisory-section animate-in" style="animation-delay: 400ms">
          <h2 class="section-heading"><Icon name="Plant03Icon" :size="22" color="var(--green-600)" /> {{ t('advisory.crops_season') }}</h2>
          <div class="crop-list grid grid-3 stagger">
            <router-link
              v-for="crop in advisory.upcomingCrops"
              :key="crop.id"
              :to="`/crop/${crop.id}`"
              class="crop-chip card card-clickable animate-in"
            >
              <Icon :name="cropIcon(crop.category)" :size="28" color="var(--green-600)" />
              <div>
                <strong>{{ crop.name }}</strong>
                <div class="crop-chip-meta">
                  <span class="badge badge-green">{{ crop.category }}</span>
                  <span class="tag">{{ crop.growingDays.min }}–{{ crop.growingDays.max }} {{ t('advisory.days') }}</span>
                </div>
              </div>
            </router-link>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'AdvisoryView',
  components: { Icon },
  setup() {
    return { state, t }
  },
  data() {
    return {
      loading: true,
      advisory: null
    }
  },
  computed: {
    seasonClass() {
      const map = { Kharif: 'season-kharif', Rabi: 'season-rabi', Zaid: 'season-zaid' }
      return map[this.advisory?.currentSeason] || ''
    },
    seasonLabel() {
      return this.advisory?.currentSeason || ''
    }
  },
  async mounted() {
    try {
      const res = await fetch('/api/advisory')
      const data = await res.json()
      if (data.success) this.advisory = data.data
    } catch (err) {
      console.error('Advisory error:', err)
    } finally {
      this.loading = false
    }
  },
  methods: {
    cropIcon(category) {
      const map = {
        'Cereal': 'WheatIcon',
        'Pulse': 'BeanIcon',
        'Oilseed': 'Leaf01Icon',
        'Vegetable': 'CarrotIcon',
        'Spice': 'FlowerIcon',
        'Cash Crop': 'Plant03Icon',
        'Millet': 'WheatIcon'
      }
      return map[category] || 'Plant03Icon'
    }
  }
}
</script>

<style scoped>
.season-banner {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
  margin-bottom: var(--space-2xl);
  padding: var(--space-xl);
}

.season-badge {
  padding: 0.75rem 1.5rem;
  font-size: var(--font-lg);
  font-weight: 700;
  border-radius: var(--radius-xl);
  color: white;
  white-space: nowrap;
}

.season-kharif { background: var(--green-600); }
.season-rabi { background: var(--blue-500); }
.season-zaid { background: var(--warm-500); }

.season-info h2 {
  font-size: var(--font-lg);
  margin-bottom: 4px;
}

.season-info p {
  font-size: var(--font-sm);
  color: var(--text-secondary);
}

.advisory-section {
  margin-bottom: var(--space-2xl);
}

.section-heading {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-xl);
  margin-bottom: var(--space-lg);
}

/* Checklist */
.checklist {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.checklist-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  font-size: var(--font-sm);
  line-height: 1.6;
}

/* Tips */
.tip-card {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
}

.tip-card p {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

.tip-num {
  flex: 0 0 2rem;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--earth-100);
  color: var(--earth-800);
  font-weight: 700;
  font-size: var(--font-sm);
  border-radius: var(--radius-full);
}

/* Crop chips */
.crop-chip {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  text-decoration: none;
  color: inherit;
}

.crop-chip strong {
  font-size: var(--font-sm);
  display: block;
  margin-bottom: 4px;
}

.crop-chip-meta {
  display: flex;
  gap: var(--space-xs);
  align-items: center;
}

@media (max-width: 768px) {
  .season-banner {
    flex-direction: column;
    text-align: center;
    gap: var(--space-md);
  }
}
</style>

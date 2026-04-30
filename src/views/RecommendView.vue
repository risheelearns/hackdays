<template>
  <div class="page">
    <div class="container">
      <div class="page-header animate-in">
        <h1 class="page-title"><Icon name="AiBrain01Icon" :size="32" color="var(--green-600)" /> {{ t('recommend.title') }}</h1>
        <p class="page-subtitle">{{ t('recommend.subtitle') }}</p>
      </div>

      <!-- Quick Presets -->
      <div class="presets-section animate-in" style="animation-delay: 60ms" id="presets-section">
        <p class="preset-label"><Icon name="Zap01Icon" :size="16" color="var(--earth-500)" /> {{ state.lang === 'en' ? 'Quick Start — Pick your situation:' : 'সহজ আৰম্ভ — আপোনাৰ অৱস্থা বাছনি কৰক:' }}</p>
        <div class="preset-cards">
          <button
            v-for="p in translatedPresets"
            :key="p.label"
            class="preset-card"
            :class="{ 'preset-active': activePreset === p.label }"
            @click="applyPreset(p)"
          >
            <Icon :name="p.icon" :size="24" color="var(--green-600)" />
            <span class="preset-name">{{ p.label }}</span>
            <span class="preset-desc">{{ p.desc }}</span>
          </button>
        </div>
      </div>

      <form class="recommend-form card animate-in" @submit.prevent="getRecommendation" id="recommend-form" style="animation-delay: 140ms">
        <div class="form-grid">
          <!-- Soil Type -->
          <div class="form-group">
            <label class="form-label" for="soil-type">
              <Icon name="SoilMoistureFieldIcon" :size="16" color="var(--green-600)" /> {{ t('recommend.step_1') }} *
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'The type of soil in your farm field' : 'আপোনাৰ পথাৰৰ মাটিৰ প্ৰকাৰ' }}</p>
            <div class="card-options" v-if="soilTypes.length">
              <button
                type="button"
                v-for="soil in soilTypes"
                :key="soil.id"
                class="option-card"
                :class="{ 'option-active': form.soilType === soil.name }"
                @click="form.soilType = soil.name"
              >
                <span class="option-name">{{ t('recommend.soil_types.' + soil.name.toLowerCase().replace(' ', '')) || soil.name }}</span>
                <span class="option-desc">{{ soil.description }}</span>
              </button>
            </div>
          </div>

          <!-- Season -->
          <div class="form-group">
            <label class="form-label" for="season">
              <Icon name="Calendar03Icon" :size="16" color="var(--green-600)" /> {{ t('recommend.step_2') }} *
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'The season for planting your crop' : 'শস্য ৰোপণৰ ঋতু' }}</p>
            <div class="card-options card-options-row" v-if="seasons.length">
              <button
                type="button"
                v-for="s in seasons"
                :key="s.id"
                class="option-card option-card-season"
                :class="{ 'option-active': form.season === s.name, ['season-' + s.name.toLowerCase()]: true }"
                @click="form.season = s.name"
              >
                <span class="option-name">{{ t('recommend.seasons.' + s.name.toLowerCase()) }}</span>
                <span class="option-desc">{{ s.months }}</span>
              </button>
            </div>
          </div>

          <!-- Water Availability -->
          <div class="form-group">
            <label class="form-label" for="water">
              <Icon name="DropletIcon" :size="16" color="var(--blue-500)" /> {{ t('recommend.step_3') }} *
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'Your irrigation water availability' : 'আপোনাৰ জলসিঞ্চনৰ পানীৰ উপলব্ধতা' }}</p>
            <div class="card-options card-options-row">
              <button
                type="button"
                v-for="w in translatedWaterOptions"
                :key="w.value"
                class="option-card option-card-compact"
                :class="{ 'option-active': form.waterAvailability === w.originalValue }"
                @click="form.waterAvailability = w.originalValue"
              >
                <span class="option-name">{{ w.value }}</span>
                <span class="option-desc">{{ w.label }}</span>
              </button>
            </div>
          </div>

          <!-- Budget -->
          <div class="form-group">
            <label class="form-label" for="budget">
              <Icon name="RupeeCircleIcon" :size="16" color="var(--earth-600)" /> {{ t('recommend.step_4') }} *
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'Your budget per acre for this season' : 'এই ঋতুৰ বাবে প্ৰতি একৰৰ বাজেট' }}</p>
            <div class="card-options card-options-row">
              <button
                type="button"
                v-for="b in translatedBudgetOptions"
                :key="b.value"
                class="option-card option-card-compact"
                :class="{ 'option-active': form.budget === b.originalValue }"
                @click="form.budget = b.originalValue"
              >
                <span class="option-name">{{ b.value }}</span>
                <span class="option-desc">{{ b.label }}</span>
              </button>
            </div>
          </div>

          <!-- Land Size -->
          <div class="form-group">
            <label class="form-label" for="land-size">
              <Icon name="TapeMeasureIcon" :size="16" color="var(--green-600)" /> {{ state.lang === 'en' ? 'How much land do you have?' : 'আপোনাৰ কিমান মাটি আছে?' }}
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'Total farming area (in acres)' : 'মুঠ কৃষি এলেকা (একৰত)' }}</p>
            <input
              class="form-input"
              id="land-size"
              type="number"
              step="0.1"
              min="0.1"
              max="100"
              v-model="form.landSize"
              :placeholder="state.lang === 'en' ? 'e.g. 2.5 acres' : 'যেনে: ২.৫ একৰ'"
            />
          </div>

          <!-- State -->
          <div class="form-group">
            <label class="form-label" for="state">
              <Icon name="Location01Icon" :size="16" color="var(--green-600)" /> {{ state.lang === 'en' ? 'Which state are you in?' : 'আপুনি কোনখন ৰাজ্যৰ?' }}
            </label>
            <p class="form-hint">{{ state.lang === 'en' ? 'Optional — helps refine our suggestions' : 'বৈকল্পিক — সহায় কৰে' }}</p>
            <select class="form-select" id="state" v-model="form.state">
              <option value="">{{ state.lang === 'en' ? 'All states' : 'সকলো ৰাজ্য' }}</option>
              <option v-for="st in states" :key="st.name" :value="st.name">{{ st.name }}</option>
            </select>
          </div>
        </div>

        <hr class="divider" />

        <!-- Validation message -->
        <div v-if="validationMsg" class="validation-msg">
          <Icon name="Alert01Icon" :size="16" color="var(--earth-600)" />
          {{ validationMsg }}
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="reset-btn" @click="resetForm">
            <Icon name="Refresh01Icon" :size="16" /> {{ state.lang === 'en' ? 'Reset' : 'পুনৰাৰম্ভ' }}
          </button>
          <button type="submit" class="btn btn-primary btn-lg" id="submit-btn" :disabled="loading || !isValid">
            <span v-if="loading" class="spinner" style="width:1.25rem;height:1.25rem;border-width:2px;"></span>
            <template v-else>
              <Icon name="AiSearch02Icon" :size="18" color="#fff" /> {{ t('recommend.get_results') }}
            </template>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'RecommendView',
  components: { Icon },
  setup() {
    return { state, t }
  },
  data() {
    return {
      loading: false,
      activePreset: '',
      validationMsg: '',
      soilTypes: [],
      seasons: [],
      states: [],
      form: {
        soilType: '',
        season: '',
        waterAvailability: '',
        budget: '',
        landSize: '',
        state: ''
      },
      waterOptions: [
        { value: 'Very Low', label: 'Rain only' },
        { value: 'Low', label: 'Limited well' },
        { value: 'Medium', label: 'Canal/borewell' },
        { value: 'High', label: 'Assured irrigation' }
      ],
      budgetOptions: [
        { value: 'Very Low', label: 'Under ₹6K' },
        { value: 'Low', label: '₹6K – ₹12K' },
        { value: 'Medium', label: '₹12K – ₹30K' },
        { value: 'High', label: 'Above ₹30K' }
      ],
      presets: [
        {
          label: 'Small Dryland Farmer',
          icon: 'Plant03Icon',
          desc: 'Limited water, low budget',
          soilType: 'Sandy Loam',
          season: 'Kharif',
          water: 'Very Low',
          budget: 'Low',
          land: '1'
        },
        {
          label: 'Irrigated Farm',
          icon: 'DropletIcon',
          desc: 'Good water, medium budget',
          soilType: 'Loamy',
          season: 'Rabi',
          water: 'Medium',
          budget: 'Medium',
          land: '2'
        },
        {
          label: 'Commercial Farmer',
          icon: 'ProfitIcon',
          desc: 'Max profit, any investment',
          soilType: 'Alluvial',
          season: 'Kharif',
          water: 'High',
          budget: 'High',
          land: '5'
        }
      ]
    }
  },
  computed: {
    isValid() {
      return this.form.soilType && this.form.season && this.form.waterAvailability && this.form.budget
    },
    translatedWaterOptions() {
      const isAs = this.state.lang === 'as'
      return [
        { originalValue: 'Very Low', value: isAs ? 'একেবাৰে কম' : 'Very Low', label: isAs ? 'কেৱল বৰষুণ' : 'Rain only' },
        { originalValue: 'Low', value: isAs ? 'কম' : 'Low', label: isAs ? 'সীমিত নাদ' : 'Limited well' },
        { originalValue: 'Medium', value: isAs ? 'মজলীয়া' : 'Medium', label: isAs ? 'খাল/বৰিং' : 'Canal/borewell' },
        { originalValue: 'High', value: isAs ? 'অধিক' : 'High', label: isAs ? 'নিশ্চিত জলসিঞ্চন' : 'Assured irrigation' }
      ]
    },
    translatedBudgetOptions() {
      const isAs = this.state.lang === 'as'
      return [
        { originalValue: 'Very Low', value: isAs ? 'একেবাৰে কম' : 'Very Low', label: isAs ? '₹৬ হাজাৰৰ কম' : 'Under ₹6K' },
        { originalValue: 'Low', value: isAs ? 'কম' : 'Low', label: isAs ? '₹৬ - ₹১২ হাজাৰ' : '₹6K – ₹12K' },
        { originalValue: 'Medium', value: isAs ? 'মজলীয়া' : 'Medium', label: isAs ? '₹১২ - ₹৩০ হাজাৰ' : '₹12K – ₹30K' },
        { originalValue: 'High', value: isAs ? 'অধিক' : 'High', label: isAs ? '₹৩০ হাজাৰৰ ওপৰত' : 'Above ₹30K' }
      ]
    },
    translatedPresets() {
      const isAs = this.state.lang === 'as'
      return [
        {
          label: isAs ? 'ক্ষুদ্ৰ কৃষক' : 'Small Dryland Farmer',
          icon: 'Plant03Icon',
          desc: isAs ? 'সীমিত পানী, কম বাজেট' : 'Limited water, low budget',
          soilType: 'Sandy Loam',
          season: 'Kharif',
          water: 'Very Low',
          budget: 'Low',
          land: '1'
        },
        {
          label: isAs ? 'জলসিঞ্চন থকা ফাৰ্ম' : 'Irrigated Farm',
          icon: 'DropletIcon',
          desc: isAs ? 'ভাল পানী, মজলীয়া বাজেট' : 'Good water, medium budget',
          soilType: 'Loamy',
          season: 'Rabi',
          water: 'Medium',
          budget: 'Medium',
          land: '2'
        },
        {
          label: isAs ? 'ব্যৱসায়িক কৃষক' : 'Commercial Farmer',
          icon: 'ProfitIcon',
          desc: isAs ? 'সৰ্বাধিক লাভ' : 'Max profit, any investment',
          soilType: 'Alluvial',
          season: 'Kharif',
          water: 'High',
          budget: 'High',
          land: '5'
        }
      ]
    }
  },
  async mounted() {
    try {
      const [soilRes, seasonRes, stateRes] = await Promise.all([
        fetch('/api/soil-types').then(r => r.json()),
        fetch('/api/seasons').then(r => r.json()),
        fetch('/api/states').then(r => r.json())
      ])
      this.soilTypes = soilRes.data
      this.seasons = seasonRes.data
      this.states = stateRes.data
    } catch (err) {
      console.error('Failed to load form data:', err)
    }
  },
  methods: {
    applyPreset(p) {
      this.activePreset = p.label
      this.form.soilType = p.soilType
      this.form.season = p.season
      this.form.waterAvailability = p.water
      this.form.budget = p.budget
      this.form.landSize = p.land
      this.form.state = ''
      this.validationMsg = ''
    },
    async getRecommendation() {
      if (!this.isValid) {
        this.validationMsg = 'Please fill in all required fields (marked with *)'
        return
      }
      this.validationMsg = ''
      this.loading = true
      try {
        const res = await fetch('/api/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.form)
        })
        const data = await res.json()
        if (data.success) {
          sessionStorage.setItem('recommendations', JSON.stringify(data.data))
          this.$router.push('/results')
        }
      } catch (err) {
        console.error('Recommendation error:', err)
      } finally {
        this.loading = false
      }
    },
    resetForm() {
      this.activePreset = ''
      this.validationMsg = ''
      this.form = {
        soilType: '',
        season: '',
        waterAvailability: '',
        budget: '',
        landSize: '',
        state: ''
      }
    }
  }
}
</script>

<style scoped>
.recommend-form {
  max-width: 860px;
  margin: 0 auto;
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.form-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-base);
  font-weight: 600;
}

/* Presets */
.presets-section {
  max-width: 860px;
  margin: 0 auto var(--space-lg);
}

.preset-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: var(--space-md);
}

.preset-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
}

.preset-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: var(--space-lg);
  background: white;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-xl);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: center;
  font-family: var(--font-family);
}

.preset-card:hover {
  border-color: var(--green-300);
  background: var(--green-50);
}

.preset-active {
  border-color: var(--green-500);
  background: var(--green-50);
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
}

.preset-name {
  font-size: var(--font-sm);
  font-weight: 600;
}

.preset-desc {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

/* Card-based options */
.card-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-sm);
}

.card-options-row {
  grid-template-columns: repeat(4, 1fr);
}

.option-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: var(--space-md);
  background: white;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: center;
  font-family: var(--font-family);
}

.option-card:hover {
  border-color: var(--green-300);
}

.option-active {
  border-color: var(--green-500);
  background: var(--green-50);
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
}

.option-name {
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--text-primary);
}

.option-desc {
  font-size: 0.65rem;
  color: var(--text-muted);
  line-height: 1.3;
}

.option-card-compact {
  padding: var(--space-sm) var(--space-md);
}

.option-card-season {
  padding: var(--space-lg);
}

.season-kharif.option-active { border-color: var(--green-500); background: var(--green-50); }
.season-rabi.option-active { border-color: var(--blue-500); background: var(--blue-50); }
.season-zaid.option-active { border-color: var(--warm-500); background: var(--warm-50); }

/* Validation */
.validation-msg {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  background: var(--earth-50);
  border: 1px solid var(--earth-200);
  border-radius: var(--radius-lg);
  font-size: var(--font-sm);
  color: var(--earth-700);
  margin-bottom: var(--space-md);
}

/* Form actions */
.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Mobile */
@media (max-width: 768px) {
  .preset-cards {
    grid-template-columns: 1fr;
  }

  .card-options {
    grid-template-columns: repeat(2, 1fr);
  }

  .card-options-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .form-actions {
    flex-direction: column-reverse;
    gap: var(--space-md);
  }

  .form-actions .btn {
    width: 100%;
  }

  .card-options {
    grid-template-columns: 1fr;
  }

  .card-options-row {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

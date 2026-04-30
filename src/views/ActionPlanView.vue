<template>
  <div class="page">
    <div class="container">
      <!-- Loading -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>{{ t('action_plan.processing') || 'Building your growing plan…' }}</p>
      </div>

      <!-- Error -->
      <div v-else-if="!plan" class="empty-state animate-in">
        <Icon name="InformationCircleIcon" :size="48" color="var(--text-muted)" />
        <h2 style="margin-top: 1rem;">{{ state.lang === 'en' ? 'Plan Not Found' : 'পৰিকল্পনা পোৱা নগ\'ল' }}</h2>
        <p>{{ state.lang === 'en' ? 'We couldn\'t build a plan for this crop.' : 'এই শস্যৰ বাবে কোনো পৰিকল্পনা তৈয়াৰ কৰিব পৰা নগ\'ল।' }}</p>
        <router-link to="/recommend" class="btn btn-primary" style="margin-top: 1rem">
          {{ t('home.btn_find_crop') }}
        </router-link>
      </div>

      <template v-else>
        <!-- Back + Header -->
        <div class="plan-header animate-in">
          <button class="btn btn-ghost" @click="$router.back()" id="back-btn">
            <Icon name="ArrowLeft01Icon" :size="16" /> {{ t('crop_detail.back') }}
          </button>
          <div class="plan-title-row">
            <div class="plan-icon-wrap">
              <Icon :name="cropIcon(plan.crop.category)" :size="40" color="var(--green-600)" />
            </div>
            <div>
              <div class="plan-badge">
                <Icon name="CheckListIcon" :size="14" /> {{ t('action_plan.title') }}
              </div>
              <h1 class="plan-title">{{ plan.crop.name }}</h1>
              <p class="plan-subtitle">{{ plan.crop.nameLocal }} — {{ plan.crop.description }}</p>
            </div>
          </div>
        </div>

        <!-- Verdict -->
        <div class="plan-verdict card animate-in" style="animation-delay: 80ms">
          <Icon name="Idea01Icon" :size="24" color="var(--earth-500)" />
          <p>{{ plan.verdict }}</p>
        </div>

        <!-- Quick stats row -->
        <div class="plan-stats grid grid-4 stagger" style="animation-delay: 120ms">
          <div class="card stat-card animate-in">
            <Icon name="RupeeCircleIcon" :size="24" color="var(--earth-600)" />
            <div class="stat-value" style="color: var(--earth-700)">₹{{ fmt(plan.totalCost) }}</div>
            <div class="stat-label">{{ t('crop_detail.investment') }}</div>
            <div class="stat-detail" v-if="plan.landSize > 1">{{ t('action_plan.calculate_for') }} {{ plan.landSize }} {{ t('action_plan.acres') }}</div>
          </div>
          <div class="card stat-card animate-in">
            <Icon name="ProfitIcon" :size="24" color="var(--green-600)" />
            <div class="stat-value" style="color: var(--green-700)">₹{{ fmt(plan.profitTimeline.profit) }}</div>
            <div class="stat-label">{{ t('crop_detail.profit') }}</div>
            <div class="stat-detail">{{ plan.profitTimeline.returnRatio }}× return</div>
          </div>
          <div class="card stat-card animate-in">
            <Icon name="Calendar03Icon" :size="24" color="var(--green-600)" />
            <div class="stat-value">{{ plan.profitTimeline.daysToHarvest }}</div>
            <div class="stat-label">{{ t('crop_detail.duration') }} ({{ t('advisory.days') }})</div>
          </div>
          <div class="card stat-card animate-in">
            <RiskMeter :level="plan.risk.overall" :label="state.lang === 'en' ? 'Risk' : 'শংকা'" />
          </div>
        </div>

        <!-- Profit Flow -->
        <section class="plan-section animate-in" style="animation-delay: 200ms">
          <h2 class="plan-section-title">
            <Icon name="ProfitIcon" :size="22" color="var(--green-600)" /> {{ state.lang === 'en' ? 'Your Money Flow' : 'ধনৰ প্ৰবাহ' }}
          </h2>
          <ProfitFlow
            :investment="plan.profitTimeline.investment"
            :profit="plan.profitTimeline.profit"
            :perAcreInvest="plan.profitTimeline.perAcre.investment"
            :perAcreProfit="plan.profitTimeline.perAcre.profit"
            :acres="plan.profitTimeline.acres"
            :daysToHarvest="plan.profitTimeline.daysToHarvest"
            :returnRatio="plan.profitTimeline.returnRatio"
          />
        </section>

        <!-- Stage-by-Stage Guide -->
        <section class="plan-section animate-in" style="animation-delay: 280ms" id="stages-section">
          <h2 class="plan-section-title">
            <Icon name="Flag01Icon" :size="22" color="var(--green-600)" /> {{ t('action_plan.timeline') }}
          </h2>
          <p class="plan-section-desc">{{ state.lang === 'en' ? 'Follow each stage in order. Each stage shows what to do, when, and how much it costs.' : 'প্ৰতিটো পৰ্যায় ক্ৰমানুসাৰে অনুসৰণ কৰক। প্ৰতিটো পৰ্যায়ত কি কৰিব লাগে, কেতিয়া আৰু কিমান খৰচ হ\'ব সেইয়া দেখুওৱা হৈছে।' }}</p>

          <div class="stages">
            <div
              v-for="(stage, i) in plan.stages"
              :key="i"
              class="stage-card card"
              :class="{ 'stage-active': expandedStage === i }"
              @click="expandedStage = expandedStage === i ? -1 : i"
            >
              <div class="stage-header">
                <div class="stage-number" :class="stageColor(i)">{{ i + 1 }}</div>
                <div class="stage-info">
                  <h3 class="stage-name">{{ translateStage(stage.stage) }}</h3>
                  <span class="stage-timing">{{ stage.weeks }}</span>
                </div>
                <div class="stage-cost-badge">
                  <span class="stage-cost">₹{{ fmt(stage.cost) }}</span>
                </div>
                <Icon :name="expandedStage === i ? 'ArrowUp01Icon' : 'ArrowDown01Icon'" :size="16" color="var(--text-muted)" />
              </div>

              <transition name="expand">
                <div v-if="expandedStage === i" class="stage-tasks">
                  <div v-for="(task, j) in stage.tasks" :key="j" class="stage-task">
                    <Icon name="CheckmarkCircle01Icon" :size="15" color="var(--green-500)" />
                    <span>{{ task }}</span>
                  </div>
                  <div class="stage-cost-detail" v-if="plan.landSize > 1">
                    <span>(₹{{ fmt(stage.costPerAcre) }}/acre × {{ plan.landSize }} acres)</span>
                  </div>
                </div>
              </transition>
            </div>
          </div>

          <!-- Total cost summary -->
          <div class="cost-summary card">
            <div class="cost-summary-row">
              <span>{{ state.lang === 'en' ? 'Total Investment Required' : 'মুঠ প্ৰয়োজনীয় বিনিয়োগ' }}</span>
              <strong>₹{{ fmt(plan.totalCost) }}</strong>
            </div>
            <div class="cost-summary-row highlight">
              <span>{{ state.lang === 'en' ? 'Expected Profit After Selling' : 'বিক্ৰীৰ পিছত আনুমানিক লাভ' }}</span>
              <strong class="profit-color">₹{{ fmt(plan.profitTimeline.profit) }}</strong>
            </div>
          </div>
        </section>

        <!-- Expert Tips -->
        <section class="plan-section animate-in" style="animation-delay: 360ms">
          <h2 class="plan-section-title">
            <Icon name="Idea01Icon" :size="22" color="var(--earth-500)" /> {{ state.lang === 'en' ? 'Expert Tips for Better Yield' : 'ভাল উৎপাদনৰ বাবে বিশেষজ্ঞৰ দিহা' }}
          </h2>
          <div class="tips-grid">
            <div v-for="(tip, i) in plan.tips" :key="i" class="tip-card card">
              <span class="tip-num">{{ i + 1 }}</span>
              <p>{{ tip }}</p>
            </div>
          </div>
        </section>

        <!-- Risks & How to Handle -->
        <section class="plan-section animate-in" style="animation-delay: 440ms">
          <h2 class="plan-section-title">
            <Icon name="Alert01Icon" :size="22" color="var(--earth-600)" /> {{ state.lang === 'en' ? 'Risks & How to Handle Them' : 'শংকা আৰু সমাধান' }}
          </h2>
          <div class="risk-grid">
            <div v-for="risk in plan.risks" :key="risk" class="risk-item card">
              <Icon name="DangerIcon" :size="18" color="var(--earth-600)" />
              <span>{{ risk }}</span>
            </div>
          </div>
          <div class="risk-breakdown">
            <div class="risk-break-item">
              <span class="risk-break-label">{{ t('results.price_risk') }}</span>
              <span class="risk-break-val" :class="'risk-val-' + plan.risk.priceVolatility.toLowerCase()">{{ plan.risk.priceVolatility }}</span>
            </div>
            <div class="risk-break-item">
              <span class="risk-break-label">{{ t('results.pest_risk') }}</span>
              <span class="risk-break-val" :class="'risk-val-' + plan.risk.pestRisk.toLowerCase()">{{ plan.risk.pestRisk }}</span>
            </div>
            <div class="risk-break-item">
              <span class="risk-break-label">{{ t('results.weather_risk') }}</span>
              <span class="risk-break-val" :class="'risk-val-' + plan.risk.weatherRisk.toLowerCase()">{{ plan.risk.weatherRisk }}</span>
            </div>
          </div>
        </section>

        <!-- Government Help -->
        <section class="plan-section animate-in" style="animation-delay: 520ms">
          <h2 class="plan-section-title">
            <Icon name="IndiaGateIcon" :size="22" color="var(--green-600)" /> {{ state.lang === 'en' ? 'Government Help Available' : 'উপলব্ধ চৰকাৰী সহায়' }}
          </h2>
          <div class="gov-schemes">
            <router-link
              to="/schemes"
              v-for="scheme in plan.govSchemes"
              :key="scheme"
              class="scheme-chip card card-clickable"
            >
              <Icon name="CheckmarkCircle01Icon" :size="16" color="var(--green-500)" />
              <span>{{ scheme }}</span>
              <Icon name="ArrowRight01Icon" :size="12" color="var(--text-muted)" />
            </router-link>
          </div>
          <div class="helpline-card card">
            <Icon name="Call02Icon" :size="20" color="var(--green-600)" />
            <div>
              {{ t('home.helpline_desc') }}
            </div>
          </div>
        </section>

        <!-- Bottom Actions -->
        <div class="plan-bottom-actions animate-in">
          <router-link to="/results" class="btn btn-secondary">
            <Icon name="ArrowLeft01Icon" :size="16" /> {{ t('results.title').split(' ')[2] || 'Back' }}
          </router-link>
          <router-link to="/recommend" class="btn btn-secondary">
            <Icon name="Refresh01Icon" :size="16" /> {{ t('results.change_inputs') }}
          </router-link>
          <router-link :to="`/crop/${plan.crop.id}`" class="btn btn-primary">
            <Icon name="InformationCircleIcon" :size="16" color="#fff" /> {{ t('results.crop_details') }}
          </router-link>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import RiskMeter from '../components/RiskMeter.vue'
import ProfitFlow from '../components/ProfitFlow.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'ActionPlanView',
  components: { Icon, RiskMeter, ProfitFlow },
  setup() {
    return { state, t }
  },
  props: ['id'],
  data() {
    return {
      loading: true,
      plan: null,
      expandedStage: 0 // First stage open by default
    }
  },
  async mounted() {
    try {
      // Build query string from URL params
      const url = new URL(window.location.href)
      const params = new URLSearchParams(url.search)
      const apiUrl = `/api/action-plan/${this.id}?${params.toString()}`

      const res = await fetch(apiUrl)
      const data = await res.json()
      if (data.success) {
        this.plan = data.data
      }
    } catch (err) {
      console.error('Action plan error:', err)
    } finally {
      this.loading = false
    }
  },
  methods: {
    fmt(n) {
      if (!n) return '0'
      return n.toLocaleString('en-IN')
    },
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
    },
    stageColor(i) {
      const colors = ['stage-prep', 'stage-sow', 'stage-grow', 'stage-harvest', 'stage-sell']
      return colors[i] || 'stage-prep'
    },
    translateStage(stage) {
      const map = {
        'Land Preparation': this.t('action_plan.stage_preparation'),
        'Sowing/Planting': this.t('action_plan.stage_sowing'),
        'Growth Phase': this.t('action_plan.stage_growth'),
        'Harvesting': this.t('action_plan.stage_harvest'),
        'Selling': this.t('action_plan.stage_selling')
      }
      return map[stage] || stage
    }
  }
}
</script>

<style scoped>
/* Header */
.plan-header {
  margin-bottom: var(--space-xl);
}

.plan-title-row {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  margin-top: var(--space-md);
}

.plan-icon-wrap {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--green-50);
  border-radius: var(--radius-xl);
  border: 1px solid var(--green-200);
}

.plan-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--green-700);
  background: var(--green-50);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--green-200);
  margin-bottom: var(--space-xs);
}

.plan-title {
  font-size: var(--font-3xl);
  font-weight: 700;
  margin-bottom: 4px;
}

.plan-subtitle {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 600px;
}

/* Verdict */
.plan-verdict {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
  padding: var(--space-lg);
  background: var(--earth-50);
  border-color: var(--earth-200);
}

.plan-verdict p {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Stats */
.plan-stats {
  margin-bottom: var(--space-2xl);
}

.stat-detail {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

/* Sections */
.plan-section {
  margin-bottom: var(--space-2xl);
}

.plan-section-title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-xl);
  font-weight: 700;
  margin-bottom: var(--space-lg);
}

.plan-section-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-lg);
  margin-top: calc(-1 * var(--space-sm));
}

/* Stages */
.stages {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.stage-card {
  cursor: pointer;
  transition: all var(--transition-base);
  padding: var(--space-lg);
}

.stage-card:hover {
  border-color: var(--green-300);
}

.stage-active {
  border-color: var(--green-400);
  box-shadow: 0 4px 16px rgba(22, 163, 74, 0.1);
}

.stage-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.stage-number {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: var(--font-sm);
  border-radius: var(--radius-full);
  color: white;
  flex-shrink: 0;
}

.stage-prep { background: var(--earth-500); }
.stage-sow { background: var(--green-500); }
.stage-grow { background: var(--green-600); }
.stage-harvest { background: var(--warm-500); }
.stage-sell { background: #3b82f6; }

.stage-info {
  flex: 1;
}

.stage-name {
  font-size: var(--font-base);
  font-weight: 600;
}

.stage-timing {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

.stage-cost-badge {
  padding: 0.25rem 0.75rem;
  background: var(--earth-50);
  border: 1px solid var(--earth-200);
  border-radius: var(--radius-full);
}

.stage-cost {
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--earth-700);
}

/* Stage tasks expansion */
.stage-tasks {
  padding-top: var(--space-md);
  padding-left: calc(2.5rem + var(--space-md));
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.stage-task {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

.stage-cost-detail {
  font-size: var(--font-xs);
  color: var(--text-muted);
  margin-top: var(--space-xs);
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.25s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Cost summary */
.cost-summary {
  padding: var(--space-lg);
}

.cost-summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--slate-100);
  font-size: var(--font-sm);
  color: var(--text-secondary);
}

.cost-summary-row:last-child {
  border-bottom: none;
}

.cost-summary-row.highlight {
  background: var(--green-50);
  margin: 0 calc(-1 * var(--space-lg));
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-md);
  border-bottom: none;
}

.profit-color { color: var(--green-600); }

/* Tips */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
}

.tip-card {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
  padding: var(--space-lg);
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

/* Risk */
.risk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.risk-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  font-size: var(--font-sm);
}

.risk-breakdown {
  display: flex;
  gap: var(--space-xl);
  padding: var(--space-lg);
  background: var(--slate-50);
  border-radius: var(--radius-xl);
}

.risk-break-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.risk-break-label {
  font-size: var(--font-xs);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.risk-break-val {
  font-size: var(--font-base);
  font-weight: 700;
}

.risk-val-low { color: var(--green-600); }
.risk-val-medium { color: var(--earth-600); }
.risk-val-high { color: var(--red-500); }

/* Gov schemes */
.gov-schemes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.scheme-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-sm);
  font-weight: 500;
  text-decoration: none;
  color: inherit;
}

.helpline-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  background: var(--green-50);
  border-color: var(--green-200);
  font-size: var(--font-sm);
  line-height: 1.7;
  color: var(--text-secondary);
}

/* Bottom actions */
.plan-bottom-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-xl) 0;
  flex-wrap: wrap;
}

/* Mobile */
@media (max-width: 768px) {
  .plan-title-row {
    flex-direction: column;
    text-align: center;
  }

  .plan-icon-wrap {
    width: 56px;
    height: 56px;
  }

  .plan-title {
    font-size: var(--font-2xl);
  }

  .tips-grid {
    grid-template-columns: 1fr;
  }

  .risk-breakdown {
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-md);
  }

  .risk-break-item {
    flex: 0 0 calc(33% - var(--space-md));
  }

  .plan-bottom-actions {
    flex-direction: column;
  }

  .plan-bottom-actions .btn {
    width: 100%;
  }

  .stage-tasks {
    padding-left: var(--space-md);
  }
}
</style>

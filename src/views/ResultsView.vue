<template>
  <div class="page">
    <div class="container">
      <!-- No results -->
      <div v-if="!results" class="empty-state animate-in">
        <Icon name="AiSearch02Icon" :size="48" color="var(--text-muted)" />
        <h2 style="margin-top: 1rem;">{{ t('results.no_results') }}</h2>
        <p>{{ t('results.no_results_desc') }}</p>
        <router-link to="/recommend" class="btn btn-primary btn-lg" style="margin-top: 1rem" id="goto-recommend-btn">
          <Icon name="Plant03Icon" :size="18" color="#fff" /> {{ t('results.start_now') }}
        </router-link>
      </div>

      <template v-else>
        <!-- Decision Summary Banner -->
        <div class="decision-banner animate-in" id="decision-banner">
          <div class="decision-icon-wrap">
            <Icon name="CheckmarkCircle01Icon" :size="36" color="var(--green-600)" />
          </div>
          <div class="decision-content">
            <h1 class="decision-title">{{ t('results.title') }}</h1>
            <p class="decision-summary">{{ results.decisionSummary }}</p>
          </div>
        </div>

        <!-- Input summary pills -->
        <div class="input-pills animate-in" style="animation-delay: 80ms">
          <span class="pill" v-if="results.params.soilType"><Icon name="SoilMoistureFieldIcon" :size="14" /> {{ t('recommend.soil_types.' + results.params.soilType.toLowerCase().replace(' ', '')) || results.params.soilType }}</span>
          <span class="pill" v-if="results.params.season"><Icon name="Calendar03Icon" :size="14" /> {{ t('recommend.seasons.' + results.params.season.toLowerCase()) }}</span>
          <span class="pill" v-if="results.params.waterAvailability"><Icon name="DropletIcon" :size="14" /> {{ results.params.waterAvailability }}</span>
          <span class="pill" v-if="results.params.budget"><Icon name="RupeeCircleIcon" :size="14" /> {{ results.params.budget }}</span>
          <span class="pill" v-if="results.params.landSize"><Icon name="TapeMeasureIcon" :size="14" /> {{ results.params.landSize }} {{ t('action_plan.acres') }}</span>
        </div>

        <!-- BEST PICK - Hero Card -->
        <section v-if="results.bestPick" class="best-pick-section animate-in" style="animation-delay: 160ms" id="best-pick-section">
          <div class="best-pick-label">
            <Icon name="AwardIcon" :size="18" color="var(--green-600)" /> {{ t('results.best_pick') }}
          </div>

          <div class="best-pick-card">
            <div class="best-pick-header">
              <div class="best-pick-icon-wrap">
                <Icon :name="cropIcon(results.bestPick.crop.category)" :size="48" color="var(--green-600)" />
              </div>
              <div class="best-pick-name-block">
                <h2 class="best-pick-name">{{ results.bestPick.crop.name }}</h2>
                <p class="best-pick-local">{{ results.bestPick.crop.nameLocal }}</p>
                <div class="best-pick-badges">
                  <span class="badge badge-green">{{ results.bestPick.crop.category }}</span>
                  <span class="badge badge-yellow" v-for="s in results.bestPick.crop.season" :key="s">{{ t('recommend.seasons.' + s.toLowerCase()) }}</span>
                </div>
              </div>
              <div class="best-pick-score-wrap">
                <div class="best-pick-score" :class="scoreClass(results.bestPick.score)">
                  {{ results.bestPick.score }}%
                </div>
                <span class="best-pick-score-label">{{ t('results.match') }}</span>
              </div>
            </div>

            <!-- Verdict -->
            <p class="best-pick-verdict">{{ results.bestPick.verdict }}</p>

            <!-- Why This Crop -->
            <div class="why-section">
              <h3 class="why-title"><Icon name="Idea01Icon" :size="18" color="var(--earth-500)" /> {{ t('results.why_this_crop') }}</h3>
              <div class="why-list">
                <div v-for="(reason, i) in results.bestPick.whyThisCrop" :key="i" class="why-item">
                  <Icon name="CheckmarkCircle01Icon" :size="16" color="var(--green-500)" />
                  <span>{{ reason }}</span>
                </div>
              </div>
            </div>

            <!-- Profit Flow -->
            <ProfitFlow
              :investment="results.bestPick.profitTimeline.investment"
              :profit="results.bestPick.profitTimeline.profit"
              :perAcreInvest="results.bestPick.profitTimeline.perAcre.investment"
              :perAcreProfit="results.bestPick.profitTimeline.perAcre.profit"
              :acres="results.bestPick.profitTimeline.acres"
              :daysToHarvest="results.bestPick.profitTimeline.daysToHarvest"
              :returnRatio="results.bestPick.profitTimeline.returnRatio"
            />

            <!-- Risk -->
            <div class="best-pick-risk-row">
              <RiskMeter :level="results.bestPick.risk.overall" />
              <div class="risk-details" v-if="results.bestPick.risk">
                <div class="risk-detail-item">
                  <span class="risk-detail-label">{{ t('results.price_risk') }}</span>
                  <span class="risk-detail-val" :class="'risk-val-' + results.bestPick.risk.priceVolatility.toLowerCase()">{{ results.bestPick.risk.priceVolatility }}</span>
                </div>
                <div class="risk-detail-item">
                  <span class="risk-detail-label">{{ t('results.pest_risk') }}</span>
                  <span class="risk-detail-val" :class="'risk-val-' + results.bestPick.risk.pestRisk.toLowerCase()">{{ results.bestPick.risk.pestRisk }}</span>
                </div>
                <div class="risk-detail-item">
                  <span class="risk-detail-label">{{ t('results.weather_risk') }}</span>
                  <span class="risk-detail-val" :class="'risk-val-' + results.bestPick.risk.weatherRisk.toLowerCase()">{{ results.bestPick.risk.weatherRisk }}</span>
                </div>
              </div>
            </div>

            <!-- Next Steps -->
            <div class="next-steps-section">
              <h3 class="next-steps-title"><Icon name="Flag01Icon" :size="18" color="var(--green-600)" /> {{ t('results.what_to_do') }}</h3>
              <StepGuide :steps="results.bestPick.nextSteps" :activeStep="0" />
            </div>

            <!-- Action buttons -->
            <div class="best-pick-actions">
              <router-link
                :to="actionPlanUrl(results.bestPick.crop.id)"
                class="btn btn-primary btn-lg"
                id="view-action-plan-btn"
              >
                <Icon name="CheckListIcon" :size="18" color="#fff" /> {{ t('results.view_plan') }}
              </router-link>
              <router-link :to="`/crop/${results.bestPick.crop.id}`" class="btn btn-secondary" id="view-crop-detail-btn">
                <Icon name="InformationCircleIcon" :size="16" /> {{ t('results.crop_details') }}
              </router-link>
            </div>
          </div>
        </section>

        <!-- OTHER OPTIONS -->
        <section v-if="otherPicks.length" class="other-picks-section animate-in" style="animation-delay: 300ms">
          <h2 class="section-heading">
            <Icon name="ArrowDataTransferHorizontalIcon" :size="22" color="var(--earth-600)" /> {{ t('results.other_options') }}
          </h2>
          <div class="other-grid stagger">
            <div
              v-for="item in otherPicks"
              :key="item.crop.id"
              class="other-card card card-clickable animate-in"
              @click="$router.push(actionPlanUrl(item.crop.id))"
            >
              <div class="other-header">
                <Icon :name="cropIcon(item.crop.category)" :size="32" color="var(--green-600)" />
                <div>
                  <h3 class="other-name">{{ item.crop.name }}</h3>
                  <p class="other-local">{{ item.crop.nameLocal }}</p>
                </div>
                <div class="other-score" :class="scoreClass(item.score)">{{ item.score }}%</div>
              </div>

              <!-- Why - short -->
              <div class="other-reasons">
                <div v-for="(r, i) in item.whyThisCrop.slice(0, 2)" :key="i" class="other-reason">
                  <Icon name="CheckmarkCircle01Icon" :size="13" color="var(--green-500)" />
                  <span>{{ r }}</span>
                </div>
              </div>

              <!-- Quick economics -->
              <div class="other-econ">
                <div class="other-econ-item">
                  <span class="other-econ-label">{{ t('crop_detail.investment').split(' ')[0] }}</span>
                  <span class="other-econ-val">₹{{ item.economics.investmentPerAcre.toLocaleString('en-IN') }}/acre</span>
                </div>
                <div class="other-econ-item">
                  <span class="other-econ-label">{{ t('crop_detail.profit').split(' ')[0] }}</span>
                  <span class="other-econ-val profit-color">₹{{ item.economics.estimatedProfit.toLocaleString('en-IN') }}/acre</span>
                </div>
                <div class="other-econ-item">
                  <RiskMeter :level="item.risk.overall" :label="state.lang === 'en' ? 'Risk' : 'শংকা'" />
                </div>
              </div>

              <span class="other-cta">{{ t('results.view_plan').split(' ').slice(1).join(' ') }} <Icon name="ArrowRight01Icon" :size="14" /></span>
            </div>
          </div>
        </section>

        <!-- Warnings for alternatives -->
        <section v-if="results.alternatives.length && !otherPicks.length" class="other-picks-section animate-in" style="animation-delay: 400ms">
          <h2 class="section-heading">
            <Icon name="Alert01Icon" :size="22" color="var(--earth-600)" /> {{ t('results.alternatives') }}
          </h2>
          <p class="alt-note">{{ t('results.alt_note') }}</p>
          <div class="other-grid stagger">
            <div
              v-for="item in results.alternatives.slice(0, 3)"
              :key="item.crop.id"
              class="other-card other-card-alt card card-clickable animate-in"
              @click="$router.push(`/crop/${item.crop.id}`)"
            >
              <div class="other-header">
                <Icon :name="cropIcon(item.crop.category)" :size="28" color="var(--text-muted)" />
                <div>
                  <h3 class="other-name">{{ item.crop.name }}</h3>
                  <p class="other-local">{{ item.crop.nameLocal }}</p>
                </div>
                <div class="other-score" :class="scoreClass(item.score)">{{ item.score }}%</div>
              </div>
              <div class="other-reasons">
                <div v-for="(w, i) in item.warnings.slice(0, 2)" :key="i" class="other-reason other-reason-warn">
                  <Icon name="Alert01Icon" :size="13" color="var(--earth-600)" />
                  <span>{{ stripEmoji(w) }}</span>
                </div>
              </div>
              <span class="other-cta">{{ t('results.crop_details') }} <Icon name="ArrowRight01Icon" :size="14" /></span>
            </div>
          </div>
        </section>

        <!-- Bottom actions -->
        <div class="results-bottom-actions animate-in" style="animation-delay: 500ms">
          <router-link to="/recommend" class="btn btn-secondary" id="modify-inputs-btn">
            <Icon name="ArrowLeft01Icon" :size="16" /> {{ t('results.change_inputs') }}
          </router-link>
          <router-link to="/advisory" class="btn btn-secondary" id="goto-advisory-btn">
            <Icon name="ClipboardIcon" :size="16" /> {{ t('results.seasonal_advisory') }}
          </router-link>
          <router-link to="/schemes" class="btn btn-secondary" id="goto-schemes-btn">
            <Icon name="IndiaGateIcon" :size="16" /> {{ t('results.govt_schemes') }}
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
import StepGuide from '../components/StepGuide.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'ResultsView',
  components: { Icon, RiskMeter, ProfitFlow, StepGuide },
  setup() {
    return { state, t }
  },
  data() {
    return {
      results: null
    }
  },
  computed: {
    otherPicks() {
      if (!this.results) return []
      // Show remaining top picks (excluding the best one)
      return this.results.topPicks.slice(1, 4)
    }
  },
  mounted() {
    const stored = sessionStorage.getItem('recommendations')
    if (stored) {
      this.results = JSON.parse(stored)
    }
  },
  methods: {
    scoreClass(score) {
      if (score >= 80) return 'score-high-text'
      if (score >= 60) return 'score-mid'
      return 'score-low-text'
    },
    stripEmoji(str) {
      return str.replace(/^[✅⚠️❌💰]\s*/, '')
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
    actionPlanUrl(cropId) {
      const params = this.results?.params || {}
      const query = new URLSearchParams()
      if (params.landSize) query.set('landSize', params.landSize)
      if (params.soilType) query.set('soilType', params.soilType)
      if (params.budget) query.set('budget', params.budget)
      if (params.season) query.set('season', params.season)
      const qs = query.toString()
      return `/action-plan/${cropId}${qs ? '?' + qs : ''}`
    }
  }
}
</script>

<style scoped>
/* Decision Banner */
.decision-banner {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-xl);
  background: linear-gradient(135deg, var(--green-50), var(--earth-50));
  border: 1px solid var(--green-200);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-lg);
}

.decision-icon-wrap {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-md);
}

.decision-title {
  font-size: var(--font-2xl);
  font-weight: 700;
  margin-bottom: 4px;
}

.decision-summary {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Input pills */
.input-pills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-2xl);
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.375rem 0.875rem;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: var(--font-xs);
  font-weight: 500;
  color: var(--text-secondary);
}

/* Best Pick Section */
.best-pick-section {
  margin-bottom: var(--space-2xl);
}

.best-pick-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.375rem 1rem;
  background: var(--green-50);
  border: 1px solid var(--green-200);
  border-radius: var(--radius-full);
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--green-700);
  margin-bottom: var(--space-md);
}

.best-pick-card {
  background: white;
  border: 2px solid var(--green-200);
  border-radius: var(--radius-2xl);
  padding: var(--space-2xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
  box-shadow: 0 4px 24px rgba(22, 163, 74, 0.08);
}

.best-pick-header {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.best-pick-icon-wrap {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--green-50);
  border-radius: var(--radius-xl);
  border: 1px solid var(--green-200);
}

.best-pick-name-block {
  flex: 1;
}

.best-pick-name {
  font-size: var(--font-2xl);
  font-weight: 700;
  margin-bottom: 2px;
}

.best-pick-local {
  font-size: var(--font-sm);
  color: var(--text-muted);
  margin-bottom: var(--space-xs);
}

.best-pick-badges {
  display: flex;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

.best-pick-score-wrap {
  text-align: center;
  flex-shrink: 0;
}

.best-pick-score {
  font-size: var(--font-3xl);
  font-weight: 800;
}

.best-pick-score-label {
  font-size: var(--font-xs);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.score-high-text { color: var(--green-600); }
.score-mid { color: var(--earth-600); }
.score-low-text { color: var(--red-500); }

/* Verdict */
.best-pick-verdict {
  font-size: var(--font-lg);
  color: var(--text-secondary);
  line-height: 1.7;
  padding: var(--space-lg);
  background: var(--slate-50);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--green-400);
}

/* Why This Crop */
.why-section {
  padding: var(--space-lg);
  background: var(--earth-50);
  border-radius: var(--radius-xl);
  border: 1px solid var(--earth-200);
}

.why-title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-base);
  font-weight: 600;
  margin-bottom: var(--space-md);
}

.why-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.why-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-base);
  font-weight: 500;
  color: var(--text-primary);
}

/* Risk Row */
.best-pick-risk-row {
  display: flex;
  align-items: stretch;
  gap: var(--space-lg);
}

.risk-details {
  display: flex;
  gap: var(--space-lg);
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  background: var(--slate-50);
  border-radius: var(--radius-xl);
  flex: 1;
}

.risk-detail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
  text-align: center;
}

.risk-detail-label {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

.risk-detail-val {
  font-size: var(--font-sm);
  font-weight: 600;
}

.risk-val-low { color: var(--green-600); }
.risk-val-medium { color: var(--earth-600); }
.risk-val-high { color: var(--red-500); }

/* Next Steps */
.next-steps-section {
  padding: var(--space-xl);
  background: var(--green-50);
  border-radius: var(--radius-xl);
  border: 1px solid var(--green-200);
}

.next-steps-title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-lg);
  font-weight: 600;
  margin-bottom: var(--space-lg);
}

/* Action buttons */
.best-pick-actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

/* Other Picks */
.other-picks-section {
  margin-bottom: var(--space-2xl);
}

.section-heading {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-xl);
  margin-bottom: var(--space-lg);
}

.other-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--space-lg);
}

.other-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.other-card-alt {
  opacity: 0.8;
  border-style: dashed;
}

.other-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.other-name {
  font-size: var(--font-base);
  font-weight: 600;
}

.other-local {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

.other-score {
  margin-left: auto;
  font-size: var(--font-xl);
  font-weight: 700;
}

.other-reasons {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.other-reason {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--font-sm);
  color: var(--text-secondary);
}

.other-reason-warn {
  color: var(--earth-700);
}

.other-econ {
  display: flex;
  gap: var(--space-md);
  align-items: center;
  flex-wrap: wrap;
}

.other-econ-item {
  display: flex;
  flex-direction: column;
}

.other-econ-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.other-econ-val {
  font-size: var(--font-sm);
  font-weight: 600;
}

.profit-color { color: var(--green-600); }

.other-cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--accent);
  margin-top: auto;
}

.alt-note {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-lg);
}

/* Bottom actions */
.results-bottom-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-xl) 0;
  flex-wrap: wrap;
}

/* Mobile */
@media (max-width: 768px) {
  .decision-banner {
    flex-direction: column;
    text-align: center;
    padding: var(--space-lg);
  }

  .decision-title {
    font-size: var(--font-xl);
  }

  .best-pick-card {
    padding: var(--space-lg);
    gap: var(--space-lg);
  }

  .best-pick-header {
    flex-wrap: wrap;
  }

  .best-pick-icon-wrap {
    width: 56px;
    height: 56px;
  }

  .best-pick-name {
    font-size: var(--font-xl);
  }

  .best-pick-risk-row {
    flex-direction: column;
  }

  .risk-details {
    flex-wrap: wrap;
    gap: var(--space-md);
  }

  .best-pick-actions {
    flex-direction: column;
  }

  .best-pick-actions .btn {
    width: 100%;
  }

  .other-grid {
    grid-template-columns: 1fr;
  }

  .results-bottom-actions {
    flex-direction: column;
  }

  .results-bottom-actions .btn {
    width: 100%;
  }
}
</style>

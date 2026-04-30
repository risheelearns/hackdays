<template>
  <div class="page">
    <div class="container">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading crop details…</p>
      </div>

      <div v-else-if="!crop" class="empty-state animate-in">
        <Icon name="InformationCircleIcon" :size="48" color="var(--text-muted)" />
        <h2 style="margin-top: 1rem;">Crop Not Found</h2>
        <router-link to="/recommend" class="btn btn-primary" style="margin-top: 1rem">
          Back to Recommender
        </router-link>
      </div>

      <template v-else>
        <!-- Header -->
        <div class="detail-header animate-in">
          <button class="btn btn-ghost" @click="$router.back()" id="back-btn">
            <Icon name="ArrowLeft01Icon" :size="16" /> Back
          </button>
          <div class="detail-title-row">
            <div class="detail-icon-wrap">
              <Icon :name="cropIcon(crop.category)" :size="40" color="var(--green-600)" />
            </div>
            <div>
              <h1 class="page-title">{{ crop.name }}</h1>
              <p class="detail-local">{{ crop.nameLocal }}</p>
            </div>
          </div>
          <p class="detail-desc">{{ crop.description }}</p>
        </div>

        <!-- Quick stats -->
        <div class="detail-stats grid grid-4 stagger" style="margin-bottom: var(--space-2xl);">
          <div class="card stat-card animate-in">
            <Icon name="RupeeCircleIcon" :size="24" color="var(--green-600)" />
            <div class="stat-value">₹{{ crop.investmentPerAcre.toLocaleString('en-IN') }}</div>
            <div class="stat-label">Investment / acre</div>
          </div>
          <div class="card stat-card animate-in">
            <Icon name="ProfitIcon" :size="24" color="var(--green-600)" />
            <div class="stat-value profit-color">₹{{ crop.profitPerAcre.toLocaleString('en-IN') }}</div>
            <div class="stat-label">Est. Profit / acre</div>
          </div>
          <div class="card stat-card animate-in">
            <Icon name="WeightIcon" :size="24" color="var(--green-600)" />
            <div class="stat-value">{{ crop.expectedYieldPerAcre }}</div>
            <div class="stat-label">Expected Yield</div>
          </div>
          <div class="card stat-card animate-in">
            <Icon name="Calendar03Icon" :size="24" color="var(--green-600)" />
            <div class="stat-value">{{ crop.growingDays.min }}–{{ crop.growingDays.max }}</div>
            <div class="stat-label">Growing Days</div>
          </div>
        </div>

        <!-- Risk Overview -->
        <section v-if="crop.risk" class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="DangerIcon" :size="22" color="var(--earth-600)" /> Risk Assessment</h2>
          <div class="risk-overview-row">
            <RiskMeter :level="crop.risk.overall" />
            <div class="risk-breakdown">
              <div class="risk-break-item">
                <span class="risk-break-label">Price</span>
                <span class="risk-break-val" :class="'rv-' + crop.risk.priceVolatility.toLowerCase()">{{ crop.risk.priceVolatility }}</span>
              </div>
              <div class="risk-break-item">
                <span class="risk-break-label">Pests</span>
                <span class="risk-break-val" :class="'rv-' + crop.risk.pestRisk.toLowerCase()">{{ crop.risk.pestRisk }}</span>
              </div>
              <div class="risk-break-item">
                <span class="risk-break-label">Weather</span>
                <span class="risk-break-val" :class="'rv-' + crop.risk.weatherRisk.toLowerCase()">{{ crop.risk.weatherRisk }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Action Plan CTA -->
        <section class="detail-section animate-in">
          <div class="action-plan-cta card">
            <div>
              <h3><Icon name="CheckListIcon" :size="20" color="var(--green-600)" /> Want a Step-by-Step Growing Plan?</h3>
              <p>Get a complete stage-by-stage guide with costs, timing, and expert tips.</p>
            </div>
            <router-link :to="`/action-plan/${crop.id}`" class="btn btn-primary btn-lg">
              <Icon name="Flag01Icon" :size="16" color="#fff" /> View Growing Plan
            </router-link>
          </div>
        </section>

        <!-- Growing conditions -->
        <section class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="TemperatureIcon" :size="22" color="var(--green-600)" /> Growing Conditions</h2>
          <div class="conditions card">
            <div class="cond-grid">
              <div class="cond-item">
                <span class="cond-label">Soil Types</span>
                <div class="cond-tags">
                  <span v-for="s in crop.soilTypes" :key="s" class="tag">{{ s }}</span>
                </div>
              </div>
              <div class="cond-item">
                <span class="cond-label">Season</span>
                <div class="cond-tags">
                  <span v-for="s in crop.season" :key="s" class="badge badge-green">{{ s }}</span>
                </div>
              </div>
              <div class="cond-item">
                <span class="cond-label">Water Need</span>
                <span class="badge" :class="waterBadge">{{ crop.waterNeed }}</span>
              </div>
              <div class="cond-item">
                <span class="cond-label">Rainfall</span>
                <span>{{ crop.rainfall.min }}–{{ crop.rainfall.max }} {{ crop.rainfall.unit }}</span>
              </div>
              <div class="cond-item">
                <span class="cond-label">Temperature</span>
                <span>{{ crop.temperature.min }}–{{ crop.temperature.max }}{{ crop.temperature.unit }}</span>
              </div>
              <div class="cond-item">
                <span class="cond-label">Humidity</span>
                <span>{{ crop.humidity.min }}–{{ crop.humidity.max }}{{ crop.humidity.unit }}</span>
              </div>
              <div class="cond-item">
                <span class="cond-label">Soil pH</span>
                <span>{{ crop.pH.min }}–{{ crop.pH.max }}</span>
              </div>
              <div class="cond-item">
                <span class="cond-label">Irrigation</span>
                <div class="cond-tags">
                  <span v-for="t in crop.irrigationType" :key="t" class="tag">{{ t }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Tips -->
        <section class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="Idea01Icon" :size="22" color="var(--earth-500)" /> Growing Tips</h2>
          <div class="tips-list card">
            <div v-for="(tip, i) in crop.tips" :key="i" class="tip-item">
              <span class="tip-number">{{ i + 1 }}</span>
              <span>{{ tip }}</span>
            </div>
          </div>
        </section>

        <!-- Risks -->
        <section class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="Alert01Icon" :size="22" color="var(--earth-600)" /> Risks & Challenges</h2>
          <div class="risks-grid grid grid-3">
            <div v-for="risk in crop.risks" :key="risk" class="card risk-chip">
              <Icon name="DangerIcon" :size="16" color="var(--earth-600)" />
              {{ risk }}
            </div>
          </div>
        </section>

        <!-- Government Schemes -->
        <section class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="IndiaGateIcon" :size="22" color="var(--green-600)" /> Applicable Schemes</h2>
          <div class="schemes-list">
            <span v-for="scheme in crop.govSchemes" :key="scheme" class="badge badge-blue scheme-badge">
              {{ scheme }}
            </span>
          </div>
        </section>

        <!-- Market info -->
        <section class="detail-section animate-in">
          <h2 class="section-heading"><Icon name="ProfitIcon" :size="22" color="var(--green-600)" /> Economics</h2>
          <div class="card economics-detail">
            <div class="econ-row">
              <span>Market Price</span>
              <strong>₹{{ crop.marketPricePerQuintal.toLocaleString('en-IN') }} / quintal</strong>
            </div>
            <div class="econ-row">
              <span>Investment Required</span>
              <strong>₹{{ crop.investmentPerAcre.toLocaleString('en-IN') }} / acre</strong>
            </div>
            <div class="econ-row">
              <span>Expected Yield</span>
              <strong>{{ crop.expectedYieldPerAcre }}</strong>
            </div>
            <div class="econ-row highlight">
              <span>Estimated Profit</span>
              <strong class="profit-color">₹{{ crop.profitPerAcre.toLocaleString('en-IN') }} / acre</strong>
            </div>
            <div class="econ-row">
              <span>Return Ratio</span>
              <strong>{{ (crop.profitPerAcre / crop.investmentPerAcre).toFixed(1) }}x</strong>
            </div>
            <div class="econ-row">
              <span>Minimum Land</span>
              <strong>{{ crop.landSizeMin }} acres</strong>
            </div>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import RiskMeter from '../components/RiskMeter.vue'

export default {
  name: 'CropDetailView',
  components: { Icon, RiskMeter },
  props: ['id'],
  data() {
    return {
      loading: true,
      crop: null
    }
  },
  computed: {
    waterBadge() {
      const map = {
        'Very Low': 'badge-green',
        'Low': 'badge-green',
        'Medium': 'badge-yellow',
        'High': 'badge-orange'
      }
      return map[this.crop?.waterNeed] || 'badge-yellow'
    }
  },
  async mounted() {
    try {
      const res = await fetch(`/api/crop/${this.id}`)
      const data = await res.json()
      if (data.success) this.crop = data.data
    } catch (err) {
      console.error('Crop detail error:', err)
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
.detail-header {
  margin-bottom: var(--space-2xl);
}

.detail-title-row {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  margin: var(--space-md) 0;
}

.detail-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: var(--green-50);
  border-radius: var(--radius-xl);
  border: 1px solid var(--green-200);
}

.detail-local {
  font-size: var(--font-sm);
  color: var(--text-muted);
}

.detail-desc {
  font-size: var(--font-base);
  color: var(--text-secondary);
  max-width: 700px;
  line-height: 1.7;
}

.profit-color {
  color: var(--green-600);
}

.detail-section {
  margin-bottom: var(--space-2xl);
}

.section-heading {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-xl);
  margin-bottom: var(--space-lg);
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
}

/* Risk Overview */
.risk-overview-row {
  display: flex;
  gap: var(--space-lg);
  align-items: stretch;
}

.risk-breakdown {
  display: flex;
  gap: var(--space-xl);
  align-items: center;
  padding: var(--space-md) var(--space-xl);
  background: var(--slate-50);
  border-radius: var(--radius-xl);
  flex: 1;
}

.risk-break-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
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

.rv-low { color: var(--green-600); }
.rv-medium { color: var(--earth-600); }
.rv-high { color: var(--red-500); }

/* Action Plan CTA */
.action-plan-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  background: linear-gradient(135deg, var(--green-50), var(--earth-50));
  border-color: var(--green-200);
}

.action-plan-cta h3 {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-base);
  margin-bottom: 4px;
}

.action-plan-cta p {
  font-size: var(--font-sm);
  color: var(--text-secondary);
}

/* Conditions */
.cond-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.cond-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cond-label {
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.cond-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

/* Tips */
.tips-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.tip-item {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
  font-size: var(--font-sm);
  line-height: 1.6;
}

.tip-number {
  flex: 0 0 1.75rem;
  height: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--green-100);
  color: var(--green-800);
  font-weight: 700;
  font-size: var(--font-xs);
  border-radius: var(--radius-full);
}

/* Risks */
.risk-chip {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  font-size: var(--font-sm);
}

/* Schemes */
.schemes-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.scheme-badge {
  padding: 0.375rem 0.875rem;
  font-size: var(--font-sm);
}

/* Economics */
.economics-detail {
  max-width: 500px;
}

.econ-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--slate-100);
  font-size: var(--font-sm);
}

.econ-row:last-child {
  border-bottom: none;
}

.econ-row span {
  color: var(--text-secondary);
}

.econ-row.highlight {
  background: var(--green-50);
  margin: 0 calc(-1 * var(--space-xl));
  padding: var(--space-md) var(--space-xl);
  border-radius: var(--radius-md);
  border-bottom: none;
}

@media (max-width: 768px) {
  .cond-grid {
    grid-template-columns: 1fr;
  }

  .detail-title-row {
    gap: var(--space-md);
  }

  .detail-icon-wrap {
    width: 48px;
    height: 48px;
  }

  .risk-overview-row {
    flex-direction: column;
  }

  .risk-breakdown {
    flex-wrap: wrap;
    gap: var(--space-md);
  }

  .action-plan-cta {
    flex-direction: column;
    text-align: center;
  }

  .action-plan-cta .btn {
    width: 100%;
  }
}
</style>

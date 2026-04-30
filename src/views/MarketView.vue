<template>
  <div class="page">
    <div class="container">
      <div class="page-header animate-in">
        <h1 class="page-title"><Icon name="ChartIncreaseIcon" :size="32" color="var(--green-600)" /> {{ t('market.title') }}</h1>
        <p class="page-subtitle">{{ t('market.subtitle') }}</p>
      </div>

      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>{{ t('market.loading') }}</p>
      </div>

      <template v-else>
        <!-- Filter -->
        <div class="filter-bar animate-in" style="animation-delay: 80ms">
          <button
            v-for="cat in categories"
            :key="cat.value"
            class="btn"
            :class="activeCategory === cat.value ? 'btn-primary' : 'btn-secondary'"
            @click="activeCategory = cat.value"
          >
            {{ cat.label }}
          </button>
        </div>

        <!-- Price table -->
        <div class="price-table card animate-in" style="animation-delay: 160ms">
          <div class="table-wrapper">
            <table id="price-table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Category</th>
                  <th class="text-right">Price (₹/quintal)</th>
                  <th class="text-right">Trend</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="item in filteredPrices"
                  :key="item.id"
                  class="price-row"
                  @click="$router.push(`/crop/${item.id}`)"
                >
                  <td>
                    <div class="crop-cell">
                      <Icon :name="cropIcon(item.category)" :size="20" color="var(--green-600)" />
                      <strong>{{ item.name }}</strong>
                    </div>
                  </td>
                  <td>
                    <span class="badge badge-green">{{ item.category }}</span>
                  </td>
                  <td class="text-right price-value">
                    ₹{{ item.marketPrice.toLocaleString('en-IN') }}
                  </td>
                  <td class="text-right">
                    <span class="trend" :class="'trend-' + item.trend">
                      <Icon :name="trendIcon(item.trend)" :size="12" /> {{ item.changePercent }}%
                    </span>
                  </td>
                  <td class="text-right">
                    <span class="view-link">View <Icon name="ArrowRight01Icon" :size="12" /></span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p class="disclaimer animate-in" style="animation-delay: 240ms">
          * Prices are indicative based on MSP and recent mandi rates. Actual prices may vary by region.
        </p>
      </template>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'MarketView',
  components: { Icon },
  setup() {
    return { state, t }
  },
  data() {
    return {
      loading: true,
      prices: [],
      activeCategory: 'All'
    }
  },
  computed: {
    categories() {
      const cats = [...new Set(this.prices.map(p => p.category))]
      const result = [{ label: this.state.lang === 'en' ? 'All' : 'সকলো', value: 'All' }]
      cats.sort().forEach(c => result.push({ label: c, value: c }))
      return result
    },
    filteredPrices() {
      if (this.activeCategory === 'All') return this.prices
      return this.prices.filter(p => p.category === this.activeCategory)
    }
  },
  async mounted() {
    try {
      const res = await fetch('/api/market-prices')
      const data = await res.json()
      if (data.success) this.prices = data.data
    } catch (err) {
      console.error('Market error:', err)
    } finally {
      this.loading = false
    }
  },
  methods: {
    trendIcon(trend) {
      return { up: 'ArrowUp01Icon', down: 'ArrowDown01Icon', stable: 'MinusSignIcon' }[trend] || 'MinusSignIcon'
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
    }
  }
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead th {
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  padding: var(--space-md);
  border-bottom: 1px solid var(--border-color);
  text-align: left;
}

tbody td {
  padding: var(--space-md);
  border-bottom: 1px solid var(--slate-100);
  font-size: var(--font-sm);
}

.price-row {
  cursor: pointer;
  transition: background var(--transition-fast);
}

.price-row:hover {
  background: var(--slate-50);
}

.crop-cell {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.text-right {
  text-align: right;
}

.price-value {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.trend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-xs);
  font-weight: 500;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}

.trend-up {
  color: var(--green-700);
  background: var(--green-50);
}

.trend-down {
  color: var(--red-500);
  background: var(--red-50);
}

.trend-stable {
  color: var(--text-muted);
  background: var(--slate-100);
}

.view-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-xs);
  color: var(--accent);
  font-weight: 500;
}

.disclaimer {
  font-size: var(--font-xs);
  color: var(--text-muted);
  text-align: center;
  margin-top: var(--space-lg);
}

@media (max-width: 640px) {
  .filter-bar {
    overflow-x: auto;
    flex-wrap: nowrap;
    padding-bottom: var(--space-sm);
  }

  thead th,
  tbody td {
    padding: var(--space-sm);
  }
}
</style>

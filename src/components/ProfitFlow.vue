<template>
  <div class="profit-flow">
    <div class="flow-card flow-invest">
      <Icon name="RupeeCircleIcon" :size="28" color="var(--earth-600)" />
      <div class="flow-label">You Invest</div>
      <div class="flow-amount invest-amount">₹{{ formatNum(investment) }}</div>
      <div class="flow-sub" v-if="acres > 1">₹{{ formatNum(perAcreInvest) }} × {{ acres }} acres</div>
      <div class="flow-sub" v-else>per acre</div>
    </div>
    <div class="flow-arrow">
      <div class="flow-arrow-line"></div>
      <div class="flow-arrow-label">{{ daysToHarvest }} days</div>
      <Icon name="ArrowRight01Icon" :size="20" color="var(--text-muted)" />
    </div>
    <div class="flow-card flow-earn">
      <Icon name="ProfitIcon" :size="28" color="var(--green-600)" />
      <div class="flow-label">You Earn</div>
      <div class="flow-amount earn-amount">₹{{ formatNum(profit) }}</div>
      <div class="flow-sub" v-if="acres > 1">₹{{ formatNum(perAcreProfit) }} × {{ acres }} acres</div>
      <div class="flow-sub" v-else>profit per acre</div>
    </div>
    <div class="flow-return" v-if="returnRatio">
      <span class="return-badge">{{ returnRatio }}× Return</span>
    </div>
  </div>
</template>

<script>
import Icon from './Icon.vue'

export default {
  name: 'ProfitFlow',
  components: { Icon },
  props: {
    investment: { type: Number, required: true },
    profit: { type: Number, required: true },
    perAcreInvest: { type: Number, default: 0 },
    perAcreProfit: { type: Number, default: 0 },
    acres: { type: Number, default: 1 },
    daysToHarvest: { type: String, default: '' },
    returnRatio: { type: String, default: '' }
  },
  methods: {
    formatNum(n) {
      if (!n) return '0'
      return n.toLocaleString('en-IN')
    }
  }
}
</script>

<style scoped>
.profit-flow {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-xl);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  position: relative;
  flex-wrap: wrap;
  justify-content: center;
}

.flow-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: var(--space-lg) var(--space-xl);
  border-radius: var(--radius-xl);
  min-width: 140px;
  text-align: center;
}

.flow-invest {
  background: var(--earth-50);
  border: 1px solid var(--earth-200);
}

.flow-earn {
  background: var(--green-50);
  border: 1px solid var(--green-200);
}

.flow-label {
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.flow-amount {
  font-size: var(--font-2xl);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.invest-amount { color: var(--earth-700); }
.earn-amount { color: var(--green-700); }

.flow-sub {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

.flow-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0 var(--space-sm);
}

.flow-arrow-line {
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, var(--earth-300), var(--green-300));
  border-radius: 2px;
}

.flow-arrow-label {
  font-size: 0.65rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.flow-return {
  position: absolute;
  bottom: -12px;
  left: 50%;
  transform: translateX(-50%);
}

.return-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.875rem;
  background: var(--green-600);
  color: white;
  font-size: var(--font-xs);
  font-weight: 700;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-md);
}

@media (max-width: 480px) {
  .profit-flow {
    flex-direction: column;
    padding: var(--space-lg);
  }

  .flow-arrow {
    transform: rotate(90deg);
    padding: var(--space-xs) 0;
  }

  .flow-card {
    width: 100%;
  }
}
</style>

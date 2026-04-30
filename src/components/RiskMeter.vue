<template>
  <div class="risk-meter" :class="'risk-' + level.toLowerCase()">
    <div class="risk-indicator">
      <div class="risk-dot"></div>
    </div>
    <div class="risk-info">
      <span class="risk-level-label">{{ label || 'Risk Level' }}</span>
      <span class="risk-level-value">{{ level }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RiskMeter',
  props: {
    level: { type: String, default: 'Medium' }, // Low, Medium, High
    label: { type: String, default: 'Risk Level' }
  }
}
</script>

<style scoped>
.risk-meter {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-xl);
  border: 1px solid;
}

.risk-low {
  background: var(--green-50);
  border-color: var(--green-200);
}

.risk-medium {
  background: var(--earth-50);
  border-color: var(--earth-200);
}

.risk-high {
  background: var(--red-50);
  border-color: rgba(239, 68, 68, 0.2);
}

.risk-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.risk-low .risk-indicator { background: var(--green-100); }
.risk-medium .risk-indicator { background: var(--earth-100); }
.risk-high .risk-indicator { background: rgba(239, 68, 68, 0.1); }

.risk-dot {
  width: 14px;
  height: 14px;
  border-radius: var(--radius-full);
  animation: riskPulse 2s ease-in-out infinite;
}

.risk-low .risk-dot { background: var(--green-500); }
.risk-medium .risk-dot { background: var(--earth-500); }
.risk-high .risk-dot { background: var(--red-500); }

.risk-info {
  display: flex;
  flex-direction: column;
}

.risk-level-label {
  font-size: var(--font-xs);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.risk-level-value {
  font-size: var(--font-lg);
  font-weight: 700;
}

.risk-low .risk-level-value { color: var(--green-700); }
.risk-medium .risk-level-value { color: var(--earth-700); }
.risk-high .risk-level-value { color: var(--red-500); }

@keyframes riskPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.25); opacity: 0.7; }
}
</style>

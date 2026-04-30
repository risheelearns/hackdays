<template>
  <div class="step-guide">
    <div v-for="(step, i) in steps" :key="i" class="step-guide-item" :class="{ 'step-active': activeStep === i }">
      <div class="step-guide-marker">
        <div class="step-guide-number">{{ step.step || i + 1 }}</div>
        <div class="step-guide-connector" v-if="i < steps.length - 1"></div>
      </div>
      <div class="step-guide-content">
        <h4 class="step-guide-title">{{ step.title }}</h4>
        <p class="step-guide-detail">{{ step.detail }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StepGuide',
  props: {
    steps: { type: Array, required: true },
    activeStep: { type: Number, default: -1 }
  }
}
</script>

<style scoped>
.step-guide {
  display: flex;
  flex-direction: column;
}

.step-guide-item {
  display: flex;
  gap: var(--space-lg);
  padding-bottom: var(--space-lg);
}

.step-guide-item:last-child {
  padding-bottom: 0;
}

.step-guide-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.step-guide-number {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--green-600);
  color: white;
  font-weight: 700;
  font-size: var(--font-sm);
  border-radius: var(--radius-full);
  flex-shrink: 0;
  position: relative;
  z-index: 1;
  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.25);
}

.step-active .step-guide-number {
  animation: stepPulse 2s ease-in-out infinite;
}

.step-guide-connector {
  width: 2px;
  flex: 1;
  min-height: 16px;
  background: linear-gradient(to bottom, var(--green-300), var(--green-100));
  margin-top: 4px;
}

.step-guide-content {
  padding-top: 6px;
  flex: 1;
}

.step-guide-title {
  font-size: var(--font-base);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.step-guide-detail {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
}

@keyframes stepPulse {
  0%, 100% { box-shadow: 0 2px 8px rgba(22, 163, 74, 0.25); }
  50% { box-shadow: 0 2px 16px rgba(22, 163, 74, 0.5); }
}
</style>

<template>
  <div class="page">
    <div class="container">
      <div class="page-header animate-in">
        <h1 class="page-title"><Icon name="IndiaGateIcon" :size="32" color="var(--green-600)" /> {{ t('schemes.title') }}</h1>
        <p class="page-subtitle">{{ t('schemes.subtitle') }}</p>
      </div>

      <div class="schemes-grid stagger">
        <div v-for="scheme in schemes" :key="scheme.name" class="scheme-card card animate-in">
          <div class="scheme-header">
            <div class="scheme-icon-wrap">
              <Icon :name="scheme.icon" :size="24" color="var(--green-600)" />
            </div>
            <div>
              <h3 class="scheme-name">{{ scheme.name }}</h3>
              <span class="badge" :class="scheme.badgeClass">{{ scheme.type }}</span>
            </div>
          </div>
          <p class="scheme-desc">{{ scheme.description }}</p>
          <div class="scheme-details">
            <div class="scheme-detail" v-if="scheme.benefit">
              <span class="scheme-detail-label">{{ t('schemes.benefits') }}</span>
              <span>{{ scheme.benefit }}</span>
            </div>
            <div class="scheme-detail" v-if="scheme.eligibility">
              <span class="scheme-detail-label">{{ t('schemes.eligibility') }}</span>
              <span>{{ scheme.eligibility }}</span>
            </div>
          </div>
          <div class="scheme-crops" v-if="scheme.crops.length">
            <span class="scheme-detail-label">{{ t('advisory.crops_season') }}</span>
            <div class="scheme-crop-tags">
              <span v-for="c in scheme.crops" :key="c" class="tag">{{ c }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="note-card card animate-in">
        <p class="note-text">
          <Icon name="Call02Icon" :size="16" color="var(--green-600)" />
          <strong> {{ t('schemes.view_details') }}:</strong>
          {{ t('home.helpline_desc') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import Icon from '../components/Icon.vue'
import { state, t } from '../i18n/languageStore'

export default {
  name: 'SchemesView',
  components: { Icon },
  setup() {
    return { state, t }
  },
  data() {
    return {
      schemes: [
        {
          icon: 'RupeeCircleIcon',
          name: 'PM-KISAN',
          type: 'Direct Benefit',
          badgeClass: 'badge-green',
          description: 'Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all landholding farmer families across the country.',
          benefit: '₹6,000/year in 3 equal installments of ₹2,000',
          eligibility: 'All farmer families with cultivable landholding',
          crops: []
        },
        {
          icon: 'WebProtectionIcon',
          name: 'PMFBY',
          type: 'Crop Insurance',
          badgeClass: 'badge-blue',
          description: 'Pradhan Mantri Fasal Bima Yojana provides crop insurance coverage with minimal farmer premium against all natural calamities.',
          benefit: 'Premium: 2% (Kharif), 1.5% (Rabi), 5% (Commercial) — Rest by Govt',
          eligibility: 'All farmers including sharecroppers and tenant farmers',
          crops: ['Rice', 'Wheat', 'Cotton', 'Maize', 'Soybean', 'Groundnut', 'Mustard']
        },
        {
          icon: 'DropletIcon',
          name: 'PMKSY',
          type: 'Irrigation',
          badgeClass: 'badge-blue',
          description: 'Pradhan Mantri Krishi Sinchai Yojana — "Har Khet Ko Pani" — promotes efficient water use through micro irrigation and watershed development.',
          benefit: '55-90% subsidy on drip and sprinkler irrigation systems',
          eligibility: 'All farmers, with priority to small and marginal farmers',
          crops: ['Tomato', 'Onion', 'Sugarcane', 'Turmeric', 'Cotton']
        },
        {
          icon: 'WheatIcon',
          name: 'NFSM',
          type: 'Production Support',
          badgeClass: 'badge-yellow',
          description: 'National Food Security Mission promotes production of rice, wheat, pulses, coarse cereals, and nutri-cereals through area expansion and productivity enhancement.',
          benefit: 'Subsidized seeds, inputs, and demonstrations',
          eligibility: 'Farmers in selected districts under the mission',
          crops: ['Rice', 'Wheat', 'Chickpea', 'Green Gram', 'Maize', 'Bajra', 'Ragi']
        },
        {
          icon: 'Plant03Icon',
          name: 'MIDH',
          type: 'Horticulture',
          badgeClass: 'badge-green',
          description: 'Mission for Integrated Development of Horticulture provides support for growing fruits, vegetables, spices, and flowers.',
          benefit: '40-50% subsidy on planting material, drip systems, and infrastructure',
          eligibility: 'All horticulture farmers',
          crops: ['Tomato', 'Onion', 'Potato', 'Turmeric']
        },
        {
          icon: 'Leaf01Icon',
          name: 'NMOOP',
          type: 'Oilseed Support',
          badgeClass: 'badge-yellow',
          description: 'National Mission on Oilseeds and Oil Palm promotes domestic production of oilseeds to reduce import dependency.',
          benefit: 'Subsidized seeds, mini-kits, and cluster demonstrations',
          eligibility: 'Oilseed farmers in identified clusters',
          crops: ['Mustard', 'Groundnut', 'Soybean']
        },
        {
          icon: 'MarketAnalysisIcon',
          name: 'eNAM',
          type: 'Market Access',
          badgeClass: 'badge-orange',
          description: 'National Agriculture Market is an online trading platform for agricultural commodities. Provides transparent price discovery and better returns.',
          benefit: 'Access to multiple mandi buyers, better price realization',
          eligibility: 'All farmers with produce to sell',
          crops: ['Wheat', 'Rice', 'Onion', 'Potato', 'Cotton', 'Soybean']
        },
        {
          icon: 'TestTube01Icon',
          name: 'Soil Health Card',
          type: 'Advisory',
          badgeClass: 'badge-green',
          description: 'Provides farmers with information on nutrient status of their soil along with recommendations on appropriate dosage of nutrients.',
          benefit: 'Free soil testing and nutrient recommendations every 2 years',
          eligibility: 'All farmers',
          crops: []
        },
        {
          icon: 'WheatIcon',
          name: 'Millet Mission (IYMM)',
          type: 'Production Support',
          badgeClass: 'badge-yellow',
          description: 'International Year of Millets initiative promoting millet cultivation through subsidies, awareness, and market linkages.',
          benefit: 'Subsidized seeds, input support, and guaranteed procurement',
          eligibility: 'All millet-growing farmers',
          crops: ['Bajra', 'Ragi']
        }
      ]
    }
  }
}
</script>

<style scoped>
.schemes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
}

.scheme-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.scheme-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.scheme-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: var(--green-50);
  border-radius: var(--radius-lg);
  border: 1px solid var(--green-200);
  flex-shrink: 0;
}

.scheme-name {
  font-size: var(--font-base);
  font-weight: 600;
  margin-bottom: 4px;
}

.scheme-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.65;
}

.scheme-details {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.scheme-detail {
  font-size: var(--font-sm);
  line-height: 1.5;
}

.scheme-detail-label {
  display: block;
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.scheme-crop-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}

.note-card {
  background: var(--earth-50);
  border-color: var(--earth-200);
}

.note-text {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 640px) {
  .schemes-grid {
    grid-template-columns: 1fr;
  }
}
</style>

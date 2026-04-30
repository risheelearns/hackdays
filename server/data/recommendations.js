import { crops } from './crops.js'

/**
 * Enhanced AI crop recommendation engine.
 * Now generates farmer-friendly, actionable guidance instead of raw data.
 * Designed as a decision companion for marginal farmers.
 */

/**
 * Maps user-friendly soil names to the soilTypes arrays in crop data
 */
const soilMapping = {
  'Alluvial': ['Alluvial', 'Loamy', 'Clay Loam'],
  'Black Cotton': ['Black Cotton', 'Clay Loam', 'Clay'],
  'Red Soil': ['Red Soil', 'Sandy Loam', 'Laterite'],
  'Laterite': ['Laterite', 'Red Soil', 'Sandy Loam'],
  'Sandy': ['Sandy', 'Sandy Loam', 'Well-drained'],
  'Sandy Loam': ['Sandy Loam', 'Sandy', 'Loamy', 'Well-drained'],
  'Loamy': ['Loamy', 'Sandy Loam', 'Clay Loam', 'Well-drained'],
  'Clay': ['Clay', 'Clay Loam', 'Loamy'],
  'Clay Loam': ['Clay Loam', 'Loamy', 'Black Cotton']
}

/**
 * Risk factors for each crop — used to calculate overall risk
 */
const cropRiskFactors = {
  1:  { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'High',   overall: 'Medium' },
  2:  { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Medium', overall: 'Low' },
  3:  { priceVolatility: 'Low',    pestRisk: 'High',   weatherRisk: 'Medium', overall: 'Medium' },
  4:  { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Low',    overall: 'Low' },
  5:  { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Low',    overall: 'Low' },
  6:  { priceVolatility: 'High',   pestRisk: 'High',   weatherRisk: 'Medium', overall: 'High' },
  7:  { priceVolatility: 'High',   pestRisk: 'Medium', weatherRisk: 'Medium', overall: 'Medium' },
  8:  { priceVolatility: 'Medium', pestRisk: 'Medium', weatherRisk: 'Low',    overall: 'Low' },
  9:  { priceVolatility: 'Medium', pestRisk: 'High',   weatherRisk: 'Medium', overall: 'Medium' },
  10: { priceVolatility: 'Medium', pestRisk: 'Medium', weatherRisk: 'Medium', overall: 'Medium' },
  11: { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Low',    overall: 'Low' },
  12: { priceVolatility: 'Medium', pestRisk: 'High',   weatherRisk: 'Medium', overall: 'High' },
  13: { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Medium', overall: 'Medium' },
  14: { priceVolatility: 'High',   pestRisk: 'High',   weatherRisk: 'Medium', overall: 'High' },
  15: { priceVolatility: 'Low',    pestRisk: 'Low',    weatherRisk: 'Low',    overall: 'Low' },
  16: { priceVolatility: 'Low',    pestRisk: 'Medium', weatherRisk: 'Low',    overall: 'Low' }
}

/**
 * Stage-by-stage growing guide for each crop
 */
const growingStages = {
  1: [ // Rice
    { stage: 'Land Preparation', weeks: '2-3 weeks before sowing', tasks: ['Plough field 2-3 times', 'Level the field and make bunds', 'Apply farmyard manure (5-10 tonnes/acre)'], cost: 3000 },
    { stage: 'Nursery & Sowing', weeks: 'Week 1-3', tasks: ['Prepare raised nursery bed', 'Soak seeds for 24 hours before sowing', 'Transplant seedlings at 14-21 days'], cost: 4000 },
    { stage: 'Growth & Care', weeks: 'Week 4-12', tasks: ['Maintain 2-3 cm standing water', 'Apply urea in 2-3 split doses', 'Watch for blast disease and brown hopper'], cost: 6000 },
    { stage: 'Harvest', weeks: 'Week 13-20', tasks: ['Harvest when 80% grains turn golden', 'Dry grains to 14% moisture', 'Thresh and clean the grain'], cost: 3000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Check MSP rate at local procurement center', 'Register on eNAM for better prices', 'Store in dry place if waiting for better price'], cost: 2000 }
  ],
  2: [ // Wheat
    { stage: 'Land Preparation', weeks: '2 weeks before sowing', tasks: ['Deep ploughing followed by 2-3 harrowing', 'Apply FYM or compost before sowing', 'Ensure good soil moisture at sowing'], cost: 3000 },
    { stage: 'Sowing', weeks: 'October-November', tasks: ['Use seed drill at 20cm row spacing', 'Seed rate: 40-45 kg/acre', 'Apply basal dose of DAP fertilizer'], cost: 3500 },
    { stage: 'Growth & Care', weeks: 'Week 3-16', tasks: ['First irrigation at 21 days (crown root stage)', 'Apply urea at tillering (25 days)', 'Total 4-6 irrigations needed'], cost: 5000 },
    { stage: 'Harvest', weeks: 'March-April', tasks: ['Harvest when stems turn golden yellow', 'Use combine harvester if available', 'Dry grain to 12% moisture'], cost: 2000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP through government procurement', 'Clean and grade wheat for better price', 'Store in moisture-proof bags if needed'], cost: 1500 }
  ],
  3: [ // Maize
    { stage: 'Land Preparation', weeks: '1-2 weeks before sowing', tasks: ['Plough and harrow 2-3 times', 'Apply FYM at 4-5 tonnes/acre', 'Make ridges and furrows'], cost: 2000 },
    { stage: 'Sowing', weeks: 'June-July (Kharif)', tasks: ['Sow seeds at 60cm × 20cm spacing', 'Seed rate: 8-10 kg/acre', 'Apply basal fertilizer at sowing'], cost: 2500 },
    { stage: 'Growth & Care', weeks: 'Week 3-12', tasks: ['Earthing up at 25-30 days', 'Apply nitrogen top-dressing in 2 splits', 'Watch for fall armyworm — spray immediately if seen'], cost: 4500 },
    { stage: 'Harvest', weeks: 'Week 12-16', tasks: ['Harvest when husks dry and kernels are hard', 'Dry cobs in sun for 3-4 days', 'Shell and store at 12% moisture'], cost: 1500 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell to local mandi or feed companies', 'Check eNAM prices before selling', 'Grade by size for better rates'], cost: 1500 }
  ],
  4: [ // Chickpea
    { stage: 'Land Preparation', weeks: '2 weeks before sowing', tasks: ['One deep ploughing + 2 harrowings', 'Apply well-rotted FYM', 'Treat seeds with Rhizobium culture'], cost: 2000 },
    { stage: 'Sowing', weeks: 'October', tasks: ['Sow at 30cm × 10cm spacing', 'Seed rate: 30-35 kg/acre', 'Apply DAP as basal fertilizer'], cost: 2500 },
    { stage: 'Growth & Care', weeks: 'Week 3-14', tasks: ['No irrigation usually needed (rainfed)', 'One protective irrigation at flowering if dry', 'Spray neem oil for pod borer prevention'], cost: 3000 },
    { stage: 'Harvest', weeks: 'February-March', tasks: ['Harvest when plants turn yellow and pods dry', 'Uproot whole plants early morning', 'Thresh after drying for 4-5 days'], cost: 1500 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP through NAFED procurement', 'Clean and grade for premium price', 'Can store for 3-6 months for price appreciation'], cost: 1000 }
  ],
  5: [ // Mustard
    { stage: 'Land Preparation', weeks: '2 weeks before sowing', tasks: ['Fine seed bed preparation with 2-3 ploughing', 'Apply FYM at 4 tonnes/acre', 'Ensure good soil moisture'], cost: 1500 },
    { stage: 'Sowing', weeks: 'First fortnight of October', tasks: ['Line sowing at 30-45cm row spacing', 'Seed rate: 2-3 kg/acre', 'Mix seeds with sand for uniform sowing'], cost: 1500 },
    { stage: 'Growth & Care', weeks: 'Week 3-16', tasks: ['First irrigation at 30 days', 'Apply urea top-dressing at 25-30 days', 'Spray against aphids if seen on shoots'], cost: 3000 },
    { stage: 'Harvest', weeks: 'February-March', tasks: ['Harvest when 75% pods turn yellowish-brown', 'Cut plants and stack for 5-7 days', 'Thresh when fully dry'], cost: 1000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP or oil mills', 'Clean seeds of dust and chaff', 'Store in airtight containers if keeping'], cost: 1000 }
  ],
  6: [ // Tomato
    { stage: 'Land Preparation', weeks: '3-4 weeks before transplanting', tasks: ['Prepare raised beds with FYM', 'Install drip irrigation lines', 'Set up staking/trellis system'], cost: 6000 },
    { stage: 'Transplanting', weeks: 'As per season', tasks: ['Transplant 25-30 day old seedlings', 'Spacing: 60cm × 45cm', 'Water immediately after transplanting'], cost: 5000 },
    { stage: 'Growth & Care', weeks: 'Week 3-8', tasks: ['Stake plants at 30 days', 'Apply calcium to prevent blossom end rot', 'Spray copper fungicide weekly in wet weather'], cost: 8000 },
    { stage: 'Harvest', weeks: 'Week 8-12', tasks: ['Pick tomatoes at turning stage (pink)', 'Harvest every 3-4 days', 'Grade by size and color for market'], cost: 3000 },
    { stage: 'Sell', weeks: 'During harvest', tasks: ['Sell quickly — highly perishable', 'Contact traders before harvest for price lock', 'Consider processing (sauce/paste) for surplus'], cost: 3000 }
  ],
  7: [ // Onion
    { stage: 'Nursery', weeks: '6-8 weeks before transplanting', tasks: ['Prepare raised nursery bed', 'Sow seeds at 5-7g per sq meter', 'Keep nursery moist with light irrigation'], cost: 5000 },
    { stage: 'Transplanting', weeks: 'After 6-8 week nursery', tasks: ['Transplant seedlings at 15cm × 10cm spacing', 'Prepare flat beds or ridges', 'Apply basal dose of fertilizer'], cost: 6000 },
    { stage: 'Growth & Care', weeks: 'Week 3-14', tasks: ['Irrigate every 7-10 days', 'Top-dress with nitrogen at 30 and 45 days', 'Stop irrigation 10 days before harvest'], cost: 10000 },
    { stage: 'Harvest', weeks: 'Week 14-18', tasks: ['Harvest when 50% tops fall over', 'Cure in shade for 7-10 days', 'Cut tops and roots before storage'], cost: 5000 },
    { stage: 'Sell', weeks: 'After curing', tasks: ['Store in ventilated structure for 2-3 months', 'Wait for off-season prices (usually higher)', 'Sort out damaged bulbs before storage'], cost: 4000 }
  ],
  8: [ // Groundnut
    { stage: 'Land Preparation', weeks: '2 weeks before sowing', tasks: ['Deep ploughing + 2 harrowings', 'Apply gypsum at 200 kg/hectare', 'Treat seeds with Thiram fungicide'], cost: 2500 },
    { stage: 'Sowing', weeks: 'June-July', tasks: ['Sow at 30cm × 10cm spacing', 'Seed rate: 50-60 kg/acre', 'Apply basal dose of SSP fertilizer'], cost: 3000 },
    { stage: 'Growth & Care', weeks: 'Week 3-14', tasks: ['Weed at 20 and 40 days', 'Apply gypsum at flowering (500 kg/ha)', 'Light irrigation if dry spell during pegging'], cost: 4000 },
    { stage: 'Harvest', weeks: 'Week 14-18', tasks: ['Harvest when 80% leaves turn yellow', 'Strip pods from plants', 'Dry pods to 8% moisture in sun'], cost: 1500 },
    { stage: 'Sell', weeks: 'After drying', tasks: ['Sell to oil mills or NAFED', 'Grade by size — larger pods fetch premium', 'Can store in jute bags for 2-3 months'], cost: 1000 }
  ],
  9: [ // Soybean
    { stage: 'Land Preparation', weeks: '1-2 weeks before sowing', tasks: ['Plough and harrow to fine tilth', 'Apply FYM at 3-4 tonnes/acre', 'Treat seeds with Bradyrhizobium culture'], cost: 2000 },
    { stage: 'Sowing', weeks: 'June-July', tasks: ['Sow at 30-45cm row spacing', 'Seed rate: 30-40 kg/acre', 'Apply basal DAP + MOP'], cost: 2500 },
    { stage: 'Growth & Care', weeks: 'Week 3-12', tasks: ['Pre-emergence herbicide application', 'One hand weeding at 25-30 days', 'Watch for girdle beetle and yellow mosaic'], cost: 3500 },
    { stage: 'Harvest', weeks: 'Week 12-16', tasks: ['Harvest at physiological maturity', 'When pods turn brown and leaves fall', 'Thresh carefully to avoid seed cracking'], cost: 1500 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell to processing plants or at mandi', 'Clean and grade seeds', 'Check MSP rate before selling'], cost: 500 }
  ],
  10: [ // Turmeric
    { stage: 'Land Preparation', weeks: '3-4 weeks before planting', tasks: ['Deep ploughing + 2-3 harrowings', 'Prepare raised beds 120cm wide', 'Apply FYM at 10 tonnes/acre'], cost: 7000 },
    { stage: 'Planting', weeks: 'May-June', tasks: ['Plant mother rhizomes at 30cm × 20cm', 'Seed rate: 600-800 kg/acre', 'Mulch with green leaves immediately'], cost: 10000 },
    { stage: 'Growth & Care', weeks: 'Month 2-7', tasks: ['Mulch again at 45 and 90 days', 'Apply fertilizer in 3 split doses', 'Earthing up at 60 and 120 days'], cost: 10000 },
    { stage: 'Harvest', weeks: 'Month 8-9', tasks: ['Harvest when leaves turn yellow and dry', 'Dig carefully to avoid rhizome damage', 'Wash and sort rhizomes by size'], cost: 5000 },
    { stage: 'Process & Sell', weeks: 'After harvest', tasks: ['Boil rhizomes for 45-60 minutes', 'Sun-dry for 10-15 days', 'Sell to traders or directly at Spice Board'], cost: 3000 }
  ],
  11: [ // Green Gram
    { stage: 'Land Preparation', weeks: '1 week before sowing', tasks: ['Light ploughing and harrowing', 'Apply FYM at 2-3 tonnes/acre', 'Treat seeds with Rhizobium culture'], cost: 1000 },
    { stage: 'Sowing', weeks: 'March-April (Zaid) or June-July (Kharif)', tasks: ['Line sowing at 30cm × 10cm', 'Seed rate: 8-10 kg/acre', 'Apply small dose of DAP'], cost: 1500 },
    { stage: 'Growth & Care', weeks: 'Week 2-8', tasks: ['One weeding at 20-25 days', 'No irrigation usually (rainfed)', 'Spray for whitefly if seen'], cost: 2000 },
    { stage: 'Harvest', weeks: 'Week 8-10', tasks: ['Pick ripe pods in 2-3 harvests', 'Harvest early morning to reduce shattering', 'Dry pods in sun for 2-3 days'], cost: 1000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP through NAFED', 'Clean and grade for better price', 'High demand — prices usually good'], cost: 500 }
  ],
  12: [ // Cotton
    { stage: 'Land Preparation', weeks: '2-3 weeks before sowing', tasks: ['Deep ploughing in summer', 'Apply FYM at 5 tonnes/acre', 'Form ridges and furrows'], cost: 4000 },
    { stage: 'Sowing', weeks: 'May-June', tasks: ['Sow Bt cotton seeds at 90cm × 60cm', 'Seed rate: 1-1.5 kg/acre (treated)', 'Apply basal NPK fertilizer'], cost: 5000 },
    { stage: 'Growth & Care', weeks: 'Week 3-20', tasks: ['Topping at 90-100 days', 'Install pheromone traps for bollworm', 'Apply growth regulator at square formation'], cost: 10000 },
    { stage: 'Harvest', weeks: 'Week 20-24', tasks: ['Pick cotton when bolls fully open', 'Multiple pickings every 15-20 days', 'Keep cotton dry and clean during picking'], cost: 4000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP through CCI procurement', 'Grade by staple length for premium', 'Sell within 2-3 months to avoid quality loss'], cost: 2000 }
  ],
  13: [ // Sugarcane
    { stage: 'Land Preparation', weeks: '3-4 weeks before planting', tasks: ['Deep ploughing + cross ploughing', 'Apply FYM at 10-15 tonnes/acre', 'Make furrows at 90cm spacing'], cost: 8000 },
    { stage: 'Planting', weeks: 'October-November or February-March', tasks: ['Plant sett pieces with 2-3 buds each', 'Treat setts with Carbendazim', 'Apply basal fertilizer in furrows'], cost: 10000 },
    { stage: 'Growth & Care', weeks: 'Month 2-10', tasks: ['Earthing up at 90 and 150 days', 'Regular irrigation every 10-15 days', 'Detrash lower leaves at 5 months'], cost: 15000 },
    { stage: 'Harvest', weeks: 'Month 10-12', tasks: ['Harvest when juice brix reaches 18+', 'Cut at ground level', 'Transport to mill within 24 hours'], cost: 5000 },
    { stage: 'Sell', weeks: 'During harvest', tasks: ['Sell directly to registered sugar mill', 'Get slip from mill for FRP payment', 'Check government FRP/SAP rate'], cost: 2000 }
  ],
  14: [ // Potato
    { stage: 'Land Preparation', weeks: '2-3 weeks before planting', tasks: ['Fine tilth through 3-4 ploughing', 'Apply well-rotted FYM liberally', 'Form ridges 60cm apart'], cost: 8000 },
    { stage: 'Planting', weeks: 'October-November', tasks: ['Plant certified seed tubers', 'Cut large tubers to 30-40g pieces', 'Apply basal dose of NPK'], cost: 15000 },
    { stage: 'Growth & Care', weeks: 'Week 3-12', tasks: ['First irrigation at 3 days after planting', 'Earthing up at 30 and 45 days', 'Spray Mancozeb for late blight prevention'], cost: 14000 },
    { stage: 'Harvest', weeks: 'Week 12-16', tasks: ['Cut haulms 10 days before harvesting', 'Dig carefully to avoid injury', 'Cure in shade for 7-10 days'], cost: 5000 },
    { stage: 'Sell', weeks: 'After curing', tasks: ['Sell fresh or store in cold storage', 'Cold storage costs ₹100-150/quintal', 'Wait 3-4 months for off-season prices'], cost: 3000 }
  ],
  15: [ // Pearl Millet
    { stage: 'Land Preparation', weeks: '1-2 weeks before sowing', tasks: ['One deep ploughing + harrowing', 'Light levelling for uniform moisture', 'Apply FYM if available'], cost: 1000 },
    { stage: 'Sowing', weeks: 'June-July (with monsoon)', tasks: ['Sow behind plough or seed drill', 'Seed rate: 2-3 kg/acre', 'Row spacing: 45cm'], cost: 1000 },
    { stage: 'Growth & Care', weeks: 'Week 2-8', tasks: ['Thin seedlings at 15 days to 15cm apart', 'One weeding at 20-25 days', 'Usually fully rainfed — no irrigation'], cost: 1500 },
    { stage: 'Harvest', weeks: 'Week 9-12', tasks: ['Cut earheads when grains are hard', 'Dry earheads in sun for 3-4 days', 'Thresh and winnow to clean grain'], cost: 1000 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Sell at MSP procurement centers', 'Growing demand as health food', 'Store in airtight containers for later sale'], cost: 500 }
  ],
  16: [ // Finger Millet
    { stage: 'Land Preparation', weeks: '2-3 weeks before transplanting', tasks: ['Plough and harrow to fine tilth', 'Apply FYM at 3-4 tonnes/acre', 'Prepare nursery bed separately'], cost: 1000 },
    { stage: 'Transplanting', weeks: 'After 25 days in nursery', tasks: ['Transplant seedlings at 25-30cm spacing', 'Plant 2-3 seedlings per hill', 'Water immediately after transplanting'], cost: 1500 },
    { stage: 'Growth & Care', weeks: 'Week 3-12', tasks: ['Weed at 20 and 40 days', 'Apply small dose of urea at 30 days', 'Usually rainfed — irrigate only if very dry'], cost: 2000 },
    { stage: 'Harvest', weeks: 'Week 12-18', tasks: ['Harvest when earheads turn brown', 'Cut earheads and dry for 5-7 days', 'Thresh by beating — avoid damage'], cost: 500 },
    { stage: 'Sell', weeks: 'After harvest', tasks: ['Premium prices as "Shree Anna"', 'Value addition (flour/malt) doubles income', 'Sell to organic shops for highest price'], cost: 500 }
  ]
}

/**
 * Generate plain-language decision summary
 */
function generateVerdict(crop, score, params) {
  const profitRatio = crop.profitPerAcre / (crop.investmentPerAcre || 1)
  const risk = cropRiskFactors[crop.id] || { overall: 'Medium' }

  if (score >= 85) {
    return `${crop.name} is an excellent match for your farm. Your soil and water conditions are ideal, and you can expect strong returns with ${risk.overall.toLowerCase()} risk.`
  } else if (score >= 70) {
    return `${crop.name} is a good fit for your conditions. With proper care, you can earn ₹${crop.profitPerAcre.toLocaleString('en-IN')} per acre profit.`
  } else if (score >= 55) {
    return `${crop.name} can work for you, but some conditions are not perfect. Follow the guidance carefully for best results.`
  } else {
    return `${crop.name} is possible but has some challenges with your current conditions. Consider the alternatives first.`
  }
}

/**
 * Generate "Why this crop?" — 3 simple reasons
 */
function generateWhyThisCrop(crop, score, params) {
  const reasons = []
  const profitRatio = crop.profitPerAcre / (crop.investmentPerAcre || 1)
  const risk = cropRiskFactors[crop.id] || { overall: 'Medium' }

  // Profit reason
  if (profitRatio >= 3) {
    reasons.push(`High returns — earn ₹${profitRatio.toFixed(0)}x what you invest`)
  } else if (profitRatio >= 2) {
    reasons.push(`Good returns — earn ₹${profitRatio.toFixed(0)}x what you invest`)
  } else {
    reasons.push(`Reliable income with steady market demand`)
  }

  // Soil reason
  if (params.soilType) {
    const userSoils = soilMapping[params.soilType] || [params.soilType]
    const matching = crop.soilTypes.filter(s => userSoils.includes(s))
    if (matching.length > 0) {
      reasons.push(`Grows well in your ${params.soilType} soil`)
    }
  }

  // Water/investment reason
  if (crop.waterNeed === 'Low' || crop.waterNeed === 'Very Low') {
    reasons.push(`Needs very little water — perfect for limited irrigation`)
  } else if (crop.investment === 'Low' || crop.investment === 'Very Low') {
    reasons.push(`Low investment needed — just ₹${crop.investmentPerAcre.toLocaleString('en-IN')}/acre`)
  } else if (risk.overall === 'Low') {
    reasons.push(`Low risk — reliable crop with stable market prices`)
  } else {
    reasons.push(`Good market demand with growing prices`)
  }

  // Ensure exactly 3 reasons
  if (reasons.length < 3) {
    if (crop.growingDays.max <= 100) {
      reasons.push(`Quick harvest in just ${crop.growingDays.min}-${crop.growingDays.max} days`)
    } else if (crop.govSchemes && crop.govSchemes.length > 0) {
      reasons.push(`Government support available through ${crop.govSchemes[0]}`)
    } else {
      reasons.push(`Well-suited to the ${params.season || 'current'} season`)
    }
  }

  return reasons.slice(0, 3)
}

/**
 * Generate next steps — what the farmer should do RIGHT NOW
 */
function generateNextSteps(crop, params) {
  const steps = []
  const currentMonth = new Date().getMonth()
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  steps.push({
    step: 1,
    title: 'Get Your Soil Tested',
    detail: `Visit your nearest Krishi Vigyan Kendra (KVK) for free soil testing. Tell them you plan to grow ${crop.name}.`
  })

  steps.push({
    step: 2,
    title: 'Buy Quality Seeds',
    detail: `Purchase certified ${crop.name} seeds from authorized dealers. Seed rate: about ${crop.expectedYieldPerAcre.includes('quintal') ? '8-40' : '2-10'} kg per acre depending on variety.`
  })

  steps.push({
    step: 3,
    title: 'Prepare Your Land',
    detail: `Start land preparation 2-3 weeks before sowing. Apply farmyard manure and plough 2-3 times for good tilth.`
  })

  steps.push({
    step: 4,
    title: 'Arrange Budget',
    detail: `You will need approximately ₹${crop.investmentPerAcre.toLocaleString('en-IN')} per acre. Check PM-KISAN and KCC loan options.`
  })

  steps.push({
    step: 5,
    title: 'Register for Government Schemes',
    detail: `Apply for: ${crop.govSchemes.slice(0, 2).join(', ')}. Visit District Agriculture Office with Aadhaar and land documents.`
  })

  return steps
}

/**
 * Generate profit timeline
 */
function generateProfitTimeline(crop, landSize) {
  const acres = landSize || 1
  const totalInvestment = crop.investmentPerAcre * acres
  const totalProfit = crop.profitPerAcre * acres
  const totalRevenue = totalInvestment + totalProfit
  const harvestMonth = crop.growingDays.max

  return {
    investment: totalInvestment,
    revenue: totalRevenue,
    profit: totalProfit,
    perAcre: {
      investment: crop.investmentPerAcre,
      revenue: crop.investmentPerAcre + crop.profitPerAcre,
      profit: crop.profitPerAcre
    },
    acres: acres,
    daysToHarvest: `${crop.growingDays.min}-${crop.growingDays.max}`,
    returnRatio: (crop.profitPerAcre / crop.investmentPerAcre).toFixed(1),
    monthlyBreakdown: [
      { month: 'Month 1', activity: 'Land prep + Seeds + Sowing', spend: Math.round(totalInvestment * 0.45), earn: 0 },
      { month: `Month 2-${Math.ceil(harvestMonth / 30) - 1}`, activity: 'Growth care, fertilizer, pest control', spend: Math.round(totalInvestment * 0.40), earn: 0 },
      { month: `Month ${Math.ceil(harvestMonth / 30)}`, activity: 'Harvest + Processing', spend: Math.round(totalInvestment * 0.15), earn: 0 },
      { month: `Month ${Math.ceil(harvestMonth / 30) + 1}`, activity: 'Sell at market / MSP', spend: 0, earn: totalRevenue }
    ]
  }
}

/**
 * Score a crop based on matching criteria
 * Returns a score between 0-100 and reasoning
 */
function scoreCrop(crop, params) {
  let score = 0
  let maxScore = 0
  const reasons = []
  const warnings = []

  // --- Soil Match (weight: 25) ---
  maxScore += 25
  if (params.soilType) {
    const userSoils = soilMapping[params.soilType] || [params.soilType]
    const matching = crop.soilTypes.filter(s => userSoils.includes(s))
    if (matching.length > 0) {
      const isPrimary = crop.soilTypes[0] === params.soilType || userSoils[0] === crop.soilTypes[0]
      score += isPrimary ? 25 : 18
      reasons.push(`✅ Soil compatible (${matching.join(', ')})`)
    } else {
      warnings.push(`⚠️ Soil type "${params.soilType}" is not ideal for this crop`)
    }
  } else {
    score += 15
  }

  // --- Season Match (weight: 20) ---
  maxScore += 20
  if (params.season) {
    if (crop.season.map(s => s.toLowerCase()).includes(params.season.toLowerCase())) {
      score += 20
      reasons.push(`✅ Grows in ${params.season} season`)
    } else {
      warnings.push(`⚠️ Not typically grown in ${params.season} season`)
    }
  } else {
    score += 10
  }

  // --- Water Availability (weight: 20) ---
  maxScore += 20
  if (params.waterAvailability) {
    const waterLevels = { 'Very Low': 1, 'Low': 2, 'Medium': 3, 'High': 4 }
    const cropWater = waterLevels[crop.waterNeed] || 2
    const userWater = waterLevels[params.waterAvailability] || 2

    if (userWater >= cropWater) {
      score += 20
      reasons.push(`✅ Water availability sufficient`)
    } else if (userWater === cropWater - 1) {
      score += 10
      warnings.push(`⚠️ May need additional irrigation`)
    } else {
      score += 2
      warnings.push(`❌ Insufficient water for this crop`)
    }
  } else {
    score += 10
  }

  // --- Budget/Investment Match (weight: 15) ---
  maxScore += 15
  if (params.budget) {
    const budgetLevels = { 'Very Low': 1, 'Low': 2, 'Medium': 3, 'High': 4 }
    const cropBudget = budgetLevels[crop.investment] || 2
    const userBudget = budgetLevels[params.budget] || 2

    if (userBudget >= cropBudget) {
      score += 15
      reasons.push(`✅ Within budget (₹${crop.investmentPerAcre.toLocaleString('en-IN')}/acre)`)
    } else if (userBudget === cropBudget - 1) {
      score += 8
      warnings.push(`⚠️ Slightly above budget`)
    } else {
      score += 2
      warnings.push(`❌ Investment too high for this budget`)
    }
  } else {
    score += 8
  }

  // --- Land Size Match (weight: 10) ---
  maxScore += 10
  if (params.landSize) {
    if (params.landSize >= crop.landSizeMin) {
      score += 10
      reasons.push(`✅ Land size sufficient (min ${crop.landSizeMin} acres needed)`)
    } else {
      score += 3
      warnings.push(`⚠️ Land area may be too small (needs ${crop.landSizeMin}+ acres)`)
    }
  } else {
    score += 5
  }

  // --- Profitability Bonus (weight: 10) ---
  maxScore += 10
  const profitRatio = crop.profitPerAcre / (crop.investmentPerAcre || 1)
  if (profitRatio >= 3) {
    score += 10
    reasons.push(`💰 Excellent profit potential (${profitRatio.toFixed(1)}x return)`)
  } else if (profitRatio >= 2) {
    score += 7
    reasons.push(`💰 Good profit potential (${profitRatio.toFixed(1)}x return)`)
  } else {
    score += 4
    reasons.push(`💰 Moderate returns (${profitRatio.toFixed(1)}x return)`)
  }

  const finalScore = Math.round((score / maxScore) * 100)
  const risk = cropRiskFactors[crop.id] || { overall: 'Medium', priceVolatility: 'Medium', pestRisk: 'Medium', weatherRisk: 'Medium' }

  return {
    crop,
    score: finalScore,
    reasons,
    warnings,
    risk,
    verdict: generateVerdict(crop, finalScore, params),
    whyThisCrop: generateWhyThisCrop(crop, finalScore, params),
    nextSteps: generateNextSteps(crop, params),
    profitTimeline: generateProfitTimeline(crop, params.landSize ? parseFloat(params.landSize) : null),
    economics: {
      investmentPerAcre: crop.investmentPerAcre,
      expectedYield: crop.expectedYieldPerAcre,
      marketPrice: crop.marketPricePerQuintal,
      estimatedProfit: crop.profitPerAcre,
      returnRatio: profitRatio.toFixed(1)
    }
  }
}

/**
 * Get crop recommendations based on farmer's parameters
 */
export function getRecommendations(params) {
  const results = crops.map(crop => scoreCrop(crop, params))

  // Sort by score descending
  results.sort((a, b) => b.score - a.score)

  // Classify into tiers
  const recommended = results.filter(r => r.score >= 70)
  const possible = results.filter(r => r.score >= 40 && r.score < 70)
  const notRecommended = results.filter(r => r.score < 40)

  // Build overall decision summary
  const bestPick = recommended[0] || possible[0]
  const decisionSummary = bestPick
    ? `Based on your ${params.soilType || ''} soil, ${params.waterAvailability || 'available'} water, and ${params.budget || 'your'} budget — we recommend ${bestPick.crop.name} as your best choice this season.`
    : 'We could not find an ideal match. Try adjusting your inputs for better results.'

  return {
    decisionSummary,
    bestPick: bestPick || null,
    topPicks: recommended.slice(0, 5),
    alternatives: possible.slice(0, 5),
    avoid: notRecommended.slice(0, 3),
    totalAnalyzed: results.length,
    params
  }
}

/**
 * Get detailed info for a single crop, including growing guide
 */
export function getCropDetail(cropId) {
  const crop = crops.find(c => c.id === parseInt(cropId)) || null
  if (!crop) return null

  return {
    ...crop,
    risk: cropRiskFactors[crop.id] || { overall: 'Medium', priceVolatility: 'Medium', pestRisk: 'Medium', weatherRisk: 'Medium' },
    growingGuide: growingStages[crop.id] || []
  }
}

/**
 * Get action plan data for a specific crop (used by ActionPlanView)
 */
export function getActionPlan(cropId, params = {}) {
  const crop = crops.find(c => c.id === parseInt(cropId))
  if (!crop) return null

  const risk = cropRiskFactors[crop.id] || { overall: 'Medium', priceVolatility: 'Medium', pestRisk: 'Medium', weatherRisk: 'Medium' }
  const landSize = params.landSize ? parseFloat(params.landSize) : 1
  const profitTimeline = generateProfitTimeline(crop, landSize)
  const nextSteps = generateNextSteps(crop, params)
  const stages = growingStages[crop.id] || []

  // Scale costs by land size
  const scaledStages = stages.map(s => ({
    ...s,
    cost: Math.round(s.cost * landSize),
    costPerAcre: s.cost
  }))

  const totalCost = scaledStages.reduce((sum, s) => sum + s.cost, 0)

  return {
    crop,
    risk,
    stages: scaledStages,
    totalCost,
    profitTimeline,
    nextSteps,
    verdict: generateVerdict(crop, 80, params),
    whyThisCrop: generateWhyThisCrop(crop, 80, params),
    govSchemes: crop.govSchemes,
    tips: crop.tips,
    risks: crop.risks,
    landSize
  }
}

/**
 * Get basic advisory based on current month
 */
export function getSeasonalAdvisory() {
  const month = new Date().getMonth()
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  let currentSeason, activities, tips

  if (month >= 5 && month <= 9) {
    currentSeason = 'Kharif'
    activities = [
      'Prepare fields for monsoon sowing',
      'Start sowing paddy, maize, soybean, cotton',
      'Apply basal dose of fertilizers',
      'Set up drainage channels',
      'Monitor pest populations regularly'
    ]
    tips = [
      'Ensure seed treatment before sowing',
      'Use raised beds in flood-prone areas',
      'Apply neem-based pesticides as preventive measure',
      'Maintain proper spacing for air circulation',
      'Check weather forecast daily for sowing decisions'
    ]
  } else if (month >= 10 || month <= 2) {
    currentSeason = 'Rabi'
    activities = [
      'Sow wheat, mustard, chickpea, potato',
      'Plan irrigation schedule',
      'Apply nitrogen top-dressing for wheat',
      'Monitor for frost protection',
      'Prepare for rabi harvest (Feb–March)'
    ]
    tips = [
      'Timely sowing is critical — delay reduces yield 25-30 kg/hectare per day',
      'First irrigation of wheat at 21 days (crown root stage)',
      'Use straw mulch to protect crops from frost',
      'Light irrigation before expected frost reduces damage',
      'Scout fields weekly for aphid and rust'
    ]
  } else {
    currentSeason = 'Zaid'
    activities = [
      'Harvest rabi crops at proper maturity',
      'Sow summer moong, vegetables',
      'Prepare for kharif season',
      'Soil testing and land preparation',
      'Plan seed and fertilizer procurement'
    ]
    tips = [
      'Summer deep ploughing exposes soil pests to heat',
      'Apply FYM / compost during land preparation',
      'Get soil tested at nearest KVK (Krishi Vigyan Kendra)',
      'Purchase certified seeds from authorized dealers',
      'Repair irrigation equipment before monsoon'
    ]
  }

  return {
    currentMonth: monthNames[month],
    currentSeason,
    activities,
    tips,
    upcomingCrops: crops.filter(c =>
      c.season.map(s => s.toLowerCase()).includes(currentSeason.toLowerCase())
    ).map(c => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
      category: c.category,
      growingDays: c.growingDays,
      investment: c.investment
    }))
  }
}

/**
 * Market price data (simulated with realistic MSP/market rates)
 */
export function getMarketPrices() {
  return crops.map(c => ({
    id: c.id,
    name: c.name,
    icon: c.icon,
    category: c.category,
    marketPrice: c.marketPricePerQuintal,
    unit: '₹/quintal',
    trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)],
    changePercent: (Math.random() * 5).toFixed(1)
  }))
}

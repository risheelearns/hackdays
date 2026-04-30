/**
 * API middleware for Vite dev server.
 * All API routes are mounted under /api/*
 * This runs inside the Vite process — no separate server needed.
 */

import { crops, soilTypes, seasons, states } from './data/crops.js'
import { getRecommendations, getCropDetail, getActionPlan, getSeasonalAdvisory, getMarketPrices } from './data/recommendations.js'

/**
 * Simple body parser for JSON POST requests
 */
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', chunk => { body += chunk.toString() })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch (e) {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })
}

/**
 * Send JSON response helper
 */
function jsonResponse(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(data))
}

/**
 * Route handler map
 */
const routes = {
  // GET /api/crops — list all crops
  'GET /api/crops': async (req, res) => {
    const summary = crops.map(c => ({
      id: c.id,
      name: c.name,
      nameLocal: c.nameLocal,
      icon: c.icon,
      category: c.category,
      season: c.season,
      waterNeed: c.waterNeed,
      investment: c.investment,
      profitPerAcre: c.profitPerAcre,
      description: c.description
    }))
    jsonResponse(res, { success: true, data: summary })
  },

  // GET /api/crops/:id — crop detail
  'GET /api/crop': async (req, res, params) => {
    const crop = getCropDetail(params.id)
    if (!crop) {
      return jsonResponse(res, { success: false, error: 'Crop not found' }, 404)
    }
    jsonResponse(res, { success: true, data: crop })
  },

  // POST /api/recommend — get AI recommendations
  'POST /api/recommend': async (req, res) => {
    const body = await parseBody(req)
    const { soilType, season, waterAvailability, budget, landSize } = body

    const results = getRecommendations({
      soilType,
      season,
      waterAvailability,
      budget,
      landSize: landSize ? parseFloat(landSize) : null
    })

    jsonResponse(res, { success: true, data: results })
  },

  // GET /api/action-plan/:id — get action plan for a crop
  'GET /api/action-plan': async (req, res, params) => {
    const url = new URL(req.url, 'http://localhost')
    const landSize = url.searchParams.get('landSize')
    const soilType = url.searchParams.get('soilType')
    const budget = url.searchParams.get('budget')
    const season = url.searchParams.get('season')

    const plan = getActionPlan(params.id, { landSize, soilType, budget, season })
    if (!plan) {
      return jsonResponse(res, { success: false, error: 'Crop not found' }, 404)
    }
    jsonResponse(res, { success: true, data: plan })
  },

  // GET /api/advisory — seasonal advisory
  'GET /api/advisory': async (req, res) => {
    const advisory = getSeasonalAdvisory()
    jsonResponse(res, { success: true, data: advisory })
  },

  // GET /api/market-prices — market price data
  'GET /api/market-prices': async (req, res) => {
    const prices = getMarketPrices()
    jsonResponse(res, { success: true, data: prices })
  },

  // GET /api/soil-types — list soil types
  'GET /api/soil-types': async (req, res) => {
    jsonResponse(res, { success: true, data: soilTypes })
  },

  // GET /api/seasons — list seasons
  'GET /api/seasons': async (req, res) => {
    jsonResponse(res, { success: true, data: seasons })
  },

  // GET /api/states — list states
  'GET /api/states': async (req, res) => {
    jsonResponse(res, { success: true, data: states })
  }
}

/**
 * Create the middleware function for Vite
 */
export function createApiMiddleware() {
  return async (req, res, next) => {
    // Only handle /api routes
    if (!req.url.startsWith('/api')) {
      return next()
    }

    try {
      const url = new URL(req.url, 'http://localhost')
      const path = url.pathname
      const method = req.method

      // Check for crop detail route: /api/crop/:id
      if (method === 'GET' && path.match(/^\/api\/crop\/\d+$/)) {
        const id = path.split('/').pop()
        return await routes['GET /api/crop'](req, res, { id })
      }

      // Check for action plan route: /api/action-plan/:id
      if (method === 'GET' && path.match(/^\/api\/action-plan\/\d+$/)) {
        const id = path.split('/').pop()
        return await routes['GET /api/action-plan'](req, res, { id })
      }

      // Match exact routes
      const routeKey = `${method} ${path}`
      if (routes[routeKey]) {
        return await routes[routeKey](req, res)
      }

      // 404 for unknown API routes
      jsonResponse(res, { success: false, error: 'API endpoint not found' }, 404)
    } catch (error) {
      console.error('API Error:', error)
      jsonResponse(res, { success: false, error: error.message }, 500)
    }
  }
}

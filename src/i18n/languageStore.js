import { reactive } from 'vue'
import { translations } from './translations'

// Get initial language from localStorage or default to English
const savedLang = localStorage.getItem('krishi_mitra_lang') || 'en'

export const state = reactive({
  lang: savedLang
})

export function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'as' : 'en'
  localStorage.setItem('krishi_mitra_lang', state.lang)
}

export function t(keyPath) {
  const keys = keyPath.split('.')
  let result = translations[state.lang]
  
  for (const key of keys) {
    if (result && result[key]) {
      result = result[key]
    } else {
      // Fallback to English if translation is missing
      let fallback = translations['en']
      for (const fallbackKey of keys) {
        if (fallback && fallback[fallbackKey]) {
          fallback = fallback[fallbackKey]
        } else {
          return keyPath // Return the key itself if all fails
        }
      }
      return fallback
    }
  }
  
  return result
}

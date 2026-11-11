import { useCallback, useEffect, useState } from 'react'
import { content } from '../data/content'

// Le navigateur peut refuser localStorage (navigation privée...) : on protège chaque accès.
function read(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* pas grave */
  }
}

// La langue vient de l'adresse : « / » = français, « /en/ » = anglais.
// Une adresse par langue permet à Google d'indexer les deux versions.
const langFromPath = () => (/^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'fr')

export function useLang() {
  const [lang, setLangState] = useState(langFromPath)

  // Bouton précédent / suivant du navigateur
  useEffect(() => {
    const onPop = () => setLangState(langFromPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Met à jour la page (langue, titre, description, adresse canonique) à chaque changement
  useEffect(() => {
    const seo = content[lang].seo
    const root = document.documentElement
    root.lang = lang
    document.title = seo.title
    const setMeta = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value)
    const url = `${window.location.origin}${lang === 'en' ? '/en/' : '/'}`
    setMeta('meta[name="description"]', 'content', seo.description)
    setMeta('meta[property="og:title"]', 'content', seo.title)
    setMeta('meta[property="og:description"]', 'content', seo.description)
    setMeta('meta[property="og:locale"]', 'content', seo.locale)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:image:alt"]', 'content', seo.imageAlt)
    setMeta('meta[name="twitter:title"]', 'content', seo.title)
    setMeta('meta[name="twitter:description"]', 'content', seo.description)
    setMeta('link[rel="canonical"]', 'href', url)
    write('lang', lang)
  }, [lang])

  const setLang = useCallback((next) => {
    const target = next === 'en' ? 'en' : 'fr'
    const path = target === 'en' ? '/en/' : '/'
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', `${path}${window.location.hash}`)
    }
    setLangState(target)
  }, [])

  return [lang, setLang]
}

// Thème clair par défaut ; le choix du visiteur est mémorisé.
export function useTheme() {
  const [theme, setTheme] = useState(() => (read('theme', 'light') === 'dark' ? 'dark' : 'light'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    write('theme', theme)
  }, [theme])
  return [theme, setTheme]
}
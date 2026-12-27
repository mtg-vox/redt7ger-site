(() => {
  const measurementId = 'G-NFK5805491'
  const preferenceKey = 'redt7ger-analytics'
  const disableKey = `ga-disable-${measurementId}`

  if (!['https://redt7ger.com', 'https://www.redt7ger.com'].includes(location.origin)) return

  const settings = document.querySelector('[data-analytics-settings]')
  const controls = settings || document.createElement('aside')

  if (!settings) {
    controls.className = 'analytics-controls analytics-prompt'
    controls.hidden = true
    controls.setAttribute('aria-label', 'Optional analytics')
    controls.innerHTML = `
      <p>Allow Google Analytics to measure visits? <a href="/privacy.html#analytics">Privacy details</a></p>
      <button type="button" data-analytics-choice="granted">Allow analytics</button>
      <button type="button" data-analytics-choice="denied">Decline analytics</button>
      <p role="status"></p>
    `
    document.body.append(controls)
  }

  const status = controls.querySelector('[role="status"]')
  let tagStarted = false

  function startTag() {
    if (tagStarted) return
    tagStarted = true

    window.dataLayer ||= []
    function gtag() {
      window.dataLayer.push(arguments)
    }

    gtag('js', new Date())
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_expires: 30 * 24 * 60 * 60,
      cookie_update: false,
      page_location: `${location.origin}${location.pathname}`,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    })

    const tag = document.createElement('script')
    tag.async = true
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    tag.addEventListener('error', () => console.warn('Unable to load Google Analytics.'))
    document.head.append(tag)
  }

  function applyPreference(choice) {
    const allowed = choice === 'granted'
    window[disableKey] = !allowed
    if (settings) {
      controls.hidden = false
      status.textContent = allowed ? 'Analytics is allowed.' : 'Analytics is off.'
    } else {
      controls.hidden = allowed || choice === 'denied'
      if (allowed) startTag()
    }
  }

  function showStorageError(error) {
    window[disableKey] = true
    controls.hidden = false
    status.textContent = 'Analytics is off on this page. Your browser could not save or read your preference.'
    console.warn('Unable to access the analytics preference.', error)
  }

  for (const button of controls.querySelectorAll('[data-analytics-choice]')) {
    button.addEventListener('click', () => {
      const choice = button.dataset.analyticsChoice
      if (choice === 'denied') {
        window[disableKey] = true
        for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
          document.cookie = `${name}=; Max-Age=0; Path=/; Secure`
        }
      }
      try {
        localStorage.setItem(preferenceKey, choice)
      } catch (error) {
        showStorageError(error)
        return
      }
      applyPreference(choice)
    })
  }

  let savedChoice
  try {
    savedChoice = localStorage.getItem(preferenceKey)
  } catch (error) {
    showStorageError(error)
    return
  }
  applyPreference(savedChoice)

  window.addEventListener('storage', (event) => {
    if (event.storageArea === localStorage && (event.key === preferenceKey || event.key === null)) {
      applyPreference(event.newValue)
    }
  })
})()

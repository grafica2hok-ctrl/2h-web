const GAS_URL = import.meta.env.VITE_GAS_WEBAPP_URL

function getSessionId() {
  const key = '2h_session_id'
  let sessionId = localStorage.getItem(key)

  if (!sessionId) {
    sessionId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(key, sessionId)
  }

  return sessionId
}

function buildPayload({
  eventType,
  eventName,
  source,
  label,
  message = '',
  phone = '',
  popupLead = false,
}) {
  return {
    timestamp: new Date().toISOString(),
    event_type: eventType,
    event_name: eventName,
    source_section: source,
    element_label: label,
    whatsapp_message: message,
    page_url: window.location.href,
    page_path: window.location.pathname,
    referrer: document.referrer || '',
    session_id: getSessionId(),
    user_agent: navigator.userAgent,
    phone,
    popup_lead: popupLead ? 'SI' : 'NO',
  }
}

function pushToDataLayer(payload) {
  const { phone, ...safePayload } = payload

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: payload.event_type,
    ...safePayload,
  })
}

async function sendToSheets(payload) {
  if (!GAS_URL) return

  try {
    await fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    })
  } catch (error) {
    console.error('Error enviando tracking a Sheets:', error)
  }
}

export function trackWhatsAppClick({
  source,
  label,
  message = '',
}) {
  const payload = buildPayload({
    eventType: 'cta_click',
    eventName: 'whatsapp_click',
    source,
    label,
    message,
    popupLead: false,
  })

  pushToDataLayer(payload)
  sendToSheets(payload)
}

export function trackPopupLead({
  phone,
}) {
  const payload = buildPayload({
    eventType: 'popup_lead_submit',
    eventName: 'popup_lead_submit',
    source: 'popup_lead',
    label: 'popup_phone_submit',
    phone,
    popupLead: true,
  })

  pushToDataLayer(payload)
  sendToSheets(payload)
}
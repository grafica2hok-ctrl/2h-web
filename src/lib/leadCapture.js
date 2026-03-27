const STORAGE_KEYS = {
  whatsappIntent: '2h_whatsapp_intent',
  popupDismissed: '2h_popup_dismissed',
  leadSubmitted: '2h_lead_submitted',
  leads: '2h_demo_leads',
}

export function markWhatsAppIntent() {
  sessionStorage.setItem(STORAGE_KEYS.whatsappIntent, '1')
}

export function hasWhatsAppIntent() {
  return sessionStorage.getItem(STORAGE_KEYS.whatsappIntent) === '1'
}

export function dismissLeadPopup() {
  sessionStorage.setItem(STORAGE_KEYS.popupDismissed, '1')
}

export function isLeadPopupDismissed() {
  return sessionStorage.getItem(STORAGE_KEYS.popupDismissed) === '1'
}

export function hasLeadBeenSubmitted() {
  return localStorage.getItem(STORAGE_KEYS.leadSubmitted) === '1'
}

export function saveLeadPhone(phone) {
  const cleanPhone = phone.trim()

  const previousLeads = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.leads) || '[]',
  )

  const nextLead = {
    phone: cleanPhone,
    createdAt: new Date().toISOString(),
  }

  localStorage.setItem(
    STORAGE_KEYS.leads,
    JSON.stringify([nextLead, ...previousLeads]),
  )

  localStorage.setItem(STORAGE_KEYS.leadSubmitted, '1')
  sessionStorage.setItem(STORAGE_KEYS.popupDismissed, '1')
}
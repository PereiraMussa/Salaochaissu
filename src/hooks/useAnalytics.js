const GA_ID = import.meta.env.VITE_GA_ID
let init = false
export function initAnalytics() {
  if (!GA_ID || init) return; init = true
  const s = document.createElement('script'); s.id='ga'; s.async=true
  s.src=`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer=window.dataLayer||[]
  function gtag(){window.dataLayer.push(arguments)} window.gtag=gtag
  gtag('js',new Date()); gtag('config',GA_ID,{anonymize_ip:true})
}
export function trackEvent(name,params={}) { window.gtag?.('event',name,params) }
export const events = {
  bookingStarted:   ()       => trackEvent('booking_started'),
  bookingStep:      s        => trackEvent('booking_step',{step:s}),
  bookingCompleted: service  => trackEvent('booking_completed',{service_name:service}),
  whatsappClicked:  ()       => trackEvent('whatsapp_click'),
  ctaClicked:       location => trackEvent('cta_clicked',{location}),
}

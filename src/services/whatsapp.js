// src/services/whatsapp.js
// Único canal de notificação — gera link wa.me com dados do agendamento.
// 100% gratuito, zero backend.

import { services } from '@/data/services'

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '258840000000'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}

function openLink(url) {
  const a = document.createElement('a')
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.click()
}

/**
 * Abre WhatsApp do SALÃO com resumo completo do agendamento.
 */
export function openWhatsAppBooking(form) {
  const serviceName = services.find(s => s.slug === form.service)?.name ?? form.service
  const msg = [
    `✦ *Novo Agendamento — Chaissu Beauty*`,
    ``,
    `👤 *Nome:* ${form.name}`,
    `📱 *Telefone:* ${form.phone}`,
    ``,
    `✂️ *Serviço:* ${serviceName}`,
    `📅 *Data:* ${formatDate(form.date)}`,
    `🕐 *Horário:* ${form.time}`,
    form.notes ? `📝 *Notas:* ${form.notes}` : null,
    ``,
    `_Enviado via site Chaissu Beauty_`,
  ].filter(Boolean).join('\n')
  openLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`)
}

/**
 * Abre WhatsApp para o CLIENTE com confirmação.
 */
export function openWhatsAppConfirmation(clientPhone, form) {
  if (!clientPhone) return
  const serviceName = services.find(s => s.slug === form.service)?.name ?? form.service
  const phone = clientPhone.replace(/[\s+\-()]/g, '')
  const fullPhone = phone.startsWith('258') ? phone : `258${phone}`
  const msg = [
    `✦ *Chaissu Beauty — Confirmação de Agendamento*`,
    ``,
    `Olá ${form.name}! 🌸`,
    `O seu agendamento foi recebido com sucesso.`,
    ``,
    `📋 *Resumo:*`,
    `• Serviço: ${serviceName}`,
    `• Data: ${formatDate(form.date)}`,
    `• Hora: ${form.time}`,
    ``,
    `Entraremos em contacto para confirmar.`,
    `📍 Av. Eduardo Mondlane, 1234 — Maputo`,
  ].join('\n')
  openLink(`https://wa.me/${fullPhone}?text=${encodeURIComponent(msg)}`)
}

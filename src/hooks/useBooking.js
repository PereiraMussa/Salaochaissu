// src/hooks/useBooking.js
// Sem email — apenas WhatsApp como canal de notificação.

import { useState, useCallback } from 'react'
import { openWhatsAppBooking, openWhatsAppConfirmation } from '@/services/whatsapp'

const TIME_SLOTS = [
  '09:00','09:30','10:00','10:30','11:00','11:30',
  '13:00','13:30','14:00','14:30','15:00','15:30',
  '16:00','16:30','17:00','17:30',
]

const initialForm = {
  name: '', phone: '', service: '', date: '', time: '', notes: '',
}

export function useBooking() {
  const [form,        setForm]        = useState(initialForm)
  const [step,        setStep]        = useState(1)
  const [loading,     setLoading]     = useState(false)
  const [submitted,   setSubmitted]   = useState(false)
  const [errors,      setErrors]      = useState({})
  const [submitError, setSubmitError] = useState(null)

  const validate = useCallback((s) => {
    const e = {}
    if (s === 1) {
      if (!form.name.trim())  e.name    = 'Nome é obrigatório'
      if (!form.phone.trim()) e.phone   = 'Telefone é obrigatório'
      if (!form.service)      e.service = 'Escolha um serviço'
    }
    if (s === 2) {
      if (!form.date) e.date = 'Escolha uma data'
      if (!form.time) e.time = 'Escolha um horário'
    }
    return e
  }, [form])

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
  }, [])

  const handleNext = useCallback(() => {
    const e = validate(step)
    if (Object.keys(e).length > 0) { setErrors(e); return false }
    setStep(p => p + 1); return true
  }, [step, validate])

  const handleBack = useCallback(() => setStep(p => p - 1), [])

  const handleSubmit = useCallback(async () => {
    setLoading(true); setSubmitError(null)
    try {
      // 1. Abre WhatsApp do salão com os dados pré-preenchidos
      openWhatsAppBooking(form)

      // 2. Confirmação para o cliente (após pequeno delay)
      if (form.phone?.replace(/\D/g,'').length >= 9) {
        setTimeout(() => openWhatsAppConfirmation(form.phone, form), 1200)
      }

      setSubmitted(true)
      setForm(initialForm)
      setStep(1)
    } catch (err) {
      setSubmitError('Ocorreu um erro. Por favor tente de novo ou contacte-nos directamente.')
    } finally {
      setLoading(false)
    }
  }, [form])

  const reset = useCallback(() => {
    setSubmitted(false); setSubmitError(null)
    setForm(initialForm); setStep(1); setErrors({})
  }, [])

  const getAvailableSlots = useCallback((date) => {
    if (!date) return []
    const taken = ['10:00','14:00','16:00']
    return TIME_SLOTS.map(time => ({ time, available: !taken.includes(time) }))
  }, [])

  return {
    form, step, loading, submitted, errors, submitError,
    handleChange, handleNext, handleBack, handleSubmit, reset,
    getAvailableSlots, totalSteps: 3,
  }
}

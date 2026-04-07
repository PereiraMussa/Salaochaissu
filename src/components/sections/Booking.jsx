// src/components/sections/Booking.jsx
import { useBooking } from '@/hooks/useBooking'
import { services }   from '@/data/services'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Button from '@/components/ui/Button'
import styles from './Booking.module.css'

const MIN_DATE = new Date().toISOString().split('T')[0]

export default function Booking() {
  const sectionRef = useScrollAnimation()
  const {
    form, step, loading, submitted, errors, submitError,
    handleChange, handleNext, handleBack, handleSubmit, reset,
    getAvailableSlots, totalSteps,
  } = useBooking()

  const slots = getAvailableSlots(form.date)

  if (submitted) {
    return (
      <section id="agendamento" className={['section', styles.booking].join(' ')}>
        <div className="container">
          <div className={styles.successBox}>
            <div className={styles.successIcon}>✦</div>
            <h2 className={styles.successTitle}>Agendamento enviado!</h2>
            <p className={styles.successText}>
              O WhatsApp foi aberto com os seus dados. Envie a mensagem para confirmar a reserva.
            </p>
            <div className={styles.successDetails}>
              <span>📍 Chaissu Beauty, Maputo</span>
              <span>⏱ Resposta em até 2h</span>
            </div>
            <Button onClick={reset} variant="outline" size="lg">Novo agendamento</Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="agendamento" className={['section', styles.booking].join(' ')} ref={sectionRef}>
      <div className="container">
        <div className={styles.wrapper}>

          {/* ── Info Panel ── */}
          <div className={styles.infoPanel} data-reveal="left">
            <p className="text-label">Marque já a sua visita</p>
            <h2 className="text-headline">Agende<br /><em>online</em></h2>
            <p className={styles.infoSub}>Em 3 passos simples a sua visita fica marcada.</p>

            <div className={styles.steps}>
              {[
                { n: '01', label: 'Os seus dados',  desc: 'Nome, telefone e serviço' },
                { n: '02', label: 'Data & hora',    desc: 'Escolha o melhor momento' },
                { n: '03', label: 'Confirmar',      desc: 'Envie via WhatsApp' },
              ].map((s, i) => (
                <div key={i} className={[styles.stepItem, step > i+1 ? styles.done : step === i+1 ? styles.current : ''].join(' ')}>
                  <span className={styles.stepNum}>
                    {step > i+1
                      ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                      : s.n}
                  </span>
                  <div><strong>{s.label}</strong><span>{s.desc}</span></div>
                </div>
              ))}
            </div>

            <div className={styles.infoContact}>
              <p>Prefere ligar?</p>
              <a href="tel:+258840000000">+258 84 000 0000</a>
            </div>

            {/* WhatsApp badge */}
            <div className={styles.waBadge}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
              </svg>
              <span>Confirmação via WhatsApp</span>
            </div>
          </div>

          {/* ── Form Panel ── */}
          <div className={styles.formPanel} data-reveal="right">
            <div className={styles.progress}>
              <div className={styles.progressBar} style={{ width: `${(step/totalSteps)*100}%` }} />
            </div>

            <div className={styles.formHeader}>
              <span className={styles.stepIndicator}>Passo {step} de {totalSteps}</span>
              <h3>
                {step === 1 && 'As suas informações'}
                {step === 2 && 'Data & horário'}
                {step === 3 && 'Confirmação'}
              </h3>
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <div className={styles.formContent}>
                <Field label="Nome completo *" name="name" placeholder="O seu nome" value={form.name} onChange={handleChange} error={errors.name} />
                <Field label="Telefone *" name="phone" type="tel" placeholder="+258 8X XXX XXXX" value={form.phone} onChange={handleChange} error={errors.phone} />
                <div className={styles.field}>
                  <label className={styles.label}>Serviço desejado *</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    className={[styles.input, errors.service ? styles.inputError : ''].join(' ')}>
                    <option value="">Selecione um serviço</option>
                    {services.map(s => <option key={s.id} value={s.slug}>{s.name} — {s.price}</option>)}
                  </select>
                  {errors.service && <span className={styles.error}>{errors.service}</span>}
                </div>
                <Field label="Observações (opcional)" name="notes" as="textarea" placeholder="Referências, preferências, alergias..." value={form.notes} onChange={handleChange} />
                <div className={styles.formActions}>
                  <Button onClick={handleNext} size="lg" style={{ width: '100%' }}>Continuar →</Button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className={styles.formContent}>
                <Field label="Data *" name="date" type="date" min={MIN_DATE} value={form.date} onChange={handleChange} error={errors.date} />
                {form.date && (
                  <div className={styles.field}>
                    <label className={styles.label}>Horário disponível *</label>
                    <div className={styles.slotsGrid}>
                      {slots.map(({ time, available }) => (
                        <button key={time} type="button" disabled={!available}
                          className={[styles.slot, !available ? styles.slotUnavailable : '', form.time === time ? styles.slotSelected : ''].join(' ')}
                          onClick={() => handleChange({ target: { name: 'time', value: time } })}>
                          {time}
                        </button>
                      ))}
                    </div>
                    {errors.time && <span className={styles.error}>{errors.time}</span>}
                  </div>
                )}
                {!form.date && <p className={styles.dateHint}>← Selecione uma data para ver os horários disponíveis</p>}
                <div className={styles.formActions}>
                  <Button variant="ghost" onClick={handleBack} size="md">← Voltar</Button>
                  <Button onClick={handleNext} size="md">Continuar →</Button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className={styles.formContent}>
                <div className={styles.summary}>
                  <h4>Resumo do agendamento</h4>
                  <div className={styles.summaryRows}>
                    <SummaryRow icon="👤" label="Nome"     value={form.name} />
                    <SummaryRow icon="📱" label="Telefone" value={form.phone} />
                    <SummaryRow icon="✂️" label="Serviço"  value={services.find(s => s.slug === form.service)?.name || form.service} />
                    <SummaryRow icon="📅" label="Data"     value={formatDate(form.date)} />
                    <SummaryRow icon="🕐" label="Horário"  value={form.time} />
                    {form.notes && <SummaryRow icon="📝" label="Notas" value={form.notes} />}
                  </div>
                </div>

                <div className={styles.waNote}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                  Ao confirmar, o WhatsApp será aberto com a sua mensagem pronta a enviar.
                </div>

                {submitError && <div className={styles.submitError}>⚠️ {submitError}</div>}

                <div className={styles.formActions}>
                  <Button variant="ghost" onClick={handleBack} size="md">← Editar</Button>
                  <Button onClick={handleSubmit} size="md" loading={loading}>Confirmar via WhatsApp</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type='text', as: Tag='input', placeholder, value, onChange, error, min }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>{label}</label>
      <Tag id={name} name={name} type={Tag!=='textarea'?type:undefined}
        placeholder={placeholder} value={value} onChange={onChange} min={min}
        rows={Tag==='textarea'?3:undefined}
        className={[styles.input, Tag==='textarea'?styles.textarea:'', error?styles.inputError:''].join(' ')} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}

function SummaryRow({ icon, label, value }) {
  return (
    <div className={styles.summaryRow}>
      <span className={styles.summaryIcon}>{icon}</span>
      <span className={styles.summaryLabel}>{label}</span>
      <span className={styles.summaryValue}>{value}</span>
    </div>
  )
}

function formatDate(d) {
  if (!d) return ''
  const [y,m,day] = d.split('-')
  const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
  return `${day} ${months[parseInt(m)-1]} ${y}`
}

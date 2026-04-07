// src/components/sections/About.jsx

import { team } from '@/data/team'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import styles from './About.module.css'

const VALUES = [
  { icon: '◈', title: 'Arte & Técnica', desc: 'Cada serviço combina habilidade técnica com visão artística.' },
  { icon: '◉', title: 'Cuidado Genuíno', desc: 'Cada cliente é única. O seu bem-estar é a nossa prioridade.' },
  { icon: '◇', title: 'Produtos Premium', desc: 'Utilizamos apenas marcas selecionadas de alta qualidade.' },
]

export default function About() {
  const sectionRef = useScrollAnimation()

  return (
    <section id="sobre" className={['section', styles.about].join(' ')} ref={sectionRef}>
      <div className="container">
        {/* Sobre Nós */}
        <div className={styles.storyGrid}>
          <div className={styles.storyText} data-reveal="left">
            <p className="text-label">A nossa história</p>
            <h2 className="text-headline">
              Nascemos da paixão<br /><em>pela beleza</em>
            </h2>
            <p>
              O Chaissu Beauty nasceu em Maputo com uma missão clara: criar um espaço onde cada mulher se sinta vista, cuidada e transformada. Um lugar onde a beleza não é um padrão externo, mas uma expressão autêntica de quem você é.
            </p>
            <p>
              Fundado por Chaissu Langa, o salão cresceu a partir de uma convicção — que cabelo, pele e unhas são extensões da nossa identidade, e merecem o mesmo cuidado e atenção que damos a tudo que amamos.
            </p>
            <div className={styles.values}>
              {VALUES.map((v, i) => (
                <div key={i} className={styles.value}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                  <div>
                    <strong>{v.title}</strong>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.storyVisual} data-reveal="right">
            <div className={styles.visualCard}>
              <div className={styles.visualGrad} />
              <div className={styles.visualOverlay}>
                <blockquote>
                  <p>"Beleza não é o que vês no espelho — é o que sentes quando sais daqui."</p>
                  <cite>— Chaissu Langa, Fundadora</cite>
                </blockquote>
              </div>
            </div>
            <div className={styles.floatingCard}>
              <div className={styles.floatingCardInner}>
                <span className={styles.year}>2019</span>
                <p>Fundado em Maputo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Equipa */}
        <div id="equipa" className={styles.team}>
          <div className={styles.teamHeader} data-reveal>
            <p className="text-label">As pessoas por detrás da magia</p>
            <h2 className="text-title">A nossa equipa</h2>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={member.id} className={styles.memberCard} data-reveal>
                <div className={styles.avatar}>
                  <span>{member.initials}</span>
                </div>
                <div className={styles.memberInfo}>
                  <h3>{member.name}</h3>
                  <span className={styles.role}>{member.role}</span>
                  <span className={styles.specialty}>{member.specialty}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

# Chaissu Beauty — Site Oficial

Site profissional para salão de beleza desenvolvido com **React + Vite**.

---

## 🚀 Stack

| Tecnologia | Uso |
|---|---|
| React 18 | UI Framework |
| Vite 5 | Build tool |
| CSS Modules | Styling escopado |
| React Router DOM | Navegação |
| Framer Motion | Animações (opcional) |
| date-fns | Manipulação de datas |
| react-hot-toast | Notificações |

---

## 📁 Estrutura do Projecto

```
chaissu-beauty/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx          # Botão reutilizável (4 variantes)
│   │   │   ├── Button.module.css
│   │   │   ├── ScrollTop.jsx       # Botão scroll to top
│   │   │   └── ScrollTop.module.css
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Navbar sticky + mobile menu
│   │   │   ├── Navbar.module.css
│   │   │   ├── Footer.jsx          # Footer completo
│   │   │   └── Footer.module.css
│   │   └── sections/
│   │       ├── Hero.jsx            # Hero section com animações
│   │       ├── Hero.module.css
│   │       ├── Services.jsx        # Serviços com filtro por categoria
│   │       ├── Services.module.css
│   │       ├── About.jsx           # Sobre nós + Equipa
│   │       ├── About.module.css
│   │       ├── Booking.jsx         # Agendamento online (3 passos)
│   │       ├── Booking.module.css
│   │       ├── Testimonials.jsx    # Slider de testemunhos
│   │       ├── Testimonials.module.css
│   │       ├── Contact.jsx         # Contacto + formulário
│   │       └── Contact.module.css
│   ├── data/
│   │   ├── services.js             # Lista de serviços
│   │   ├── testimonials.js         # Testemunhos
│   │   └── team.js                 # Equipa
│   ├── hooks/
│   │   ├── useScrollAnimation.js   # IntersectionObserver hook
│   │   └── useBooking.js           # Lógica de agendamento
│   ├── styles/
│   │   └── globals.css             # Design tokens + reset global
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚙️ Instalação

```bash
# Clonar / extrair o projecto
cd chaissu-beauty

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

---

## 🎨 Design Tokens

Todas as variáveis CSS estão em `src/styles/globals.css`:

```css
--clr-lilac:       #A987C8   /* Cor primária */
--clr-lilac-deep:  #7A5BA0   /* Lilás escuro */
--clr-lilac-pale:  #F2EBF8   /* Fundo lilás */
--clr-white:       #FFFFFF
--clr-text:        #1A1226   /* Texto principal */
--font-display:    'Cormorant Garamond'
--font-body:       'DM Sans'
--font-mono:       'DM Mono'
```

---

## 📱 Secções

| Secção | ID | Descrição |
|---|---|---|
| Hero | `#home` | Apresentação com CTAs e stats |
| Serviços | `#servicos` | Grid filtrável por categoria |
| Sobre | `#sobre` | História + Equipa |
| Agendamento | `#agendamento` | Formulário em 3 passos |
| Testemunhos | `#testemunhos` | Slider + rating banner |
| Contacto | `#contacto` | Info + formulário de contacto |

---

## 🔧 Personalização

### Alterar serviços
Editar `src/data/services.js`

### Alterar equipa
Editar `src/data/team.js`

### Alterar testemunhos
Editar `src/data/testimonials.js`

### Alterar cores
Editar variáveis em `src/styles/globals.css`

### Integrar backend (agendamento)
Em `src/hooks/useBooking.js`, substituir o `setTimeout` por uma chamada real:
```js
// Exemplo com fetch
const res = await fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

---

## 📦 Deploy

### Vercel (recomendado)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Fazer upload da pasta /dist
```

### Docker
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

---

## 📄 Licença

Projecto desenvolvido para uso exclusivo do **Chaissu Beauty**.

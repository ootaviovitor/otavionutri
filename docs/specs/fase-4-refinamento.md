# Spec — Fase 4: Refinamento Visual, Mídia Oficial e Analytics

**Projeto:** Landing Page Otávio Costa Garcia (`www.otavionutri.com.br`)  
**Referência PRD:** Seções 10, 11.5, 11.8, 15.1 a 15.6, 16 (Fase 4)  
**Requisitos cobertos:** `LP-03`, `LP-07`, `LP-18` (configuração), e preparação de mídia oficial

---

## 1. Objetivo da Fase

Aplicar os ativos oficiais assim que entregues (manual de marca, logotipo SVG, fotografias profissionais e capturas anonimizadas do portal), refinar microinterações discretas e instrumentar analytics respeitando consentimento de privacidade.

> **Dependências externas desta fase:** entrega do Manual de Identidade Visual (cores/tipografias oficiais e logo SVG/PNG), entrega das fotografias profissionais do Otávio, capturas anonimizadas do Portal do Paciente, definição do Instagram e nome/ferramenta definitiva da newsletter.

---

## 2. Panorama de Implementação por Spec

### Spec 4.1 — Identidade Visual Oficial e Logotipo (Seção 15.1)
- **Tokens:** Atualizar `app/tokens.css` substituindo a paleta escura preliminar pelos códigos hexadecimais exatos do manual de marca e ajustar fontes em `app/layout.tsx` caso o manual defina famílias específicas.
- **Logotipo:** Priorizar `<svg>` inline ou asset SVG otimizado no Header e Rodapé, mantendo `logo-otavio-costa-garcia.png` / `simbolo-nutri.png` como fallback e favicon (`app/icon.svg` / `apple-icon`).

### Spec 4.2 — Fotografias Profissionais e Capturas do Portal (Seções 15.2 e 15.3)
- **Fotografias (Hero e Sobre Otávio):**
  - Substituir placeholders por imagens otimizadas (`webp`/`avif`) servidas via `next/image` com `sizes` responsivos e `placeholder="blur"` (quando aplicável), mantendo iluminação escura controlada conforme direção de fotografia da Seção 10.6.
- **Capturas do Portal (Seção 05):**
  - Substituir os frames estruturais pelas capturas reais **devidamente anonimizadas** (sem nome, e-mail, peso real ou dados identificáveis de qualquer paciente) cobrindo: portal do paciente, planejamento alimentar, cronograma de ações, check-ins e feedbacks/ajustes.

### Spec 4.3 — Animações Discretas e Refinamento de Composição (Seção 10.5)
- **Composição:** Revisar ritmo de espaçamentos, alinhamento de grades e respiração entre seções em `375px`, `768px`, `1024px` e `1440px`.
- **Microinterações:**
  - Revelação progressiva discreta (opacidade + leve translação `<= 12px`) via `IntersectionObserver` leve em Client Component isolado, **100% desativada** quando `prefers-reduced-motion: reduce`.
  - Efeitos sutis apenas em foco/hover de botões e cards sem sobrecarga visual.

### Spec 4.4 — Instrumentação de Analytics e Consentimento (Seção 11.8)
- **Camada desacoplada (`lib/analytics/track.ts`):**
  - Eventos previstos na PRD:
    1. `page_view` (visualização de página)
    2. `cta_whatsapp_click` (com propriedade `location`: `hero` | `header` | `final_cta` | `footer`)
    3. `cta_pre_consultation_click` (abertura do modal de pré-consulta)
    4. `typebot_open` e `typebot_complete` (quando disponível no callback do embed)
    5. `newsletter_subscribe` (indicando canais selecionados sem enviar PII!)
    6. `outbound_social_click` (links relevantes/Instagram)
- **Banner / Preferência de Cookies (LGPD):**
  - Carregar scripts analíticos de terceiros (ex.: GA4/GTM ou Vercel Analytics, conforme escolha final) **somente após aceite** quando aplicável, garantindo conformidade com a Seção 11.8.

---

## 3. Critérios de Aceite da Fase 4

- [x] Paleta e tipografia oficiais (Manual v1.0: `Sora` + `Inter`, Bronze `#CC8F46`, Champagne `#E8C48F`, `#0E0E11`/`#16161B`/`#1E1E24`/`#2E2E38`/`#F2EDE6`/`#B8B2A7`) aplicadas sem regressões de contraste (`100/100` Accessibility).
- [x] Símbolo vetorial oficial em `.svg` (`public/images/simbolo-nutri.svg` + `BrandSymbol` inline + `app/icon.svg` + `app/apple-icon.tsx`) aplicado sem recoloração, mantendo `simbolo-nutri.png` e `logo-otavio-costa-garcia.png` como fallback.
- [ ] Fotografias profissionais e capturas anonimizadas do portal carregando com `next/image` sem CLS.
- [x] Instagram oficial (`https://www.instagram.com/otavviocosta`) configurado no rodapé e JSON-LD.
- [x] Animações discretas respeitam `prefers-reduced-motion: reduce`.
- [x] Camada de analytics GA4 (`G-S42ZDPR4QT`) + banner de consentimento LGPD com os eventos da Seção 11.8 configurados sem vazamento de PII.

# Spec — Fase 5: Validação, Compliance e Publicação

**Projeto:** Landing Page Otávio Costa Garcia (`www.otavionutri.com.br`)  
**Referência PRD:** Seções 11.4, 11.5, 11.6, 11.7, 12, 13, 16 (Fase 5)  
**Requisitos cobertos:** Todos os 16 Critérios de Aceitação (Seção 13) + `LP-01` a `LP-27`

---

## 1. Objetivo da Fase

Executar validação técnica, normativa (ética profissional + LGPD) e funcional completa antes do apontamento final de produção em `https://www.otavionutri.com.br`, garantindo que todos os critérios de aceitação da Seção 13 sejam comprovadamente atendidos.

---

## 2. Panorama de Implementação por Spec

### Spec 5.1 — SEO Técnico e Dados Estruturados (Seção 11.4)
- **Metadados (`app/layout.tsx`):**
  - `metadataBase: new URL("https://www.otavionutri.com.br")`, título estratégico com termos de referência (Nutricionista, Nutrição Esportiva, Acompanhamento Nutricional, Hipertrofia, Redução de Gordura, Recomposição Corporal, Nutricionista Online), sem afirmações de superioridade ou promessa garantida.
  - Open Graph completo (`og:title`, `og:description`, `og:image`, `locale: "pt_BR"`, `type: "website"`).
- **Arquivos de rastreamento:**
  - `app/sitemap.ts`: listando `/` e `/privacidade` (excluindo `/descadastro` ou marcando `noindex` em rotas utilitárias).
  - `app/robots.ts`: permitindo indexação da LP e bloqueando `/api/` e `/descadastro`.
- **JSON-LD (`schema.org`):**
  - Injetar schema `Person` / `ProfessionalService` seguro com nome, CRN-11 5161, área de atuação e URL oficial.

### Spec 5.2 — Acessibilidade, Responsividade e Core Web Vitals (Seções 10.7, 11.5, 11.6)
- **Testes responsivos em browser real:**
  - Validar `375×812` (mobile), `768×1024` (tablet), `1280×800` e `1440×900` (desktop): zero overflow horizontal, botões com área mínima tocável (`>= 44×44px`), modal do Typebot utilizável com teclado virtual no mobile.
- **Auditoria WCAG & Teclado:**
  - Navegação completa por `Tab` / `Shift+Tab` / `Enter` / `Space` / `Escape` (menu mobile, modal Typebot, accordion FAQ, formulário newsletter).
  - Verificar `alt` descritivo em todas as imagens, `label` explícito em todos os inputs e contraste suficiente sobre fundos escuros.
- **Performance (Lighthouse / Core Web Vitals):**
  - Meta: Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO >= 95; CLS próximo de `0`, LCP < `2.5s`, zero bundles pesados desnecessários.

### Spec 5.3 — Revisão Ética, LGPD e Testes Funcionais de Ponta a Ponta (Seções 12 e 13)
- **Auditoria Ética (CFN):**
  - Conferir palavra por palavra que não existem: preços públicos não autorizados, fotos de pacientes, antes e depois, depoimentos publicitários, promessas de resultado garantido em 90 dias ou promessa de resposta imediata no WhatsApp.
  - Confirmar indicação explícita de especialização em andamento para espectro autista (se exibida).
- **Auditoria LGPD & Segurança:**
  - Testar fluxo real `POST /api/newsletter/subscribe` → registro em `newsletter_subscribers` + `newsletter_consent_logs` → acesso ao link de `/descadastro?token=...` → confirmação de revogação no banco.
  - Confirmar via requisição direta ao endpoint REST do Supabase com chave `anon` que **nenhum dado** de `newsletter_subscribers` ou `newsletter_consent_logs` pode ser lido publicamente (RLS ativo).
  - Confirmar HTTPS ativo no domínio `www.otavionutri.com.br` e ausência de segredos expostos no bundle client.
- **Deploy & Smoke Test em Produção:**
  - Configurar variáveis de ambiente na Vercel, validar DNS (`www.otavionutri.com.br` + redirect apex) e testar todos os fluxos em produção.

---

## 3. Critérios de Aceite da Fase 5 (Checklist da Seção 13 da PRD)

> **Status parcial (pós-Manual de Marca v1.0 + símbolo `.svg` / pré-fotos e prints):** Itens funcionais, SEO, LGPD/RLS, ética CFN, cabeçalhos HTTP de segurança, contraste WCAG pós-marca (`Sora`/`Inter` + paleta oficial `#CC8F46`/`#0E0E11` + `BrandSymbol` SVG), Lighthouse (Desktop `100/100/100/100` `LCP 0.2s`; Mobile `97/100/100/100` `LCP 0.8s`, `CLS 0`) e responsividade (`375×812`, `768×1024`, `1024×768`, `1280×800`, `1440×900`) validados em `13/12/2026`; deploy em produção (`www.otavionutri.com.br`) concluído em `17/12/2026` (merge `b870b8f`) com smoke tests de páginas, headers, checkout, webhook Stripe, newsletter e pagamento live de validação estornado em `18/12/2026`. Permanecem abertos apenas os itens dependentes das fotos/prints da Fase 4 e a revalidação de Core Web Vitals/acessibilidade após essas mídias.

- [x] 1. Todas as 12 seções + rodapé implementados.
- [x] 2. Experiência consistente e sem quebras em desktop e mobile *(validado em `375×812`, `768×1024`, `1024×768`, `1280×800` e `1440×900`; revalidar após troca das mídias da Fase 4)*.
- [x] 3. Posicionamento do acompanhamento de 90 dias claro do Hero ao CTA final.
- [x] 4. Todos os CTAs de WhatsApp funcionando (`+55 99 98439-2185`).
- [x] 5. Mensagens iniciais pré-preenchidas do WhatsApp validadas.
- [x] 6. Typebot acessível em modal responsivo (com comportamento e limitação de `onEnd` em `iframe` documentados em `PreConsultationModal.tsx` e `README.md`).
- [x] 7. Newsletter persistida no Supabase e preparada para integração ESP futura.
- [x] 8. Formulários com validação client/server e feedback claro.
- [x] 9. Consentimentos granulares (e-mail e WhatsApp separados) implementados.
- [x] 10. Links de Política de Privacidade (`/privacidade`) e descadastro (`/descadastro`) disponíveis.
- [x] 11. Credenciais profissionais (Otávio Costa Garcia, CRN-11 5161, especializações) corretas.
- [ ] 12. Site otimizado para carregamento (Core Web Vitals) — *Lighthouse pós-SVG validado (Desktop `100/100/100/100` `LCP 0.2s`; Mobile `97/100/100/100` `LCP 0.8s`, `CLS 0`); go-live concluído em `17/12/2026`; revalidar após inclusão das fotos e capturas da Fase 4*.
- [x] 13. SEO técnico (`metadata`, Open Graph com `opengraph-image`, `sitemap.xml`, `robots.txt`, JSON-LD `Person` + `ProfessionalService`) implementado.
- [x] 14. Acessibilidade validada pós-Manual de Marca v1.0 (teclado, foco bronze, contraste `100/100`, `alt`, labels, `Escape`, `label-content-name-mismatch` zerado) — *revalidar `alt` e contraste sobre fotos após entrada das mídias da Fase 4*.
- [x] 15. Zero informações fictícias de pacientes, fotos proibidas ou promessas indevidas.
- [ ] 16. Pendências de materiais resolvidas ou substituídas por componentes preparados — *Manual de Marca v1.0 e símbolo `.svg` aplicados e textos provisórios removidos; deploy em produção concluído em `17/12/2026`; aguardando apenas fotografias profissionais e prints anonimizados do portal (Fase 4)*.

<!-- RSCT-GENERATED v=1.0.0 created=2026-07-03T20:28:15Z sha256-body=b306b03609f64ff86bd907224b694513e9b6e0f1313882e96e3fa2160edbf51f -->
# Architectural decisions — sitebluelt

## Firm premises (non-negotiable)

### #1 — <TODO: name>
<TODO: description + reason>
<!-- Optional metadata (any order, recognised by rsct-mcp):
     **Status**: active | superseded | deprecated
     **Tags**: comma, separated, tags
     Omit either line if not applicable. -->

---

## Durable architectural decisions (ADRs)

<!-- Append-only. New ADRs always at the end, with sequential numbering. -->
<!-- Never rewrite an existing ADR — record revision as a new ADR. -->

### ADR-001 — <TODO: name> (<YYYY-MM-DD>, ref: <PR/issue>)
**Status**: active
**Tags**: <TODO: comma, separated, tags — or omit this line>
**Context**: <TODO>
**Alternatives considered**: <TODO>
**Decision**: <TODO>
**Consequences**: <TODO>

### ADR-002 — Google Analytics 4 e Search Console prontos, mas desligados (2026-09-28, ref: feat/privacidade-whatsapp)
**Status**: active
**Tags**: analytics, seo, index.html
**Context**: O `index.html` guardava, em comentários, os trechos do GA4 e da verificação do Search Console
esperando os IDs reais. A revisão RSCT exige arquivo tocado sem comentários, então os trechos saíram do código
e ficam registrados aqui, sem alteração.
**Alternatives considered**: manter os trechos comentados no `index.html` (trava a REVIEW); apagar sem registro
(perde as instruções).
**Decision**: guardar aqui. Para ativar, colar no `<head>` do `index.html` trocando os marcadores pelos IDs reais.
**Consequences**: enquanto não forem colados, o site não tem GA4 nem verificação do Search Console.

Trechos originais (texto dos comentários removidos):

```text
============ VERIFICAÇÃO / ANALYTICS (COLE OS IDs REAIS) ============

Google Search Console: substitua o content e descomente
<meta name="google-site-verification" content="COLE_AQUI_O_CODIGO_DO_SEARCH_CONSOLE">

Google Analytics 4: substitua G-XXXXXXXXXX e descomente
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## Out of scope
<TODO: explicitly list what this project does not do>

---

## How to contribute new decisions
- Firm premise: append to "#N" section, sequential numbering
- ADR: append to end of "ADRs" section, ADR-NNN sequential numbering
- Chronological history lives in `git log`, not here — this doc is current state
- Optional `**Status**:` / `**Tags**:` lines on any entry are recognised by
  the `rsct_get_decisions` tool's `filter.status` / `filter.tag` arguments.
  Status values: `active`, `superseded`, `deprecated`. Tags are
  comma-separated free-form strings.

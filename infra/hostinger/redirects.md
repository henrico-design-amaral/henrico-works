# Redirects — henrico.works

Última atualização: 2026-06-12

> [!CAUTION]
> Não registrar credenciais de painel, tokens ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Redirecionamentos Ativos

### henricoamaral.com.br → henrico.works

| Campo | Valor |
|---|---|
| Origem | `henricoamaral.com.br` |
| Destino | `henrico.works` |
| Tipo | 301 (Permanente) |
| Função | Proteção de marca e domínio defensivo |

**Observação:** Este redirect deve cobrir tanto `www.henricoamaral.com.br` quanto o domínio raiz.

---

## Redirecionamentos Planejados

### www.henrico.works → henrico.works

| Campo | Valor |
|---|---|
| Origem | `www.henrico.works` |
| Destino | `henrico.works` |
| Tipo | 301 (Permanente) |
| Função | Canonicalização do domínio principal |

---

## Implementação

Os redirects são configurados via:
- **Hostinger hPanel → Redirects** para redirecionamentos de domínio
- **`.htaccess`** (se aplicável ao plano Hostinger) para redirects de URL interna
- **Cabeçalhos HTTP** configurados no servidor Hostinger

> [!NOTE]
> A configuração técnica de redirects (regras .htaccess, configurações do servidor) não deve ser documentada aqui com valores sensíveis. Use o painel Hostinger como fonte de verdade.

---

## Status

- [ ] Redirect `henricoamaral.com.br` → `henrico.works` configurado e verificado
- [ ] Redirect `www.henrico.works` → `henrico.works` configurado e verificado
- [ ] SSL/TLS ativo em ambos os domínios
- [ ] Verificação via ferramenta pública (ex: redirect checker)

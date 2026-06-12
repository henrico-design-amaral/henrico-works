# DNS — henrico.works

Última atualização: 2026-06-12

> [!CAUTION]
> Não registrar secrets, senhas, tokens de API, credenciais de acesso ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Domínios

| Domínio | Função |
|---|---|
| `henrico.works` | Domínio principal — site público |
| `henricoamaral.com.br` | Domínio defensivo — redireciona para henrico.works |

---

## Configuração Esperada

### henrico.works

- **Tipo de registro A:** aponta para o servidor Hostinger (IP registrado no painel Hostinger — não documentar aqui)
- **Registro MX:** configurado para o e-mail público `henrico@henrico.works`
- **Registro CNAME `www`:** redireciona para o domínio raiz

### henricoamaral.com.br

- **Redirect permanente (301):** de `henricoamaral.com.br` → `henrico.works`
- **Propósito:** proteção de marca, SEO, continuidade

---

## E-mail Público

- **Endereço:** `henrico@henrico.works`
- **Provedor:** Hostinger Email
- **Uso:** contato público, formulários, comunicações externas

---

## Observações

- A configuração detalhada de DNS (IPs, TTL, NS) é gerenciada no painel Hostinger.
- Não documentar IPs de servidor, credenciais de painel ou dados de zona DNS privados neste arquivo.
- Verificar propagação DNS com ferramentas públicas (ex: `nslookup`, `dig`, MXToolbox).

---

## Status

- [ ] DNS principal verificado e propagado
- [ ] Redirect de `henricoamaral.com.br` funcionando
- [ ] MX configurado e e-mail testado
- [ ] SSL/TLS ativo no domínio principal

# Email — henrico.works

Última atualização: 2026-06-12

> [!CAUTION]
> Não registrar senhas, tokens de acesso SMTP/IMAP, credenciais de webmail ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## E-mail Público

| Campo | Valor |
|---|---|
| Endereço | `henrico@henrico.works` |
| Provedor | Hostinger Email |
| Domínio | `henrico.works` |
| Uso | Contato público, formulários externos, comunicações da marca |

---

## Configuração

- O e-mail é configurado e gerenciado via painel Hostinger (hPanel → Email).
- Credenciais de acesso (senha, token) são **exclusivamente** gerenciadas no painel — nunca versionadas.
- Configuração de MX documentada em `infra/hostinger/dns.md`.

---

## Clientes de E-mail

O e-mail pode ser acessado via:
- Webmail Hostinger (hPanel)
- Clientes desktop/mobile via IMAP/SMTP (configurações disponíveis no painel Hostinger)

> [!NOTE]
> Não documentar configurações IMAP/SMTP com credenciais aqui. Usar o painel Hostinger para consultar os valores corretos.

---

## Uso Esperado

- Contato direto via a seção `/contact` do site
- Recebimento de propostas e oportunidades
- Comunicações de produtos (CondoLogPro, futuros)
- Não usar para newsletters em massa — avaliar ferramenta dedicada se necessário

---

## Status

- [ ] E-mail criado e testado no painel Hostinger
- [ ] MX configurado corretamente (verificar via dns.md)
- [ ] Acesso confirmado via webmail
- [ ] Endereço documentado na seção `/contact` do site

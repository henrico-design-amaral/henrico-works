# AGENTS.md — henrico.works

## HenricoOPS global inheritance

Este projeto herda obrigatoriamente o padrão global `henrico-design-amaral/henricoops:governance/ECOSYSTEM_DECISION_PROPAGATION_STANDARD.md`.

Toda decisão material do operador é `ecosystem-visible` e deve ser classificada pelo Orquestrador como `GLOBAL`, `DOMAIN`, `PROJECT`, `SURFACE` ou `TASK`.

- regras GLOBAL/DOMAIN aplicáveis são herdadas por este projeto;
- regras PROJECT/SURFACE permanecem específicas e não são copiadas cegamente para outros produtos;
- aprendizado portátil deve subir para HenricoOPS;
- nenhuma decisão durável pode existir apenas no chat/provider;
- regras locais podem especializar ou tornar mais estrita uma regra global, mas não enfraquecê-la silenciosamente.


## Como trabalhar neste projeto

1. Leia `PRODUCT.md`, `DESIGN.md`, `A11Y.md` e a spec ativa antes de alterar a UI pública.
2. Trate decisões humanas aprovadas e o contexto de marca/design como autoridade acima de referências externas.
3. Nunca invente métricas, depoimentos, maturidade de produto ou screenshots.
4. Prefira evidência real de projeto a UI ilustrativa.
5. Mantenha mudanças cirúrgicas e preserve `/squadboard` e endpoints operacionais, salvo quando a spec determinar o contrário.
6. Rode check/build e Visual QA responsivo antes de aceitar mudanças de frontend público.
7. Fluxo oficial: spec → plan → tasks → implement → converge.

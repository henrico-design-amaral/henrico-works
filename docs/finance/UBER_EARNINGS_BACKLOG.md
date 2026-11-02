# Backlog financeiro — histórico Uber

Atualizado em: 02/11/2026

## Fonte canônica

- Uber Driver — Histórico de ganhos e atividades
- URL: https://drivers.uber.com/earnings/activities
- Acesso: autenticado
- Uso: validar corridas, categoria, data/hora, ganhos e detalhes individuais para fechamento operacional e histórico.

## Evidência já validada

A aba autenticada foi lida em 02/11/2026.

Período visível e verificado:
- 26/10/2026 a 02/11/2026

Campos confirmados na página:
- evento/categoria da corrida;
- data e hora;
- ganho;
- link individual “View Details” por corrida;
- eventos não-corrida, como missões;
- carregamento incremental por “Carregar mais”.

Exemplos observados no período:
- Black;
- Comfort;
- corridas com R$ 0,00;
- missão de viagens.

## Estado

**PARCIAL — histórico completo ainda não validado.**

Motivo: no modo atual de Chat, o navegador conectado permite ler a aba autenticada, mas não permite controlar o calendário, mudar o intervalo de datas ou clicar em “Carregar mais”. Portanto, não existe evidência suficiente para afirmar que todas as corridas desde o início da operação foram analisadas.

## Critério para concluir

Marcar como **CONCLUÍDO / HISTÓRICO COMPLETO VALIDADO** somente quando:

1. percorrer todos os intervalos semanais desde a primeira semana disponível até a semana atual;
2. carregar todos os eventos de cada intervalo;
3. registrar por corrida, no mínimo: data/hora, categoria, valor e identificador/link;
4. reconciliar totais semanais e mensais com os fechamentos já registrados;
5. identificar cancelamentos, missões, ajustes e eventos R$ 0,00 sem contabilizá-los indevidamente como receita;
6. registrar o primeiro e o último evento encontrado e a quantidade total de corridas ingeridas;
7. documentar divergências entre o histórico Uber e os fechamentos manuais.

## Próxima execução

Executar a varredura completa em modo com controle do navegador autenticado, preservando esta URL como fonte canônica.

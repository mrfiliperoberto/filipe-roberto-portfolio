---
title: Foco Hotel API
category: dev
year: 2026
summary: API REST de hotéis, quartos e reservas com importação de dados via XML.
cover: ../../assets/images/projects/foco-hotel-api/cover.svg
coverAlt: Capa do projeto Foco Hotel API, com o nome em letras grandes e a stack PHP, Laravel, MySQL e Docker.
tags: [PHP, Laravel, MySQL, Docker, PHPUnit, GitHub Actions]
accent: '#0EA5E9'
links:
  repo: https://github.com/mrfiliperoberto/foco-hotel-desafio-api
order: 3
featured: true
draft: true
---

## O problema

Desafio técnico para vaga de Desenvolvedor PHP/Laravel — gerenciar quartos, consultar disponibilidade e criar reservas a partir de dados importados.

## A solução

API com CRUD de quartos (bloqueando exclusão de quartos com reservas), busca de quartos disponíveis por período, criação de reservas com validação de datas e valores, e importação de hotéis, quartos, hóspedes, diárias e pagamentos via XML.

## Decisões técnicas

- Laravel 13 + Eloquent.
- MySQL 8 via Docker Compose.
- Importação idempotente (reimportar não duplica registros), agendada de hora em hora, com log de inconsistências.
- Especificação OpenAPI 3.0.
- 31 testes (216 asserções) com PHPUnit.
- Laravel Pint e CI no GitHub Actions.

## Desafios

<!-- TODO: Filipe escreve esta seção. -->

## O que aprendi

<!-- TODO: Filipe escreve esta seção. -->

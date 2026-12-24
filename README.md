# Escalada

Protótipo de fantasy game da Copa do Mundo Feminina 2027. Monte um time, simule as sete rodadas e siga até a final.

```bash
npm install
npm run dev     # desenvolvimento
npm test        # regras, dados e simulação
npm run lint
npm run build   # gera dist/, que roda em qualquer hospedagem estática
```

## Publicação

Cada envio para a `main` roda lint e testes, gera o site e publica na branch `gh-pages`, que o GitHub Pages serve. Não edite a `gh-pages` à mão: ela é recriada a cada publicação.

A página pede para não aparecer em buscadores (`noindex`), mas é pública para quem tiver o link.

## O que é real e o que é demonstração

| Parte | Situação |
| --- | --- |
| Grupos, 64 jogos, chave, datas, horários e estádios | Reais, coletados na Wikipédia em 24/12/2026. Horários ainda podem mudar |
| Critérios de desempate | Os do regulamento de 2027 (confronto direto primeiro). Cartões contam de forma simplificada |
| Jogadoras | Convocações recentes de 29 seleções. As listas finais da Copa ainda não existem |
| Três vagas da repescagem | Sem jogadoras até março de 2027 |
| Overall e atributos | EA SPORTS FC 27 para 384 jogadoras. As outras têm estimativa nossa (jogos, gols e ranking da FIFA), identificada na carta |
| Histórias | Fatos da Wikipédia (CC BY-SA), com link em cada carta. Destaques escritos à mão para as mais conhecidas |
| Preços | Calculados só a partir do overall |
| Força das seleções | 70% a média do melhor onze, 30% o ranking da FIFA de dezembro de 2026 |
| Resultados, pontos, rivais e porcentagens de capitã | Simulados. Cada Copa tem uma semente própria |
| Liga | Sem servidor. O progresso fica só no navegador |

## Estrutura

- `src/regras.js`: fichas, formações, limites, validação e pontuação (funções puras)
- `src/copa.js`: classificação dos grupos e mata-mata a partir de uma semente (função pura)
- `src/simulacao.js`: resultados simulados. É o ponto de troca pelo provedor de dados ou painel manual
- `src/historia.js`: monta o texto da carta com os fatos de cada jogadora
- `src/liga.js`: rivais e quadros da transmissão
- `src/data/copa.json`: seleções, jogos, chave, jogadoras e créditos; `historias.json` só é baixado ao abrir uma carta
- `src/telas/`: uma tela por arquivo; `#telao` traz os quadros 16:9 para a transmissão

## Regra que merece atenção

O time fecha no primeiro jogo da rodada. A rodada 2 começa em 29/06 às 13h, antes do último jogo da rodada 1 (Irlanda x Suécia, 16h do mesmo dia). A versão com servidor precisa aceitar a escalação da rodada 2 com a rodada 1 ainda em andamento.

## Direitos

As fotos vêm do Wikimedia Commons, com autoria e licença em `#creditos`. Isso não cobre o direito de imagem das atletas nem marcas da FIFA e das federações: antes de uso público ou comercial, é preciso confirmar essas autorizações por escrito. O nome Escalada ainda não passou por busca de marca no INPI. As notas pertencem à EA: servem para o protótipo, mas um produto comercial precisa de licença ou de notas próprias (basta trocar `ovr` nos dados).

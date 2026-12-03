# Treino de Matemática — Olimpíada Mirim

App de treino com 7 provas (93 questões ilustradas) no formato da 2ª fase da Olimpíada Mirim
(OBMEP, Nível 1 — 2º e 3º anos do fundamental).

- Arquivo único, sem dependências externas e sem chamadas de rede.
- Ao errar, mostra uma dica sobre aquele erro específico e permite nova tentativa.
- Progresso salvo no navegador (`localStorage`, chave `treino-mirim-v2`; a v1 é migrada para a Prova 1 e mantida como backup). Refazer uma prova nunca tira estrelas: vale o melhor resultado de cada questão.
- Ícone e modo tela cheia embutidos: no iPad, "Adicionar à Tela de Início" já vira app.

## Publicar

Basta servir `index.html` como site estático. No GitHub Pages:
Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`.

## Recorder Hero (`recorder-hero/`)

Jogo para treinar flauta doce, no estilo Guitar Hero: as notas chegam numa pauta, a flauta na tela mostra o dedilhado e o microfone confere a nota tocada.

- Três modos: tocar livre (afinador), escalas e músicas (Ode à Alegria).
- Sem etapa de build: `index.html` carrega `css/style.css` e os scripts em `js/` (estado, textos PT/EN, notas e fases, desenhos, áudio, jogo).
- Para adicionar uma música, inclua uma entrada em `LV.songs` em `js/music.js`.
- O microfone exige https (GitHub Pages serve). Progresso salvo em `localStorage`, chave `recorderHero.v1`.

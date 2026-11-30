# Ajuste pontual da Torre da Lua

A execução 46312344746 aprovou quatro dos cinco testes de navegador, mas falhou na chegada à Torre da Lua. A plataforma mantém o degrau de uma unidade, com área de aterrissagem ampliada, inimigo afastado da linha de chegada e teste de regressão com três trajetórias. A automação repete saltos interrompidos usando apenas controles normais; continua exigindo a altura correta, todos os fragmentos e a vitória. Não houve alteração do motor de física, dos personagens nem dos poderes. Publicação e homologação seguem condicionadas aos resultados.

# Correções de estabilidade para publicação

A última execução (46256729972) coletou 24 de 32 fragmentos em 70,482 segundos de relógio simulado e falhou na travessia do Jardim da Lua. As pontes adicionais foram alargadas, com sobreposição nas extremidades, inimigos afastados do eixo da trilha e retorno antecipado quando não há piso abaixo. O teste agora exige aterrissagem na altura correta e mantém a vitória com todos os fragmentos como condição. A interface compacta o progresso dos 32 fragmentos e evita corte dos rótulos do mapa. A meta de duração humana e fidelidade artística não está homologada.

# Revisão consolidada PR-02

Revisão baseada nas capturas reais do workflow 46223924255: fase anterior concluída automaticamente em 27,532 segundos; teste falhou porque a chegada foi registrada antes da tolerância de posição. Corrigido o critério para aceitar vitória real, sem remover a exigência de todos os fragmentos e tela de vitória. Novo percurso acrescenta 25 plataformas e 25 fragmentos obrigatórios, áreas de floresta, desfiladeiro, jardins e escaladas, novas patrulhas e pontos de retorno. Menu com apresentação do personagem escolhido e retratos em resolução dobrada, mapa com projeção dos rótulos nas ilhas, olhos e cabelo refinados, novos elementos de cenário. Modelos ainda procedurais; sem fotos pessoais no repositório. Meta de 5–10 minutos em partida humana permanece a validar. Nenhum mundo novo é apresentado como jogável. Testes e homologação visual pendentes.

# Zoe GO! | Revisão da PR-02

O Vale da Vovó passa a ter 12 superfícies adicionais, três pontes, quatro fragmentos extras (sete no total), pontos de retorno, jardins, cachoeiras decorativas animadas, caminhos opcionais e novos inimigos. A câmera fica mais próxima. O menu mostra retratos renderizados dos próprios modelos 3D e um mapa 3D com sete destinos; apenas o Vale é jogável. Modelos procedurais seguem a caracterização básica, mas não são modelos esculpidos/rigados profissionalmente nem equivalentes às referências cinematográficas. A duração de 5–10 minutos depende de medição de uma partida real e não é garantida. Não há cooperativo nem outros mundos jogáveis ainda.

## Histórico

Aventura familiar em 3D baseada no Pocket Peak (MIT). Os créditos e instruções originais estão preservados abaixo.

## Escopo e direção artística

- PR-01: identidade inicial, português brasileiro, interface e paleta 3D. O primeiro percurso existente passa a se chamar **Vale da Vovó**. A geometria e a física permanecem as originais nesta etapa.
- Direção artística: cartoon 3D, azul e rosa para Zoe, cores vivas. Não publicar fotografias privadas. Quatro personagens futuros: Zoe (franja e rabo de cavalo), Papai (barba, óculos), Mamis (cabelos escuros), Juju (cacheados). PR-02 inclui uma primeira versão dos quatro modelos procedurais articulados, com seleção antes da partida, cores e acessórios distintos. Não são modelos cinematográficos ou retratos fiéis; refinamento artístico e validação visual permanecem pendentes.
- Mascote: **Z**, axolote rosa, companheiro 3D com bolhas mágicas, seleção de alvo próximo e recarga de dois segundos. Tecla Z, botão B no Xbox e botão Z por toque. O modo cooperativo ainda não foi implementado.

## Mundos planejados (não são fases implementadas)

1. Vale da Vovó — exploração, jardim, cachoeiras, segredos e plataformas.
2. Cavernas de Cristal — labirintos e precisão.
3. Fortaleza do Sol — obstáculos e guardiões.
4. Mar de Z — natação e resgate de peixinhos.
5. Ilha do Ritmo — música e dança.
6. Arena das Estrelas — ginástica: escalar cordas, atravessar pontes suspensas e traves de equilíbrio, saltar obstáculos, argolas e aterrissagens de precisão. Dificuldade crescente e pontos de retorno; teclado, Xbox e toque.
7. Palácio das Nuvens — desafios avançados e final.

Meta futura: múltiplas fases por mundo, 5–10 minutos por fase principal, quatro personagens selecionáveis e cooperativo local para dois. Recursos futuros só devem ser considerados entregues após implementação e teste.

## Documentação original

# Pocket Peak ✦

**One tiny island. One big little adventure.**

An original, browser-playable 3D platformer inspired by the joy of classic Mario collectathons. Meet Pip, explore a floating pocket-sized world, find three star fragments, and climb to the summit to claim the star. A complete run takes a few minutes; collecting all 15 coins is an extra challenge.

**[Play Pocket Peak](https://mattias800.github.io/pocket-peak/)**

![Pocket Peak's tiny floating island](docs/pocket-peak.png)

## Play

No account, download, or installation needed. Use a recent browser with WebGL 2 enabled. Desktop, phone, tablet, and standard gamepads are supported. Sound starts after pressing Play; the music button or **M** toggles it.

| Action               | Keyboard                                        | Gamepad                |
| -------------------- | ----------------------------------------------- | ---------------------- |
| Move                 | WASD / arrow keys                               | Left stick             |
| Jump / double jump   | Space; hold for height, release and press again | A / bottom face button |
| Run                  | Shift                                           | X / left face button   |
| Orbit camera         | Q / E, or drag the scene                        | Right stick            |
| Zoom                 | Mouse wheel                                     | —                      |
| Return to checkpoint | R                                               | —                      |
| Pause                | Escape / pause button                           | Start / Menu           |
| Sound                | M / music button                                | —                      |

On touchscreens, use the joystick and jump button. Push the joystick to the edge to run. Stomp the little grumblings, bounce off the spotted spring mushroom, and try hitting the question block from underneath. Falls preserve your collectibles. The upper fragment activates a checkpoint. After winning, you can keep exploring or start again; your best completion time is saved on your device when storage is available.

## Develop

Requires **Node.js 22.12+** (Node 24 is used in CI) and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production build:

```sh
npm run build
npm run preview
```

`dist/` is a static site. Relative asset paths allow it to work on GitHub Pages, a subdirectory, or any static web host.

## Project structure

The game uses **TypeScript**, **Three.js**, **Vite**, and a deliberately small kinematic controller. There is no backend, asset pipeline, or large game engine to learn.

| File             | Responsibility                                                             |
| ---------------- | -------------------------------------------------------------------------- |
| `src/level.ts`   | Platform geometry, spawn, collectibles, enemies, and moving-platform paths |
| `src/physics.ts` | Fixed-step movement, collision, variable jumps, double jumps, coyote time  |
| `src/visuals.ts` | Procedural models, materials, lighting, scenery, character animation       |
| `src/game.ts`    | Game state, camera, interactions, progression, particles, main loop        |
| `src/input.ts`   | Keyboard, mouse, touch, and gamepad input                                  |
| `src/audio.ts`   | Original synthesized effects and a small pentatonic music loop             |
| `src/ui.ts`      | Menus, HUD, notifications, and completion records                          |

The physics controller runs at **120 Hz**, independent of rendering. The player's position is the bottom-center of its collision body, and platform `y` coordinates describe their top surfaces. Rendering and input stay outside the physics module, so movement can be tested without a browser. To expand the world, start with the level data and its matching visuals. Trees, flowers, signs, and scenery are decorative; the authored platforms define collision.

## Tests

```sh
npm test                          # Movement, collisions, and staircase reachability
npx playwright install chromium  # First time only
npm run test:e2e                  # Real browser, desktop + touch, full completion route
```

Browser tests drive normal controls and use a read-only snapshot for assertions. They cover actual WebGL rendering, jumping, pause/resume, rescue, touch input, collecting every fragment, winning, and restarting. QA screenshots are written to the ignored `test-results/` directory.

The GitHub Actions workflow runs tests and builds, then publishes `dist/` to GitHub Pages on pushes to `main`. Enable **Settings → Pages → Source → GitHub Actions** if setting this up in a fork.

## Credits and license

Game code, models, world, music, and effects are original and released under the [MIT license](LICENSE). No Nintendo assets, characters, music, or branding are included. Three.js and the other dependencies retain their respective licenses. Fonts are DM Sans and Outfit, distributed under the SIL Open Font License; see `public/fonts/`.

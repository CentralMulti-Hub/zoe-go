import { COIN_TOTAL, FRAGMENT_TOTAL } from './level';
const element = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
export function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
export class UI {
  private toastTimer = 0;
  private lastCoins = -1;
  private lastFragments = -1;
  private lastHealth = -1;
  private lastSecond = -1;
  start(): void {
    document.body.classList.add('starting', 'playing');
    for (const id of ['intro', 'intro-footer', 'world-label','hero-showcase']) element(id).hidden = true;
    element('hud').hidden = false;
    element('pause').hidden = false;
    element('pause-screen').hidden = true;
    element('win-screen').hidden = true;
    this.lastCoins = this.lastFragments = this.lastHealth = this.lastSecond = -1;
    element('coin-total').textContent=`/ ${COIN_TOTAL}`;
    element('fragment-icons').replaceChildren(...Array.from({length:FRAGMENT_TOTAL},()=>{const s=document.createElement('span');s.textContent='✦';s.setAttribute('aria-hidden','true');return s;}));
  }
  update(coins: number, fragments: ReadonlySet<number>, health: number, elapsed: number): void {
    if (coins !== this.lastCoins) {
      element('coins').textContent = String(coins);
      this.lastCoins = coins;
    }
    if (fragments.size !== this.lastFragments) {
      element('fragment-icons').setAttribute('aria-label',`${fragments.size} de ${FRAGMENT_TOTAL} fragmentos`);
      [...element('fragment-icons').children].forEach((node, i) =>
        node.classList.toggle('found', fragments.has(i)),
      );
      element('objective').textContent =
        fragments.size === FRAGMENT_TOTAL ? 'Conquiste a estrela do vale!' : `Encontre os ${FRAGMENT_TOTAL} fragmentos (${fragments.size}/${FRAGMENT_TOTAL})`;
      element('mission-hint').textContent =
        fragments.size === FRAGMENT_TOTAL
          ? 'A estrela espera por você no topo.'
          : fragments.size<7?'Explore as primeiras ilhas.':'Continue pela floresta, desfiladeiro e jardins das estrelas.';
      this.lastFragments = fragments.size;
    }
    if (health !== this.lastHealth) {
      element('hearts').textContent = '♥ '.repeat(health) + '♡ '.repeat(3 - health);
      element('hearts').setAttribute('aria-label', `${health} corações`);
      this.lastHealth = health;
    }
    if (Math.floor(elapsed) !== this.lastSecond) {
      element('timer').textContent = formatTime(elapsed);
      this.lastSecond = Math.floor(elapsed);
    }
  }
  toast(message: string): void {
    window.clearTimeout(this.toastTimer);
    const toast = element('toast');
    toast.textContent = message;
    toast.classList.add('visible');
    this.toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 4000);
  }
  pause(paused: boolean): void {
    element('pause-screen').hidden = !paused;
    if (paused) element<HTMLButtonElement>('resume').focus();
  }
  sound(muted: boolean): void {
    element('sound').classList.toggle('sound-on', !muted);
    element('sound').setAttribute('aria-label', muted ? 'Ativar som' : 'Desativar som');
  }
  win(coins: number, elapsed: number): void {
    element('win-coins').textContent = `${coins} / ${COIN_TOTAL}`;
    element('win-time').textContent = formatTime(elapsed);
    let best: number | null = null;
    try {
      const stored = Number(localStorage.getItem('zoe-go-vale-v3-best'));
      best = stored > 0 ? stored : null;
      if (!best || elapsed < best) {
        localStorage.setItem('zoe-go-vale-v3-best', String(elapsed));
        element('best-time').textContent = 'Novo recorde! Excelente aventura!';
      } else element('best-time').textContent = `Seu recorde · ${formatTime(best)}`;
    } catch {
      element('best-time').textContent = '';
    }
    element('win-screen').hidden = false;
    element<HTMLButtonElement>('play-again').focus();
  }
  closeWin(): void {
    element('win-screen').hidden = true;
  }
  error(message?: string): void {
    element('error-screen').hidden = false;
    if (message) element('error-message').textContent = message;
  }
}
export function onClick(id: string, handler: () => void): void {
  element(id).addEventListener('click', handler);
}

<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { levelHashes, sudoBlob } from '../data/puzzle';
import { sha256, decrypt, getSolved, markSolved } from '../scripts/crypto';

const props = defineProps<{ lang: 'es' | 'en' }>();
type Kind = 'plain' | 'ok' | 'warn' | 'denied' | 'error' | 'input';
interface Line { kind: Kind; text: string }

const es = props.lang === 'es';
const mode = ref<'linux' | 'windows'>('linux');
const input = ref('');
const lines = ref<Line[]>([
  { kind: 'plain', text: es ? 'Portafolio v2.0 — escribe "help" para ver los comandos.' : 'Portfolio v2.0 — type "help" to see the commands.' },
]);
const screen = ref<HTMLElement | null>(null);
const askingPassword = ref(false);

const prompt = () => (mode.value === 'linux' ? 'juanjo@portafolio:~$' : 'C:\\Users\\juanjo>');
const prefix: Record<Kind, string> = { plain: '', input: '', ok: '[ok] ', warn: '[warn] ', denied: '[denied] ', error: '[error] ' };
const out = (kind: Kind, text: string) => lines.value.push({ kind, text });

async function submit(flag: string) {
  const level = levelHashes.indexOf(await sha256(flag)) + 1;
  if (!level) return out('error', es ? 'Bandera incorrecta.' : 'Wrong flag.');
  markSolved(level);
  out('ok', es ? `¡Nivel ${level} resuelto!` : `Level ${level} solved!`);
  if (level === 3) out('warn', es ? 'Algo se movió en la lista de niveles…' : 'Something moved in the level list…');
}

async function checkPassword(pwd: string) {
  askingPassword.value = false;
  out('plain', es ? 'verificando…' : 'checking…');
  const text = await decrypt(pwd, sudoBlob);
  if (!text) return out('denied', es ? 'Lo siento, inténtalo de nuevo.' : 'Sorry, try again.');
  out('ok', JSON.parse(text)[props.lang]);
}

const hints: Record<number, { es: string; en: string }> = {
  1: { es: 'Nivel 1: no todo lo que hay en una página se ve. Mira el código fuente de Inicio (Ctrl+U).',
       en: 'Level 1: not everything on a page is visible. Look at the source code of Home (Ctrl+U).' },
  2: { es: 'Nivel 2: el número que encontraste es un desplazamiento. ¿Qué archivo leen los robots?',
       en: 'Level 2: the number you found is a shift. Which file do robots read?' },
  3: { es: 'Nivel 3: ya tienes la clave de sudo. Úsala aquí: sudo cat .secreto',
       en: 'Level 3: you already have the sudo password. Use it here: sudo cat .secreto' },
  4: { es: 'Nivel 4 (secreto): ¿qué deja un desarrollador apurado junto a su código?',
       en: 'Level 4 (secret): what does a developer in a hurry leave next to their code?' },
  5: { es: 'Nivel 5: los humanos también tienen su archivo. Escucha con los dos oídos… y mira con los ojos.',
       en: 'Level 5: humans have their own file too. Listen with both ears… and look with your eyes.' },
};

function hint() {
  const solved = getSolved();
  const next = [1, 2, 3, 4, 5].find((n) => !solved.includes(n));
  if (!next) return out('ok', es ? 'Ya lo resolviste todo. Respeto.' : 'You solved everything. Respect.');
  out('warn', hints[next][props.lang]);
}

function run(raw: string) {
  if (askingPassword.value) { out('input', '********'); checkPassword(raw); return; }
  const cmd = raw.trim().toLowerCase();
  out('input', `${prompt()} ${raw}`);
  if (!cmd) return;
  if (cmd.startsWith('submit ')) { submit(raw.trim().slice(7).trim()); return; }

  switch (cmd) {
    case 'help':
      out('plain', 'help · whoami · ls · clear/cls · theme · mode linux|windows · hint · submit <flag>'); break;
    case 'hint':
      hint(); break;
    case 'sudo cat .secreto':
      askingPassword.value = true;
      out('plain', es ? '[sudo] contraseña para juanjo:' : '[sudo] password for juanjo:'); break;
    case 'whoami':
      out('plain', es ? 'Juan José Rivero — dev full stack en formación.' : 'Juan José Rivero — full stack dev in training.'); break;
    case 'ls': case 'dir':
      out('plain', 'proyectos/  bitacora/  objetivos.txt  .secreto'); break;
    case 'cat .secreto': case 'type .secreto':
      out('denied', es ? 'Permiso denegado. Las pistas están en el Puzzle.' : 'Permission denied. The clues are in the Puzzle.'); break;
    case 'clear': case 'cls':
      lines.value = []; break;
    case 'theme':
      window.dispatchEvent(new Event('toggle-theme'));
      out('ok', es ? 'Tema cambiado.' : 'Theme switched.'); break;
    case 'mode windows': mode.value = 'windows'; out('ok', 'Windows mode'); break;
    case 'mode linux': mode.value = 'linux'; out('ok', 'Linux mode'); break;
    case 'sudo rm -rf /':
      out('warn', es ? 'Buen intento. Este portafolio tiene copia de seguridad (y sentido común).' : 'Nice try. This portfolio has backups (and common sense).'); break;
    case 'del c:\\windows\\system32':
      out('error', es ? 'System32 se niega a irse. Lleva aquí desde 1993.' : 'System32 refuses to leave. It has been here since 1993.'); break;
    case 'hack nasa':
      out('denied', es ? 'No. Hacking ético = con permiso escrito del dueño del sistema.' : 'No. Ethical hacking = with written permission from the system owner.'); break;
    case 'coffee':
      out('warn', "418 I'm a teapot"); break;
    default:
      out('error', es ? `comando no encontrado: ${cmd}` : `command not found: ${cmd}`);
  }
}

async function onEnter() {
  run(input.value);
  input.value = '';
  await nextTick();
  screen.value?.scrollTo({ top: screen.value.scrollHeight });
}
</script>

<template>
  <div class="term" @click="($refs.field as HTMLInputElement)?.focus()">
    <div class="term__bar mono"><span /><span /><span />{{ mode === 'linux' ? 'bash' : 'cmd.exe' }}</div>
    <div ref="screen" class="term__screen">
      <p v-for="(l, i) in lines" :key="i" :class="`k-${l.kind}`">{{ prefix[l.kind] }}{{ l.text }}</p>
      <form @submit.prevent="onEnter">
        <label>
          <span class="k-prompt">{{ askingPassword ? '🔑' : prompt() }}</span>
          <input ref="field" v-model="input" :type="askingPassword ? 'password' : 'text'" autocomplete="off" spellcheck="false" aria-label="terminal" />
        </label>
      </form>
    </div>
  </div>
</template>

<style scoped>
.term {  --term-success: #4ade80; --term-warning: #facc15; --term-denied: #ff8a00; --term-error: #ff3b3b;
  background: #0f0f0f; border: 1px solid var(--border-strong); border-radius: var(--radius); overflow: hidden; font-family: var(--font-mono); font-size: 14px; }
.term__bar { display: flex; gap: 8px; align-items: center; padding: 10px 14px; background: var(--bg-elevated); color: var(--text-muted); }
.term__bar span { width: 10px; height: 10px; border-radius: 50%; background: var(--border-strong); }
.term__screen { height: 380px; overflow-y: auto; padding: 16px; color: #ededed; }
.term__screen p { margin: 0 0 4px; white-space: pre-wrap; }
form label { display: flex; gap: 8px; }
input { flex: 1; background: none; border: 0; outline: none; color: inherit; font: inherit; }
.k-prompt, .k-input { color: #a3a3a3; }
.k-ok { color: var(--term-success); }
.k-warn { color: var(--term-warning); }
.k-denied { color: var(--term-denied); }
.k-error { color: var(--term-error); }
</style>

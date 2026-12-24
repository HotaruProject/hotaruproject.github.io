import { useState } from 'react';
import { Download } from 'lucide-react';

const policies = [
  ['parallel', 'Параллельно', 'Parallel', 'Независимые команды могут работать одновременно.', 'Independent commands can run together.'],
  ['per_chat', 'По чатам', 'By chat', 'В одном чате задачи идут по порядку. Другие чаты не ждут.', 'Calls in a chat run in order. Other chats keep moving.'],
  ['per_module', 'По модулям', 'By module', 'Один модуль выполняет задачи последовательно во всех чатах.', 'Each module runs its calls in order across all chats.'],
  ['per_command', 'По командам', 'By command', 'Отдельная очередь для каждой команды модуля.', 'Separate queues for each command in a module.'],
  ['per_chat_module', 'Чат и модуль', 'Chat and module', 'У каждого модуля своя очередь в каждом чате.', 'Each module has its own queue in each chat.'],
  ['serial', 'По очереди', 'Serial', 'Все задачи этого исполнителя ждут в одной очереди.', 'All calls to this executor share one queue.'],
];

export function KernelLab({ lang }) {
  const ru = lang === 'ru';
  const [name, setName] = useState('orbit');
  const [order, setOrder] = useState('per_chat');
  const valid = /^[a-z][a-z0-9_]{0,47}$/.test(name) && !['photo','xray','router'].includes(name);
  const source = JSON.stringify({ id: name, version: '1.0.0', kernel_api: 1, order }, null, 2);
  const label = ru ? 'Порядок выполнения' : 'Execution order';
  return (
    <section className="kernel-lab" aria-label={ru ? 'Конструктор ядра' : 'Kernel builder'}>
      <div className="kernel-lab__controls">
        <label htmlFor="kernel-id">{ru ? 'Имя ядра' : 'Kernel ID'}</label>
        <div className="kernel-lab__input">
          <input id="kernel-id" value={name} maxLength={48} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-invalid={!valid} aria-describedby={valid ? undefined : 'kernel-error'} onChange={e => setName(e.target.value)} />
          <span>.hkernel</span>
        </div>
        {!valid && <p id="kernel-error" role="alert">{ru ? 'Начни с a–z. Далее допустимы a–z, 0–9 и _. Имена photo, xray и router заняты.' : 'Start with a–z. Use a–z, 0–9 or _. The IDs photo, xray and router are reserved.'}</p>}
        <fieldset>
          <legend>{label}</legend>
          <div className="kernel-lab__choices">
            {policies.map(policy => <button type="button" aria-pressed={order === policy[0]} onClick={() => setOrder(policy[0])} key={policy[0]}>{policy[ru ? 1 : 2]}</button>)}
          </div>
        </fieldset>
        <p aria-live="polite">{policies.find(item => item[0] === order)[ru ? 3 : 4]}</p>
      </div>
      <div className="kernel-lab__output">
        <pre><code>{source}</code></pre>
        <a aria-disabled={!valid} download={valid ? name + '.hkernel' : undefined} href={valid ? 'data:application/octet-stream;charset=utf-8,' + encodeURIComponent(source + '\n') : undefined}>
          <Download size={16} aria-hidden="true" />{ru ? 'Скачать ядро' : 'Download kernel'}
        </a>
      </div>
    </section>
  );
}

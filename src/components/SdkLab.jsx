import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useCopy } from '../lib/useCopy.jsx';

export function SdkLab({ lang }) {
  const ru = lang === 'ru';
  const [name, setName] = useState('orbit');
  const [mode, setMode] = useState('online');
  const [copied, copy] = useCopy();
  const valid = /^[a-z][a-z0-9_]{0,47}$/.test(name) && !['hotaru','hotaru_sdk','relay','goygram','sitecustomize','usercustomize'].includes(name);
  const path = valid ? name : 'orbit';
  const commands = [
    'hotaru-sdk new ' + path,
    'cd ' + path,
    'hotaru-sdk check',
    'hotaru-sdk build' + (mode === 'offline' ? ' --offline' : ' --frozen'),
    'hotaru-sdk inspect dist/' + path + '.hmod',
  ].join('\n');
  return (
    <section className="kernel-lab" aria-label={ru ? 'Создание проекта' : 'New project'}>
      <div className="kernel-lab__controls">
        <label htmlFor="sdk-id">{ru ? 'Имя проекта' : 'Project ID'}</label>
        <div className="kernel-lab__input">
          <input id="sdk-id" value={name} maxLength={48} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-invalid={!valid} onChange={e => setName(e.target.value)} />
          <span>.hmod</span>
        </div>
        <fieldset>
          <legend>{ru ? 'Установка библиотек' : 'Install libraries'}</legend>
          <div className="kernel-lab__choices">
            <button aria-pressed={mode === 'online'} onClick={() => setMode('online')}>{ru ? 'Из индекса' : 'From index'}</button>
            <button aria-pressed={mode === 'offline'} onClick={() => setMode('offline')}>{ru ? 'Из пакета' : 'Bundled'}</button>
          </div>
        </fieldset>
        <p aria-live="polite">{!valid ? (ru ? 'Выбери свободное имя. Начни с буквы a–z, затем допустимы цифры и _.' : 'Choose an available name starting with a–z. Digits and _ can follow.') : mode === 'offline' ? (ru ? 'Сборщику нужен интернет. Собирай под ту же версию Python и платформу, что у получателя.' : 'Building requires internet. Match the target Python version and platform.') : (ru ? 'Сборка проверит hotaru.lock. Библиотеки загрузятся при установке модуля.' : 'The build checks hotaru.lock. Libraries download at install time.')}</p>
      </div>
      <div className="kernel-lab__output">
        <pre><code>{valid ? commands : ''}</code></pre>
        <button className="sdk-copy" disabled={!valid} onClick={() => copy(commands)}>
          {copied === 'copied' ? <Check size={16}/> : <Copy size={16}/>}
          {copied === 'copied' ? (ru ? 'Скопировано' : 'Copied') : copied === 'failed' ? (ru ? 'Скопируй вручную' : 'Copy manually') : (ru ? 'Скопировать команды' : 'Copy commands')}
        </button>
      </div>
    </section>
  );
}

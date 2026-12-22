import { useState } from 'preact/hooks';
import { post } from '../lib/post';

export default function Newsletter() {
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'preview'>('idle');
  const [wrong, setWrong] = useState('');
  const send = async (e: SubmitEvent) => {
    e.preventDefault(); setWrong(''); setState('busy');
    const answer = await post('/api/newsletter', new FormData(e.currentTarget as HTMLFormElement));
    if (answer.ok) return setState(answer.mode === 'preview' ? 'preview' : 'sent');
    setState('idle'); setWrong(answer.errors?.email ?? answer.message ?? 'That didn’t send. Try again.');
  };
  if (state === 'sent') return <p class="lead" role="status" style={{ marginTop: 28 }}>Thank you. The next letter will come to you.</p>;
  if (state === 'preview') return <p class="note" role="status" style={{ marginTop: 28 }}>This is a preview of the site, so your address wasn’t saved. The form works once the house’s mail account is connected.</p>;
  return (
    <form class="foot__form" onSubmit={send} noValidate>
      <div class="field">
        <label for="letter-email">Your email</label>
        <input id="letter-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-invalid={wrong ? 'true' : undefined} aria-describedby={wrong ? 'letter-wrong' : undefined} />
        {wrong && <span class="wrong" id="letter-wrong" role="alert">{wrong}</span>}
      </div>
      <input class="trap" type="text" name="website" tabIndex={-1} autocomplete="off" aria-hidden="true" />
      <button class="btn" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : 'Send me the letters'}</button>
    </form>
  );
}

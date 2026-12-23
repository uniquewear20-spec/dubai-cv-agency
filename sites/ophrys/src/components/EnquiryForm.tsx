import { useEffect, useRef, useState } from 'preact/hooks';
import { countries } from '../data/countries';
import { checkEnquiry, readEnquiry } from '../lib/order';
import { concept } from '../lib/concept';
import { post } from '../lib/post';
import { Field } from './ui';
import { to } from '../lib/paths';

type Props = { kind: 'bespoke' | 'contact'; gowns: { slug: string; name: string }[] };
const topics = ['A question about a gown', 'A fitting', 'An order I’ve placed', 'Press', 'Something else'];

export default function EnquiryForm({ kind, gowns }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'preview'>('idle');
  const [notice, setNotice] = useState('');
  const [gown, setGown] = useState('');
  useEffect(() => { const g = new URLSearchParams(location.search).get('gown'); if (g && gowns.some((x) => x.slug === g)) setGown(g); }, []);
  const send = async (e: SubmitEvent) => {
    e.preventDefault(); setNotice('');
    const raw = { topic: 'Bespoke enquiry', ...Object.fromEntries(new FormData(form.current!)), gown: gowns.find((g) => g.slug === gown)?.name ?? '' };
    const found = checkEnquiry(readEnquiry(raw)); setWrong(found);
    if (Object.keys(found).length) { requestAnimationFrame(() => form.current!.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return; }
    setState('busy');
    const answer = await post('/api/enquiry', raw);
    if (answer.ok) return setState(answer.mode === 'preview' ? 'preview' : 'sent');
    setState('idle'); setWrong(answer.errors ?? {}); setNotice(answer.message ?? 'Your message didn’t go through. Try again.');
  };
  if (state === 'sent') return <div class="sent" role="status"><p class="d2">{concept ? 'Thank you. It’s with Zenith Dubai.' : 'Thank you. It’s with us.'}</p><p class="lead">{concept ? 'Ophrys is a concept house, so your message went to the studio that designed and built this website. They’ll answer by email, about a website like this one.' : 'We read every letter ourselves, and we’ll answer by email.'}</p></div>;
  if (state === 'preview') return <div class="sent" role="status"><p class="d2">Your form works.</p><p class="lead">This is a preview, so the message wasn’t sent anywhere. It will reach the house once its email is connected.</p></div>;
  const f = (name: string) => ({ name, error: wrong[name] });
  return (
    <form class="form" ref={form} onSubmit={send} noValidate onInput={(e) => { const n = (e.target as HTMLInputElement).name; if (wrong[n]) setWrong(({ [n]: _, ...rest }) => rest); }}>
      {notice && <p class="note note--bad" role="alert">{notice}</p>}
      {kind === 'contact' && <Field label="What is it about?" {...f('topic')} as="select">{topics.map((t) => <option key={t}>{t}</option>)}</Field>}
      <div class="two"><Field label="Your name" {...f('name')} autocomplete="name" /><Field label="Email" {...f('email')} type="email" autocomplete="email" inputmode="email" /></div>
      <div class="two"><Field label="Phone or WhatsApp, if you like" {...f('phone')} type="tel" autocomplete="tel" inputmode="tel" /><Field label="Country" {...f('country')} as="select" autocomplete="country-name"><option value="">Choose, if you like</option>{countries.map((c) => <option key={c}>{c}</option>)}</Field></div>
      <Field label={kind === 'bespoke' ? 'Start from a gown you’ve seen here' : 'Which gown?'} name="gown" as="select" value={gown} onChange={(e: Event) => setGown((e.target as HTMLSelectElement).value)}>
        <option value="">{kind === 'bespoke' ? 'No, something new' : 'None in particular'}</option>{gowns.map((g) => <option key={g.slug} value={g.slug}>{g.name}</option>)}
      </Field>
      {kind === 'bespoke' && <div class="two">
        <Field label="The occasion" {...f('occasion')} as="select"><option value="">Choose, if you know</option>{['Wedding', 'Engagement', 'Gala', 'Red carpet', 'Reception', 'Evening', 'Something else'].map((o) => <option key={o}>{o}</option>)}</Field>
        <Field label="When you’ll wear it" {...f('date')} type="date" /></div>}
      {kind === 'bespoke' && <Field label="Budget, if you have one in mind" {...f('budget')} help="It helps us suggest a cloth and an amount of handwork that suit you." />}
      <Field label={kind === 'bespoke' ? 'Tell us about the thing you love' : 'Your message'} {...f('message')} as="textarea" help={kind === 'bespoke' ? 'A flower, a coast, a bird from your childhood. You can send photographs once we’ve answered.' : undefined} />
      <input class="trap" type="text" name="website" tabIndex={-1} autocomplete="off" aria-hidden="true" />
      <button class="btn btn--full" disabled={state === 'busy'}>{state === 'busy' ? 'Sending' : kind === 'bespoke' ? 'Send your idea' : 'Send your message'}</button>
      <p class="small soft">{concept ? 'Ophrys is a concept house. Your message goes to Zenith Dubai, who designed and built this website, and is used only to answer you.' : 'We use what you write here to answer you, and for nothing else.'} <a class="link" href={to('/services#privacy')}>Privacy</a></p>
    </form>
  );
}

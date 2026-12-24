// components/site/dialogCss.ts — the look of the form windows (the website brief).
export const ENQUIRY_CSS = `
.eq{position:fixed;inset:0;z-index:90;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:5vh 16px}
.eq-backdrop{position:fixed;inset:0;background:rgba(6,5,4,.78);backdrop-filter:blur(10px)}
.eq-panel{position:relative;width:100%;max-width:480px;background:var(--z-surface);color:var(--z-fg);border:1px solid var(--z-rule);border-radius:20px;padding:24px;box-shadow:0 40px 100px -30px rgba(0,0,0,.8)}
.eq-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:18px}
.eq-form{display:grid;gap:8px}
.eq-form label{font-size:14px;font-weight:500;color:var(--z-fg);margin-top:8px}
.eq-form input[type=email],.eq-form input[type=text],.eq-form input[type=tel],.eq-form input[type=url],.eq-form select,.eq-form textarea{width:100%;min-height:46px;padding:10px 14px;border-radius:12px;border:1px solid var(--z-rule-strong);background:var(--z-bg);color:var(--z-fg);font:inherit;font-size:15px}
.eq-form textarea{resize:vertical;min-height:120px;line-height:1.55}
.eq-form input[type=file]{font-size:14px;color:var(--z-fg-2)}
.eq-form input:focus,.eq-form select:focus,.eq-form textarea:focus{outline:2px solid var(--z-focus);outline-offset:1px}
.eq-form .z-btn{margin-top:14px}
.eq-err{display:flex;gap:10px;padding:12px 14px;border-radius:12px;border:1px solid color-mix(in srgb,var(--z-error) 45%,transparent);color:var(--z-error);font-size:14px;line-height:1.5}
.eq-err svg{flex:none;margin-top:2px}
.eq-done{display:grid;justify-items:center;gap:10px;text-align:center;padding:20px 0 6px;color:var(--z-fg)}
.eq-done svg{color:var(--z-gold-text)}
.zs input[type="file"]{display:block;width:100%;padding:10px;border:1px dashed var(--z-rule-strong);border-radius:12px;color:var(--z-fg-2);font:inherit;font-size:14px;cursor:pointer}
.zs input[type="file"]::file-selector-button{margin-inline-end:12px;padding:9px 16px;border:1px solid var(--z-gold);border-radius:999px;background:var(--z-gold-wash);color:var(--z-gold-text);font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.zs input[type="file"]:hover::file-selector-button{background:var(--z-gold);color:var(--z-on-gold)}
`;

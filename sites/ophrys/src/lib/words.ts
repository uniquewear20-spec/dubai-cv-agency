const small = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** 27 becomes "twenty-seven", so the site's sentences stay right as gowns are added. Above ninety-nine it stays a figure. */
export const numberWord = (n: number) => (n < 20 ? small[n] : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? `-${small[n % 10]}` : '') : String(n));
export const NumberWord = (n: number) => { const w = numberWord(n); return w[0].toUpperCase() + w.slice(1); };

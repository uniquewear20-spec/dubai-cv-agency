/** Two-letter codes; the names come from the browser's own list, so they are always spelled correctly. */
const codes = 'AE SA QA KW BH OM MA EG JO LB TN DZ TR FR GB IE ES PT IT DE AT CH BE NL LU DK SE NO FI IS PL CZ SK HU RO BG GR CY MT HR SI EE LV LT MC US CA MX BR AR CL CO AU NZ JP KR CN HK SG MY TH ID PH VN IN PK LK ZA KE NG GH SN CI'.split(' ');
const names = new Intl.DisplayNames(['en'], { type: 'region' });
export const countries = codes.map((code) => names.of(code)!).sort((a, b) => a.localeCompare(b));

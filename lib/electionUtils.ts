import faqs from './data/faqs.json';
import elections from './data/elections.json';

export function getLocalAnswer(query: string): string | null {
  const lowerQuery = query.toLowerCase();
  
  for (const faq of faqs) {
    // If any keyword is found in the query, return the local answer
    if (faq.keywords.some(kw => lowerQuery.includes(kw))) {
      return faq.answer;
    }
  }
  return null; // No local match, use AI
}

export function getLokSabhaData() {
  return elections.lokSabha2024;
}

export function getRajyaSabhaData() {
  return elections.rajyaSabha;
}

export function getStatesData() {
  return elections.states;
}

export function getStateById(id: string) {
  return elections.states.find(s => s.id === id);
}

export function getPartyColor(partyId: string) {
  const colors: Record<string, string> = {
    bjp: '#FF9933',
    inc: '#19AAED',
    aap: '#0066A4',
    tmc: '#20C646',
    sp: '#FF2222',
    ssubt: '#FF6600',
    ss: '#E15B28',
    ncpsp: '#00B2B2',
    tdp: '#FCEB14',
    jdu: '#003366',
    ljp: '#0000FF',
    dmk: '#FF0000',
    bjd: '#006400',
    ysrcp: '#1565C0',
    nda: '#FF9933',
    india: '#19AAED',
    others: '#888888',
  };
  return colors[partyId.toLowerCase()] || '#888888';
}

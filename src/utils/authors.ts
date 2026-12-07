/**
 * Reconhecimento do próprio autor dentro de uma lista de coautores.
 *
 * Por que existe: numa lista de dez nomes em mono, o autor procura o dele antes
 * de qualquer outra informação — é o único lugar do site em que um segundo tom
 * carrega informação em vez de decoração.
 */
export const SELF_NAMES = ['Scaglioni, F. G.', 'Scaglioni, F.', 'Scaglioni, Fabrício'];

export function isSelf(name: string): boolean {
  return SELF_NAMES.includes(name.trim());
}

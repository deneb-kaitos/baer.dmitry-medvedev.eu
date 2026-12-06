import terms from '../../../.scripts/hrefs/terms.json';

/**
 * @param {string} term
 * @param {string} namespace
 * @returns {string | null}
 */
export function resolveTerm(term, namespace) {
  if (!Object.hasOwn(terms, term)) return null;

  const namespaces = terms[term];
  if (!Array.isArray(namespaces) || !namespaces.includes(namespace)) {
    return null;
  }

  return `/kb/${namespace}/${term}`;
}

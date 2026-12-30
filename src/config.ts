// The site's one switch. While `launched` is false the pages say "Скоро за
// Android и iPhone"; when true, the store buttons take its place, and the
// build fails unless both store links are filled in.

export const site = {
  url: 'https://tuka.app',
  launched: false,
  stores: {
    googlePlay: '',
    appStore: '',
  },
};

/** The store links, or null while the app isn't out. */
export function storeLinks(): { googlePlay: string; appStore: string } | null {
  if (!site.launched) return null;
  const { googlePlay, appStore } = site.stores;
  if (!googlePlay || !appStore) {
    throw new Error('src/config.ts: launched is true, but a store link is missing.');
  }
  return { googlePlay, appStore };
}

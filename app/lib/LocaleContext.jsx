'use client';

import { createContext, useContext } from 'react';
import { t as translate } from './i18n';
import { getCountry, defaultCountryId } from './countries';

const LocaleContext = createContext({
  lang: 'fr',
  country: getCountry(defaultCountryId),
  t: (key) => translate('fr', key),
});

export function LocaleProvider({ lang, countryId, children }) {
  const country = getCountry(countryId);
  const value = {
    lang,
    country,
    t: (key) => translate(lang, key),
  };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
'use client';

import { useState } from 'react';
import { templates, categories } from '../lib/templates';
import { useLocale } from '../lib/LocaleContext';
import CVPreview from './CVPreview';
import styles from './TemplateSelector.module.css';

export default function TemplateSelector({
  data,
  accentColor,
  selectedId,
  onSelect,
  recommendedIds = [],
}) {
  const { t, country } = useLocale();
  const [filter, setFilter] = useState('all');

  // Sort: country-recommended first, then pro, then rest
  const sortedTemplates = [...templates].sort((a, b) => {
    const aRec = recommendedIds.includes(a.id) ? 2 : a.recommended ? 1 : 0;
    const bRec = recommendedIds.includes(b.id) ? 2 : b.recommended ? 1 : 0;
    return bRec - aRec;
  });

  const filtered =
    filter === 'all'
      ? sortedTemplates
      : sortedTemplates.filter((tpl) => tpl.category === filter);

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerRow}>
        <h2 className={styles.title}>
          {t('chooseTemplate')}
          <span className={styles.countryTag}>
            {country.flag} {country.name}
          </span>
        </h2>
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`${styles.filterBtn} ${filter === cat.id ? styles.filterBtnActive : ''}`}
            >
              {t(cat.id)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((tpl) => {
          const isCountryRec = recommendedIds.includes(tpl.id);
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelect(tpl.id)}
              className={`${styles.card} ${selectedId === tpl.id ? styles.cardActive : ''}`}
              aria-label={`Select template ${tpl.name}`}
            >
              {isCountryRec && (
                <div className={styles.countryBadge}>
                  {country.flag} {t('recommended')}
                </div>
              )}
              {!isCountryRec && tpl.recommended && (
                <div className={styles.recommendedBadge}>★ {t('recommended')}</div>
              )}
              <div className={styles.thumbFrame}>
                <div className={styles.thumbScale}>
                  <CVPreview data={data} accentColor={accentColor} templateId={tpl.id} />
                </div>
              </div>
              <div className={styles.cardFooter}>
                <div className={styles.cardName}>{tpl.name}</div>
                <div className={styles.cardDesc}>{tpl.description}</div>
              </div>
              {selectedId === tpl.id && <div className={styles.checkBadge}>✓</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
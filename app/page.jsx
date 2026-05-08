'use client';

import { useState, useRef, useMemo } from 'react';
import Editor from './components/Editor';
import CVPreview from './components/CVPreview';
import TemplateSelector from './components/TemplateSelector';
import { LocaleProvider } from './lib/LocaleContext';
import { t as translate } from './lib/i18n';
import { countries, defaultCountryId, getCountry } from './lib/countries';
import { exportPDF } from './lib/exportPdf';
import { exportDocx } from './lib/exportDocx';
import { importCvFromFile } from './lib/importCv';
import { defaultData } from './lib/defaultData';
import { defaultTemplateId } from './lib/templates';
import styles from './page.module.css';

export default function Home() {
  const [data, setData] = useState(defaultData);
  const [accentColor, setAccentColor] = useState('#e8c170');
  const [templateId, setTemplateId] = useState(defaultTemplateId);
  const [countryId, setCountryId] = useState(defaultCountryId);
  const [lang, setLang] = useState('fr');
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const previewRef = useRef(null);
  const importInputRef = useRef(null);

  const country = useMemo(() => getCountry(countryId), [countryId]);
  const tt = (key) => translate(lang, key);

  // When country changes, auto-set language if different
  const handleCountryChange = (newId) => {
    setCountryId(newId);
    const c = getCountry(newId);
    if (c.defaultLang) setLang(c.defaultLang);
  };

  const handlePdfExport = async () => {
    setIsExporting(true);
    try {
      await exportPDF({
        data,
        accentColor,
        lang,
        country,
        filename: `CV_${data.firstName}_${data.lastName}_${templateId}`,
      });
    } catch (e) {
      alert('Error: ' + e.message);
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportClick = () => {
    importInputRef.current?.click();
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting same file later
    if (!file) return;
    setIsImporting(true);
    try {
      const parsed = await importCvFromFile(file);
      // Merge: keep existing photo (parser can't extract images reliably) and any
      // user-set country-specific personal info.
      setData((prev) => ({
        ...parsed,
        photo: prev.photo || parsed.photo,
      }));
      alert(tt('importSuccess'));
    } catch (err) {
      alert(tt('importError') + err.message);
    } finally {
      setIsImporting(false);
    }
  };

  const handleDocxExport = async () => {
    setIsExporting(true);
    try {
      await exportDocx(data, accentColor, templateId, lang);
    } catch (e) {
      alert('Error: ' + e.message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <LocaleProvider lang={lang} countryId={countryId}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <h1 className={styles.title}>CV Builder</h1>
            <div className={styles.actions}>
              {/* Country selector */}
              <div className={styles.selectWrap}>
                <label htmlFor="country">{tt('chooseCountry')}</label>
                <select
                  id="country"
                  value={countryId}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className={styles.select}
                >
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language selector */}
              <div className={styles.selectWrap}>
                <label htmlFor="lang">{tt('chooseLanguage')}</label>
                <select
                  id="lang"
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className={styles.select}
                >
                  <option value="fr">🇫🇷 Français</option>
                  <option value="en">🇬🇧 English</option>
                </select>
              </div>

              <button
                onClick={() => setShowTemplates((v) => !v)}
                className={`${styles.btn} ${styles.btnGhost}`}
              >
                {showTemplates ? tt('hideTemplates') : tt('templates')}
              </button>

              <div className={styles.colorPickerWrap}>
                <label htmlFor="color">{tt('color')}</label>
                <input
                  id="color"
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className={styles.colorPicker}
                />
              </div>

              <input
                ref={importInputRef}
                type="file"
                accept="application/pdf,.pdf,.txt"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
              <button
                onClick={handleImportClick}
                disabled={isImporting}
                className={`${styles.btn} ${styles.btnGhost}`}
              >
                {isImporting ? tt('importing') : tt('importCv')}
              </button>

              <button
                onClick={handlePdfExport}
                disabled={isExporting}
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {isExporting ? '...' : tt('downloadPdf')}
              </button>
              <button
                onClick={handleDocxExport}
                disabled={isExporting}
                className={`${styles.btn} ${styles.btnSecondary}`}
              >
                {tt('downloadWord')}
              </button>
            </div>
          </div>
        </header>

        {showTemplates && (
          <div className={styles.templatesBar}>
            <div className={styles.templatesInner}>
              <TemplateSelector
                data={data}
                accentColor={accentColor}
                selectedId={templateId}
                onSelect={(id) => setTemplateId(id)}
                recommendedIds={country.conventions.recommendedTemplates}
              />
            </div>
          </div>
        )}

        <main className={styles.main}>
          <aside className={styles.editor}>
            <Editor data={data} setData={setData} />
          </aside>
          <section className={styles.preview}>
            <div className={styles.previewScale}>
              <CVPreview
                ref={previewRef}
                data={data}
                accentColor={accentColor}
                templateId={templateId}
              />
            </div>
          </section>
        </main>
      </div>
    </LocaleProvider>
  );
}
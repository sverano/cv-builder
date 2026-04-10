'use client';

import { useLocale } from '../lib/LocaleContext';
import styles from './Editor.module.css';

export default function Editor({ data, setData }) {
  const { t, country } = useLocale();
  const c = country.conventions;
  const update = (field, value) => setData({ ...data, [field]: value });

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update('photo', reader.result);
    reader.readAsDataURL(file);
  };

  // --- Experience handlers ---
  const addExperience = () => {
    setData({
      ...data,
      experiences: [
        ...data.experiences,
        { id: Date.now(), title: '', company: '', period: '', bullets: [''], result: '' },
      ],
    });
  };
  const updateExp = (id, field, value) => {
    setData({
      ...data,
      experiences: data.experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };
  const removeExp = (id) => {
    setData({ ...data, experiences: data.experiences.filter((e) => e.id !== id) });
  };
  const updateBullet = (expId, idx, value) => {
    setData({
      ...data,
      experiences: data.experiences.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.map((b, i) => (i === idx ? value : b)) } : e
      ),
    });
  };
  const addBullet = (expId) => {
    setData({
      ...data,
      experiences: data.experiences.map((e) =>
        e.id === expId ? { ...e, bullets: [...e.bullets, ''] } : e
      ),
    });
  };
  const removeBullet = (expId, idx) => {
    setData({
      ...data,
      experiences: data.experiences.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) } : e
      ),
    });
  };

  // --- Education handlers ---
  const addEdu = () => {
    setData({
      ...data,
      educations: [...data.educations, { id: Date.now(), degree: '', school: '', description: '' }],
    });
  };
  const updateEdu = (id, field, value) => {
    setData({
      ...data,
      educations: data.educations.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };
  const removeEdu = (id) => {
    setData({ ...data, educations: data.educations.filter((e) => e.id !== id) });
  };

  // --- Generic list handlers ---
  const updateList = (field, idx, value) => {
    const list = [...data[field]];
    list[idx] = value;
    setData({ ...data, [field]: list });
  };
  const addListItem = (field) => setData({ ...data, [field]: [...data[field], ''] });
  const removeListItem = (field, idx) =>
    setData({ ...data, [field]: data[field].filter((_, i) => i !== idx) });

  // --- Languages ---
  const addLang = () =>
    setData({ ...data, languages: [...data.languages, { name: '', level: '' }] });
  const updateLang = (idx, field, value) => {
    const list = [...data.languages];
    list[idx] = { ...list[idx], [field]: value };
    setData({ ...data, languages: list });
  };
  const removeLang = (idx) =>
    setData({ ...data, languages: data.languages.filter((_, i) => i !== idx) });

  return (
    <div className={styles.editor}>
      {/* Country-specific advice */}
      {country.conventions.advice && (
        <div className={styles.adviceBox}>
          <strong>{country.flag} {country.name}</strong>
          <div className={styles.adviceText}>{country.conventions.advice}</div>
        </div>
      )}

      {/* ----- IDENTITY ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('identity')}</h2>
        <div className={styles.row2}>
          <label>
            <span>{t('firstName')}</span>
            <input value={data.firstName} onChange={(e) => update('firstName', e.target.value)} />
          </label>
          <label>
            <span>{t('lastName')}</span>
            <input value={data.lastName} onChange={(e) => update('lastName', e.target.value)} />
          </label>
        </div>
        <label>
          <span>{t('jobTitle')}</span>
          <input value={data.title} onChange={(e) => update('title', e.target.value)} />
        </label>
        {c.showPhoto && (
          <label>
            <span>{t('photo')}</span>
            <input type="file" accept="image/*" onChange={handlePhoto} />
          </label>
        )}
      </section>

      {/* ----- CONTACT ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('contact')}</h2>
        <label>
          <span>{t('phone')}</span>
          <input value={data.phone} onChange={(e) => update('phone', e.target.value)} />
        </label>
        <label>
          <span>{t('email')}</span>
          <input value={data.email} onChange={(e) => update('email', e.target.value)} />
        </label>
        <label>
          <span>{t('location')}</span>
          <input value={data.location} onChange={(e) => update('location', e.target.value)} />
        </label>
        <label>
          <span>{t('website')}</span>
          <input value={data.website} onChange={(e) => update('website', e.target.value)} />
        </label>
      </section>

      {/* ----- PERSONAL INFO (conditional by country) ----- */}
      {(c.showBirthDate || c.showNationality || c.showMaritalStatus || c.showDrivingLicense) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('personalInfo')}</h2>
          {c.showBirthDate && (
            <label>
              <span>{t('birthDate')}</span>
              <input value={data.birthDate || ''} onChange={(e) => update('birthDate', e.target.value)} />
            </label>
          )}
          {c.showNationality && (
            <label>
              <span>{t('nationality')}</span>
              <input value={data.nationality || ''} onChange={(e) => update('nationality', e.target.value)} />
            </label>
          )}
          {c.showMaritalStatus && (
            <label>
              <span>{t('maritalStatus')}</span>
              <input value={data.maritalStatus || ''} onChange={(e) => update('maritalStatus', e.target.value)} />
            </label>
          )}
          {c.showDrivingLicense && (
            <label>
              <span>{t('drivingLicense')}</span>
              <input value={data.drivingLicense || ''} onChange={(e) => update('drivingLicense', e.target.value)} />
            </label>
          )}
        </section>
      )}

      {/* ----- DESCRIPTION ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('description')}</h2>
        <textarea
          rows={5}
          value={data.description}
          onChange={(e) => update('description', e.target.value)}
        />
      </section>

      {/* ----- EXPERIENCES ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('experiences')}</h2>
        {data.experiences.map((exp) => (
          <div key={exp.id} className={styles.card}>
            <input placeholder={t('position')} value={exp.title} onChange={(e) => updateExp(exp.id, 'title', e.target.value)} />
            <input placeholder={t('company')} value={exp.company} onChange={(e) => updateExp(exp.id, 'company', e.target.value)} />
            <input placeholder={t('period')} value={exp.period} onChange={(e) => updateExp(exp.id, 'period', e.target.value)} />
            <div className={styles.bullets}>
              {exp.bullets.map((b, i) => (
                <div key={i} className={styles.bulletRow}>
                  <input placeholder={t('mission')} value={b} onChange={(e) => updateBullet(exp.id, i, e.target.value)} />
                  <button onClick={() => removeBullet(exp.id, i)} className={styles.miniBtn}>×</button>
                </div>
              ))}
              <button onClick={() => addBullet(exp.id)} className={styles.addBtn}>{t('addMission')}</button>
            </div>
            <input placeholder={t('result')} value={exp.result} onChange={(e) => updateExp(exp.id, 'result', e.target.value)} />
            <button onClick={() => removeExp(exp.id)} className={styles.removeBtn}>{t('removeExperience')}</button>
          </div>
        ))}
        <button onClick={addExperience} className={styles.addBtn}>{t('addExperience')}</button>
      </section>

      {/* ----- FORMATIONS ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('educations')}</h2>
        {data.educations.map((edu) => (
          <div key={edu.id} className={styles.card}>
            <input placeholder={t('degree')} value={edu.degree} onChange={(e) => updateEdu(edu.id, 'degree', e.target.value)} />
            <input placeholder={t('school')} value={edu.school} onChange={(e) => updateEdu(edu.id, 'school', e.target.value)} />
            <textarea
              rows={3}
              placeholder={t('educationDescription')}
              value={edu.description || ''}
              onChange={(e) => updateEdu(edu.id, 'description', e.target.value)}
            />
            <button onClick={() => removeEdu(edu.id)} className={styles.removeBtn}>{t('remove')}</button>
          </div>
        ))}
        <button onClick={addEdu} className={styles.addBtn}>{t('addEducation')}</button>
      </section>

      <ListSection title={t('softSkills')} items={data.softSkills} field="softSkills" updateList={updateList} addListItem={addListItem} removeListItem={removeListItem} addLabel={t('add')} styles={styles} />
      <ListSection title={t('tools')} items={data.tools} field="tools" updateList={updateList} addListItem={addListItem} removeListItem={removeListItem} addLabel={t('add')} styles={styles} />
      <ListSection title={t('certifications')} items={data.certifications} field="certifications" updateList={updateList} addListItem={addListItem} removeListItem={removeListItem} addLabel={t('add')} styles={styles} />

      {/* ----- LANGUAGES ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('languages')}</h2>
        {data.languages.map((lang, i) => (
          <div key={i} className={styles.row2}>
            <input placeholder={t('language')} value={lang.name} onChange={(e) => updateLang(i, 'name', e.target.value)} />
            <div className={styles.rowWithBtn}>
              <input placeholder={t('level')} value={lang.level} onChange={(e) => updateLang(i, 'level', e.target.value)} />
              <button onClick={() => removeLang(i)} className={styles.miniBtn}>×</button>
            </div>
          </div>
        ))}
        <button onClick={addLang} className={styles.addBtn}>{t('addLanguage')}</button>
      </section>

      {/* ----- INTERESTS ----- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('interests')}</h2>
        {data.interests.map((int, i) => (
          <div key={i} className={styles.card}>
            <input
              placeholder={t('title')}
              value={int.title}
              onChange={(e) => {
                const list = [...data.interests];
                list[i] = { ...list[i], title: e.target.value };
                setData({ ...data, interests: list });
              }}
            />
            <textarea
              rows={2}
              placeholder={t('description')}
              value={int.text}
              onChange={(e) => {
                const list = [...data.interests];
                list[i] = { ...list[i], text: e.target.value };
                setData({ ...data, interests: list });
              }}
            />
            <button
              onClick={() => setData({ ...data, interests: data.interests.filter((_, idx) => idx !== i) })}
              className={styles.removeBtn}
            >
              {t('remove')}
            </button>
          </div>
        ))}
        <button
          onClick={() => setData({ ...data, interests: [...data.interests, { title: '', text: '' }] })}
          className={styles.addBtn}
        >
          {t('addInterest')}
        </button>
      </section>
    </div>
  );
}

function ListSection({ title, items, field, updateList, addListItem, removeListItem, addLabel, styles }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {items.map((item, i) => (
        <div key={i} className={styles.rowWithBtn}>
          <input value={item} onChange={(e) => updateList(field, i, e.target.value)} />
          <button onClick={() => removeListItem(field, i)} className={styles.miniBtn}>×</button>
        </div>
      ))}
      <button onClick={() => addListItem(field)} className={styles.addBtn}>{addLabel}</button>
    </section>
  );
}
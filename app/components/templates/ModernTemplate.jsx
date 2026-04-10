'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ModernTemplate.module.css';

const ModernTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <aside className={styles.sidebar}>
        {c.showPhoto && (
          data.photo ? (
            <img src={data.photo} alt="" className={styles.photo} />
          ) : (
            <div className={styles.photoPlaceholder}>
              {(data.firstName?.[0] || '') + (data.lastName?.[0] || '')}
            </div>
          )
        )}

        <div className={styles.sideSection}>
          <h3 className={styles.sideTitle}>{t('contact')}</h3>
          {data.phone && <div className={styles.sideItem}>{data.phone}</div>}
          {data.email && <div className={styles.sideItem}>{data.email}</div>}
          {data.location && <div className={styles.sideItem}>{data.location}</div>}
          {data.website && <div className={styles.sideItem}>{data.website}</div>}
        </div>

        {data.softSkills?.length > 0 && (
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{t('sectionSoftSkills')}</h3>
            {data.softSkills.filter(Boolean).map((s, i) => (
              <div key={i} className={styles.sideItem}>• {s}</div>
            ))}
          </div>
        )}

        {data.tools?.length > 0 && (
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{t('sectionSkills')}</h3>
            {data.tools.filter(Boolean).map((tool, i) => (
              <div key={i} className={styles.sideItem}>• {tool}</div>
            ))}
          </div>
        )}

        {data.languages?.length > 0 && (
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{t('sectionLanguages')}</h3>
            {data.languages.map((l, i) => (
              <div key={i} className={styles.sideItem}>
                <strong>{l.name}</strong> — {l.level}
              </div>
            ))}
          </div>
        )}

        {data.certifications?.length > 0 && (
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{t('sectionCertifications')}</h3>
            {data.certifications.filter(Boolean).map((cert, i) => (
              <div key={i} className={styles.sideItem}>• {cert}</div>
            ))}
          </div>
        )}
      </aside>

      <main className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
          <div className={styles.jobTitle}>{data.title}</div>
          <div className={styles.accentBar} />
        </header>

        {data.description && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionProfile')}</h2>
            <p className={styles.description}>{data.description}</p>
          </section>
        )}

        {data.experiences?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionExperienceShort')}</h2>
            {data.experiences.map((exp) => (
              <div key={exp.id} className={styles.job}>
                <div className={styles.jobHeader}>
                  <div>
                    <div className={styles.jobName}>{exp.title}</div>
                    <div className={styles.jobCompany}>{exp.company}</div>
                  </div>
                  <div className={styles.jobPeriod}>{exp.period}</div>
                </div>
                <ul className={styles.jobBullets}>
                  {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                {exp.result && <div className={styles.jobResult}>→ {exp.result}</div>}
              </div>
            ))}
          </section>
        )}

        {data.educations?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionEducations')}</h2>
            {data.educations.map((edu) => (
              <div key={edu.id} className={styles.edu}>
                <div className={styles.eduDegree}>{edu.degree}</div>
                <div className={styles.eduSchool}>{edu.school}</div>
                {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
              </div>
            ))}
          </section>
        )}

        {data.interests?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionInterests')}</h2>
            {data.interests.map((int, i) => (
              <div key={i} className={styles.interestItem}>
                <strong>{int.title} :</strong> {int.text}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
});

ModernTemplate.displayName = 'ModernTemplate';
export default ModernTemplate;
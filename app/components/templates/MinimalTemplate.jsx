'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './MinimalTemplate.module.css';

const MinimalTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t } = useLocale();
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
        <div className={styles.jobTitle}>{data.title}</div>
        <div className={styles.contactLine}>
          {[data.phone, data.email, data.location, data.website].filter(Boolean).join('  ·  ')}
        </div>
      </header>

      {data.description && (
        <section className={styles.section}>
          <p className={styles.description}>{data.description}</p>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionExperienceShort')}</h2>
          {data.experiences.map((exp) => (
            <div key={exp.id} className={styles.job}>
              <div className={styles.jobHeader}>
                <span className={styles.jobName}>{exp.title}</span>
                <span className={styles.jobPeriod}>{exp.period}</span>
              </div>
              <div className={styles.jobCompany}>{exp.company}</div>
              <ul className={styles.jobBullets}>
                {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              {exp.result && <div className={styles.jobResult}>{exp.result}</div>}
            </div>
          ))}
        </section>
      )}

      {data.educations?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionEducation')}</h2>
          {data.educations.map((edu) => (
            <div key={edu.id} className={styles.edu}>
              <div className={styles.eduDegree}>{edu.degree}</div>
              <div className={styles.eduSchool}>{edu.school}</div>
              {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
            </div>
          ))}
        </section>
      )}

      <div className={styles.grid}>
        {data.tools?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionSkills')}</h2>
            <div className={styles.tagList}>
              {data.tools.filter(Boolean).map((tool, i) => <span key={i} className={styles.tag}>{tool}</span>)}
            </div>
          </section>
        )}

        {data.softSkills?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionSoftSkills')}</h2>
            <div className={styles.tagList}>
              {data.softSkills.filter(Boolean).map((s, i) => <span key={i} className={styles.tag}>{s}</span>)}
            </div>
          </section>
        )}
      </div>

      <div className={styles.grid}>
        {data.certifications?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionCertifications')}</h2>
            <ul className={styles.plainList}>
              {data.certifications.filter(Boolean).map((cert, i) => <li key={i}>{cert}</li>)}
            </ul>
          </section>
        )}

        {data.languages?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionLanguages')}</h2>
            <ul className={styles.plainList}>
              {data.languages.map((l, i) => <li key={i}>{l.name} — {l.level}</li>)}
            </ul>
          </section>
        )}
      </div>

      {data.interests?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionInterests')}</h2>
          {data.interests.map((int, i) => (
            <div key={i} className={styles.interestItem}>
              <strong>{int.title}.</strong> {int.text}
            </div>
          ))}
        </section>
      )}
    </div>
  );
});

MinimalTemplate.displayName = 'MinimalTemplate';
export default MinimalTemplate;
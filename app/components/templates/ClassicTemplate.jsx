'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ClassicTemplate.module.css';

const ClassicTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t } = useLocale();
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
        <div className={styles.jobTitle}>{data.title}</div>
        <div className={styles.contactLines}>
          {data.location && <div>{data.location}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.email && <div>{data.email}</div>}
          {data.website && <div>{data.website}</div>}
        </div>
      </header>

      {data.description && (
        <section className={styles.section}>
          <p className={styles.summary}>{data.description}</p>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionExperience').toUpperCase()}</h2>
          {data.experiences.map((exp) => (
            <div key={exp.id} className={styles.job}>
              <div className={styles.jobLine}>
                <span className={styles.jobCompany}>{exp.company}</span>
                {exp.company && exp.title && <span className={styles.sep}> — </span>}
                <span className={styles.jobName}>{exp.title}</span>
              </div>
              {exp.period && <div className={styles.jobPeriod}>{exp.period.toUpperCase()}</div>}
              {exp.bullets?.filter(Boolean).length > 0 && (
                <p className={styles.jobText}>
                  {exp.bullets.filter(Boolean).join(' ')}
                </p>
              )}
              {exp.result && <p className={styles.jobResult}>{exp.result}</p>}
            </div>
          ))}
        </section>
      )}

      {data.educations?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionEducation').toUpperCase()}</h2>
          {data.educations.map((edu) => (
            <div key={edu.id} className={styles.edu}>
              <div className={styles.eduDegree}>{edu.degree}</div>
              <div className={styles.eduSchool}>{edu.school}</div>
              {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
            </div>
          ))}
        </section>
      )}

      {data.tools?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionSkills').toUpperCase()}</h2>
          <ul className={styles.plainList}>
            {data.tools.filter(Boolean).map((tool, i) => <li key={i}>{tool}</li>)}
          </ul>
        </section>
      )}

      {data.softSkills?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionSoftSkills').toUpperCase()}</h2>
          <ul className={styles.plainList}>
            {data.softSkills.filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </section>
      )}

      {data.certifications?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionAwards').toUpperCase()}</h2>
          <ul className={styles.plainList}>
            {data.certifications.filter(Boolean).map((cert, i) => <li key={i}>{cert}</li>)}
          </ul>
        </section>
      )}

      {data.languages?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionLanguages').toUpperCase()}</h2>
          <p className={styles.inlineText}>
            {data.languages.map((l) => `${l.name} (${l.level})`).join(', ')}
          </p>
        </section>
      )}

      {data.interests?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionInterests').toUpperCase()}</h2>
          {data.interests.map((int, i) => (
            <p key={i} className={styles.jobText}>
              <strong>{int.title}</strong> — {int.text}
            </p>
          ))}
        </section>
      )}
    </div>
  );
});

ClassicTemplate.displayName = 'ClassicTemplate';
export default ClassicTemplate;
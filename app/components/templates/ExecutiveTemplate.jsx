'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ExecutiveTemplate.module.css';

const ExecutiveTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };

  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
        <div className={styles.titleBar}>
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
        <div className={styles.contactBar}>
          {data.location && <span>{data.location}</span>}
          {data.phone && <><span className={styles.dot}>•</span><span>{data.phone}</span></>}
          {data.email && <><span className={styles.dot}>•</span><span>{data.email}</span></>}
          {data.website && <><span className={styles.dot}>•</span><span>{data.website}</span></>}
        </div>
        {(c.showBirthDate || c.showNationality) && (data.birthDate || data.nationality) && (
          <div className={styles.contactBar}>
            {c.showBirthDate && data.birthDate && <span>{data.birthDate}</span>}
            {c.showNationality && data.nationality && <><span className={styles.dot}>•</span><span>{data.nationality}</span></>}
          </div>
        )}
      </header>

      {data.description && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionExecutive')}</h2>
          <p className={styles.summary}>{data.description}</p>
        </section>
      )}

      {(data.tools?.length > 0 || data.softSkills?.length > 0) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionCoreCompetencies')}</h2>
          <div className={styles.competencyGrid}>
            {[...(data.tools || []), ...(data.softSkills || [])].filter(Boolean).map((comp, i) => (
              <div key={i} className={styles.competency}>
                <span className={styles.competencyDash}>▪</span> {comp}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionExperience')}</h2>
          {data.experiences.map((exp) => (
            <div key={exp.id} className={styles.job}>
              <div className={styles.jobHeader}>
                <div className={styles.jobTitleGroup}>
                  <div className={styles.jobRole}>{exp.title}</div>
                  <div className={styles.jobCompany}>{exp.company}</div>
                </div>
                <div className={styles.jobPeriod}>{exp.period}</div>
              </div>
              <ul className={styles.jobBullets}>
                {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              {exp.result && (
                <div className={styles.jobResult}>
                  <strong>{t('keyAchievement')}:</strong> {exp.result}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      <div className={styles.twoCol}>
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

        {data.certifications?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionCertifications')}</h2>
            {data.certifications.filter(Boolean).map((c, i) => (
              <div key={i} className={styles.certItem}>{c}</div>
            ))}
          </section>
        )}
      </div>

      {data.languages?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionLanguages')}</h2>
          <div className={styles.langInline}>
            {data.languages.map((l, i) => (
              <span key={i}>
                <strong>{l.name}:</strong> {l.level}
                {i < data.languages.length - 1 && <span className={styles.dot}> • </span>}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
});

ExecutiveTemplate.displayName = 'ExecutiveTemplate';
export default ExecutiveTemplate;
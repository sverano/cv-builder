'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ConsultingTemplate.module.css';

const ConsultingTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t } = useLocale();
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <div className={styles.nameBlock}>
          <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
          <div className={styles.accentLine} />
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
        <div className={styles.contactBlock}>
          {data.phone && <div>{data.phone}</div>}
          {data.email && <div>{data.email}</div>}
          {data.location && <div>{data.location}</div>}
          {data.website && <div>{data.website}</div>}
        </div>
      </header>

      {data.description && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>01 / {t('sectionProfile')}</h2>
          <p className={styles.summary}>{data.description}</p>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>02 / {t('sectionExperience')}</h2>
          {data.experiences.map((exp, idx) => (
            <div key={exp.id} className={styles.job}>
              <div className={styles.jobMeta}>
                <div className={styles.jobNumber}>0{idx + 1}</div>
                <div className={styles.jobLine} />
              </div>
              <div className={styles.jobBody}>
                <div className={styles.jobHeader}>
                  <div>
                    <div className={styles.jobRole}>{exp.title}</div>
                    <div className={styles.jobCompany}>{exp.company}</div>
                  </div>
                  <div className={styles.jobPeriod}>{exp.period}</div>
                </div>
                <ul className={styles.jobBullets}>
                  {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                {exp.result && (
                  <div className={styles.impactBox}>
                    <div className={styles.impactLabel}>{t('keyResult')}</div>
                    <div className={styles.impactText}>{exp.result}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      <div className={styles.twoCol}>
        {data.educations?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>03 / {t('sectionEducation')}</h2>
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
            <h2 className={styles.sectionTitle}>04 / {t('sectionCertifications')}</h2>
            {data.certifications.filter(Boolean).map((c, i) => (
              <div key={i} className={styles.certItem}>— {c}</div>
            ))}
          </section>
        )}
      </div>

      <div className={styles.twoCol}>
        {data.tools?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>05 / {t('sectionExpertise')}</h2>
            {data.tools.filter(Boolean).map((tool, i) => (
              <div key={i} className={styles.expertiseItem}>{tool}</div>
            ))}
          </section>
        )}

        {data.languages?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>06 / {t('sectionLanguages')}</h2>
            {data.languages.map((l, i) => (
              <div key={i} className={styles.langRow}>
                <span>{l.name}</span>
                <span className={styles.langLevel}>— {l.level}</span>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
});

ConsultingTemplate.displayName = 'ConsultingTemplate';
export default ConsultingTemplate;
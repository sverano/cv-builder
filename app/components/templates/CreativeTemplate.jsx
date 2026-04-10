'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './CreativeTemplate.module.css';

const CreativeTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <div className={styles.shapeTop} />
      <div className={styles.shapeBottom} />

      <header className={styles.header}>
        {c.showPhoto && (
          data.photo ? (
            <img src={data.photo} alt="" className={styles.photo} />
          ) : (
            <div className={styles.photoPlaceholder}>
              {(data.firstName?.[0] || '') + (data.lastName?.[0] || '')}
            </div>
          )
        )}
        <div className={styles.headerText}>
          <div className={styles.firstName}>{data.firstName}</div>
          <div className={styles.lastName}>{data.lastName}</div>
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
      </header>

      <div className={styles.contactStrip}>
        {[data.phone, data.email, data.location, data.website].filter(Boolean).map((c, i) => (
          <div key={i} className={styles.contactItem}>{c}</div>
        ))}
      </div>

      {data.description && (
        <section className={styles.aboutSection}>
          <h2 className={styles.sectionTitle}>{t('sectionAbout')}</h2>
          <p className={styles.description}>{data.description}</p>
        </section>
      )}

      <div className={styles.grid}>
        <div className={styles.left}>
          {data.experiences?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionExperienceShort')}</h2>
              {data.experiences.map((exp) => (
                <div key={exp.id} className={styles.job}>
                  <div className={styles.timeline}>
                    <div className={styles.timelineDot} />
                  </div>
                  <div className={styles.jobContent}>
                    <div className={styles.jobPeriod}>{exp.period}</div>
                    <div className={styles.jobName}>{exp.title}</div>
                    <div className={styles.jobCompany}>{exp.company}</div>
                    <ul className={styles.jobBullets}>
                      {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                    {exp.result && <div className={styles.jobResult}>★ {exp.result}</div>}
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>

        <div className={styles.right}>
          {data.educations?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionEducation')}</h2>
              {data.educations.map((edu) => (
                <div key={edu.id} className={styles.eduCard}>
                  <div className={styles.eduDegree}>{edu.degree}</div>
                  <div className={styles.eduSchool}>{edu.school}</div>
                  {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
                </div>
              ))}
            </section>
          )}

          {data.tools?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionSkills')}</h2>
              <div className={styles.pillList}>
                {data.tools.filter(Boolean).map((tool, i) => (
                  <span key={i} className={styles.pill}>{tool}</span>
                ))}
              </div>
            </section>
          )}

          {data.softSkills?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionSoftSkills')}</h2>
              <div className={styles.pillList}>
                {data.softSkills.filter(Boolean).map((s, i) => (
                  <span key={i} className={styles.pillLight}>{s}</span>
                ))}
              </div>
            </section>
          )}

          {data.languages?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionLanguages')}</h2>
              {data.languages.map((l, i) => (
                <div key={i} className={styles.langRow}>
                  <span>{l.name}</span>
                  <span className={styles.langLevel}>{l.level}</span>
                </div>
              ))}
            </section>
          )}

          {data.certifications?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionCertifications')}</h2>
              {data.certifications.filter(Boolean).map((cert, i) => (
                <div key={i} className={styles.certItem}>✦ {cert}</div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
});

CreativeTemplate.displayName = 'CreativeTemplate';
export default CreativeTemplate;
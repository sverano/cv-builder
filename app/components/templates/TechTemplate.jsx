'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './TechTemplate.module.css';

const TechTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t } = useLocale();
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <div className={styles.headerMain}>
          <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
        <div className={styles.headerContact}>
          {data.email && <div className={styles.contactRow}><span className={styles.label}>email</span>{data.email}</div>}
          {data.phone && <div className={styles.contactRow}><span className={styles.label}>phone</span>{data.phone}</div>}
          {data.location && <div className={styles.contactRow}><span className={styles.label}>location</span>{data.location}</div>}
          {data.website && <div className={styles.contactRow}><span className={styles.label}>web</span>{data.website}</div>}
        </div>
      </header>

      <div className={styles.main}>
        <div className={styles.left}>
          {data.description && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.bracket}>{'{'}</span> {t('sectionAbout')} <span className={styles.bracket}>{'}'}</span>
              </h2>
              <p className={styles.about}>{data.description}</p>
            </section>
          )}

          {data.experiences?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.bracket}>{'<'}</span> {t('sectionExperienceShort')} <span className={styles.bracket}>{'/>'}</span>
              </h2>
              {data.experiences.map((exp) => (
                <div key={exp.id} className={styles.job}>
                  <div className={styles.jobHeader}>
                    <div className={styles.jobTitleCol}>
                      <div className={styles.jobRole}>{exp.title}</div>
                      <div className={styles.jobCompany}>@ {exp.company}</div>
                    </div>
                    <div className={styles.jobPeriod}>{exp.period}</div>
                  </div>
                  <ul className={styles.jobBullets}>
                    {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  {exp.result && (
                    <div className={styles.jobImpact}>
                      <span className={styles.impactLabel}>{t('impact')}</span>
                      {exp.result}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {data.educations?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.bracket}>#</span> {t('sectionEducation')}
              </h2>
              {data.educations.map((edu) => (
                <div key={edu.id} className={styles.edu}>
                  <div className={styles.eduDegree}>{edu.degree}</div>
                  <div className={styles.eduSchool}>{edu.school}</div>
                  {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
                </div>
              ))}
            </section>
          )}
        </div>

        <div className={styles.right}>
          {data.tools?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitleSmall}>{t('sectionTools')}</h2>
              <div className={styles.stackList}>
                {data.tools.filter(Boolean).map((tool, i) => (
                  <div key={i} className={styles.stackItem}>
                    <span className={styles.stackDot}>▸</span> {tool}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.softSkills?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitleSmall}>{t('sectionSoftSkills')}</h2>
              <div className={styles.tagCloud}>
                {data.softSkills.filter(Boolean).map((s, i) => (
                  <span key={i} className={styles.tag}>{s}</span>
                ))}
              </div>
            </section>
          )}

          {data.certifications?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitleSmall}>{t('sectionCertifications')}</h2>
              {data.certifications.filter(Boolean).map((cert, i) => (
                <div key={i} className={styles.certItem}>
                  <span className={styles.certCheck}>✓</span> {cert}
                </div>
              ))}
            </section>
          )}

          {data.languages?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitleSmall}>{t('sectionLanguages')}</h2>
              {data.languages.map((l, i) => (
                <div key={i} className={styles.langItem}>
                  <div className={styles.langName}>{l.name}</div>
                  <div className={styles.langLevel}>{l.level}</div>
                </div>
              ))}
            </section>
          )}

          {data.interests?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitleSmall}>{t('sectionInterests')}</h2>
              {data.interests.map((int, i) => (
                <div key={i} className={styles.interestItem}>
                  <strong>{int.title}</strong>
                  <div className={styles.interestText}>{int.text}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
});

TechTemplate.displayName = 'TechTemplate';
export default TechTemplate;
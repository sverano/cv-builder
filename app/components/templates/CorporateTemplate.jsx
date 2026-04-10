'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './CorporateTemplate.module.css';

const CorporateTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };
  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.banner}>
        <div className={styles.bannerLeft}>
          <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
        {c.showPhoto && (
          data.photo ? (
            <img src={data.photo} alt="" className={styles.photo} />
          ) : (
            <div className={styles.photoPlaceholder}>
              {(data.firstName?.[0] || '') + (data.lastName?.[0] || '')}
            </div>
          )
        )}
      </header>

      <div className={styles.contactRow}>
        {data.phone && <div className={styles.contactCell}><strong>{t('phone')}</strong> {data.phone}</div>}
        {data.email && <div className={styles.contactCell}><strong>{t('email')}</strong> {data.email}</div>}
        {data.location && <div className={styles.contactCell}><strong>{t('location')}</strong> {data.location}</div>}
        {data.website && <div className={styles.contactCell}><strong>Web</strong> {data.website}</div>}
      </div>

      <div className={styles.body}>
        {data.description && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionSummary')}</h2>
            <p className={styles.description}>{data.description}</p>
          </section>
        )}

        {data.experiences?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionExperience')}</h2>
            {data.experiences.map((exp) => (
              <div key={exp.id} className={styles.job}>
                <div className={styles.jobRow}>
                  <div className={styles.jobNameCol}>
                    <div className={styles.jobName}>{exp.title}</div>
                    <div className={styles.jobCompany}>{exp.company}</div>
                  </div>
                  <div className={styles.jobPeriod}>{exp.period}</div>
                </div>
                <ul className={styles.jobBullets}>
                  {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                {exp.result && <div className={styles.jobResult}>{t('keyAchievement')} : {exp.result}</div>}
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
        </div>

        <div className={styles.twoCol}>
          {data.tools?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionTechSkills')}</h2>
              <ul className={styles.skillList}>
                {data.tools.filter(Boolean).map((tool, i) => <li key={i}>{tool}</li>)}
              </ul>
            </section>
          )}

          {data.softSkills?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{t('sectionSoftSkills')}</h2>
              <ul className={styles.skillList}>
                {data.softSkills.filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          )}
        </div>

        {data.certifications?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionCertifications')}</h2>
            <ul className={styles.skillList}>
              {data.certifications.filter(Boolean).map((cert, i) => <li key={i}>{cert}</li>)}
            </ul>
          </section>
        )}

        {data.interests?.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('sectionHobbies')}</h2>
            {data.interests.map((int, i) => (
              <div key={i} className={styles.interestItem}>
                <strong>{int.title}.</strong> {int.text}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
});

CorporateTemplate.displayName = 'CorporateTemplate';
export default CorporateTemplate;
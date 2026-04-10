'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ATSTemplate.module.css';

const ATSTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };

  const personalBits = [];
  if (c.showBirthDate && data.birthDate) personalBits.push(data.birthDate);
  if (c.showNationality && data.nationality) personalBits.push(data.nationality);
  if (c.showMaritalStatus && data.maritalStatus) personalBits.push(data.maritalStatus);
  if (c.showDrivingLicense && data.drivingLicense) personalBits.push(data.drivingLicense);

  return (
    <div ref={ref} className={styles.page} style={accent}>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
        <div className={styles.jobTitle}>{data.title}</div>
        <div className={styles.contactLine}>
          {[data.phone, data.email, data.location, data.website].filter(Boolean).join(' | ')}
        </div>
        {personalBits.length > 0 && (
          <div className={styles.personalLine}>{personalBits.join(' | ')}</div>
        )}
      </header>

      {data.description && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionSummary').toUpperCase()}</h2>
          <p className={styles.text}>{data.description}</p>
        </section>
      )}

      {(data.tools?.length > 0 || data.softSkills?.length > 0) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionSkills').toUpperCase()}</h2>
          <p className={styles.text}>
            {[...(data.tools || []), ...(data.softSkills || [])].filter(Boolean).join(' • ')}
          </p>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionExperience').toUpperCase()}</h2>
          {data.experiences.map((exp) => (
            <div key={exp.id} className={styles.job}>
              <div className={styles.jobHeader}>
                <span className={styles.jobRole}>{exp.title}</span>
                <span className={styles.jobPeriod}>{exp.period}</span>
              </div>
              <div className={styles.jobCompany}>{exp.company}</div>
              <ul className={styles.jobBullets}>
                {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                {exp.result && (
                  <li className={styles.resultBullet}>
                    <strong>{t('keyAchievement')}:</strong> {exp.result}
                  </li>
                )}
              </ul>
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

      {data.certifications?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionCertifications').toUpperCase()}</h2>
          <ul className={styles.simpleList}>
            {data.certifications.filter(Boolean).map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </section>
      )}

      {data.languages?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionLanguages').toUpperCase()}</h2>
          <p className={styles.text}>
            {data.languages.map((l) => `${l.name} (${l.level})`).join(' • ')}
          </p>
        </section>
      )}

      {data.interests?.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('sectionInterests').toUpperCase()}</h2>
          <p className={styles.text}>
            {data.interests.map((int) => int.title).join(' • ')}
          </p>
        </section>
      )}
    </div>
  );
});

ATSTemplate.displayName = 'ATSTemplate';
export default ATSTemplate;
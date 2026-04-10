'use client';

import { forwardRef } from 'react';
import { useLocale } from '../../lib/LocaleContext';
import styles from './ElegantTemplate.module.css';

const ElegantTemplate = forwardRef(({ data, accentColor }, ref) => {
  const { t, country } = useLocale();
  const c = country.conventions;
  const accent = { '--accent': accentColor };
  const showPhoto = c.showPhoto;

  return (
    <div ref={ref} className={styles.page} style={accent}>
      <div className={styles.header}>
        <div className={styles.headerAccent} />
        {showPhoto && (
          data.photo ? (
            <img src={data.photo} alt="" className={styles.photo} />
          ) : (
            <div className={styles.photoPlaceholder}>
              {(data.firstName?.[0] || '') + (data.lastName?.[0] || '')}
            </div>
          )
        )}
        <div className={styles.headerText}>
          <h1 className={styles.name}>
            {data.firstName}<br />{data.lastName}
          </h1>
          <div className={styles.jobTitle}>{data.title}</div>
        </div>
      </div>

      <div className={styles.contactBar}>
        {data.phone && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <span className={styles.contactText}>{data.phone}</span>
          </div>
        )}
        {data.email && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <span className={styles.contactText}>{data.email}</span>
          </div>
        )}
        {data.location && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className={styles.contactText}>{data.location}</span>
          </div>
        )}
        {data.website && (
          <div className={styles.contactItem}>
            <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20">
              <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z" />
              <path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z" />
            </svg>
            <span className={styles.contactText}>{data.website}</span>
          </div>
        )}
      </div>

      {/* Personal info row (country-dependent) */}
      {(c.showBirthDate || c.showNationality || c.showMaritalStatus || c.showDrivingLicense) && (
        <div className={styles.personalBar}>
          {c.showBirthDate && data.birthDate && <span>{data.birthDate}</span>}
          {c.showNationality && data.nationality && <span>{data.nationality}</span>}
          {c.showMaritalStatus && data.maritalStatus && <span>{data.maritalStatus}</span>}
          {c.showDrivingLicense && data.drivingLicense && <span>{data.drivingLicense}</span>}
        </div>
      )}

      {data.description && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>
            {t('sectionDescription').toUpperCase()} <span className={styles.plus}>+</span>
          </div>
          <p className={styles.description}>{data.description}</p>
        </div>
      )}

      <div className={styles.main}>
        <div className={styles.left}>
          {data.experiences?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionExperience').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              {data.experiences.map((exp) => (
                <div key={exp.id} className={styles.job}>
                  <div className={styles.jobName}>{exp.title}</div>
                  <div className={styles.jobCompany}>{exp.company}{exp.period && ` | ${exp.period}`}</div>
                  <ul className={styles.jobBullets}>
                    {exp.bullets?.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                  {exp.result && <div className={styles.jobResult}>{t('keyResult')} : {exp.result}</div>}
                </div>
              ))}
            </div>
          )}
          {data.educations?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionEducations').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              {data.educations.map((edu) => (
                <div key={edu.id} className={styles.edu}>
                  <div className={styles.eduDegree}>{edu.degree}</div>
                  <div className={styles.eduSchool}>{edu.school}</div>
                  {edu.description && <div className={styles.eduDescription}>{edu.description}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.right}>
          {data.softSkills?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionSoftSkills').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              <ul className={styles.skillList}>
                {data.softSkills.filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
          {data.tools?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionTools').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              <ul className={styles.skillList}>
                {data.tools.filter(Boolean).map((tool, i) => <li key={i}>{tool}</li>)}
              </ul>
            </div>
          )}
          {data.certifications?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionCertifications').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              <ul className={styles.skillList}>
                {data.certifications.filter(Boolean).map((cert, i) => <li key={i}>{cert}</li>)}
              </ul>
            </div>
          )}
          {data.languages?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionLanguages').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              <div className={styles.langList}>
                {data.languages.map((l, i) => (
                  <div key={i} className={styles.langRow}>
                    <span className={styles.langName}>{l.name} :</span>
                    <span className={styles.langLevel}>{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {data.interests?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                {t('sectionInterests').toUpperCase()} <span className={styles.plus}>+</span>
              </div>
              {data.interests.map((int, i) => (
                <div key={i} className={styles.interestItem}>
                  <div className={styles.interestTitle}>{int.title} :</div>
                  <div className={styles.interestText}>{int.text}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

ElegantTemplate.displayName = 'ElegantTemplate';
export default ElegantTemplate;
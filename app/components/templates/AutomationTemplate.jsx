'use client';

import { forwardRef } from 'react';
import styles from './AutomationTemplate.module.css';

/**
 * Automation Engineer Resume template — faithful reproduction of the
 * Google Docs "Automation Engineer Resume Sample.docx".
 *
 * The source file uses a 2x2 table layout:
 *   Row 0 (header):   [ Name + Title ]     [ Contact lines ]
 *   Row 1 (body):     [ Experience/      [ Skills/
 *                       Education/         Awards/
 *                       Projects ]         Languages ]
 *
 * Column widths from <w:gridCol>: 7170 + 3300 twips -> roughly 68% / 32%.
 * Accent color is the Google Docs blue #2079c7 (hard-coded to stay
 * faithful to the original).
 */
const AutomationTemplate = forwardRef(({ data, accentColor }, ref) => {
  const accent = { '--accent': '#2079c7' };

  return (
    <div ref={ref} className={styles.page} style={accent}>
      {/* ===== Row 0: header — name/title on the left, contact on the right ===== */}
      <div className={styles.headerRow}>
        <div className={styles.headerLeft}>
          <h1 className={styles.name}>{data.firstName} {data.lastName}</h1>
          {data.title && <div className={styles.subtitle}>{data.title}</div>}
        </div>
        <div className={styles.headerRight}>
          {data.location && <div className={styles.contactLine}>{data.location}</div>}
          {data.phone && <div className={styles.contactLine}>{data.phone}</div>}
          {data.email && <div className={styles.contactLine}>{data.email}</div>}
          {data.website && <div className={styles.contactLine}>{data.website}</div>}
        </div>
      </div>

      {/* ===== Row 1: body — main content on the left, sidebar on the right ===== */}
      <div className={styles.bodyRow}>
        {/* ----- LEFT: main content ----- */}
        <div className={styles.bodyLeft}>
          {data.description && (
            <section className={styles.section}>
              <p className={styles.summary}>{data.description}</p>
            </section>
          )}

          {data.experiences?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>EXPERIENCE</h2>
              {data.experiences.map((exp) => (
                <div key={exp.id} className={styles.entry}>
                  <div className={styles.entryTitle}>
                    <span className={styles.entryCompany}>{exp.company}</span>
                    {exp.title && (
                      <>
                        <span className={styles.entrySep}> — </span>
                        <span className={styles.entryRole}>{exp.title}</span>
                      </>
                    )}
                  </div>
                  {exp.period && (
                    <div className={styles.entryDate}>{exp.period.toUpperCase()}</div>
                  )}
                  {exp.bullets?.filter(Boolean).length > 0 && (
                    <p className={styles.entryText}>
                      {exp.bullets.filter(Boolean).join(' ')}
                    </p>
                  )}
                  {exp.result && <p className={styles.entryResult}>{exp.result}</p>}
                </div>
              ))}
            </section>
          )}

          {data.educations?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>EDUCATION</h2>
              {data.educations.map((edu) => (
                <div key={edu.id} className={styles.entry}>
                  <div className={styles.entryTitle}>
                    <span className={styles.entryCompany}>{edu.degree}</span>
                  </div>
                  {edu.school && (
                    <div className={styles.entryDate}>{edu.school.toUpperCase()}</div>
                  )}
                  {edu.description && <p className={styles.entryText}>{edu.description}</p>}
                </div>
              ))}
            </section>
          )}

        </div>

        {/* ----- RIGHT: sidebar (SKILLS / AWARDS / LANGUAGES / SOFT SKILLS / PROJECTS) ----- */}
        <div className={styles.bodyRight}>
          {data.tools?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>SKILLS</h2>
              {data.tools.filter(Boolean).map((tool, i) => (
                <div key={i} className={styles.sideItem}>{tool}</div>
              ))}
            </section>
          )}

          {data.certifications?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>AWARDS</h2>
              {data.certifications.filter(Boolean).map((c, i) => (
                <div key={i} className={styles.sideItem}>{c}</div>
              ))}
            </section>
          )}

          {data.languages?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>LANGUAGES</h2>
              <div className={styles.sideItem}>
                {data.languages.map((l) => l.name).filter(Boolean).join(', ')}
              </div>
            </section>
          )}

          {data.softSkills?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>SOFT SKILLS</h2>
              {data.softSkills.filter(Boolean).map((s, i) => (
                <div key={i} className={styles.sideItem}>{s}</div>
              ))}
            </section>
          )}

          {/* PROJECTS goes at the very bottom of the sidebar, below SOFT SKILLS */}
          {data.interests?.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>PROJECTS</h2>
              {data.interests.map((int, i) => (
                <div key={i} className={styles.sideEntry}>
                  <div className={styles.sideEntryTitle}>{int.title}</div>
                  {int.text && <div className={styles.sideEntryText}>{int.text}</div>}
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
});

AutomationTemplate.displayName = 'AutomationTemplate';
export default AutomationTemplate;
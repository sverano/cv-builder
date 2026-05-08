'use client';

import { Document, Page, Text, View, StyleSheet, Image, Link } from '@react-pdf/renderer';
import { t as translate } from './i18n';

const buildStyles = (accent) => StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#1a1a1a',
    lineHeight: 1.45,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  photo: { width: 70, height: 70, borderRadius: 35, marginRight: 16, objectFit: 'cover' },
  headerText: { flex: 1 },
  name: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: '#1a1a1a' },
  jobTitle: { fontSize: 12, color: '#555', marginTop: 2 },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: accent,
    paddingVertical: 6,
    marginBottom: 10,
  },
  contactItem: { fontSize: 9, color: '#333', marginRight: 14, marginBottom: 2 },
  personalRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  personalItem: { fontSize: 9, color: '#6b7280', marginRight: 14, fontStyle: 'italic' },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#1a1a1a',
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottomWidth: 1.2,
    borderColor: '#1a1a1a',
    paddingBottom: 3,
    marginBottom: 6,
    marginTop: 8,
  },
  description: { fontSize: 10, textAlign: 'justify', marginBottom: 6, color: '#333' },
  job: { marginBottom: 10 },
  jobTitleLine: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#1a1a1a' },
  jobCompany: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: '#1a1a1a', marginTop: 2 },
  jobCity: { fontSize: 9.5, color: '#555' },
  jobPeriod: { fontSize: 9.5, color: '#555', fontStyle: 'italic', marginBottom: 3 },
  bullet: { flexDirection: 'row', marginTop: 1 },
  bulletDot: { width: 10, color: accent, fontFamily: 'Helvetica-Bold' },
  bulletText: { flex: 1, fontSize: 10, color: '#333' },
  jobResult: { fontSize: 9.5, fontFamily: 'Helvetica-Bold', marginTop: 3, color: '#1a1a1a' },
  edu: { marginBottom: 6 },
  eduDegree: { fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: '#1a1a1a' },
  eduSchool: { fontSize: 10, color: '#555' },
  eduDescription: { fontSize: 9.5, color: '#333', marginTop: 1 },
  twoCol: { flexDirection: 'row', gap: 18 },
  colMain: { flex: 1.9 },
  colSide: { flex: 1 },
  langRow: { flexDirection: 'row', marginBottom: 2 },
  langName: { width: 65, fontSize: 10, color: '#333' },
  langLevel: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: '#1a1a1a' },
  interestItem: { marginBottom: 5 },
  interestTitle: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: '#1a1a1a' },
  interestText: { fontSize: 9.5, color: '#444' },
});

const splitCompanyCity = (raw = '') => {
  const sep = ' — ';
  const idx = raw.indexOf(sep);
  if (idx === -1) return { company: raw, city: '' };
  return { company: raw.slice(0, idx), city: raw.slice(idx + sep.length) };
};

const Bullet = ({ children, styles }) => (
  <View style={styles.bullet} wrap={false}>
    <Text style={styles.bulletDot}>•</Text>
    <Text style={styles.bulletText}>{children}</Text>
  </View>
);

export function AtsPdfDocument({ data, accentColor = '#e8c170', lang = 'fr', country }) {
  const styles = buildStyles(accentColor);
  const t = (k) => translate(lang, k);
  const c = country?.conventions || {};
  const showPhoto = c.showPhoto !== false;

  const personalItems = [
    c.showBirthDate && data.birthDate,
    c.showNationality && data.nationality,
    c.showMaritalStatus && data.maritalStatus,
    c.showDrivingLicense && data.drivingLicense,
  ].filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {showPhoto && data.photo ? (
            <Image src={data.photo} style={styles.photo} />
          ) : null}
          <View style={styles.headerText}>
            <Text style={styles.name}>
              {[data.firstName, data.lastName].filter(Boolean).join(' ')}
            </Text>
            {data.title ? <Text style={styles.jobTitle}>{data.title}</Text> : null}
          </View>
        </View>

        {/* Contact */}
        <View style={styles.contactRow}>
          {data.phone ? <Text style={styles.contactItem}>{data.phone}</Text> : null}
          {data.email ? <Text style={styles.contactItem}>{data.email}</Text> : null}
          {data.location ? <Text style={styles.contactItem}>{data.location}</Text> : null}
          {data.website ? (
            <Link src={data.website.startsWith('http') ? data.website : `https://${data.website}`}>
              <Text style={styles.contactItem}>{data.website}</Text>
            </Link>
          ) : null}
        </View>

        {/* Personal info (country-dependent) */}
        {personalItems.length > 0 && (
          <View style={styles.personalRow}>
            {personalItems.map((item, i) => (
              <Text key={i} style={styles.personalItem}>{item}</Text>
            ))}
          </View>
        )}

        {/* Description */}
        {data.description ? (
          <View>
            <Text style={styles.sectionTitle}>{t('sectionDescription')}</Text>
            <Text style={styles.description}>{data.description}</Text>
          </View>
        ) : null}

        {/* Two-column main */}
        <View style={styles.twoCol}>
          <View style={styles.colMain}>
            {data.experiences?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionExperience')}</Text>
                {data.experiences.map((exp) => {
                  const { company, city } = splitCompanyCity(exp.company);
                  return (
                    <View key={exp.id} style={styles.job} wrap={false}>
                      <Text style={styles.jobTitleLine}>{exp.title}</Text>
                      {company ? <Text style={styles.jobCompany}>{company}</Text> : null}
                      {city ? <Text style={styles.jobCity}>{city}</Text> : null}
                      {exp.period ? <Text style={styles.jobPeriod}>{exp.period}</Text> : null}
                      {exp.bullets?.filter(Boolean).map((b, i) => (
                        <Bullet key={i} styles={styles}>{b}</Bullet>
                      ))}
                      {exp.result ? (
                        <Text style={styles.jobResult}>{t('keyResult')} : {exp.result}</Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            )}

            {data.educations?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionEducations')}</Text>
                {data.educations.map((edu) => (
                  <View key={edu.id} style={styles.edu} wrap={false}>
                    <Text style={styles.eduDegree}>{edu.degree}</Text>
                    {edu.school ? <Text style={styles.eduSchool}>{edu.school}</Text> : null}
                    {edu.description ? <Text style={styles.eduDescription}>{edu.description}</Text> : null}
                  </View>
                ))}
              </View>
            )}
          </View>

          <View style={styles.colSide}>
            {data.softSkills?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionSoftSkills')}</Text>
                {data.softSkills.filter(Boolean).map((s, i) => (
                  <Bullet key={i} styles={styles}>{s}</Bullet>
                ))}
              </View>
            )}
            {data.tools?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionTools')}</Text>
                {data.tools.filter(Boolean).map((tool, i) => (
                  <Bullet key={i} styles={styles}>{tool}</Bullet>
                ))}
              </View>
            )}
            {data.certifications?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionCertifications')}</Text>
                {data.certifications.filter(Boolean).map((cert, i) => (
                  <Bullet key={i} styles={styles}>{cert}</Bullet>
                ))}
              </View>
            )}
            {data.languages?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionLanguages')}</Text>
                {data.languages.map((l, i) => (
                  <View key={i} style={styles.langRow}>
                    <Text style={styles.langName}>{l.name} :</Text>
                    <Text style={styles.langLevel}>{l.level}</Text>
                  </View>
                ))}
              </View>
            )}
            {data.interests?.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>{t('sectionInterests')}</Text>
                {data.interests.map((int, i) => (
                  <View key={i} style={styles.interestItem}>
                    <Text style={styles.interestTitle}>{int.title}</Text>
                    {int.text ? <Text style={styles.interestText}>{int.text}</Text> : null}
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}
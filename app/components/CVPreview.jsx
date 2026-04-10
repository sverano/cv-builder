'use client';

import { forwardRef } from 'react';
import ElegantTemplate from './templates/ElegantTemplate';
import ModernTemplate from './templates/ModernTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import CorporateTemplate from './templates/CorporateTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';
import TechTemplate from './templates/TechTemplate';
import ATSTemplate from './templates/ATSTemplate';
import ConsultingTemplate from './templates/ConsultingTemplate';
import AutomationTemplate from './templates/AutomationTemplate';

const TEMPLATES = {
  elegant: ElegantTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  corporate: CorporateTemplate,
  classic: ClassicTemplate,
  executive: ExecutiveTemplate,
  tech: TechTemplate,
  ats: ATSTemplate,
  consulting: ConsultingTemplate,
  automation: AutomationTemplate,
};

const CVPreview = forwardRef(({ data, accentColor, templateId = 'elegant' }, ref) => {
  const Template = TEMPLATES[templateId] || ElegantTemplate;
  return <Template ref={ref} data={data} accentColor={accentColor} />;
});

CVPreview.displayName = 'CVPreview';
export default CVPreview;
import { ToolSeoGuideData } from './types';
import { STATUTORY_PAYROLL_GUIDES_A } from './data/statutoryPayrollGuidesA';
import { STATUTORY_PAYROLL_GUIDES_B } from './data/statutoryPayrollGuidesB';
import { COMPENSATION_GUIDES } from './data/compensationGuides';
import { TALENT_ACQUISITION_GUIDES } from './data/talentAcquisitionGuides';
import { ANALYTICS_PRIVACY_GUIDES } from './data/analyticsPrivacyGuides';
import { TEMPLATE_SEO_GUIDES } from './data/templateGuides';

export const TOOL_SEO_GUIDES: Record<string, ToolSeoGuideData> = {
  ...STATUTORY_PAYROLL_GUIDES_A,
  ...STATUTORY_PAYROLL_GUIDES_B,
  ...COMPENSATION_GUIDES,
  ...TALENT_ACQUISITION_GUIDES,
  ...ANALYTICS_PRIVACY_GUIDES,
};

export { TEMPLATE_SEO_GUIDES };

export function getToolSeoGuide(toolId: string): ToolSeoGuideData | undefined {
  return TOOL_SEO_GUIDES[toolId];
}

export function getTemplateSeoGuide(templateId: string): ToolSeoGuideData | undefined {
  return TEMPLATE_SEO_GUIDES[templateId];
}

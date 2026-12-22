import { ACTIONS_CONTENT_DEMOS } from './actionsContentDemos';
import { FEEDBACK_FORMS_NAV_DEMOS } from './feedbackFormsNavDemos';
import { LAYOUT_DEMOS } from './layoutDemos';
import { OVERLAYS_MEDIA_DEMOS } from './overlaysMediaDemos';
import type { ComponentDemoEntry } from './types';

export const COMPONENT_DEMOS: Record<string, ComponentDemoEntry> = {
  ...ACTIONS_CONTENT_DEMOS,
  ...LAYOUT_DEMOS,
  ...FEEDBACK_FORMS_NAV_DEMOS,
  ...OVERLAYS_MEDIA_DEMOS,
};

export * from './types';

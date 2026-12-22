import type { ComponentType } from 'react';
import type { ViewportPreset } from '../components/PreviewStage';

export interface ComponentDemoProps {
  viewport: ViewportPreset;
}

export type ComponentDemoEntry = ComponentType<ComponentDemoProps>;

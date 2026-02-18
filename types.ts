import React from 'react';

export interface EvaluationResult {
  metric: string;
  score: number;
  explanation: string;
  recommendation: string;
}

export interface EvaluationResponse {
  totalScore: number;
  evaluations: EvaluationResult[];
  summary: string;
}

export interface InfrastructureConfig {
  provider: 'aws' | 'azure' | 'gcp';
  serviceType: string;
  requirements: string;
  scale: 'small' | 'medium' | 'large';
}

export enum AppRoute {
  DASHBOARD = '/',
  INFRASTRUCTURE = '/infrastructure',
  TOOLBOX = '/toolbox',
  PIPELINES = '/pipelines',
  EVALUATIONS = '/evaluations',
  AI_PLAYGROUND = '/playground',
  MONITORING = '/monitoring',
  SETTINGS = '/settings'
}

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: AppRoute;
}
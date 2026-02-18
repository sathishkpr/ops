import React from 'react';
import { 
  LayoutDashboard, 
  Cloud, 
  GitBranch, 
  ShieldCheck, 
  Terminal, 
  Activity, 
  Settings,
  Zap,
  Wrench,
  Cpu,
  Database
} from 'lucide-react';
import { AppRoute, NavItem } from './types';

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: AppRoute.DASHBOARD },
  { label: 'Infrastructure', icon: <Cloud size={20} />, path: AppRoute.INFRASTRUCTURE },
  { label: 'Engineer Toolbox', icon: <Wrench size={20} />, path: AppRoute.TOOLBOX },
  { label: 'CI/CD Pipelines', icon: <GitBranch size={20} />, path: AppRoute.PIPELINES },
  { label: 'AI Evaluations', icon: <ShieldCheck size={20} />, path: AppRoute.EVALUATIONS },
  { label: 'AI Playground', icon: <Terminal size={20} />, path: AppRoute.AI_PLAYGROUND },
  { label: 'Observability', icon: <Activity size={20} />, path: AppRoute.MONITORING },
  { label: 'Settings', icon: <Settings size={20} />, path: AppRoute.SETTINGS },
];

export const MOCK_CHART_DATA = [
  { name: 'Mon', cost: 400, efficiency: 80, tokens: 2400 },
  { name: 'Tue', cost: 300, efficiency: 90, tokens: 1398 },
  { name: 'Wed', cost: 200, efficiency: 95, tokens: 9800 },
  { name: 'Thu', cost: 278, efficiency: 70, tokens: 3908 },
  { name: 'Fri', cost: 189, efficiency: 85, tokens: 4800 },
  { name: 'Sat', cost: 239, efficiency: 92, tokens: 3800 },
  { name: 'Sun', cost: 349, efficiency: 88, tokens: 4300 },
];
// The whole dashboard is built from this JSON structure.
// A dashboard has categories, and each category holds multiple widgets.
// This is the single source of truth the Redux store is seeded from.

export type WidgetType = 'donut' | 'bar' | 'empty' | 'text';

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export interface BarSegment {
  label: string;
  value: number;
  color: string;
}

export interface Widget {
  id: string;
  name: string;
  text: string;
  type: WidgetType;
  // Optional chart payloads – only used by the matching widget type.
  total?: number;
  totalLabel?: string;
  donut?: DonutSlice[];
  bars?: BarSegment[];
}

export interface Category {
  id: string;
  name: string;
  // Tab label shown in the "Add Widget" side panel.
  tab: string;
  // Every widget ever known for this category (seed + user-added).
  widgets: Widget[];
  // Which widget ids are currently shown on the dashboard.
  activeIds: string[];
}

export interface DashboardData {
  categories: Category[];
}

export const dashboardData: DashboardData = {
  categories: [
    {
      id: 'cspm',
      name: 'CSPM Executive Dashboard',
      tab: 'CSPM',
      activeIds: ['cloud-accounts', 'cloud-account-risk'],
      widgets: [
        {
          id: 'cloud-accounts',
          name: 'Cloud Accounts',
          text: 'Connected vs not-connected cloud accounts.',
          type: 'donut',
          total: 2,
          totalLabel: 'Total',
          donut: [
            { label: 'Connected', value: 2, color: '#6366f1' },
            { label: 'Not Connected', value: 2, color: '#c7d2fe' },
          ],
        },
        {
          id: 'cloud-account-risk',
          name: 'Cloud Account Risk Assessment',
          text: 'Risk posture across all connected cloud accounts.',
          type: 'donut',
          total: 9659,
          totalLabel: 'Total',
          donut: [
            { label: 'Failed', value: 1689, color: '#ef4444' },
            { label: 'Warning', value: 681, color: '#f59e0b' },
            { label: 'Not available', value: 36, color: '#9ca3af' },
            { label: 'Passed', value: 7253, color: '#22c55e' },
          ],
        },
      ],
    },
    {
      id: 'cwpp',
      name: 'CWPP Dashboard',
      tab: 'CWPP',
      activeIds: ['namespace-alerts', 'workload-alerts'],
      widgets: [
        {
          id: 'namespace-alerts',
          name: 'Top 5 Namespace Specific Alerts',
          text: 'No Graph data available!',
          type: 'empty',
        },
        {
          id: 'workload-alerts',
          name: 'Workload Alerts',
          text: 'No Graph data available!',
          type: 'empty',
        },
      ],
    },
    {
      id: 'registry',
      name: 'Registry Scan',
      tab: 'Image',
      activeIds: ['image-risk', 'image-security'],
      widgets: [
        {
          id: 'image-risk',
          name: 'Image Risk Assessment',
          text: '1470 Total Vulnerabilities',
          type: 'bar',
          total: 1470,
          totalLabel: 'Total Vulnerabilities',
          bars: [
            { label: 'Critical', value: 9, color: '#7f1d1d' },
            { label: 'High', value: 150, color: '#ef4444' },
            { label: 'Medium', value: 811, color: '#f59e0b' },
            { label: 'Low', value: 500, color: '#fcd34d' },
          ],
        },
        {
          id: 'image-security',
          name: 'Image Security Issues',
          text: '2 Total Images',
          type: 'bar',
          total: 2,
          totalLabel: 'Total Images',
          bars: [
            { label: 'Critical', value: 2, color: '#7f1d1d' },
            { label: 'High', value: 2, color: '#ef4444' },
            { label: 'Medium', value: 0, color: '#f59e0b' },
            { label: 'Low', value: 0, color: '#fcd34d' },
          ],
        },
      ],
    },
    {
      id: 'ticket',
      name: 'Ticket Dashboard',
      tab: 'Ticket',
      activeIds: [],
      widgets: [],
    },
  ],
};

import { ArrowUpRight, Download } from 'lucide-react';
import { DashboardTab, PortfolioData } from '../../types/portfolio';
import { calculateProfileCompleteness, exportPortfolioJson } from '../../utils/storage';

interface OverviewViewProps {
  data: PortfolioData;
  onNavigateTab: (tab: DashboardTab) => void;
  onViewPublic: () => void;
}

export function OverviewView({
  data,
  onNavigateTab,
  onViewPublic,
}: OverviewViewProps) {
  const publishedCount = data.projects.filter((p) => p.published).length;
  const draftCount = data.projects.filter((p) => !p.published).length;
  const unreadCount = data.messages.filter((m) => !m.read).length;
  const completeness = calculateProfileCompleteness(data);

  const metrics = [
    {
      label: 'Published Projects',
      value: String(publishedCount).padStart(2, '0'),
      action: () => onNavigateTab('projects'),
      hint: 'Live on public site',
    },
    {
      label: 'Draft Projects',
      value: String(draftCount).padStart(2, '0'),
      action: () => onNavigateTab('projects'),
      hint: 'Hidden from visitors',
    },
    {
      label: 'Profile Completeness',
      value: `${completeness.percent}%`,
      action: () => onNavigateTab('profile'),
      hint: `${completeness.missing.length} items optional/remaining`,
    },
    {
      label: 'Contact Inquiries',
      value: String(data.messages.length).padStart(2, '0'),
      action: () => onNavigateTab('messages'),
      hint: unreadCount > 0 ? `${unreadCount} unread` : 'Inbox up to date',
    },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 hairline-b">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">Overview</p>
          <h1 className="font-display text-3xl md:text-5xl text-primary">
            Portfolio Studio
          </h1>
          <p className="mt-2 text-sm text-secondary">
            Real data from your browser workspace. No fabricated analytics or visitor counts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => exportPortfolioJson(data)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-strong hover:border-accent text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>
          <button
            type="button"
            onClick={onViewPublic}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs bg-accent hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Real KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-canvas-alt hairline">
        {metrics.map((metric) => (
          <button
            key={metric.label}
            type="button"
            onClick={metric.action}
            className="bg-surface hover:bg-surface-elevated transition-colors p-6 text-left cursor-pointer"
          >
            <p className="text-xs text-secondary">{metric.label}</p>
            <p className="mt-4 font-display text-4xl md:text-5xl text-primary tabular-nums">
              {metric.value}
            </p>
            <p className="mt-2 text-xs text-secondary">{metric.hint}</p>
          </button>
        ))}
      </div>

      {/* Completeness Details + Recent Changes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-sm font-medium text-primary pb-4 hairline-b">
            Profile Checklist
          </h2>
          {completeness.missing.length === 0 ? (
            <p className="text-sm text-secondary">
              Every profile and content field is filled out.
            </p>
          ) : (
            <ul className="divide-subtle">
              {completeness.missing.map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-center justify-between text-sm"
                >
                  <span className="text-primary">{item}</span>
                  <span className="text-xs text-accent">Not added</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-sm font-medium text-primary pb-4 hairline-b">
            Recent Content Changes
          </h2>
          {data.activity.length === 0 ? (
            <p className="text-sm text-secondary">
              No edits recorded yet. Changes you save will appear here.
            </p>
          ) : (
            <ul className="divide-subtle">
              {data.activity.slice(0, 7).map((entry) => (
                <li
                  key={entry.id}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-primary truncate">{entry.action}</p>
                    <p className="text-xs text-secondary mt-0.5">{entry.section}</p>
                  </div>
                  <span className="font-mono-tech text-[11px] text-secondary shrink-0">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Recent Inquiries Preview */}
      <div className="pt-4">
        <div className="flex items-center justify-between pb-4 hairline-b">
          <h2 className="text-sm font-medium text-primary">Recent Contact Inquiries</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('messages')}
            className="text-xs text-accent hover:underline cursor-pointer"
          >
            Open Inbox
          </button>
        </div>
        {data.messages.length === 0 ? (
          <p className="py-8 text-sm text-secondary">
            No contact messages yet. Submissions from the public contact form appear here.
          </p>
        ) : (
          <ul className="divide-subtle">
            {data.messages.slice(0, 4).map((msg) => (
              <li
                key={msg.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm text-primary truncate">
                    {msg.subject}
                    {!msg.read && (
                      <span className="ml-2 text-xs text-accent">Unread</span>
                    )}
                  </p>
                  <p className="text-xs text-secondary mt-0.5">
                    {msg.name} · {msg.email}
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] text-secondary shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Check, Mail, Trash2 } from 'lucide-react';
import { ContactMessage } from '../../types/portfolio';
import { ConfirmDialog } from '../../components/ConfirmDialog';

interface MessagesViewProps {
  messages: ContactMessage[];
  onToggleRead: (id: string) => void;
  onDelete: (id: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function MessagesView({
  messages,
  onToggleRead,
  onDelete,
  onNotify,
}: MessagesViewProps) {
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);

  return (
    <div className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b">
        <p className="font-mono-tech text-xs text-accent mb-2">Messages</p>
        <h1 className="font-display text-3xl md:text-4xl text-primary">
          Contact Inbox
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Inquiries submitted through the public contact form on this browser.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="py-16 px-8 hairline bg-surface text-center">
          <p className="font-display text-2xl text-primary">Inbox is empty</p>
          <p className="mt-2 text-sm text-secondary">
            Messages submitted from the contact section will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="divide-subtle hairline-t hairline-b">
          {messages.map((msg) => (
            <article key={msg.id} className="py-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
                    <span className="text-primary">{msg.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{msg.email}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tech">
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                    {!msg.read && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-accent">Unread</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-2xl text-primary mt-2">
                    {msg.subject}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleRead(msg.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-strong text-secondary hover:text-primary cursor-pointer whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{msg.read ? 'Mark Unread' : 'Mark Read'}</span>
                  </button>
                  <a
                    href={`mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                    className="p-2 border border-strong text-secondary hover:text-accent"
                    aria-label={`Reply to ${msg.name}`}
                    title="Reply via Email"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(msg)}
                    aria-label="Delete message"
                    className="p-2 border border-strong text-secondary hover:text-accent cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-primary whitespace-pre-line max-w-3xl">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message?"
        message={`Delete the inquiry "${deleteTarget?.subject ?? ''}" from ${deleteTarget?.name ?? ''}?`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify('Message deleted.');
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}

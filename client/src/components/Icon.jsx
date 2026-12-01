import { BookOpen, Mail, MessageCircle, Paperclip, Printer, Send, ShieldCheck } from 'lucide-react';

// Icon names come from the API data. Keep in sync with the server's guide schema.
const ICONS = {
  book: BookOpen,
  mail: Mail,
  message: MessageCircle,
  paperclip: Paperclip,
  printer: Printer,
  send: Send,
  shield: ShieldCheck,
};

export const ICON_LABELS = {
  book: 'ספר',
  mail: 'מעטפה',
  message: 'בועת שיחה',
  paperclip: 'מהדק',
  printer: 'מדפסת',
  send: 'שליחה',
  shield: 'מגן',
};

export function Icon({ name }) {
  const Component = ICONS[name] ?? BookOpen;
  return (
    <span className="icon" aria-hidden="true">
      <Component />
    </span>
  );
}

/** Speech bubble with handset — lucide-react no longer ships brand glyphs. Decorative. */
export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3.5 20.5l1.3-4.1A8.6 8.6 0 1 1 8 19.5z" />
      <path d="M9.1 8.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .5-.2 1.1-.6 1.4-.5.4-1.3.6-2.1.4-1.6-.4-3.5-1.8-4.5-3.4-.7-1.1-.9-2.2-.5-3z" />
    </svg>
  );
}

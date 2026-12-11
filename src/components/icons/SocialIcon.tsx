import type { SocialName } from "@/src/data/site";

const paths: Record<SocialName, string> = {
  facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8v2.4H8v3h2.5V21h3Z",
  instagram:
    "M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm0 5.4a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm3.6-6.5a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM16 4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Zm2.6 12a2.6 2.6 0 0 1-2.6 2.6H8A2.6 2.6 0 0 1 5.4 16V8A2.6 2.6 0 0 1 8 5.4h8A2.6 2.6 0 0 1 18.6 8v8Z",
  x: "M17.2 4h2.6l-5.7 6.5L20.8 20h-5.2l-4.1-5.3L6.8 20H4.2l6.1-7L3.9 4h5.3l3.7 4.9L17.2 4Zm-.9 14.4h1.4L8.5 5.5H7l9.3 12.9Z",
  linkedin:
    "M6.9 8.8H4.2V19h2.7V8.8ZM5.6 4.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM19.8 13.4c0-2.8-.6-4.8-3.8-4.8-1.5 0-2.6.8-3 1.6V8.8h-2.6V19H13v-5c0-1.3.3-2.6 1.9-2.6s1.6 1.5 1.6 2.7V19h2.7l.6-5.6Z",
};

export default function SocialIcon({ name }: { name: SocialName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

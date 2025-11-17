import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M5.12132 3.70711C5.51184 3.31658 6.02498 3.12134 6.55744 3.12134H17.4426C17.975 3.12134 18.4882 3.31658 18.8787 3.70711L21.2929 6.12132C21.6834 6.51184 21.8787 7.02498 21.8787 7.55744V18.4426C21.8787 18.975 21.6834 19.4882 21.2929 19.8787L18.8787 22.2929C18.4882 22.6834 17.975 22.8787 17.4426 22.8787H6.55744C6.02498 22.8787 5.51184 22.6834 5.12132 22.2929L2.70711 19.8787C2.31658 19.4882 2.12134 18.975 2.12134 18.4426V7.55744C2.12134 7.02498 2.31658 6.51184 2.70711 6.12132L5.12132 3.70711Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 8.5H15.5V15.5H8.5V8.5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

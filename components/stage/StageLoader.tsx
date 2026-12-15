'use client';

import dynamic from 'next/dynamic';

/** WebGL only exists in the browser, so the stage is never rendered on the server. */
export const StageLoader = dynamic(() => import('./Stage'), { ssr: false });

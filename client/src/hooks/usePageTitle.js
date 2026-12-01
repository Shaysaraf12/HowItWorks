import { useEffect } from 'react';

const SITE_NAME = 'איך זה עובד';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}

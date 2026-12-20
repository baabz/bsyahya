import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultSiteContent } from '@/data/defaultContent';
import { getSiteContent, saveSiteContent } from '@/services/api';
import type { SiteContent } from '@/types/content';

interface ContentContextValue {
  content: SiteContent;
  loading: boolean;
  updateContent: (next: SiteContent) => Promise<{ mode: 'api' | 'local'; data: SiteContent }>;
  refreshContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [loading, setLoading] = useState(true);

  const refreshContent = async () => {
    setLoading(true);
    try {
      const data = await getSiteContent();
      setContent(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshContent();
  }, []);

  const updateContent = async (next: SiteContent) => {
    const result = await saveSiteContent(next);
    setContent(result.data);
    return result;
  };

  return (
    <ContentContext.Provider value={{ content, loading, updateContent, refreshContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within ContentProvider');
  }
  return ctx;
}

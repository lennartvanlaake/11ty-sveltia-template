export type SiteSettings = {
  title: string;
  description: string;
  url?: string;
};

export type NavEntry = {
  url: string;
  data: {
    eleventyNavigation?: {
      title?: string;
    };
  };
};

export type PageData = {
  title?: string;
  description?: string;
  section?: string;
  content?: string;
  page: {
    url: string;
    date: Date;
  };
  collections: {
    nav: NavEntry[];
  };
  settings: SiteSettings;
  eleventy: {
    generator: string;
  };
};
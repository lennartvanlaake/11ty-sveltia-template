export type SiteSettings = {
  title: string;
  description: string;
  url?: string;
};

export type Helpers = {
  slug: (value: unknown) => string;
  readableDate: (value: unknown) => string;
  machineDate: (value: unknown) => string;
};

export type NavEntry = {
  url: string;
  data: {
    eleventyNavigation?: {
      title?: string;
    };
  };
};

export type Ingredient = {
  item: string;
  amount: string;
};

export type CollectionItem = {
  url: string;
  date: Date;
  data: {
    title?: string;
    author?: string;
    image?: string;
    imageAltText?: string;
    name?: string;
    description?: string;
    latitude?: number;
    longitude?: number;
    ingredients?: Ingredient[];
    steps?: string[];
    prepTime?: string;
    cookTime?: string;
    servings?: number;
  };
};

export type PageData = {
  title?: string;
  description?: string;
  section?: string;
  summary?: string;
  author?: string;
  image?: string;
  imageAltText?: string;
  name?: string;
  content?: string;
  latitude?: number;
  longitude?: number;
  ingredients?: Ingredient[];
  steps?: string[];
  prepTime?: string;
  cookTime?: string;
  servings?: number;
  page: {
    url: string;
    date: Date;
  };
  collections: {
    nav: NavEntry[];
    post: CollectionItem[];
    author: CollectionItem[];
    recipe: CollectionItem[];
    pages: CollectionItem[];
    myAuthors: Record<string, CollectionItem[]>;
  };
  settings: SiteSettings;
  helpers: Helpers;
  eleventy: {
    generator: string;
  };
};

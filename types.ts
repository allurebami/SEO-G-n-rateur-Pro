export interface SeoData {
  mainKeyword: string;
  slug: string;
  metaDescription: {
    short: string;
    medium: string;
    long: string;
  };
  subtitles: string[];
  tags: string[];
  linkedinPost: string;
}

export interface LoadingState {
  isLoading: boolean;
  message: string;
}
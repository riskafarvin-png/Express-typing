
export enum Language {
  ENGLISH = 'English',
  TAMIL = 'Tamil'
}

export interface TranslationResult {
  translatedText: string;
  detectedLanguage?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Slide {
  id: string;
  type: 'code' | 'title' | 'text';
  content: CodeSlideContent | TitleSlideContent | TextSlideContent;
}

export interface CodeSlideContent {
  code: string;
  language: string;
  title?: string;
  lineNumbers?: boolean;
}

export interface TitleSlideContent {
  title: string;
  subtitle?: string;
}

export interface TextSlideContent {
  text: string;
  title?: string;
}

export interface ThemeConfig {
  background: string;
  foreground: string;
  accent: string;
  fontFamily: string;
  codeFontFamily: string;
}

export const DEFAULT_THEME: ThemeConfig = {
  background: '#1e1e1e',
  foreground: '#ffffff',
  accent: '#007acc',
  fontFamily: 'Arial, sans-serif',
  codeFontFamily: 'Consolas, Monaco, monospace'
};

export interface ColorTheme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
}

export interface IColor {
  primary: string;
  secondary: string;
  accent: string;
}

export interface ISlide {
  uid: string;
  title: string;
  text?: string;
  number?: number;
  bullets?: string[];
  icon?: string;
}

export type Backgrounds = typeof BACKGROUNDS[number];

export interface State {
  selectedIdx: number;
  user: {
    headshot: string;
    name: string;
    handle: string;
  };
  theme: {
    background: Backgrounds;
    colors: IColor;
  };
  slides: ISlide[];
}

export const BACKGROUNDS = ['dots','circle','triangle','blobs','waves','grid','hexagons','stars'] as const;


export type BackgroundPattern = 'dots' | 'grid' | 'waves' | 'none';

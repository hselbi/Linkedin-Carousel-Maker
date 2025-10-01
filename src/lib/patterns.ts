export interface Pattern {
  name: string;
  svg: string;
}

export const generatePattern = (primary: string): string => {
  // Convert rgb to encoded format
  const encodeColor = (color: string) => {
    return color
      .replace(/\(/g, "%28")
      .replace(/\)/g, "%29")
      .replace(/ /g, "%20")
      .replace(/,/g, "%2C");
  };

  const encoded = encodeColor(primary);

  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='448' height='568' viewBox='0 0 448 568' fill='none'%3E%3Cg opacity='0.5'%3E%3Ccircle cx='50' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='50' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='100' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='150' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='200' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='250' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='300' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='350' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='400' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='450' r='4' fill='${encoded}'/%3E%3Ccircle cx='50' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='100' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='150' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='200' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='250' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='300' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='350' cy='500' r='4' fill='${encoded}'/%3E%3Ccircle cx='400' cy='500' r='4' fill='${encoded}'/%3E%3C/g%3E%3C/svg%3E`;
};

export const BACKGROUND_PATTERNS = {
  dots: (color: string) =>
    `data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='${encodeURIComponent(
      color
    )}' opacity='0.3'/%3E%3C/svg%3E`,
  grid: (color: string) =>
    `data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 40 0 L 0 0 0 40' fill='none' stroke='${encodeURIComponent(
      color
    )}' stroke-width='1' opacity='0.1'/%3E%3C/svg%3E`,
  waves: (color: string) =>
    `data:image/svg+xml,%3Csvg width='100' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q 25 0, 50 10 T 100 10' stroke='${encodeURIComponent(
      color
    )}' fill='none' opacity='0.2'/%3E%3C/svg%3E`,
  none: () => "none",
};

export const COLOR_THEMES = {
  rose: {
    name: "Rose",
    primary: "rgb(244, 63, 94)",
    secondary: "rgb(251, 113, 133)",
    accent: "rgb(255, 228, 230)",
    background: "rgb(255, 241, 242)",
  },
  blue: {
    name: "Blue",
    primary: "rgb(59, 130, 246)",
    secondary: "rgb(96, 165, 250)",
    accent: "rgb(219, 234, 254)",
    background: "rgb(239, 246, 255)",
  },
  purple: {
    name: "Purple",
    primary: "rgb(168, 85, 247)",
    secondary: "rgb(192, 132, 252)",
    accent: "rgb(233, 213, 255)",
    background: "rgb(250, 245, 255)",
  },
  green: {
    name: "Green",
    primary: "rgb(34, 197, 94)",
    secondary: "rgb(74, 222, 128)",
    accent: "rgb(220, 252, 231)",
    background: "rgb(240, 253, 244)",
  },
  orange: {
    name: "Orange",
    primary: "rgb(249, 115, 22)",
    secondary: "rgb(251, 146, 60)",
    accent: "rgb(255, 237, 213)",
    background: "rgb(255, 247, 237)",
  },
  slate: {
    name: "Slate",
    primary: "rgb(100, 116, 139)",
    secondary: "rgb(148, 163, 184)",
    accent: "rgb(241, 245, 249)",
    background: "rgb(248, 250, 252)",
  },
};

export const THEMES = [
  {
    primary: "rgb(74, 79, 199)",
    secondary: "rgb(121, 123, 150)",
    accent: "rgb(255, 255, 255)",
  },
  {
    primary: "rgb(235, 84, 111)",
    secondary: "rgb(34, 2, 87)",
    accent: "rgb(255, 255, 255)",
  },
  {
    primary: "rgb(23, 61, 78)",
    secondary: "rgb(52, 175, 158)",
    accent: "rgb(225, 241, 241)",
  },
  {
    primary: "rgb(231, 76, 60)",
    secondary: "rgb(44, 62, 80)",
    accent: "rgb(242, 243, 244)",
  },
  {
    primary: "rgb(108, 133, 105)",
    secondary: "rgb(151, 165, 138)",
    accent: "rgb(247, 255, 229)",
  },
  {
    primary: "rgb(58, 166, 185)",
    secondary: "rgb(129, 163, 157)",
    accent: "rgb(246, 255, 253)",
  },
  {
    primary: "rgb(0, 28, 48)",
    secondary: "rgb(23, 107, 135)",
    accent: "rgb(245, 254, 254)",
  },
  {
    primary: "rgb(255, 102, 102)",
    secondary: "rgb(255, 137, 137)",
    accent: "rgb(255, 248, 243)",
  },
  {
    primary: "rgb(63, 35, 5)",
    secondary: "rgb(180, 174, 155)",
    accent: "rgb(245, 245, 245)",
  },
  {
    primary: "rgb(74, 85, 162)",
    secondary: "rgb(120, 149, 203)",
    accent: "rgb(236, 246, 255)",
  },
  {
    primary: "rgb(166, 62, 68)",
    secondary: "rgb(150, 109, 98)",
    accent: "rgb(253, 253, 253)",
  },
  {
    primary: "rgb(44, 59, 80)",
    secondary: "rgb(100, 140, 178)",
    accent: "rgb(243, 246, 249)",
  },
  {
    primary: "rgb(196, 122, 45)",
    secondary: "rgb(123, 153, 127)",
    accent: "rgb(253, 251, 239)",
  },
  {
    primary: "rgb(78, 156, 106)",
    secondary: "rgb(238, 165, 60)",
    accent: "rgb(249, 244, 235)",
  },
  {
    primary: "rgb(109, 29, 84)",
    secondary: "rgb(166, 62, 109)",
    accent: "rgb(248, 244, 248)",
  },
  {
    primary: "rgb(166, 114, 57)",
    secondary: "rgb(91, 119, 107)",
    accent: "rgb(254, 249, 242)",
  },
  {
    primary: "rgb(44, 72, 104)",
    secondary: "rgb(74, 137, 193)",
    accent: "rgb(245, 249, 253)",
  },
  {
    primary: "rgb(140, 98, 102)",
    secondary: "rgb(216, 161, 141)",
    accent: "rgb(250, 247, 247)",
  },
  {
    primary: "rgb(138, 40, 42)",
    secondary: "rgb(194, 75, 77)",
    accent: "rgb(253, 249, 249)",
  },
  {
    primary: "rgb(60, 53, 80)",
    secondary: "rgb(125, 138, 176)",
    accent: "rgb(247, 247, 251)",
  },
  {
    primary: "rgb(142, 110, 30)",
    secondary: "rgb(199, 165, 66)",
    accent: "rgb(250, 248, 236)",
  },
  {
    primary: "rgb(179, 40, 36)",
    secondary: "rgb(82, 101, 111)",
    accent: "rgb(248, 249, 250)",
  },
  {
    primary: "rgb(60, 30, 79)",
    secondary: "rgb(150, 88, 161)",
    accent: "rgb(247, 242, 250)",
  },
  {
    primary: "rgb(122, 60, 56)",
    secondary: "rgb(185, 130, 123)",
    accent: "rgb(255, 245, 245)",
  },
];

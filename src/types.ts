export interface MibboThought {
  id: string;
  situation: string;
  reaction: string;
  category: 'irl' | 'internet' | 'thought' | 'lore';
}

export interface CharacterTrait {
  title: string;
  description: string;
  tag: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

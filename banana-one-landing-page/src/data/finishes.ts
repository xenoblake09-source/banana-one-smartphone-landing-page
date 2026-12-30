export type Finish = 'gold' | 'titanium' | 'midnight' | 'arctic';

export interface FinishSpec {
  id: Finish;
  name: string;
  material: string;
  description: string;
  swatch: string;
  /** Seven metallic gradient stops for the titanium rail. */
  frame: string[];
  /** Back glass gradient, light to deep. */
  glass: [string, string, string];
  /** Tonal colour of the emblem on the back. */
  mark: string;
  /** Stage background behind the product. */
  stage: string;
  onStage: 'dark' | 'light';
}

export const FINISHES: Record<Finish, FinishSpec> = {
  gold: {
    id: 'gold',
    name: 'Banana Gold',
    material: 'Signature satin finish',
    description: 'Our signature. A warm, ripe yellow under satin glass, ringed by a champagne titanium rail.',
    swatch: 'linear-gradient(135deg,#FFEC8F 0%,#F5BF1F 60%,#FFE169 100%)',
    frame: ['#FFF0B8', '#B48D28', '#FFF5CC', '#E0B84B', '#FBE492', '#9A741A', '#EDCD70'],
    glass: ['#FFE477', '#F8C928', '#E7A90A'],
    mark: '#B98300',
    stage: 'radial-gradient(120% 90% at 50% 30%,#FFF4C2 0%,#FFE175 55%,#F7C530 100%)',
    onStage: 'dark',
  },
  titanium: {
    id: 'titanium',
    name: 'Titanium Silver',
    material: 'Brushed Grade 5 titanium',
    description: 'The raw elegance of brushed titanium. Cool, quiet and made to catch the light.',
    swatch: 'linear-gradient(135deg,#F4F5F7 0%,#A7AEB6 55%,#E3E6E9 100%)',
    frame: ['#EEF0F2', '#868D95', '#F7F8F9', '#B9BFC6', '#E6E9EC', '#7B818A', '#D3D7DB'],
    glass: ['#E1E4E7', '#C8CDD2', '#A7ADB4'],
    mark: '#8A9199',
    stage: 'radial-gradient(120% 90% at 50% 30%,#FFFFFF 0%,#E9ECEF 55%,#C8CDD2 100%)',
    onStage: 'dark',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Black',
    material: 'Matte PVD titanium',
    description: 'Deep, light-absorbing matte black with a graphite rail. Stealth, refined.',
    swatch: 'linear-gradient(135deg,#59606A 0%,#0F1114 62%,#2C3036 100%)',
    frame: ['#50565E', '#121417', '#666C75', '#2A2E33', '#474C54', '#0E0F11', '#363B41'],
    glass: ['#2D3137', '#17191D', '#090A0C'],
    mark: '#59606A',
    stage: 'radial-gradient(120% 90% at 50% 30%,#3A4048 0%,#181A1E 55%,#08090B 100%)',
    onStage: 'light',
  },
  arctic: {
    id: 'arctic',
    name: 'Arctic White',
    material: 'Satin ceramic glass',
    description: 'Snow-soft satin glass and a polished silver rail. Pure, calm and luminous.',
    swatch: 'linear-gradient(135deg,#FFFFFF 0%,#D9DFE7 100%)',
    frame: ['#FFFFFF', '#B4BCC5', '#FFFFFF', '#D8DDE3', '#F9FAFB', '#A7AFB8', '#ECEFF2'],
    glass: ['#FFFFFF', '#F4F6F9', '#DEE5EE'],
    mark: '#B9C1CB',
    stage: 'radial-gradient(120% 90% at 50% 30%,#FFFFFF 0%,#EEF2F8 60%,#D6DEEA 100%)',
    onStage: 'dark',
  },
};

export const FINISH_ORDER: Finish[] = ['gold', 'titanium', 'midnight', 'arctic'];

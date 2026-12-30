import { useState, type ReactNode } from 'react';
import {
  BatteryCharging,
  Bluetooth,
  Calendar,
  Camera,
  ChevronRight,
  CloudSun,
  Flashlight,
  Globe,
  Heart,
  Image,
  Mail,
  Map,
  MessageCircle,
  Moon,
  Music,
  NotebookPen,
  Phone,
  Play,
  Settings,
  Sun,
  Wallet,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { PHOTOS, photo } from '../../data/media';
import { cn } from '../../utils/cn';
import { BananaMark } from '../brand/BananaLogo';
import { CurveClock } from './CurveClock';
import { Wallpaper } from './PhoneFront';

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={cn('absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[8cqw] pt-[4.5cqw] text-[4cqw] font-semibold', dark ? 'text-ink' : 'text-white')}>
      <span>10:24</span>
      <span className="flex items-center gap-[1.6cqw]">
        <Wifi className="h-[4.4cqw] w-[4.4cqw]" />
        <span className="flex h-[3.4cqw] w-[7.5cqw] rounded-[1cqw] border border-current p-[0.4cqw]">
          <span className="w-4/5 rounded-[0.5cqw] bg-current" />
        </span>
      </span>
    </div>
  );
}

function AppIcon({ icon: Icon, bg, label }: { icon: LucideIcon; bg: string; label?: string }) {
  return (
    <span className="flex flex-col items-center gap-[1.4cqw]">
      <span className="grid h-[16cqw] w-[16cqw] place-items-center rounded-[5cqw_8cqw_5cqw_8cqw] text-white shadow-lg" style={{ background: bg }}>
        <Icon className="h-[8cqw] w-[8cqw]" />
      </span>
      {label && <span className="text-[3cqw] text-white/85">{label}</span>}
    </span>
  );
}

const APPS: [string, LucideIcon, string][] = [
  ['Camera', Camera, 'linear-gradient(135deg,#3a3f47,#101114)'],
  ['Photos', Image, 'linear-gradient(135deg,#ffd84a,#ff8a3d)'],
  ['Maps', Map, 'linear-gradient(135deg,#46d19b,#1e8f7a)'],
  ['Calendar', Calendar, 'linear-gradient(135deg,#ff7a7a,#e2475b)'],
  ['Mail', Mail, 'linear-gradient(135deg,#7fa0ff,#4a62d8)'],
  ['Notes', NotebookPen, 'linear-gradient(135deg,#ffe36e,#e7a900)'],
  ['Health', Heart, 'linear-gradient(135deg,#ff8fb0,#e2477e)'],
  ['Wallet', Wallet, 'linear-gradient(135deg,#555b66,#22252b)'],
];

function HomeScreen() {
  return (
    <div className="absolute inset-0 text-white">
      <Wallpaper className="brightness-[0.55]" />
      <StatusBar />
      <div className="relative flex h-full flex-col px-[7cqw] pb-[7cqw] pt-[17cqw]">
        <div className="grid grid-cols-2 gap-[4cqw]">
          <div className="rounded-[7cqw] bg-white p-[5cqw] text-ink">
            <p className="text-[3.4cqw] font-bold uppercase tracking-widest text-ripe">Tuesday</p>
            <p className="font-display text-[17cqw] font-semibold leading-none">14</p>
            <p className="text-[3.2cqw] text-graphite/60">Design review · 11:00</p>
          </div>
          <div className="rounded-[7cqw] bg-white/15 p-[5cqw] backdrop-blur-md">
            <CloudSun className="h-[9cqw] w-[9cqw] text-banana" />
            <p className="mt-[2cqw] font-display text-[11cqw] leading-none">24°</p>
            <p className="text-[3.2cqw] text-white/70">Lisbon · Clear</p>
          </div>
        </div>
        <div className="mt-[4cqw] flex items-center gap-[4cqw] rounded-[7cqw] bg-white/15 p-[4cqw] backdrop-blur-md">
          <span className="grid h-[13cqw] w-[13cqw] place-items-center rounded-[4cqw] bg-banana text-ink">
            <Music className="h-[6.5cqw] w-[6.5cqw]" />
          </span>
          <span className="flex-1">
            <span className="block text-[4cqw] font-semibold">Golden Hour Drive</span>
            <span className="block text-[3.2cqw] text-white/65">Morning mix</span>
          </span>
          <Play className="h-[6cqw] w-[6cqw] fill-white" />
        </div>
        <div className="mt-[8cqw] grid grid-cols-4 gap-y-[5cqw]">
          {APPS.map(([label, icon, bg]) => (
            <AppIcon key={label} icon={icon} bg={bg} label={label} />
          ))}
        </div>
        <div className="mt-auto flex justify-around rounded-[9cqw] bg-white/15 py-[4cqw] backdrop-blur-xl">
          <AppIcon icon={Phone} bg="linear-gradient(135deg,#5ee08a,#1d9c55)" />
          <AppIcon icon={MessageCircle} bg="linear-gradient(135deg,#8aa9ff,#4f6ee8)" />
          <AppIcon icon={Globe} bg="linear-gradient(135deg,#62d4ff,#2b7fd6)" />
          <AppIcon icon={Settings} bg="linear-gradient(135deg,#8d939d,#474b52)" />
        </div>
      </div>
    </div>
  );
}

function LockScreen() {
  return (
    <div className="absolute inset-0 text-white">
      <Wallpaper />
      <StatusBar />
      <CurveClock />
      <div className="relative flex h-full flex-col items-center px-[7cqw] pb-[10cqw]">
        <div className="mt-auto w-full rounded-[6cqw] bg-white/15 p-[4.5cqw] backdrop-blur-xl">
          <div className="flex items-center gap-[2.5cqw] text-[3.2cqw] text-white/70">
            <MessageCircle className="h-[4cqw] w-[4cqw]" /> Maya · now
          </div>
          <p className="mt-[1cqw] text-[4cqw] font-medium">The light is perfect. Bring the camera ✨</p>
        </div>
        <div className="mt-[10cqw] flex w-full justify-between">
          {[Flashlight, Camera].map((Icon, i) => (
            <span key={i} className="grid h-[15cqw] w-[15cqw] place-items-center rounded-full bg-black/50 backdrop-blur-md">
              <Icon className="h-[7cqw] w-[7cqw]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Notification({ icon: Icon, app, time, title, tone }: { icon: LucideIcon; app: string; time: string; title: ReactNode; tone: string }) {
  return (
    <div className="flex gap-[3.5cqw] rounded-[6cqw] bg-white/90 p-[4cqw] text-ink shadow-lg">
      <span className={cn('grid h-[11cqw] w-[11cqw] shrink-0 place-items-center rounded-[3.5cqw] text-white', tone)}>
        <Icon className="h-[5.5cqw] w-[5.5cqw]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex justify-between text-[3cqw] text-graphite/55">
          <span className="font-semibold uppercase tracking-wider">{app}</span>
          <span>{time}</span>
        </span>
        <span className="block text-[3.8cqw] font-medium leading-snug">{title}</span>
      </span>
    </div>
  );
}

function NotificationsScreen() {
  return (
    <div className="absolute inset-0 text-white">
      <Wallpaper className="scale-125 blur-[6cqw] brightness-50" />
      <StatusBar />
      <div className="relative px-[6cqw] pt-[18cqw]">
        <p className="mb-[5cqw] font-display text-[8cqw] font-semibold">Notifications</p>
        <div className="space-y-[3cqw]">
          <Notification icon={MessageCircle} app="Messages" time="now" title="Maya: The light is perfect. Bring the camera ✨" tone="bg-tech" />
          <Notification icon={Calendar} app="Calendar" time="10m" title="Design review starts at 11:00 in Studio B" tone="bg-[#e2475b]" />
          <Notification icon={BatteryCharging} app="Power" time="1h" title="Charged and ready. Have a lovely day." tone="bg-[#1d9c55]" />
          <Notification icon={Image} app="Photos" time="2h" title="A new memory: Golden hour by the lake" tone="bg-ripe" />
          <Notification icon={Map} app="Maps" time="3h" title="22 minutes to the studio, light traffic" tone="bg-graphite" />
        </div>
      </div>
    </div>
  );
}

function CameraScreen() {
  return (
    <div className="absolute inset-0 bg-black text-white">
      <StatusBar />
      <div className="absolute inset-x-0 top-[17cqw] bottom-[58cqw] overflow-hidden">
        <img src={photo(PHOTOS.portraitWarm.id, 700)} alt="" loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-1/2 top-[30%] h-[28cqw] w-[28cqw] -translate-x-1/2 rounded-[6cqw] border-2 border-banana" />
        <span className="absolute left-[4cqw] top-[4cqw] rounded-full bg-black/45 px-[3cqw] py-[1.2cqw] text-[3cqw] font-semibold text-banana">Portrait · 50MP</span>
      </div>
      <div className="absolute inset-x-0 bottom-[8cqw] flex flex-col items-center">
        <div className="flex gap-[3cqw] text-[3.4cqw] font-bold">
          {['0.6×', '1×', '2×', '5×'].map((z, i) => (
            <span
              key={z}
              className={cn('grid h-[11cqw] w-[11cqw] place-items-center rounded-full', i === 1 ? 'bg-banana text-ink' : 'bg-white/12')}
              style={{ transform: `translateY(${(i - 1.5) ** 2 * 2.6}cqw)` }}
            >
              {z}
            </span>
          ))}
        </div>
        <div className="mt-[9cqw] flex w-full items-center justify-around">
          <img src={photo(PHOTOS.mountain.id, 120, 120)} alt="" loading="lazy" className="h-[13cqw] w-[13cqw] rounded-[3cqw_6cqw] object-cover" />
          <span className="grid h-[21cqw] w-[21cqw] place-items-center rounded-full border-[1.2cqw] border-banana">
            <span className="grid h-[16cqw] w-[16cqw] place-items-center rounded-full bg-white">
              <BananaMark className="h-[10cqw] w-[10cqw]" />
            </span>
          </span>
          <span className="grid h-[13cqw] w-[13cqw] place-items-center rounded-[6cqw_3cqw] bg-white/10">
            <Moon className="h-[6cqw] w-[6cqw]" />
          </span>
        </div>
        <p className="mt-[5cqw] font-serif text-[5cqw] italic text-banana">portrait</p>
      </div>
    </div>
  );
}

const TOGGLES: [string, LucideIcon, string][] = [
  ['Wi-Fi', Wifi, 'bg-tech'],
  ['Bluetooth', Bluetooth, 'bg-[#4f6ee8]'],
  ['Smart charging', BatteryCharging, 'bg-[#1d9c55]'],
  ['Night comfort', Moon, 'bg-graphite'],
  ['Auto brightness', Sun, 'bg-ripe'],
];

function SettingsScreen() {
  const [on, setOn] = useState<Record<string, boolean>>({ 'Wi-Fi': true, Bluetooth: true, 'Smart charging': true, 'Auto brightness': true });
  return (
    <div className="absolute inset-0 bg-[#f2f3f5] text-ink">
      <StatusBar dark />
      <div className="px-[6cqw] pt-[18cqw]">
        <p className="font-display text-[9cqw] font-semibold">Settings</p>
        <div className="mt-[4cqw] flex items-center gap-[4cqw] rounded-[6cqw] bg-white p-[4cqw]">
          <span className="grid h-[14cqw] w-[14cqw] place-items-center rounded-full bg-cream">
            <BananaMark className="h-[9cqw] w-[9cqw]" />
          </span>
          <span className="flex-1">
            <span className="block text-[4.2cqw] font-semibold">Your BANANA ID</span>
            <span className="block text-[3.2cqw] text-graphite/55">Privacy, sync and devices</span>
          </span>
          <ChevronRight className="h-[5cqw] w-[5cqw] text-titanium" />
        </div>
        <div className="mt-[4cqw] divide-y divide-silver rounded-[6cqw] bg-white px-[4cqw]">
          {TOGGLES.map(([label, Icon, tone]) => (
            <div key={label} className="flex items-center gap-[3.5cqw] py-[3.6cqw]">
              <span className={cn('grid h-[9cqw] w-[9cqw] place-items-center rounded-[2.8cqw] text-white', tone)}>
                <Icon className="h-[5cqw] w-[5cqw]" />
              </span>
              <span className="flex-1 text-[3.9cqw] font-medium">{label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={!!on[label]}
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation();
                  setOn((s) => ({ ...s, [label]: !s[label] }));
                }}
                className={cn('relative h-[7.4cqw] w-[13cqw] rounded-full transition-colors', on[label] ? 'bg-banana' : 'bg-titanium')}
              >
                <span className={cn('absolute top-[0.7cqw] h-[6cqw] w-[6cqw] rounded-full bg-white shadow transition-all', on[label] ? 'left-[6.3cqw]' : 'left-[0.7cqw]')} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const SCREENS = [
  { id: 'lock', label: 'Lock screen', title: 'A calm first glance.', text: 'Your day, a note from a friend and nothing you did not ask for.', Screen: LockScreen },
  { id: 'home', label: 'Home screen', title: 'Widgets with a soft curve.', text: 'Asymmetric icons and cards that echo the shape of the phone itself.', Screen: HomeScreen },
  { id: 'camera', label: 'Camera', title: 'Just point. Just shoot.', text: 'Modes, zoom and shutter exactly where your thumb expects them.', Screen: CameraScreen },
  { id: 'notifications', label: 'Notifications', title: 'Stacked, never shouting.', text: 'Grouped by importance, so the good news is easy to find.', Screen: NotificationsScreen },
  { id: 'settings', label: 'Settings', title: 'Everything where you left it.', text: 'Plain language and big switches. Go on, try them.', Screen: SettingsScreen },
];

import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Backpack,
  BatteryCharging,
  Bell,
  BookOpen,
  Bot,
  Box,
  Brain,
  Castle,
  CheckCircle2,
  ChevronDown,
  Circle,
  CircleDot,
  Clock,
  Code2,
  Coins,
  Compass,
  Cpu,
  Database,
  Eye,
  EyeOff,
  FerrisWheel,
  FileText,
  Flag,
  Flame,
  Globe,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  LayoutDashboard,
  Library,
  Lightbulb,
  Lock,
  LockOpen,
  LogOut,
  Map,
  Maximize2,
  Medal,
  Network,
  Package,
  Paperclip,
  Pause,
  Play,
  PlayCircle,
  Presentation,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  StickyNote,
  Swords,
  ThumbsDown,
  ThumbsUp,
  Timer,
  TrainFront,
  Trees,
  TrendingUp,
  Trophy,
  Upload,
  UserCircle,
  Utensils,
  Waves,
  X,
  Zap,
  Layers,
  BadgeCheck,
  Cog,
} from 'lucide-react';

export type IconName =
  | '3d_rotation'
  | 'account_circle'
  | 'arrow_back'
  | 'arrow_forward'
  | 'attach_file'
  | 'attractions'
  | 'auto_awesome'
  | 'autorenew'
  | 'backpack'
  | 'battery_charging_full'
  | 'bolt'
  | 'castle'
  | 'check_circle'
  | 'close'
  | 'code'
  | 'dashboard'
  | 'description'
  | 'dns'
  | 'emoji_events'
  | 'expand_more'
  | 'explore'
  | 'favorite'
  | 'flag'
  | 'help'
  | 'home_work'
  | 'hub'
  | 'insights'
  | 'inventory_2'
  | 'leaderboard'
  | 'library_books'
  | 'lightbulb'
  | 'local_fire_department'
  | 'lock'
  | 'lock_open'
  | 'logout'
  | 'map'
  | 'memory'
  | 'menu_book'
  | 'military_tech'
  | 'monetization_on'
  | 'neurology'
  | 'notifications'
  | 'open_in_full'
  | 'park'
  | 'pause'
  | 'picture_as_pdf'
  | 'play_arrow'
  | 'play_circle'
  | 'precision_manufacturing'
  | 'public'
  | 'quiz'
  | 'radio_button_checked'
  | 'radio_button_unchecked'
  | 'rocket_launch'
  | 'schedule'
  | 'school'
  | 'search'
  | 'settings'
  | 'shield_lock'
  | 'skillet'
  | 'slideshow'
  | 'smart_toy'
  | 'stars'
  | 'sticky_note_2'
  | 'style'
  | 'swords'
  | 'thumb_down'
  | 'thumb_up'
  | 'timer'
  | 'train'
  | 'upload_file'
  | 'verified'
  | 'visibility'
  | 'visibility_off'
  | 'warning'
  | 'waves'
  | 'workspace_premium';

interface AppIconProps {
  name: IconName;
  size?: number;
  className?: string;
  filled?: boolean;
}

const ICON_MAP: Record<IconName, React.ComponentType<{ size?: number; className?: string; fill?: string; strokeWidth?: number }>> = {
  '3d_rotation': Box,
  account_circle: UserCircle,
  arrow_back: ArrowLeft,
  arrow_forward: ArrowRight,
  attach_file: Paperclip,
  attractions: FerrisWheel,
  auto_awesome: Sparkles,
  autorenew: RefreshCw,
  backpack: Backpack,
  battery_charging_full: BatteryCharging,
  bolt: Zap,
  castle: Castle,
  check_circle: CheckCircle2,
  close: X,
  code: Code2,
  dashboard: LayoutDashboard,
  description: FileText,
  dns: Database,
  emoji_events: Trophy,
  expand_more: ChevronDown,
  explore: Compass,
  favorite: Heart,
  flag: Flag,
  help: HelpCircle,
  home_work: Home,
  hub: Network,
  insights: TrendingUp,
  inventory_2: Package,
  leaderboard: Award,
  library_books: Library,
  lightbulb: Lightbulb,
  local_fire_department: Flame,
  lock: Lock,
  lock_open: LockOpen,
  logout: LogOut,
  map: Map,
  memory: Cpu,
  menu_book: BookOpen,
  military_tech: Medal,
  monetization_on: Coins,
  neurology: Brain,
  notifications: Bell,
  open_in_full: Maximize2,
  park: Trees,
  pause: Pause,
  picture_as_pdf: FileText,
  play_arrow: Play,
  play_circle: PlayCircle,
  precision_manufacturing: Cog,
  public: Globe,
  quiz: HelpCircle,
  radio_button_checked: CircleDot,
  radio_button_unchecked: Circle,
  rocket_launch: Rocket,
  schedule: Clock,
  school: GraduationCap,
  search: Search,
  settings: Settings,
  shield_lock: ShieldCheck,
  skillet: Utensils,
  slideshow: Presentation,
  smart_toy: Bot,
  stars: Sparkles,
  sticky_note_2: StickyNote,
  style: Layers,
  swords: Swords,
  thumb_down: ThumbsDown,
  thumb_up: ThumbsUp,
  timer: Timer,
  train: TrainFront,
  upload_file: Upload,
  verified: BadgeCheck,
  visibility: Eye,
  visibility_off: EyeOff,
  warning: AlertTriangle,
  waves: Waves,
  workspace_premium: Award,
};

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size = 20,
  className = '',
  filled = false,
}) => {
  const IconComp = ICON_MAP[name];
  return (
    <IconComp
      size={size}
      strokeWidth={1.9}
      fill={filled ? 'currentColor' : 'none'}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
};

export const PragyaLogoMark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const box = size === 'md' ? 'w-10 h-10 rounded-md shadow-[0_0_20px_rgba(139,124,255,0.4)]' : 'w-9 h-9 rounded shadow-[0_0_14px_rgba(139,124,255,0.35)]';
  return (
    <div className={`${box} bg-primary-container border border-primary/50 flex items-center justify-center shrink-0`}>
      <svg className="w-5 h-5 text-on-primary-container" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2V9M20 7L14.5 10.5M20 17L14.5 13.5M12 22V15M4 17L9.5 13.5M4 7L9.5 10.5" />
      </svg>
    </div>
  );
};

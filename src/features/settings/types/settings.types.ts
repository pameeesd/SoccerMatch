import type { IconName } from '@/components/ui/Icon';

export interface SettingItemData {
  id: string;
  icon: IconName;
  title: string;
  subtitle?: string;
  value?: string;
}

export interface ToggleSettingData {
  id: string;
  icon: IconName;
  title: string;
  subtitle?: string;
  value: boolean;
}

export interface SettingsGroupData {
  id: string;
  title: string;
  items: SettingItemData[];
}

export interface UserProfileData {
  name: string;
  role: string;
  avatar?: string;
}

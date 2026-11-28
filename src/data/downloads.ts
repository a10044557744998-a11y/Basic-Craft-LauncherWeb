const bases = {
  release: 'https://github.com/a10044557744998-a11y/Basic-Craft-Launcher/releases/latest/download',
  nightly: 'https://github.com/a10044557744998-a11y/Basic-Craft-Launcher/releases/download/publish-nightly',
  commit: 'https://github.com/a10044557744998-a11y/Basic-Craft-Launcher/releases/download/publish-commit',
};

const cnbBases = {
  release: 'https://cnb.cool/tiouo/Basic Craft Launcher/-/releases/latest/download',
  nightly: 'https://cnb.cool/tiouo/Basic Craft Launcher/-/releases/download/publish-nightly',
  commit: 'https://cnb.cool/tiouo/Basic Craft Launcher/-/releases/download/publish-commit',
};

type Channel = keyof typeof bases;

export const channelBase = (channel: Channel) => bases[channel] || bases.nightly;
export const cnbBase = (channel: Channel) => cnbBases[channel] || cnbBases.nightly;

export type PlatformStatus = 'available' | 'pending';

export const platforms = [
  {
    id: 'windows',
    name: 'Windows',
    detail: 'Windows 10 / 11',
    icon: 'windows',
    status: 'available' as PlatformStatus,
    primary: { label: '前往 GitHub 下载', meta: 'zip', file: '' },
    links: [],
  },
  {
    id: 'linux',
    name: 'Linux',
    detail: '计划支持 Ubuntu / Debian / Arch',
    icon: 'linux',
    status: 'pending' as PlatformStatus,
    primary: { label: '敬请期待', meta: '', file: '' },
    links: [],
  },
  {
    id: 'macos',
    name: 'macOS',
    detail: '计划支持 Apple Silicon / Intel',
    icon: 'macos',
    status: 'pending' as PlatformStatus,
    primary: { label: '敬请期待', meta: '', file: '' },
    links: [],
  },
  {
    id: 'android',
    name: 'Android',
    detail: '计划支持 arm64 / x86_64',
    icon: 'android',
    status: 'pending' as PlatformStatus,
    primary: { label: '敬请期待', meta: '', file: '' },
    links: [],
  },
];

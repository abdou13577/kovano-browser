// Single source of truth for Kovano Browser releases and links
export const KOVANO_CONFIG = {
  version: '6.5.0',
  chromiumVersion: '161',
  releaseDate: '2026-12-08',
  windowsDirectUrl:
    'https://github.com/abdou13577/kovano-browser/releases/latest/download/KovanoBrowser-Setup-6.5.0.exe',
  microsoftStoreUrl: 'https://apps.microsoft.com/detail/9nxh124flxfz',
  microsoftStoreDeepLink: 'ms-windows-store://pdp/?ProductId=9NXH124FLXFZ',
  installerFilename: 'KovanoBrowser-Setup-6.5.0.exe',
  minWindows: 'Windows 10 / 11 (64-bit)',
  storeId: '9NXH124FLXFZ'
} as const;

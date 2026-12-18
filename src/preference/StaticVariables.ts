export const ROUTES = {
  LOGIN: 'Login',
  MAIN_TABS: 'MainTabs',
  HOME_TAB: 'HomeTab',
  INSPECTIONS_TAB: 'InspectionsTab',
  PROFILE_TAB: 'ProfileTab',
  INSPECTION_LIST: 'InspectionList',
  CHECKLIST_FORM: 'ChecklistForm',
} as const;

export const STORAGE_KEYS = {
  USER: 'user',
  INSPECTIONS_PREFIX: 'inspections.',
} as const;

export const KEYCHAIN_SERVICES = {
  TOKEN: 'SiteCheckToken',
  APP_NAME : 'SiteCheck',
} as const;

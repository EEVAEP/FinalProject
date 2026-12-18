import { ROUTES } from '../../preference/StaticVariables';
import type { FormMode } from '../../types/Inspection';

export type RootStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.MAIN_TABS]: undefined;
};

export type MainTabParamList = {
  [ROUTES.HOME_TAB]: undefined;
  [ROUTES.INSPECTIONS_TAB]: undefined;
  [ROUTES.PROFILE_TAB]: undefined;
};

export type InspectionsStackParamList = {
  [ROUTES.INSPECTION_LIST]: undefined;
  [ROUTES.CHECKLIST_FORM]: { mode: FormMode; id?: string };
};

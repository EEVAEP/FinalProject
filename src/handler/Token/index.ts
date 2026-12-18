import * as Keychain from 'react-native-keychain';
import { KEYCHAIN_SERVICES } from '../../preference/StaticVariables';

const options = { service: KEYCHAIN_SERVICES.TOKEN };

export const saveToken = async (token: string): Promise<void> => {
  const saved = await Keychain.setGenericPassword('KEYCHAIN_SERVICES.APP_NAME', token, options);
  if (!saved) {
    throw new Error('Could not save login');
  }
};

export const getToken = async (): Promise<string | null> => {
  const credentials = await Keychain.getGenericPassword(options);
  return credentials ? credentials.password : null;
};

export const clearToken = async (): Promise<void> => {
  await Keychain.resetGenericPassword(options);
};

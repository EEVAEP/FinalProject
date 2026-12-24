import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

export const askCameraPermission = async () => {
  const current = await check(PERMISSIONS.ANDROID.CAMERA);
  const result = current === RESULTS.GRANTED ? current : await request(PERMISSIONS.ANDROID.CAMERA);
  return result === RESULTS.GRANTED ? 'granted' : result === RESULTS.BLOCKED ? 'blocked' : 'denied';
};

export const openCameraSettings = () => openSettings('application');

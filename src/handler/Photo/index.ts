import { DocumentDirectoryPath, copyFile, exists, unlink } from '@dr.pogodin/react-native-fs';

export const savePhoto = async (uri: string): Promise<string> => {
  const extension = uri.split('?')[0].match(/\.(jpg|jpeg|png|heic|webp)$/i)?.[1]?.toLowerCase() || 'jpg';
  const path = `${DocumentDirectoryPath}/inspection-${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
  await copyFile(uri.replace(/^file:\/\//, ''), path);
  return path;
};

export const deletePhoto = async (path: string): Promise<void> => {
  if (await exists(path)) {
    await unlink(path);
  }
};

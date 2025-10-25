
export const fileToBase64 = (file: File): Promise<{ base64: string; dataUrl: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const dataUrl = reader.result as string;
      // The result from readAsDataURL is a data URL: "data:<mime-type>;base64,<base64-string>"
      // We need to strip the prefix to get just the base64 string for the API
      const base64 = dataUrl.split(',')[1];
      resolve({ base64, dataUrl });
    };
    reader.onerror = error => reject(error);
  });
};

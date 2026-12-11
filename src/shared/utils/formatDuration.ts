export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const minutesText = minutes === 1
    ? '1 minuto'
    : `${minutes} minutos`;

  const secondsText = remainingSeconds === 1
    ? '1 segundo'
    : `${remainingSeconds} segundos`;

  if (minutes === 0) {
    return secondsText;
  }

  if (remainingSeconds === 0) {
    return minutesText;
  }

  return `${minutesText} y ${secondsText}`;
};

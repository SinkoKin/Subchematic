export function daysUntil(iso: string) {
  const target = new Date(`${iso}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((target.getTime() - today.getTime()) / 86_400_000));
}

export function isPast(iso: string) {
  return new Date(`${iso}T23:59:59`).getTime() < Date.now();
}

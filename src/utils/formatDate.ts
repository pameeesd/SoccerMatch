const pad = (n: number) => String(n).padStart(2, '0');
export const toHHMM = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const toDDMM = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
export const isToday = (d: Date) => d.toDateString() === new Date().toDateString();

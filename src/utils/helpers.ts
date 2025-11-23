import Container from "typedi";
import { AlertService } from "../components/Alert";

export const clone = (data: any) => {
  return JSON.parse(JSON.stringify(data));
}

export const log = (data: any) => {
  console.log(JSON.stringify(data))
}

export const catchErr = (err: any, alert = Container.get(AlertService)) => {
  alert.log('error', 'Failed', err.response?.data?.message ?? err.message)
  return err;
}

export const catchSuccess = (res: any, alert = Container.get(AlertService)) => {
  alert.log('success', 'Success', res.data?.message ?? res.message)
  return res;
}

/**
 * mengubah camelCase, snake_case, StartCase, lower case menjadi Header Case
 * @param input 
 * @returns 
 */
export function headerCase(input: string): string {
  return input
    // Pisahkan camelCase (contoh: someText → some Text)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    // Ganti underscore dan dash dengan spasi
    .replace(/[_-]+/g, ' ')
    // Hilangkan spasi ekstra
    .trim()
    // Ubah ke lowercase semua dulu
    .toLowerCase()
    // Kapitalisasi setiap kata
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatDayDateTime(dateInput: string, showDate = true, showDay = true, showTime = false) {
  if (!dateInput) return null;
  if (isNaN(new Date(dateInput).getTime())) return 'No a Date'
  const date = new Date(dateInput);

  const option = {} as Intl.DateTimeFormatOptions;
  if (showDate) {
    option.day = '2-digit';
    option.month = 'long';
    option.year = 'numeric';
  }

  if (showDay) {
    option.weekday = 'long'
  }

  if (showTime) {
    option.hour = '2-digit';
    option.minute = '2-digit';
    option.second = '2-digit';
  }

  return new Intl.DateTimeFormat('id-ID', option).format(date);
}

export const getAvatarColor = (text: string) => {
  const hex = text.split('').map(c => c.charCodeAt(0).toString(16)).join('').padEnd(6, '0').slice(0, 6);
  return `#${hex}`;
};

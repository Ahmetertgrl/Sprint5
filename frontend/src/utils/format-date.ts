export function formatDate(date: string, time?: string): string {
  return time ? `${date}, ${time}` : date;
}

// API ("15-10-2026") -> input[type="date"] ("2026-10-15")
export function toInputDate(apiDate: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(apiDate)) return apiDate;
  const parts = apiDate.split("-");
  if (parts.length !== 3) return "";
  const [day, month, year] = parts;
  return `${year}-${month}-${day}`;
}

// input[type="date"] ("2026-10-15") -> API ("15-10-2026")
export function toApiDate(inputDate: string): string {
  if (/^\d{2}-\d{2}-\d{4}$/.test(inputDate)) return inputDate;
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  const [year, month, day] = parts;
  return `${day}-${month}-${year}`;
}

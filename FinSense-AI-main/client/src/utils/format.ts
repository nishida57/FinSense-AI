/**
 * Formats a numeric value as Indian Rupee currency.
 * Uses en-IN locale for proper INR formatting with commas and rupee symbol.
 * Rounds to nearest rupee (maximumFractionDigits: 0).
 * @param value - Numeric amount to format (defaults to 0)
 * @returns Formatted currency string (e.g., "₹1,00,000")
 */
export const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

/**
 * Formats a date into short date format (DD MMM) suitable for charts and lists.
 * Uses en-IN locale for proper date formatting.
 * @param value - Date string or Date object to format
 * @returns Formatted date string (e.g., "03 Jul")
 */
export const shortDate = (value: string | Date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short"
  }).format(new Date(value));

/**
 * Converts a decimal percentage to rounded percentage string.
 * @param value - Percentage value as decimal (e.g., 45.678)
 * @returns Formatted percentage string (e.g., "46%")
 */
export const percent = (value: number) => `${Math.round(value)}%`;


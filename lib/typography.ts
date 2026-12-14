const NBSP = ' '

/**
 * Chống "mồ côi chữ": nối 2 từ cuối bằng khoảng trắng không ngắt dòng
 * để dòng cuối của mọi đoạn luôn có ít nhất 2 từ (desktop / tablet / mobile).
 * Dùng kèm CSS `text-wrap: pretty | balance` trong globals.css.
 */
export function noOrphan(text: string): string {
  const trimmed = text.trim()
  const i = trimmed.lastIndexOf(' ')
  if (i <= 0) return trimmed
  return trimmed.slice(0, i) + NBSP + trimmed.slice(i + 1)
}

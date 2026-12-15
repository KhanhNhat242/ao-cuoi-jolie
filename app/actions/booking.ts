'use server'

import { todayInVietnam, validateBooking, type BookingState, type BookingValues } from '@/lib/booking'

const str = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v : '')

/**
 * Server Action nhận form tư vấn / đặt lịch (F5).
 * Form công khai (không cần đăng nhập) nên chỉ validate dữ liệu, không thao tác dữ liệu nhạy cảm.
 */
export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const values: BookingValues = {
    name: str(formData.get('name')),
    phone: str(formData.get('phone')),
    weddingDate: str(formData.get('weddingDate')),
    service: str(formData.get('service')),
    dress: str(formData.get('dress')),
    consent: str(formData.get('consent')),
  }

  const errors = validateBooking(values, todayInVietnam())
  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, message: 'Vui lòng kiểm tra lại các thông tin được đánh dấu.' }
  }

  // PLACEHOLDER (REQUIREMENTS.md Q5): chưa chốt nơi nhận dữ liệu (email / Google Sheet / Zalo OA).
  // Theo rule R4, bản demo KHÔNG gửi dữ liệu khách ra dịch vụ bên ngoài và không ghi log thông tin cá nhân.

  return { status: 'success', name: values.name.trim() }
}

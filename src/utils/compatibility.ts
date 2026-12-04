import type { ExpectationAnswers } from '../types';

export function calculateCompatibility(
  user: ExpectationAnswers,
  candidate: ExpectationAnswers,
): number {
  let score = 40;

  if (user.pace === candidate.pace) {
    score += 20;
  } else if (
    (user.pace === 'vua-phai' && candidate.pace !== 'vua-phai') ||
    (candidate.pace === 'vua-phai' && user.pace !== 'vua-phai')
  ) {
    score += 10;
  }

  if (user.schedule === candidate.schedule) {
    score += 15;
  } else {
    score += 5;
  }

  if (user.budget === candidate.budget) {
    score += 15;
  } else if (
    user.budget === 'vua-phai' ||
    candidate.budget === 'vua-phai'
  ) {
    score += 8;
  }

  if (user.chatLevel === candidate.chatLevel) {
    score += 10;
  } else if (
    user.chatLevel === 'vua' ||
    candidate.chatLevel === 'vua'
  ) {
    score += 5;
  }

  return Math.min(99, Math.max(55, score));
}

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export const PACE_LABELS: Record<ExpectationAnswers['pace'], string> = {
  'thong-tha': 'Thong thả',
  'vua-phai': 'Vừa phải',
  'day-hoat-dong': 'Dày hoạt động (nhiều điểm/ngày)',
};

export const SCHEDULE_LABELS: Record<ExpectationAnswers['schedule'], string> = {
  'nghi-trua': 'Cần nghỉ trưa & ăn uống đầy đủ',
  'linh-hoat': 'Linh hoạt theo lịch trình',
};

export const BUDGET_LABELS: Record<ExpectationAnswers['budget'], string> = {
  'tiet-kiem': 'Tiết kiệm',
  'vua-phai': 'Vừa phải',
  'thoai-mai': 'Thoải mái',
};

export const CHAT_LABELS: Record<ExpectationAnswers['chatLevel'], string> = {
  it: 'Ít (giữ không gian riêng)',
  vua: 'Vừa phải',
  nhieu: 'Nhiều (cởi mở, kết bạn)',
};

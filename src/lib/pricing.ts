export const PRICE_PER_USER_VND = 500_000;
export const FIRST_MONTH_DISCOUNT_RATE = 0.5;
export const MAX_SELF_SERVE_USERS = 100;
export const MAX_INPUT_USERS = 500;

export const QUESTIONS_PER_USER_PER_MONTH = 300;
export const SKILLS_PER_USER_PER_MONTH = 20;
export const STORAGE_GB_PER_USER = 5;
export const UPLOAD_PAGES_PER_USER_PER_MONTH = 3_000;

export type TeamSizeBracket = '5-20' | '21-50' | '51-100' | '100+';

export interface QuotaCalculation {
  users: number;
  isCustom: boolean;
  monthlyPriceVnd: number | null;
  firstMonthPriceVnd: number | null;
  questionsPerMonth: number | null;
  skillsPerMonth: number | null;
  storageGb: number | null;
  uploadPagesPerMonth: number | null;
  maxFileLabel: string;
  recommendedBracket: TeamSizeBracket;
}

export interface DemoFormInput {
  fullName: string;
  organization: string;
  contact: string;
  teamSize: TeamSizeBracket;
  notes: string;
}

export interface DemoFormErrors {
  fullName?: string;
  organization?: string;
  contact?: string;
}

export interface DemoRequestPayload {
  bracket: TeamSizeBracket;
  requestId: number;
}

export interface DemoFormStateSnapshot {
  form: DemoFormInput;
  submitted: DemoFormInput | null;
}

export function applyDemoRequest(
  current: DemoFormStateSnapshot,
  request: DemoRequestPayload
): DemoFormStateSnapshot {
  return {
    form: {
      ...current.form,
      teamSize: request.bracket,
    },
    submitted: null,
  };
}

export function parseUserCount(raw: string | number): number {
  const numeric = typeof raw === 'number' ? raw : Number.parseFloat(raw.trim());
  if (!Number.isFinite(numeric) || numeric < 1) {
    return 1;
  }
  const whole = Math.floor(numeric);
  return Math.min(whole, MAX_INPUT_USERS);
}

export function mapUsersToBracket(users: number): TeamSizeBracket {
  if (users <= 20) return '5-20';
  if (users <= 50) return '21-50';
  if (users <= MAX_SELF_SERVE_USERS) return '51-100';
  return '100+';
}

export function calculatePlanForUsers(rawUsers: number): QuotaCalculation {
  const users = parseUserCount(rawUsers);
  const recommendedBracket = mapUsersToBracket(users);

  if (users > MAX_SELF_SERVE_USERS) {
    return {
      users,
      isCustom: true,
      monthlyPriceVnd: null,
      firstMonthPriceVnd: null,
      questionsPerMonth: null,
      skillsPerMonth: null,
      storageGb: null,
      uploadPagesPerMonth: null,
      maxFileLabel: 'Tùy chỉnh',
      recommendedBracket,
    };
  }

  const monthlyPriceVnd = users * PRICE_PER_USER_VND;
  const firstMonthPriceVnd = Math.round(
    monthlyPriceVnd * (1 - FIRST_MONTH_DISCOUNT_RATE)
  );

  let maxFileLabel = '50 MB / 300 trang';
  if (users >= 50) {
    maxFileLabel = '200 MB / 1.000 trang';
  } else if (users >= 2) {
    maxFileLabel = '100 MB / 500 trang';
  }

  return {
    users,
    isCustom: false,
    monthlyPriceVnd,
    firstMonthPriceVnd,
    questionsPerMonth: users * QUESTIONS_PER_USER_PER_MONTH,
    skillsPerMonth: users * SKILLS_PER_USER_PER_MONTH,
    storageGb: users * STORAGE_GB_PER_USER,
    uploadPagesPerMonth: users * UPLOAD_PAGES_PER_USER_PER_MONTH,
    maxFileLabel,
    recommendedBracket,
  };
}

export function formatNumberVi(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value);
}

export function formatVnd(amount: number): string {
  return `${formatNumberVi(amount)}đ`;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]+$/;

export function validateDemoForm(input: DemoFormInput): DemoFormErrors {
  const errors: DemoFormErrors = {};

  if (!input.fullName.trim()) {
    errors.fullName = 'Vui lòng nhập họ và tên.';
  }

  if (!input.organization.trim()) {
    errors.organization = 'Vui lòng nhập tên tổ chức hoặc doanh nghiệp.';
  }

  const contact = input.contact.trim();
  const digitsOnly = contact.replace(/\D/g, '');
  const isValidContact =
    EMAIL_PATTERN.test(contact) ||
    (PHONE_PATTERN.test(contact) && digitsOnly.length >= 9 && digitsOnly.length <= 15);

  if (!contact) {
    errors.contact = 'Vui lòng nhập số điện thoại hoặc email công việc.';
  } else if (!isValidContact) {
    errors.contact =
      'Vui lòng nhập số điện thoại (9–15 chữ số) hoặc email công việc hợp lệ.';
  }

  return errors;
}

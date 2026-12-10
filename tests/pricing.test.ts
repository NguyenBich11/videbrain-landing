import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRICE_PER_USER_VND,
  FIRST_MONTH_DISCOUNT_RATE,
  MAX_SELF_SERVE_USERS,
  parseUserCount,
  calculatePlanForUsers,
  formatVnd,
  validateDemoForm,
  applyDemoRequest,
} from '../src/lib/pricing';
import {
  NAV_LINKS,
  PAIN_POINTS,
  HOW_IT_WORKS_STEPS,
  USE_CASES,
  CORE_BENEFITS,
  FEATURE_GROUPS,
  SUPPORTED_FORMATS,
  TRUST_PILLARS,
  PRICING_TIERS,
  PRICING_NOTES,
} from '../src/data/landing';
import { siteConfig, withBasePath } from '../src/config/site';

test('pricing constants match brief specification', () => {
  assert.equal(PRICE_PER_USER_VND, 500_000);
  assert.equal(FIRST_MONTH_DISCOUNT_RATE, 0.5);
  assert.equal(MAX_SELF_SERVE_USERS, 100);
});

test('calculatePlanForUsers(1) matches Individual (1 user) tier', () => {
  const plan = calculatePlanForUsers(1);
  assert.equal(plan.users, 1);
  assert.equal(plan.isCustom, false);
  assert.equal(plan.monthlyPriceVnd, 500_000);
  assert.equal(plan.firstMonthPriceVnd, 250_000);
  assert.equal(plan.questionsPerMonth, 300);
  assert.equal(plan.skillsPerMonth, 20);
  assert.equal(plan.storageGb, 5);
  assert.equal(plan.uploadPagesPerMonth, 3_000);
  assert.equal(plan.maxFileLabel, '50 MB / 300 trang');
  assert.equal(plan.recommendedBracket, '5-20');
});

test('calculatePlanForUsers(10) matches Team 10 tier', () => {
  const plan = calculatePlanForUsers(10);
  assert.equal(plan.isCustom, false);
  assert.equal(plan.monthlyPriceVnd, 5_000_000);
  assert.equal(plan.firstMonthPriceVnd, 2_500_000);
  assert.equal(plan.questionsPerMonth, 3_000);
  assert.equal(plan.skillsPerMonth, 200);
  assert.equal(plan.storageGb, 50);
  assert.equal(plan.uploadPagesPerMonth, 30_000);
  assert.equal(plan.maxFileLabel, '100 MB / 500 trang');
  assert.equal(plan.recommendedBracket, '5-20');
});

test('calculatePlanForUsers handles 49 vs 50 file-limit boundary cleanly', () => {
  const plan49 = calculatePlanForUsers(49);
  assert.equal(plan49.maxFileLabel, '100 MB / 500 trang');
  assert.equal(plan49.recommendedBracket, '21-50');

  const plan50 = calculatePlanForUsers(50);
  assert.equal(plan50.monthlyPriceVnd, 25_000_000);
  assert.equal(plan50.firstMonthPriceVnd, 12_500_000);
  assert.equal(plan50.questionsPerMonth, 15_000);
  assert.equal(plan50.skillsPerMonth, 1_000);
  assert.equal(plan50.storageGb, 250);
  assert.equal(plan50.uploadPagesPerMonth, 150_000);
  assert.equal(plan50.maxFileLabel, '200 MB / 1.000 trang');
  assert.equal(plan50.recommendedBracket, '21-50');
});

test('calculatePlanForUsers(100) matches Team 100 tier', () => {
  const plan = calculatePlanForUsers(100);
  assert.equal(plan.isCustom, false);
  assert.equal(plan.monthlyPriceVnd, 50_000_000);
  assert.equal(plan.firstMonthPriceVnd, 25_000_000);
  assert.equal(plan.questionsPerMonth, 30_000);
  assert.equal(plan.skillsPerMonth, 2_000);
  assert.equal(plan.storageGb, 500);
  assert.equal(plan.uploadPagesPerMonth, 300_000);
  assert.equal(plan.maxFileLabel, '200 MB / 1.000 trang');
  assert.equal(plan.recommendedBracket, '51-100');
});

test('calculatePlanForUsers(>100) switches to custom quote with no numeric price', () => {
  const plan = calculatePlanForUsers(101);
  assert.equal(plan.isCustom, true);
  assert.equal(plan.monthlyPriceVnd, null);
  assert.equal(plan.firstMonthPriceVnd, null);
  assert.equal(plan.questionsPerMonth, null);
  assert.equal(plan.skillsPerMonth, null);
  assert.equal(plan.storageGb, null);
  assert.equal(plan.uploadPagesPerMonth, null);
  assert.equal(plan.maxFileLabel, 'Tùy chỉnh');
  assert.equal(plan.recommendedBracket, '100+');
});

test('parseUserCount sanitizes empty, negative, zero, decimal, and non-numeric inputs', () => {
  assert.equal(parseUserCount(''), 1);
  assert.equal(parseUserCount('0'), 1);
  assert.equal(parseUserCount('-5'), 1);
  assert.equal(parseUserCount('12.7'), 12);
  assert.equal(parseUserCount('abc'), 1);
  assert.equal(parseUserCount(25), 25);
  assert.equal(parseUserCount('10000'), 500);
});

test('formatVnd formats Vietnamese Dong with dot separators and đ suffix', () => {
  assert.equal(formatVnd(500_000), '500.000đ');
  assert.equal(formatVnd(5_000_000), '5.000.000đ');
  assert.equal(formatVnd(25_000_000), '25.000.000đ');
});

test('validateDemoForm rejects missing required fields and invalid contact', () => {
  const emptyErrors = validateDemoForm({
    fullName: '',
    organization: '',
    contact: '',
    teamSize: '5-20',
    notes: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.organization);
  assert.ok(emptyErrors.contact);

  const badContact = validateDemoForm({
    fullName: 'Nguyễn Minh Anh',
    organization: 'Công ty ABC',
    contact: 'abc',
    teamSize: '5-20',
    notes: '',
  });
  assert.equal(badContact.fullName, undefined);
  assert.equal(badContact.organization, undefined);
  assert.ok(badContact.contact);

  const validPhone = validateDemoForm({
    fullName: 'Nguyễn Minh Anh',
    organization: 'Công ty ABC',
    contact: '0912 345 678',
    teamSize: '21-50',
    notes: 'Quan tâm triển khai cho phòng pháp chế',
  });
  assert.deepEqual(validPhone, {});

  const validEmail = validateDemoForm({
    fullName: 'Trần Quang Huy',
    organization: 'Tập đoàn XYZ',
    contact: 'huy.tran@xyz.vn',
    teamSize: '100+',
    notes: '',
  });
  assert.deepEqual(validEmail, {});
});

test('landing content integrity: zero DocPilot leaks, exact brief counts, custom tier has no price digits', () => {
  const serialized = JSON.stringify({
    siteConfig,
    PAIN_POINTS,
    HOW_IT_WORKS_STEPS,
    USE_CASES,
    CORE_BENEFITS,
    FEATURE_GROUPS,
    SUPPORTED_FORMATS,
    TRUST_PILLARS,
    PRICING_TIERS,
    PRICING_NOTES,
  });

  assert.equal(
    /docpilot/i.test(serialized),
    false,
    'Legacy product name "DocPilot" must never appear in siteConfig or landing data'
  );

  assert.equal(PAIN_POINTS.length, 3);
  assert.equal(HOW_IT_WORKS_STEPS.length, 3);
  assert.equal(USE_CASES.length, 3);
  assert.equal(CORE_BENEFITS.length, 4);
  assert.equal(TRUST_PILLARS.length, 3);
  assert.equal(PRICING_TIERS.length, 5);

  const totalFeatures = FEATURE_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  assert.equal(totalFeatures, 14);

  const totalFormats = SUPPORTED_FORMATS.reduce((sum, g) => sum + g.extensions.length, 0);
  assert.equal(totalFormats, 15);

  const customTier = PRICING_TIERS.find((t) => t.isCustom);
  assert.ok(customTier);
  assert.equal(customTier.priceLabel, 'Liên hệ báo giá');
  assert.equal(/\d/.test(customTier.priceLabel), false);
});

test('validateDemoForm accepts formatted international Vietnamese phone numbers (>15 raw chars)', () => {
  const spaced = validateDemoForm({
    fullName: 'Nguyễn Minh Anh',
    organization: 'Công ty ABC',
    contact: '+84 28 3822 1234',
    teamSize: '5-20',
    notes: '',
  });
  assert.deepEqual(spaced, {});

  const parenthesized = validateDemoForm({
    fullName: 'Nguyễn Minh Anh',
    organization: 'Công ty ABC',
    contact: '+84 (912) 345-678',
    teamSize: '21-50',
    notes: '',
  });
  assert.deepEqual(parenthesized, {});
});

test('applyDemoRequest resets submitted confirmation and re-syncs bracket on repeat requests', () => {
  const previousSubmitted = {
    fullName: 'Nguyễn Văn A',
    organization: 'Công ty A',
    contact: '0912345678',
    teamSize: '5-20' as const,
    notes: '',
  };

  const next = applyDemoRequest(
    {
      form: { ...previousSubmitted, teamSize: '21-50' },
      submitted: previousSubmitted,
    },
    { bracket: '5-20', requestId: 2 }
  );

  assert.equal(next.submitted, null);
  assert.equal(next.form.teamSize, '5-20');
});

test('next.config.mjs enables trailingSlash for 404-free static hosting of sub-routes', () => {
  const configText = fs.readFileSync(
    path.join(process.cwd(), 'next.config.mjs'),
    'utf8'
  );
  assert.match(configText, /trailingSlash:\s*true/);
});

test('siteConfig includes official Facebook and LinkedIn social links', () => {
  assert.equal(
    siteConfig.socialLinks.facebook,
    'https://www.facebook.com/profile.php?id=61597062362205'
  );
  assert.equal(
    siteConfig.socialLinks.linkedin,
    'https://www.linkedin.com/company/videbrain-organizational-second-brain/?viewAsMember=true'
  );
});

test('withBasePath prefixes local assets and subpage anchors cleanly for GitHub Pages', () => {
  assert.equal(
    withBasePath('/images/brand/logo-light.svg', ''),
    '/images/brand/logo-light.svg'
  );
  assert.equal(
    withBasePath('/images/brand/logo-light.svg', '/videbrain-landing'),
    '/videbrain-landing/images/brand/logo-light.svg'
  );
  assert.equal(
    withBasePath('/#doanh-nghiep', '/videbrain-landing'),
    '/videbrain-landing/#doanh-nghiep'
  );
  assert.equal(
    withBasePath('https://www.facebook.com/profile.php?id=1', '/videbrain-landing'),
    'https://www.facebook.com/profile.php?id=1'
  );
  assert.equal(
    withBasePath('#doanh-nghiep', '/videbrain-landing'),
    '#doanh-nghiep'
  );
});

test('pricing menu item and /dang-ky trial route are hidden for current preview', () => {
  const navHrefs: readonly string[] = NAV_LINKS.map((link) => link.href);
  assert.equal(navHrefs.includes('#bang-gia'), false);
  assert.equal(
    fs.existsSync(path.join(process.cwd(), 'src', 'app', 'dang-ky', 'page.tsx')),
    false
  );
  assert.ok(siteConfig.heroTitle.includes("không 'bịa', không 'ảo giác'"));
  const serializedLanding = JSON.stringify({
    PAIN_POINTS,
    HOW_IT_WORKS_STEPS,
    TRUST_PILLARS,
  });
  assert.equal(serializedLanding.includes('bịa đặt'), false);
  assert.ok(HOW_IT_WORKS_STEPS[2].description.includes("không 'bịa', không 'ảo giác'"));
  assert.ok(TRUST_PILLARS[0].description.includes("không 'bịa', không 'ảo giác'"));
  assert.ok(PAIN_POINTS[2].title.includes("'bịa'"));
  assert.ok(PAIN_POINTS[2].title.includes("'ảo giác'"));
});

export const ROUTES = {
  HOME: '/',
  COURSE: '/course',
  ENROLL: '/enroll',
  TERMS: '/terms',
  CONTACT: '/#contact',
} as const;

export function buildEnrollUrl(params?: { course?: string; fee?: number; duration?: string }) {
  if (!params?.course) return ROUTES.ENROLL;
  const search = new URLSearchParams({
    course: params.course,
    fee: Number(params.fee || 0).toFixed(2),
    duration: params.duration || '',
  });
  return `${ROUTES.ENROLL}?${search.toString()}`;
}

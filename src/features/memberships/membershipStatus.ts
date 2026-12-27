import type { Membership, MembershipStatus } from './models/membership';

export const getEffectiveMembershipStatus = (
  membership: Membership,
  today: string,
): MembershipStatus | 'upcoming' => {
  if (today > membership.endDate) return 'expired';
  if (membership.status === 'active' && today < membership.startDate) return 'upcoming';

  return membership.status;
};

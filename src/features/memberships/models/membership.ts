export type MembershipStatus = 'active' | 'suspended' | 'expired';

export interface Membership {
  id: string;
  trainerId: string;
  athleteId: string;
  startDate: string;
  endDate: string;
  status: MembershipStatus;
  createdAt: string;
  updatedAt: string;
}

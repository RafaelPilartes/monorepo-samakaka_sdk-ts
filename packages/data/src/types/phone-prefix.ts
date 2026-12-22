export const PHONE_SERVICES = ['mobile'] as const;
export type PhoneService = (typeof PHONE_SERVICES)[number];

export const PHONE_PREFIX_STATUSES = ['confirmed'] as const;
export type PhonePrefixStatus = (typeof PHONE_PREFIX_STATUSES)[number];

export interface PhonePrefix {
  prefix: string;
  operator: string;
  service: PhoneService;
  legalBasis: string;
  status: PhonePrefixStatus;
}

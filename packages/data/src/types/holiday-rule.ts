export const HOLIDAY_RULE_TYPES = ['holiday', 'work-suspension', 'celebration'] as const;
export type HolidayRuleType = (typeof HOLIDAY_RULE_TYPES)[number];

interface HolidayRuleBase {
  id: string;
  name: string;
  type: HolidayRuleType;
  /** Local time (HH:MM) when only part of the day is off; `null` for the whole day. */
  startsAt: string | null;
  bridgeEligible: boolean;
  validFrom: string;
  validTo: string | null;
  legalBasis: string;
}

export interface FixedHolidayRule extends HolidayRuleBase {
  kind: 'fixed';
  month: number;
  day: number;
  easterOffset: null;
}

export interface EasterOffsetHolidayRule extends HolidayRuleBase {
  kind: 'easter-offset';
  month: null;
  day: null;
  /** Days relative to Easter Sunday. */
  easterOffset: number;
}

export type HolidayRule = FixedHolidayRule | EasterOffsetHolidayRule;

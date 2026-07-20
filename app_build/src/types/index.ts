export interface MemberData {
  membershipId: string;
  surname: string;
  name: string;
  middleName: string;
  dob: string;
  mobile: string;
  email: string;
  whatsapp: string;
  education: string;
  occupation: string;
  address: string;
  pinCode: string;
  district: string;
  loksabha: string;
  vidhansabha: string;
  nativeVillage: string;
  taluka: string;
  validFrom: number;
  validTo: number;
}

export interface DistrictData {
  name: string;
  nameMarathi?: string;
  registrations: number;
  x: number;
  y: number;
}

export interface RecentMember {
  initials: string;
  name: string;
  district: string;
  timeAgo: string;
}

export interface HourlyData {
  hour: string;
  count: number;
}

export interface KPICardData {
  label: string;
  value: string;
  sub: string;
  icon?: string;
  pulse?: boolean;
}

export interface NavPage {
  path: string;
  label: string;
  shortLabel: string;
}

export interface MockMember {
  id: number;
  name: string;
  gender: 'M' | 'F';
  age: number;
  district: string;
  taluka: string;
  occupation: string;
  education: string;
  joinDate: string;
  status: 'Active' | 'Pending';
  membershipId: string;
}

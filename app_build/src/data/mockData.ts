import type { MemberData, DistrictData, RecentMember, HourlyData, KPICardData, NavPage, MockMember } from '../types';

/* ─────────────────────────────────────────────
   MEMBER DATA (pre-filled form values)
   ───────────────────────────────────────────── */
export const memberData: MemberData = {
  membershipId: 'MNS-2026-452109',
  surname: 'Patil',
  name: 'Arjun',
  middleName: 'Ramesh',
  dob: '15/03/2000',
  mobile: '+91 98673XXXXX',
  email: 'arjun.patil2000@gmail.com',
  whatsapp: '+91 98765XXXXX',
  education: 'Graduate',
  occupation: 'Student',
  address: '302, Shivaji Nagar, Near Overbridge, Thane West',
  pinCode: '400601',
  district: 'Thane',
  loksabha: 'Thane',
  vidhansabha: 'Thane (West)',
  nativeVillage: 'Wada',
  taluka: 'Wada',
  validFrom: 2026,
  validTo: 2028,
};

/* ─────────────────────────────────────────────
   PLEDGE TEXT
   ───────────────────────────────────────────── */
export const pledgeText = `I wish to become a primary member of the Maharashtra Navnirman Sena. I have completed 18 years of age and am not a member of any other recognized political party. I will follow the 'Maharashtra Dharma' to the best of my abilities. I promise to be loyal with the party by following the constitution, rules, objectives, policies and discipline of the Maharashtra Navnirman Sena. I will strive to convey the party's ideas to the society through direct contact or through social media. I request that I be given primary membership of the Maharashtra Navnirman Sena for these two years - 2026-2028.`;

export const pledgeTextMarathi = `मी महाराष्ट्र नवनिर्माण सेनेचा प्राथमिक सदस्य होऊ इच्छितो. माझे वय १८ वर्षे पूर्ण झाले असून मी इतर कोणत्याही मान्यताप्राप्त राजकीय पक्षाचा सदस्य नाही. मी 'महाराष्ट्र धर्म' माझ्या क्षमतेनुसार पाळेन. महाराष्ट्र नवनिर्माण सेनेची घटना, नियम, उद्दिष्टे, धोरणे आणि शिस्त पाळून मी पक्षाशी एकनिष्ठ राहण्याचे वचन देतो. प्रत्यक्ष संपर्काद्वारे किंवा सोशल मीडियाद्वारे पक्षाचे विचार समाजापर्यंत पोहोचवण्याचा मी प्रयत्न करेन. सन २०२६-२०२८ या दोन वर्षांसाठी मला महाराष्ट्र नवनिर्माण सेनेचे प्राथमिक सदस्यत्व द्यावे अशी विनंती.`;

/* ─────────────────────────────────────────────
   OTP DIGITS
   ───────────────────────────────────────────── */
export const otpDigits = ['7', '8', '6', '4'];

/* ─────────────────────────────────────────────
   DISTRICT DATA — registrations + map positions
   x,y as percentages within Maharashtra SVG viewBox
   ───────────────────────────────────────────── */
export const districtData: DistrictData[] = [
  { name: 'Mumbai', nameMarathi: 'मुंबई', registrations: 14200, x: 18, y: 68 },
  { name: 'Thane', nameMarathi: 'ठाणे', registrations: 9800, x: 22, y: 60 },
  { name: 'Nashik', nameMarathi: 'नाशिक', registrations: 7400, x: 28, y: 42 },
  { name: 'Pune', nameMarathi: 'पुणे', registrations: 5600, x: 28, y: 72 },
  { name: 'Raigad', nameMarathi: 'रायगड', registrations: 2800, x: 21, y: 76 },
  { name: 'Aurangabad', nameMarathi: 'छत्रपती संभाजीनगर', registrations: 2400, x: 45, y: 55 },
  { name: 'Nagpur', nameMarathi: 'नागपूर', registrations: 2100, x: 82, y: 38 },
  { name: 'Palghar', nameMarathi: 'पालघर', registrations: 1900, x: 16, y: 55 },
  { name: 'Kolhapur', nameMarathi: 'कोल्हापूर', registrations: 1600, x: 25, y: 90 },
  { name: 'Solapur', nameMarathi: 'सोलापूर', registrations: 1400, x: 42, y: 82 },
  { name: 'Ahmednagar', nameMarathi: 'अहमदनगर', registrations: 1100, x: 36, y: 62 },
  { name: 'Jalgaon', nameMarathi: 'जळगाव', registrations: 900, x: 38, y: 32 },
  { name: 'Nanded', nameMarathi: 'नांदेड', registrations: 750, x: 62, y: 65 },
  { name: 'Latur', nameMarathi: 'लातूर', registrations: 620, x: 52, y: 78 },
  { name: 'Satara', nameMarathi: 'सातारा', registrations: 580, x: 28, y: 82 },
  { name: 'Sangli', nameMarathi: 'सांगली', registrations: 510, x: 30, y: 88 },
  { name: 'Osmanabad', nameMarathi: 'धाराशिव', registrations: 480, x: 48, y: 82 },
  { name: 'Beed', nameMarathi: 'बीड', registrations: 420, x: 48, y: 65 },
  { name: 'Amravati', nameMarathi: 'अमरावती', registrations: 390, x: 68, y: 38 },
  { name: 'Yavatmal', nameMarathi: 'यवतमाळ', registrations: 310, x: 72, y: 48 },
  { name: 'Akola', nameMarathi: 'अकोला', registrations: 280, x: 62, y: 35 },
  { name: 'Wardha', nameMarathi: 'वर्धा', registrations: 240, x: 76, y: 42 },
  { name: 'Buldhana', nameMarathi: 'बुलढाणा', registrations: 200, x: 55, y: 35 },
  { name: 'Washim', nameMarathi: 'वाशिम', registrations: 180, x: 62, y: 42 },
  { name: 'Hingoli', nameMarathi: 'हिंगोली', registrations: 160, x: 58, y: 52 },
  { name: 'Chandrapur', nameMarathi: 'चंद्रपूर', registrations: 140, x: 82, y: 55 },
  { name: 'Gadchiroli', nameMarathi: 'गडचिरोली', registrations: 90, x: 88, y: 55 },
  { name: 'Gondia', nameMarathi: 'गोंदिया', registrations: 80, x: 88, y: 38 },
  { name: 'Bhandara', nameMarathi: 'भंडारा', registrations: 75, x: 85, y: 42 },
  { name: 'Nandurbar', nameMarathi: 'नंदुरबार', registrations: 70, x: 22, y: 30 },
  { name: 'Dhule', nameMarathi: 'धुळे', registrations: 65, x: 30, y: 32 },
];

/* Labels to show on map — only top cities */
export const mapLabelCities = ['Mumbai', 'Thane', 'Nashik', 'Pune', 'Nagpur', 'Aurangabad', 'Kolhapur'];

/* ─────────────────────────────────────────────
   KPI CARDS for Admin Dashboard
   ───────────────────────────────────────────── */
export const kpiCards: KPICardData[] = [
  {
    label: 'TOTAL REGISTERED',
    value: '52,847',
    sub: '↑ 1,240 today',
    icon: '📊',
  },
  {
    label: 'REGISTERING RIGHT NOW',
    value: '847',
    sub: 'Live registrations',
    icon: '🟢',
    pulse: true,
  },
  {
    label: 'FORM COMPLETION RATE',
    value: '73.2%',
    sub: '26.8% drop-off recovered via WhatsApp',
    icon: '📈',
  },
  {
    label: 'DISTRICTS ACTIVE',
    value: '34/36',
    sub: '2 districts pending first registration',
    icon: '📍',
  },
];

/* ─────────────────────────────────────────────
   RECENT MEMBERS for Admin Dashboard live feed
   ───────────────────────────────────────────── */
export const recentMembers: RecentMember[] = [
  { initials: 'AP', name: 'Arjun Patil', district: 'Thane', timeAgo: '2 mins ago' },
  { initials: 'RS', name: 'Rohit Shinde', district: 'Mumbai', timeAgo: '3 mins ago' },
  { initials: 'PM', name: 'Priya More', district: 'Nashik', timeAgo: '5 mins ago' },
  { initials: 'SK', name: 'Sanjay Kamble', district: 'Pune', timeAgo: '7 mins ago' },
  { initials: 'AK', name: 'Amit Kulkarni', district: 'Mumbai', timeAgo: '9 mins ago' },
  { initials: 'VG', name: 'Vaibhav Gaikwad', district: 'Thane', timeAgo: '11 mins ago' },
];

/* ─────────────────────────────────────────────
   HOURLY REGISTRATIONS (last 24 hours)
   Pattern: low overnight, morning pickup from 8 AM, peak at 11 AM
   ───────────────────────────────────────────── */
export const hourlyData: HourlyData[] = [
  { hour: '12 AM', count: 25 },
  { hour: '1 AM', count: 18 },
  { hour: '2 AM', count: 12 },
  { hour: '3 AM', count: 8 },
  { hour: '4 AM', count: 15 },
  { hour: '5 AM', count: 28 },
  { hour: '6 AM', count: 55 },
  { hour: '7 AM', count: 120 },
  { hour: '8 AM', count: 280 },
  { hour: '9 AM', count: 450 },
  { hour: '10 AM', count: 680 },
  { hour: '11 AM', count: 847 },
  { hour: '12 PM', count: 720 },
  { hour: '1 PM', count: 580 },
  { hour: '2 PM', count: 490 },
];

/* ─────────────────────────────────────────────
   EDUCATION & OCCUPATION DROPDOWN OPTIONS
   ───────────────────────────────────────────── */
export const educationOptions = [
  'Below 10th',
  '10th Pass',
  '12th Pass',
  'Diploma',
  'Graduate',
  'Post Graduate',
  'Doctorate',
  'Other',
];

export const occupationOptions = [
  'Student',
  'Business',
  'Service (Private)',
  'Service (Government)',
  'Farmer',
  'Self Employed',
  'Professional',
  'Homemaker',
  'Retired',
  'Other',
];

/* ─────────────────────────────────────────────
   DISTRICT DROPDOWN OPTIONS
   ───────────────────────────────────────────── */
export const districtOptions = [
  'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara',
  'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli',
  'Jalgaon', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban',
  'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar',
  'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg',
  'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal',
];

/* ─────────────────────────────────────────────
   NAVIGATION PAGES for Prototype Nav
   ───────────────────────────────────────────── */
export const navPages: NavPage[] = [
  { path: '/', label: '0. Homepage', shortLabel: 'Home' },
  { path: '/language', label: '1. Language Select', shortLabel: 'Language' },
  { path: '/register/step-1', label: '2. Pledge + Mobile', shortLabel: 'Pledge' },
  { path: '/register/step-2', label: '3. OTP', shortLabel: 'OTP' },
  { path: '/register/step-3', label: '4. Personal Details', shortLabel: 'Personal' },
  { path: '/register/step-photo', label: '5. Photo Upload', shortLabel: 'Photo' },
  { path: '/register/step-4', label: '6. Address', shortLabel: 'Address' },
  { path: '/register/step-5', label: '7. Success', shortLabel: 'Success' },
  { path: '/whatsapp-card', label: '8. WhatsApp ID Card', shortLabel: 'WA Card' },
  { path: '/share', label: '9. Share Stories', shortLabel: 'Share' },
  { path: '/recovery', label: '10. Drop-off Recovery', shortLabel: 'Recovery' },
  { path: '/admin', label: '11. Admin Dashboard', shortLabel: 'Admin' },
];

/* ─────────────────────────────────────────────
   100 MOCK MEMBERS for Admin Dashboard
   ───────────────────────────────────────────── */
const firstNamesMale = ['Arjun','Rohit','Sanjay','Amit','Vaibhav','Pratik','Nikhil','Suraj','Aditya','Omkar','Tejas','Rahul','Kiran','Sachin','Vinay','Mahesh','Ganesh','Prashant','Deepak','Akshay','Rajesh','Sunil','Manish','Nilesh','Tushar','Vikram','Yogesh','Sandip','Pankaj','Abhishek'];
const firstNamesFemale = ['Priya','Sneha','Pooja','Anita','Swati','Kavita','Ruchika','Sakshi','Gauri','Neha','Pallavi','Komal','Aarti','Shruti','Manasi','Tanvi','Revati','Rupali','Madhuri','Archana'];
const lastNames = ['Patil','Shinde','More','Jadhav','Kamble','Kulkarni','Gaikwad','Deshmukh','Pawar','Chavan','Bhosale','Mane','Thakur','Joshi','Deshpande','Sawant','Sonawane','Wagh','Nikam','Kale','Salunkhe','Ingale','Ghate','Lokhande','Shirke'];
const talukas: Record<string, string[]> = {
  'Mumbai City': ['Colaba','Dadar','Byculla'],
  'Mumbai Suburban': ['Andheri','Borivali','Malad'],
  'Thane': ['Thane','Kalwa','Dombivli'],
  'Pune': ['Haveli','Baramati','Junnar'],
  'Nashik': ['Nashik','Igatpuri','Trimbak'],
  'Nagpur': ['Nagpur','Kamptee','Hingna'],
  'Aurangabad': ['Aurangabad','Vaijapur','Kannad'],
  'Kolhapur': ['Kolhapur','Karveer','Hatkanangle'],
  'Solapur': ['Solapur','Pandharpur','Barshi'],
  'Palghar': ['Palghar','Vasai','Dahanu'],
};
const occupations = ['Student','Business','Service (Private)','Service (Government)','Farmer','Self Employed','Professional','Homemaker'];
const educations = ['10th Pass','12th Pass','Diploma','Graduate','Post Graduate','Doctorate'];
const dists = Object.keys(talukas);

function generateMockMembers(): MockMember[] {
  const members: MockMember[] = [];
  for (let i = 0; i < 100; i++) {
    const isFemale = i % 5 === 3 || i % 5 === 4; // ~40% female
    const firstName = isFemale
      ? firstNamesFemale[i % firstNamesFemale.length]
      : firstNamesMale[i % firstNamesMale.length];
    const lastName = lastNames[i % lastNames.length];
    const district = dists[i % dists.length];
    const taluka = talukas[district][i % talukas[district].length];
    const age = 18 + (i % 17);
    const day = ((i * 3) % 28) + 1;
    const month = ((i * 7) % 12) + 1;
    members.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      gender: isFemale ? 'F' : 'M',
      age,
      district,
      taluka,
      occupation: occupations[i % occupations.length],
      education: educations[i % educations.length],
      joinDate: `${day.toString().padStart(2,'0')}/${month.toString().padStart(2,'0')}/2026`,
      status: i % 7 === 0 ? 'Pending' : 'Active',
      membershipId: `MNS-2026-${(452109 + i).toString()}`,
    });
  }
  return members;
}

export const mockMembers: MockMember[] = generateMockMembers();

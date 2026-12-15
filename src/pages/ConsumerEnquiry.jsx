import { useState, useEffect } from 'react';
import { useNotify } from '../context/NotificationContext';
import {
  Save,
  RotateCcw,
  User,
  MapPin,
  Phone,
  Briefcase,
  FileText,
  ChevronDown,
} from 'lucide-react';

/* ---------- Location Data for Cascading Dropdowns ---------- */
const LOCATIONS = {
  Cambodia: {
    'Phnom Penh': {
      'Daun Penh': ['Phsar Chas', 'Chey Chumneah', 'Wat Phnom'],
      'Chamkar Mon': ['Tonle Bassac', 'Boeung Keng Kang'],
    },
    'Siem Reap': {
      'Siem Reap': ['Sla Kram', 'Svay Dangkum'],
    },
    'Battambang': {
      'Battambang': ['Svay Pao', 'Ratanak'],
    },
    Kandal: {
      Takhmao: ['Takhmao', 'Prek Ruessey'],
    },
  },
  Thailand: {
    Bangkok: {
      'Pathum Wan': ['Lumphini', 'Wang Mai'],
    },
  },
  Vietnam: {
    'Ho Chi Minh': {
      'District 1': ['Ben Nghe', 'Da Kao'],
    },
  },
  Singapore: {
    Central: {
      Downtown: ['Marina', 'City Hall'],
    },
  },
};

const VILLAGES = {
  'Phsar Chas': ['Village 1', 'Village 2', 'Village 3'],
  'Chey Chumneah': ['Village A', 'Village B'],
  'Wat Phnom': ['Village X', 'Village Y'],
  'Tonle Bassac': ['Village 10', 'Village 11'],
  'Boeung Keng Kang': ['Village 20', 'Village 21'],
};

/* ---------- Reusable UI (Dark CoolAdmin Style) ---------- */
function RequiredStar() {
  return <span className="text-red-400 ml-0.5 font-bold">*</span>;
}

function Label({ children, required }) {
  return (
    <label className="block text-[12px] font-medium text-slate-400 mb-1.5">
      {children}
      {required && <RequiredStar />}
    </label>
  );
}

function TextInput({ value, onChange, readOnly, placeholder, disabled, type = 'text' }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      disabled={disabled}
      placeholder={placeholder}
      className={`w-full px-3.5 py-2.5 rounded-xl border text-[13px] transition outline-none ${
        readOnly || disabled
          ? 'bg-slate-800/30 border-slate-800 text-slate-500 cursor-not-allowed'
          : 'bg-slate-800/40 border-slate-700/60 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
      }`}
    />
  );
}

function NumberInput({ value, onChange, placeholder }) {
  return (
    <input
      type="number"
      step="0.01"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700/60 bg-slate-800/40 text-white placeholder-slate-500 text-[13px] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
    />
  );
}

function DateInput({ value, onChange }) {
  return (
    <input
      type="date"
      value={value}
      onChange={onChange}
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700/60 bg-slate-800/40 text-white text-[13px] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none [color-scheme:dark]"
    />
  );
}

function SelectInput({ value, onChange, options, disabled }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full appearance-none px-3.5 py-2.5 pr-9 rounded-xl border text-[13px] outline-none transition ${
          disabled
            ? 'bg-slate-800/30 border-slate-800 text-slate-500 cursor-not-allowed'
            : 'bg-slate-800/40 border-slate-700/60 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
        }`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-slate-900 text-white">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows = 2 }) {
  return (
    <textarea
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700/60 bg-slate-800/40 text-white placeholder-slate-500 text-[13px] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-y"
    />
  );
}

/* ---------- Main Page ---------- */
export default function ConsumerEnquiry() {
  const { notify } = useNotify();
  const [activeTab, setActiveTab] = useState('consumerDetails');

  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem('consumer_enquiry');
    if (saved) return JSON.parse(saved);

    return {
      enquiryType: 'New Application',
      productType: '-- Select Product Type --',
      enquiryNumber: `ENQ-${Date.now().toString().slice(-6)}`,
      accountType: 'Single',
      numberOfApplicants: '',
      memberReference: `MEM-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: '0.00',
      currency: 'US Dollar',
      score: 'Yes',

      applicantType: 'Primary',
      idType: 'National ID',
      idNumber: '',
      idExpiryDate: '',
      gender: 'Male',
      maritalStatus: 'Married',
      nationalityCode: 'Cambodia',
      birthDate: '',

      pobCountry: 'Cambodia',
      pobProvince: '',
      pobDistrict: '',
      pobCommune: '',

      famEng: '',
      firstEng: '',
      secondEng: '',
      thirdEng: '',
      famKhm: '',
      firstKhm: '',
      secondKhm: '',
      thirdKhm: '',
      email: '',

      addrType: 'Residential',
      addrCountry: 'Cambodia',
      addrProvince: '',
      addrDistrict: '',
      addrCommune: '',
      addrVillage: '',
      addrVillageOtherEng: '',
      addrVillageOtherKhm: '',
      addrStreetEng: '',
      addrHouseEng: '',
      addrLine1Eng: '',
      addrLine1Khm: '',
      addrPostalCode: '',
      addrCityEng: '',
      addrCityKhm: '',

      phoneType: 'Mobile',
      countryCode: 'Cambodia (855)',
      areaCode: '',
      phoneNumber: '',
      extension: '',

      empType: 'Current',
      selfEmployed: 'Self-employed',
      lengthOfService: '',
      occupation: '',
      monthlyIncome: '0.00',
      incomeCurrency: 'US Dollar',
      employerName: '',

      empAddrType: 'Work',
      empCountryCode: 'Cambodia',
      empProvince: '',
      empDistrict: '',
      empCommune: '',
      empVillage: '',
      empVillageOtherEng: '',
      empVillageOtherKhm: '',
      empStreetEng: '',
      empHouseEng: '',
      empLine1Eng: '',
      empLine1Khm: '',
      empPostalCode: '',
      empCityEng: '',
      empCityKhm: '',
    };
  });

  useEffect(() => {
    localStorage.setItem('consumer_enquiry', JSON.stringify(form));
  }, [form]);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleProvinceChange = (prefix) => (e) => {
    const prov = e.target.value;
    setForm((prev) => ({
      ...prev,
      [`${prefix}Province`]: prov,
      [`${prefix}District`]: '',
      [`${prefix}Commune`]: '',
      [`${prefix}Village`]: '',
    }));
  };

  const handleDistrictChange = (prefix) => (e) => {
    const dist = e.target.value;
    setForm((prev) => ({
      ...prev,
      [`${prefix}District`]: dist,
      [`${prefix}Commune`]: '',
      [`${prefix}Village`]: '',
    }));
  };

  const handleCommuneChange = (prefix) => (e) => {
    const com = e.target.value;
    setForm((prev) => ({
      ...prev,
      [`${prefix}Commune`]: com,
      [`${prefix}Village`]: '',
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const required = [
      ['enquiryType', 'Enquiry Type'],
      ['productType', 'Product Type'],
      ['accountType', 'Account Type'],
      ['numberOfApplicants', 'Number of Applicants'],
      ['idNumber', 'ID Number'],
      ['idExpiryDate', 'ID Expiry Date'],
      ['birthDate', 'Birth Date'],
      ['famEng', 'Family Name (English)'],
      ['firstEng', 'First Name (English)'],
      ['addrProvince', 'Address Province'],
      ['addrDistrict', 'Address District'],
      ['addrCommune', 'Address Commune'],
      ['addrVillage', 'Address Village'],
      ['occupation', 'Occupation'],
      ['employerName', 'Employer Name'],
    ];

    for (const [key, label] of required) {
      if (!form[key] || form[key].trim() === '' || form[key] === '-- Select Product Type --') {
        notify(`Please fill required field: ${label}`, 'error');
        return;
      }
    }

    localStorage.setItem('consumer_enquiry', JSON.stringify(form));
    notify('Consumer Enquiry saved successfully! ✅', 'success');
  };

  const handleReset = () => {
    localStorage.removeItem('consumer_enquiry');
    notify('Form reset. Reloading defaults...', 'info');
    setTimeout(() => window.location.reload(), 500);
  };

  const TABS = [
    { id: 'consumerDetails', label: 'Consumer Details', icon: FileText },
    { id: 'consumer', label: 'Consumer', icon: User },
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'contact', label: 'Contact Details', icon: Phone },
    { id: 'occupations', label: 'Occupations', icon: Briefcase },
  ];

  const renderAddressFields = (prefix) => {
    const countryKey = prefix === 'addr' ? form.addrCountry : form.empCountryCode;
    const provinces = Object.keys(LOCATIONS[countryKey] || {});
    const districts = LOCATIONS[countryKey]?.[form[`${prefix}Province`]] || {};
    const communes = districts[form[`${prefix}District`]] || [];
    const villages = VILLAGES[form[`${prefix}Commune`]] || [];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label required>
              {prefix === 'addr' ? 'Address Type' : 'Employer Address Type'}
            </Label>
            <SelectInput
              value={form[`${prefix}Type`]}
              onChange={update(`${prefix}Type`)}
              options={
                prefix === 'addr'
                  ? ['Residential', 'Mailing', 'Permanent']
                  : ['Work', 'Registered', 'Other']
              }
            />
          </div>
          <div>
            <Label required>
              {prefix === 'addr' ? 'Country' : 'Employer Country Code'}
            </Label>
            <SelectInput
              value={countryKey}
              onChange={(e) => {
                const key = prefix === 'addr' ? 'addrCountry' : 'empCountryCode';
                setForm((prev) => ({
                  ...prev,
                  [key]: e.target.value,
                  [`${prefix}Province`]: '',
                  [`${prefix}District`]: '',
                  [`${prefix}Commune`]: '',
                  [`${prefix}Village`]: '',
                }));
              }}
              options={Object.keys(LOCATIONS)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label required>Province</Label>
            <SelectInput
              value={form[`${prefix}Province`]}
              onChange={handleProvinceChange(prefix)}
              options={['', ...provinces]}
            />
          </div>
          <div>
            <Label required>District</Label>
            <SelectInput
              value={form[`${prefix}District`]}
              onChange={handleDistrictChange(prefix)}
              options={['', ...Object.keys(districts)]}
              disabled={!form[`${prefix}Province`]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label required>Commune</Label>
            <SelectInput
              value={form[`${prefix}Commune`]}
              onChange={handleCommuneChange(prefix)}
              options={['', ...communes]}
              disabled={!form[`${prefix}District`]}
            />
          </div>
          <div>
            <Label required>Village</Label>
            <SelectInput
              value={form[`${prefix}Village`]}
              onChange={update(`${prefix}Village`)}
              options={['', ...villages]}
              disabled={!form[`${prefix}Commune`]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Village-Other English</Label>
            <TextInput
              value={form[`${prefix}VillageOtherEng`]}
              onChange={update(`${prefix}VillageOtherEng`)}
            />
          </div>
          <div>
            <Label>Village-Other Khmer</Label>
            <TextInput
              value={form[`${prefix}VillageOtherKhm`]}
              onChange={update(`${prefix}VillageOtherKhm`)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Street English</Label>
            <TextInput
              value={form[`${prefix}StreetEng`]}
              onChange={update(`${prefix}StreetEng`)}
            />
          </div>
          <div>
            <Label>House English</Label>
            <TextInput
              value={form[`${prefix}HouseEng`]}
              onChange={update(`${prefix}HouseEng`)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Address Line 1 English</Label>
            <TextInput
              value={form[`${prefix}Line1Eng`]}
              onChange={update(`${prefix}Line1Eng`)}
            />
          </div>
          <div>
            <Label>Address Line 1 Khmer</Label>
            <TextInput
              value={form[`${prefix}Line1Khm`]}
              onChange={update(`${prefix}Line1Khm`)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Postal Code</Label>
            <TextInput
              value={form[`${prefix}PostalCode`]}
              onChange={update(`${prefix}PostalCode`)}
            />
          </div>
          <div>
            <Label>City English</Label>
            <SelectInput
              value={form[`${prefix}CityEng`]}
              onChange={update(`${prefix}CityEng`)}
              options={['-- Select City --', 'Phnom Penh']}
              disabled
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="hidden md:block" />
          <div>
            <Label>City Khmer</Label>
            <SelectInput
              value={form[`${prefix}CityKhm`]}
              onChange={update(`${prefix}CityKhm`)}
              options={['-- Select City --', 'ភ្នំពេញ']}
              disabled
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Consumer Enquiry</h1>
        <p className="text-slate-400 text-sm mt-1">
          Register and manage consumer information across multiple sections
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
        {/* Tabs Bar */}
        <div className="flex flex-wrap border-b border-slate-800 bg-slate-800/30">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-[13px] font-medium border-b-2 transition ${
                  active
                    ? 'border-blue-500 text-white bg-slate-800/40'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave}>
          <div className="p-6">
            {/* ================= TAB 1 ================= */}
            {activeTab === 'consumerDetails' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label required>Enquiry Type</Label>
                    <SelectInput
                      value={form.enquiryType}
                      onChange={update('enquiryType')}
                      options={['New Application', 'Additional Facility', 'Renewal']}
                    />
                  </div>
                  <div>
                    <Label required>Product Type</Label>
                    <SelectInput
                      value={form.productType}
                      onChange={update('productType')}
                      options={[
                        '-- Select Product Type --',
                        'Personal Loan',
                        'Housing Loan',
                        'Credit Card',
                        'Savings Account',
                      ]}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label>Enquiry Number</Label>
                    <TextInput value={form.enquiryNumber} readOnly />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label required>Account Type</Label>
                    <SelectInput
                      value={form.accountType}
                      onChange={update('accountType')}
                      options={['Single', 'Joint']}
                    />
                  </div>
                  <div>
                    <Label required>Number of Applicants</Label>
                    <SelectInput
                      value={form.numberOfApplicants}
                      onChange={update('numberOfApplicants')}
                      options={['', '1', '2', '3', '4+']}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <Label required>Member Reference</Label>
                    <TextInput value={form.memberReference} readOnly />
                  </div>
                  <div>
                    <Label required>Amount</Label>
                    <NumberInput
                      value={form.amount}
                      onChange={update('amount')}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label required>Currency</Label>
                    <SelectInput
                      value={form.currency}
                      onChange={update('currency')}
                      options={['US Dollar', 'Khmer Riel', 'Thai Baht']}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label required>Score</Label>
                    <SelectInput
                      value={form.score}
                      onChange={update('score')}
                      options={['Yes', 'No']}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 2 ================= */}
            {activeTab === 'consumer' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Personal Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <Label required>Applicant Type</Label>
                      <SelectInput
                        value={form.applicantType}
                        onChange={update('applicantType')}
                        options={['Primary', 'Co-Applicant', 'Guarantor']}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                    <div>
                      <Label required>ID Type</Label>
                      <SelectInput
                        value={form.idType}
                        onChange={update('idType')}
                        options={['National ID', 'Passport', 'Driving License']}
                      />
                    </div>
                    <div>
                      <Label required>ID Number</Label>
                      <TextInput value={form.idNumber} onChange={update('idNumber')} />
                    </div>
                    <div>
                      <Label required>ID Expiry Date</Label>
                      <DateInput
                        value={form.idExpiryDate}
                        onChange={update('idExpiryDate')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                    <div>
                      <Label required>Gender</Label>
                      <SelectInput
                        value={form.gender}
                        onChange={update('gender')}
                        options={['Male', 'Female', 'Other']}
                      />
                    </div>
                    <div>
                      <Label>Marital Status</Label>
                      <SelectInput
                        value={form.maritalStatus}
                        onChange={update('maritalStatus')}
                        options={['Married', 'Single', 'Divorced', 'Widowed']}
                      />
                    </div>
                    <div>
                      <Label required>Nationality Code</Label>
                      <SelectInput
                        value={form.nationalityCode}
                        onChange={update('nationalityCode')}
                        options={['Cambodia', 'Thailand', 'Vietnam', 'Other']}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <Label required>Birth Date</Label>
                      <DateInput value={form.birthDate} onChange={update('birthDate')} />
                    </div>
                  </div>
                </div>

                {/* Place of Birth */}
                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Place of Birth
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label required>Place of Birth Country</Label>
                      <SelectInput
                        value={form.pobCountry}
                        onChange={update('pobCountry')}
                        options={['Cambodia', 'Thailand', 'Vietnam']}
                      />
                    </div>
                    <div>
                      <Label required>Place of Birth Province</Label>
                      <SelectInput
                        value={form.pobProvince}
                        onChange={update('pobProvince')}
                        options={['', 'Phnom Penh', 'Siem Reap', 'Battambang']}
                      />
                    </div>
                    <div>
                      <Label required>Place of Birth District</Label>
                      <SelectInput
                        value={form.pobDistrict}
                        onChange={update('pobDistrict')}
                        options={['', 'Daun Penh', 'Chamkar Mon']}
                      />
                    </div>
                    <div>
                      <Label required>Place of Birth Commune</Label>
                      <SelectInput
                        value={form.pobCommune}
                        onChange={update('pobCommune')}
                        options={['', 'Phsar Chas', 'Chey Chumneah']}
                      />
                    </div>
                  </div>
                </div>

                {/* Names Matrix */}
                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Names
                  </h3>
                  <div className="overflow-x-auto bg-slate-800/40 border border-slate-700/50 rounded-xl">
                    <table className="w-full text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-700/60 text-slate-400 text-left">
                          <th className="px-4 py-3 font-medium w-28">Row Label</th>
                          <th className="px-4 py-3 font-medium">
                            Family Name <RequiredStar />
                          </th>
                          <th className="px-4 py-3 font-medium">
                            First Name <RequiredStar />
                          </th>
                          <th className="px-4 py-3 font-medium">Second Name</th>
                          <th className="px-4 py-3 font-medium">Third Name</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-700/50">
                          <td className="px-4 py-3 font-medium text-slate-300">
                            English
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.famEng} onChange={update('famEng')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.firstEng} onChange={update('firstEng')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.secondEng} onChange={update('secondEng')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.thirdEng} onChange={update('thirdEng')} />
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-300">
                            Khmer
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.famKhm} onChange={update('famKhm')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.firstKhm} onChange={update('firstKhm')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.secondKhm} onChange={update('secondKhm')} />
                          </td>
                          <td className="p-2.5">
                            <TextInput value={form.thirdKhm} onChange={update('thirdKhm')} />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Email
                  </h3>
                  <div>
                    <Label>Email</Label>
                    <TextInput
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="example@domain.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 3 ================= */}
            {activeTab === 'address' && (
              <div>
                <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                  Residential Address
                </h3>
                {renderAddressFields('addr')}
              </div>
            )}

            {/* ================= TAB 4 ================= */}
            {activeTab === 'contact' && (
              <div>
                <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                  Contact Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <Label>Phone Number Type</Label>
                    <SelectInput
                      value={form.phoneType}
                      onChange={update('phoneType')}
                      options={['Mobile', 'Home', 'Office', 'Fax']}
                    />
                  </div>
                  <div>
                    <Label>Country Code</Label>
                    <SelectInput
                      value={form.countryCode}
                      onChange={update('countryCode')}
                      options={[
                        'Cambodia (855)',
                        'Thailand (66)',
                        'Vietnam (84)',
                        'Singapore (65)',
                      ]}
                    />
                  </div>
                  <div>
                    <Label>Area Code</Label>
                    <SelectInput
                      value={form.areaCode}
                      onChange={update('areaCode')}
                      options={['', '23', '24', '25', '92']}
                    />
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <TextInput
                      value={form.phoneNumber}
                      onChange={update('phoneNumber')}
                    />
                  </div>
                  <div>
                    <Label>Extension</Label>
                    <TextInput
                      value={form.extension}
                      onChange={update('extension')}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 5 ================= */}
            {activeTab === 'occupations' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Employment Info
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                    <div>
                      <Label required>Employment Type</Label>
                      <SelectInput
                        value={form.empType}
                        onChange={update('empType')}
                        options={['Current', 'Previous']}
                      />
                    </div>
                    <div>
                      <Label required>Self Employed</Label>
                      <SelectInput
                        value={form.selfEmployed}
                        onChange={update('selfEmployed')}
                        options={['Self-employed', 'Salaried', 'Unemployed']}
                      />
                    </div>
                    <div>
                      <Label required>Length of Service (M)</Label>
                      <TextInput
                        value={form.lengthOfService}
                        onChange={update('lengthOfService')}
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <Label required>Occupation</Label>
                    <TextArea
                      value={form.occupation}
                      onChange={update('occupation')}
                      placeholder="Enter occupation details..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <Label required>Total Monthly Salary / Income</Label>
                      <NumberInput
                        value={form.monthlyIncome}
                        onChange={update('monthlyIncome')}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label required>Currency</Label>
                      <SelectInput
                        value={form.incomeCurrency}
                        onChange={update('incomeCurrency')}
                        options={['US Dollar', 'Khmer Riel', 'Thai Baht']}
                      />
                    </div>
                  </div>

                  <div>
                    <Label required>Employer Name</Label>
                    <TextArea
                      value={form.employerName}
                      onChange={update('employerName')}
                      placeholder="Enter employer name and address..."
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-[13px] font-semibold text-white border-b border-slate-800 pb-2 mb-4">
                    Employer Address
                  </h3>
                  {renderAddressFields('emp')}
                </div>
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 bg-slate-800/40 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-slate-300 text-[13px] font-medium transition"
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-semibold transition"
            >
              <Save size={14} /> Save Enquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
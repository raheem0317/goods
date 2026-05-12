/**
 * Mock Data Service
 * Provides realistic dummy data for all features
 */

export const mockChallans = [
  {
    id: 'ch001',
    challanNumber: 'CH-2026-001',
    date: '2026-04-28',
    partyName: 'Sharma Logistics Pvt Ltd',
    amount: 45000,
    description: 'Transport of 200 bags cement from Delhi to Jaipur',
  },
  {
    id: 'ch002',
    challanNumber: 'CH-2026-002',
    date: '2026-04-25',
    partyName: 'Gupta Trading Co.',
    amount: 32500,
    description: 'Steel rods delivery to construction site, Noida',
  },
  {
    id: 'ch003',
    challanNumber: 'CH-2026-003',
    date: '2026-04-22',
    partyName: 'Mehta & Sons Enterprises',
    amount: 78000,
    description: 'Furniture shipment from Mumbai to Pune warehouse',
  },
  {
    id: 'ch004',
    challanNumber: 'CH-2026-004',
    date: '2026-04-20',
    partyName: 'Rajesh Transport Agency',
    amount: 15200,
    description: 'FMCG goods delivery to retail outlets',
  },
  {
    id: 'ch005',
    challanNumber: 'CH-2026-005',
    date: '2026-04-18',
    partyName: 'Patel Industries',
    amount: 92000,
    description: 'Heavy machinery transport from Gujarat to Rajasthan',
  },
  {
    id: 'ch006',
    challanNumber: 'CH-2026-006',
    date: '2026-04-15',
    partyName: 'Singh Brothers',
    amount: 28500,
    description: 'Agricultural produce from Ludhiana to Delhi Mandi',
  },
];

export const mockLedgerEntries = [
  {
    id: 'le001',
    partyName: 'Sharma Logistics Pvt Ltd',
    type: 'credit',
    amount: 45000,
    notes: 'Payment received for CH-2026-001',
    date: '2026-04-29',
  },
  {
    id: 'le002',
    partyName: 'Gupta Trading Co.',
    type: 'debit',
    amount: 32500,
    notes: 'Invoice raised for steel transport',
    date: '2026-04-26',
  },
  {
    id: 'le003',
    partyName: 'Mehta & Sons Enterprises',
    type: 'debit',
    amount: 78000,
    notes: 'Pending payment for furniture shipment',
    date: '2026-04-23',
  },
  {
    id: 'le004',
    partyName: 'Rajesh Transport Agency',
    type: 'credit',
    amount: 15200,
    notes: 'Full settlement received',
    date: '2026-04-21',
  },
  {
    id: 'le005',
    partyName: 'Patel Industries',
    type: 'debit',
    amount: 92000,
    notes: 'Heavy machinery transport charges',
    date: '2026-04-19',
  },
  {
    id: 'le006',
    partyName: 'Singh Brothers',
    type: 'credit',
    amount: 28500,
    notes: 'Advance payment for agri goods',
    date: '2026-04-16',
  },
  {
    id: 'le007',
    partyName: 'Sharma Logistics Pvt Ltd',
    type: 'debit',
    amount: 12000,
    notes: 'Diesel charges adjustment',
    date: '2026-04-14',
  },
  {
    id: 'le008',
    partyName: 'Gupta Trading Co.',
    type: 'credit',
    amount: 20000,
    notes: 'Partial payment received',
    date: '2026-04-12',
  },
];

export const mockBilties = [
  {
    id: 'bl001',
    biltyNumber: 'BL-2026-001',
    fromLocation: 'Delhi',
    toLocation: 'Jaipur',
    goodsType: 'Cement Bags',
    weight: '5000 kg',
    charges: 45000,
    date: '2026-04-28',
  },
  {
    id: 'bl002',
    biltyNumber: 'BL-2026-002',
    fromLocation: 'Mumbai',
    toLocation: 'Pune',
    goodsType: 'Furniture',
    weight: '2500 kg',
    charges: 78000,
    date: '2026-04-25',
  },
  {
    id: 'bl003',
    biltyNumber: 'BL-2026-003',
    fromLocation: 'Ahmedabad',
    toLocation: 'Udaipur',
    goodsType: 'Heavy Machinery',
    weight: '8000 kg',
    charges: 92000,
    date: '2026-04-22',
  },
  {
    id: 'bl004',
    biltyNumber: 'BL-2026-004',
    fromLocation: 'Ludhiana',
    toLocation: 'Delhi',
    goodsType: 'Agricultural Produce',
    weight: '3500 kg',
    charges: 28500,
    date: '2026-04-20',
  },
  {
    id: 'bl005',
    biltyNumber: 'BL-2026-005',
    fromLocation: 'Noida',
    toLocation: 'Lucknow',
    goodsType: 'Steel Rods',
    weight: '6000 kg',
    charges: 32500,
    date: '2026-04-18',
  },
  {
    id: 'bl006',
    biltyNumber: 'BL-2026-006',
    fromLocation: 'Chennai',
    toLocation: 'Bangalore',
    goodsType: 'Electronics',
    weight: '1200 kg',
    charges: 18000,
    date: '2026-04-15',
  },
];

/**
 * Mock auth service
 */
export const mockAuthService = {
  login: (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          user: { id: '1', name: 'Broshall', email },
        });
      }, 1200);
    });
  },
  signup: (name, email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          user: { id: '2', name, email },
        });
      }, 1200);
    });
  },
  resetPassword: (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Reset link sent to ' + email });
      }, 1000);
    });
  },
};

import React, { useState } from 'react';
import { ExternalLink, Star, Check, DollarSign, Shield } from 'lucide-react';
import Card from '../UI/Card';
import { BankOption } from '../../types';

const mockBanks: BankOption[] = [
  {
    id: '1',
    bankName: 'Chase Bank',
    immigrantFriendly: true,
    requiresSSN: true,
    minDeposit: 25,
    monthlyFee: 0,
    features: ['No monthly fee with conditions', 'Large ATM network', 'Mobile app', 'Online banking'],
    applicationUrl: 'https://accounts.chase.com/banking/prep.do',
    countryAvailability: ['US'],
    creditBuildingOptions: ['Secured credit card', 'Freedom credit card'],
  },
  {
    id: '2',
    bankName: 'Bank of America',
    immigrantFriendly: true,
    requiresSSN: false,
    minDeposit: 100,
    monthlyFee: 12,
    features: ['Accepts ITIN', 'Spanish support', 'International transfers', 'Mobile banking'],
    applicationUrl: 'https://www.bankofamerica.com/deposits/checking/',
    countryAvailability: ['US'],
    creditBuildingOptions: ['Secured credit card', 'Student cards'],
  },
  {
    id: '3',
    bankName: 'Capital One',
    immigrantFriendly: true,
    requiresSSN: true,
    minDeposit: 0,
    monthlyFee: 0,
    features: ['No minimum balance', 'No foreign transaction fees', 'Early direct deposit', 'Savings goals'],
    applicationUrl: 'https://www.capitalone.com/bank/checking-accounts/',
    countryAvailability: ['US'],
    creditBuildingOptions: ['Journey student card', 'Secured Mastercard'],
  },
];

export default function BankingLaunchpad() {
  const [selectedBank, setSelectedBank] = useState<BankOption | null>(null);
  const [step, setStep] = useState<'eligibility' | 'banks' | 'credit'>('eligibility');
  const [eligibilityData, setEligibilityData] = useState({
    hasSSN: false,
    hasITIN: false,
    employmentStatus: '',
    depositAmount: 0,
  });

  const handleEligibilitySubmit = () => {
    setStep('banks');
  };

  const handleBankSelection = (bank: BankOption) => {
    setSelectedBank(bank);
    setStep('credit');
  };

  if (step === 'eligibility') {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-lg">
          <h2 className="text-xl font-semibold text-text mb-lg">Banking Eligibility Check</h2>
          
          <form className="space-y-lg" onSubmit={(e) => { e.preventDefault(); handleEligibilitySubmit(); }}>
            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Do you have a Social Security Number?
              </label>
              <div className="space-y-sm">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="ssn"
                    value="yes"
                    checked={eligibilityData.hasSSN}
                    onChange={(e) => setEligibilityData({...eligibilityData, hasSSN: e.target.checked})}
                    className="mr-sm"
                  />
                  Yes, I have an SSN
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="ssn"
                    value="no"
                    checked={!eligibilityData.hasSSN}
                    onChange={(e) => setEligibilityData({...eligibilityData, hasSSN: !e.target.checked})}
                    className="mr-sm"
                  />
                  No, but I have an ITIN
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Employment Status
              </label>
              <select
                value={eligibilityData.employmentStatus}
                onChange={(e) => setEligibilityData({...eligibilityData, employmentStatus: e.target.value})}
                className="w-full p-sm border border-border rounded-md"
              >
                <option value="">Select status</option>
                <option value="employed">Employed (H1B/Green Card)</option>
                <option value="student">Student (F1 visa)</option>
                <option value="entrepreneur">Entrepreneur</option>
                <option value="unemployed">Currently unemployed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Initial Deposit Amount
              </label>
              <input
                type="number"
                value={eligibilityData.depositAmount}
                onChange={(e) => setEligibilityData({...eligibilityData, depositAmount: Number(e.target.value)})}
                className="w-full p-sm border border-border rounded-md"
                placeholder="Enter amount in USD"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Find Best Banks for Me
            </button>
          </form>
        </Card>
      </div>
    );
  }

  if (step === 'banks') {
    const filteredBanks = mockBanks.filter(bank => 
      bank.minDeposit <= eligibilityData.depositAmount &&
      (eligibilityData.hasSSN ? true : !bank.requiresSSN)
    );

    return (
      <div className="space-y-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text">Recommended Banks</h2>
          <button 
            onClick={() => setStep('eligibility')}
            className="btn-secondary text-sm"
          >
            Back to Eligibility
          </button>
        </div>

        <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
          {filteredBanks.map((bank) => (
            <Card key={bank.id} variant="interactive" className="p-lg" onClick={() => handleBankSelection(bank)}>
              <div className="flex items-start justify-between mb-md">
                <h3 className="font-semibold text-text">{bank.bankName}</h3>
                {bank.immigrantFriendly && (
                  <div className="flex items-center text-xs bg-accent-light text-accent px-sm py-xs rounded">
                    <Star className="w-3 h-3 mr-1" />
                    Immigrant Friendly
                  </div>
                )}
              </div>

              <div className="space-y-sm text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Min Deposit:</span>
                  <span className="font-medium">${bank.minDeposit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Monthly Fee:</span>
                  <span className="font-medium">
                    {bank.monthlyFee === 0 ? 'Free*' : `$${bank.monthlyFee}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Requires SSN:</span>
                  <span className={bank.requiresSSN ? 'text-warning' : 'text-success'}>
                    {bank.requiresSSN ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>

              <div className="mt-md">
                <h4 className="text-xs font-medium text-text-muted mb-sm">KEY FEATURES</h4>
                <ul className="space-y-xs">
                  {bank.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-center text-xs text-text-muted">
                      <Check className="w-3 h-3 mr-sm text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full mt-lg btn-primary text-sm">
                Choose This Bank
              </button>
            </Card>
          ))}
        </div>

        {filteredBanks.length === 0 && (
          <Card className="p-lg text-center">
            <p className="text-text-muted">
              No banks match your criteria. Try adjusting your eligibility requirements.
            </p>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">Credit Building Guide</h2>
        <button 
          onClick={() => setStep('banks')}
          className="btn-secondary text-sm"
        >
          Back to Banks
        </button>
      </div>

      <Card className="p-lg">
        <div className="flex items-center mb-lg">
          <Shield className="w-6 h-6 text-success mr-sm" />
          <h3 className="text-lg font-semibold text-text">
            Great choice! {selectedBank?.bankName}
          </h3>
        </div>

        <div className="space-y-lg">
          <div>
            <h4 className="font-medium text-text mb-sm">Next Steps:</h4>
            <ol className="space-y-sm">
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full text-xs flex items-center justify-center mr-sm mt-1">1</span>
                <div>
                  <span className="font-medium">Open your account</span>
                  <p className="text-sm text-text-muted">Complete the application online or visit a branch</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full text-xs flex items-center justify-center mr-sm mt-1">2</span>
                <div>
                  <span className="font-medium">Set up direct deposit</span>
                  <p className="text-sm text-text-muted">This often waives monthly fees</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-accent text-white rounded-full text-xs flex items-center justify-center mr-sm mt-1">3</span>
                <div>
                  <span className="font-medium">Apply for credit card</span>
                  <p className="text-sm text-text-muted">Start building credit history immediately</p>
                </div>
              </li>
            </ol>
          </div>

          <div>
            <h4 className="font-medium text-text mb-sm">Recommended Credit Cards:</h4>
            <div className="space-y-sm">
              {selectedBank?.creditBuildingOptions.map((option, index) => (
                <div key={index} className="flex items-center justify-between p-sm bg-bg-secondary rounded-md">
                  <span className="text-sm">{option}</span>
                  <DollarSign className="w-4 h-4 text-success" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-lg border-t border-border">
            <a
              href={selectedBank?.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center"
            >
              Start Application
              <ExternalLink className="w-4 h-4 ml-sm" />
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
}
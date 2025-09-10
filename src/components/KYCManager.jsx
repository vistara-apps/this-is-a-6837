import React, { useState } from 'react';
import { UserCheck, AlertTriangle, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import Card from './ui/Card';
import KYCStatusBadge from './ui/KYCStatusBadge';

const KYCManager = () => {
  const [kycStatus, setKycStatus] = useState('pending'); // pending, verified, rejected
  const [showVerificationForm, setShowVerificationForm] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    documentType: 'passport',
    documentNumber: ''
  });

  const kycUsers = [
    {
      id: 1,
      address: '0x742d35Cc8Bb1932c0C8e6e2a9F0e3C2f7d8A5f2B',
      status: 'verified',
      submissionDate: '2024-01-15',
      verificationDate: '2024-01-16',
      country: 'United States'
    },
    {
      id: 2,
      address: '0x8B7c9a2F4e1D6C0b5A3f2E9d8C7B6A5F4E3D2C1B',
      status: 'pending',
      submissionDate: '2024-01-20',
      verificationDate: null,
      country: 'Canada'
    },
    {
      id: 3,
      address: '0x1A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T',
      status: 'rejected',
      submissionDate: '2024-01-18',
      verificationDate: '2024-01-19',
      country: 'Germany',
      rejectionReason: 'Document quality insufficient'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitKYC = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }

    // Simulate KYC submission
    setKycStatus('pending');
    setShowVerificationForm(false);
    alert('KYC verification submitted successfully! You will receive an update within 24-48 hours.');
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      country: '',
      documentType: 'passport',
      documentNumber: ''
    });
  };

  const startVerification = () => {
    // In a real app, this would redirect to a third-party KYC provider
    window.open('https://sumsub.com/kyc-verification', '_blank');
  };

  const getStatusStats = () => {
    const verified = kycUsers.filter(u => u.status === 'verified').length;
    const pending = kycUsers.filter(u => u.status === 'pending').length;
    const rejected = kycUsers.filter(u => u.status === 'rejected').length;
    
    return { verified, pending, rejected };
  };

  const stats = getStatusStats();

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserCheck className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">KYC/AML Management</h1>
        <p className="text-on-surface/60 max-w-2xl mx-auto">
          Ensure regulatory compliance with seamless identity verification for all participants in token sales.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-accent/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-accent" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">{stats.verified}</p>
          <p className="text-sm text-on-surface/60">Verified</p>
        </Card>
        
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-yellow-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-yellow-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">{stats.pending}</p>
          <p className="text-sm text-on-surface/60">Pending</p>
        </Card>
        
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-destructive/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">{stats.rejected}</p>
          <p className="text-sm text-on-surface/60">Rejected</p>
        </Card>
        
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <UserCheck className="w-6 h-6 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">{kycUsers.length}</p>
          <p className="text-sm text-on-surface/60">Total Users</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Your KYC Status */}
        <Card className="p-4 sm:p-8">
          <h2 className="text-xl font-semibold mb-6">Your KYC Status</h2>
          
          <div className="space-y-6">
            <div className="text-center py-6">
              <KYCStatusBadge status={kycStatus} size="large" />
              
              <div className="mt-4">
                {kycStatus === 'pending' && (
                  <div>
                    <p className="text-sm text-on-surface/60 mb-4">
                      Your verification is being processed. This usually takes 24-48 hours.
                    </p>
                  </div>
                )}
                
                {kycStatus === 'verified' && (
                  <div>
                    <p className="text-sm text-accent mb-2">✓ Identity Verified</p>
                    <p className="text-xs text-on-surface/60">
                      You can now participate in all ICO investments
                    </p>
                  </div>
                )}
                
                {kycStatus === 'rejected' && (
                  <div>
                    <p className="text-sm text-destructive mb-2">Verification Failed</p>
                    <p className="text-xs text-on-surface/60 mb-4">
                      Please resubmit your documents with better quality
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {(kycStatus === 'pending' || kycStatus === 'rejected') && (
              <div className="space-y-4">
                <button
                  onClick={startVerification}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-all flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Start Verification Process</span>
                </button>
                
                <p className="text-xs text-on-surface/60 text-center">
                  You will be redirected to our secure KYC partner for identity verification
                </p>
              </div>
            )}
            
            {kycStatus === 'unverified' && !showVerificationForm && (
              <div className="space-y-4">
                <button
                  onClick={() => setShowVerificationForm(true)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-all"
                >
                  Start KYC Verification
                </button>
                
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-yellow-500">KYC Required</p>
                      <p className="text-xs text-on-surface/60 mt-1">
                        You must complete identity verification to participate in ICO investments
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* KYC Users List */}
        <Card className="p-4 sm:p-8">
          <h2 className="text-xl font-semibold mb-6">KYC Status Overview</h2>
          
          <div className="space-y-4">
            {kycUsers.map((user) => (
              <div key={user.id} className="bg-surface/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-sm">
                      {user.address.slice(0, 10)}...{user.address.slice(-8)}
                    </span>
                    <KYCStatusBadge status={user.status} />
                  </div>
                  <span className="text-xs text-on-surface/60">{user.country}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-on-surface/60">Submitted:</span>
                    <span className="ml-2">{new Date(user.submissionDate).toLocaleDateString()}</span>
                  </div>
                  {user.verificationDate && (
                    <div>
                      <span className="text-on-surface/60">
                        {user.status === 'verified' ? 'Verified:' : 'Processed:'}
                      </span>
                      <span className="ml-2">{new Date(user.verificationDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
                
                {user.rejectionReason && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded p-2">
                    <p className="text-xs text-destructive">
                      <span className="font-medium">Rejection Reason:</span> {user.rejectionReason}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default KYCManager;
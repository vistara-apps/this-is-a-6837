import React, { useState } from 'react';
import { Code, Zap, CheckCircle, Copy } from 'lucide-react';
import Card from './ui/Card';

const ContractDeployer = () => {
  const [formData, setFormData] = useState({
    projectName: '',
    tokenName: '',
    tokenSymbol: '',
    totalSupply: '',
    decimals: '18',
    startDate: '',
    endDate: '',
    fundraisingTarget: '',
    tokenPrice: '',
    escrowEnabled: true,
    kycRequired: true
  });
  
  const [deployedContracts, setDeployedContracts] = useState([
    {
      id: 1,
      projectName: 'DeFi Nexus',
      contractAddress: '0x742d35Cc8Bb1932c0C8e6e2a9F0e3C2f7d8A5f2B',
      deployDate: '2024-01-15',
      status: 'active',
      network: 'Base'
    }
  ]);
  
  const [isDeploying, setIsDeploying] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDeploy = async () => {
    if (!formData.projectName || !formData.tokenName || !formData.tokenSymbol) {
      alert('Please fill in all required fields');
      return;
    }

    setIsDeploying(true);
    
    // Simulate contract deployment
    setTimeout(() => {
      const newContract = {
        id: Date.now(),
        projectName: formData.projectName,
        contractAddress: `0x${Math.random().toString(16).substring(2, 42)}`,
        deployDate: new Date().toISOString().split('T')[0],
        status: 'active',
        network: 'Base'
      };
      
      setDeployedContracts([newContract, ...deployedContracts]);
      setIsDeploying(false);
      
      // Reset form
      setFormData({
        projectName: '',
        tokenName: '',
        tokenSymbol: '',
        totalSupply: '',
        decimals: '18',
        startDate: '',
        endDate: '',
        fundraisingTarget: '',
        tokenPrice: '',
        escrowEnabled: true,
        kycRequired: true
      });
      
      alert('Your ICO has been deployed successfully!');
    }, 3000);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Address copied to clipboard!');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Code className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">Smart Contract Deployer</h1>
        <p className="text-on-surface/60 max-w-2xl mx-auto">
          Generate and deploy secure, pre-audited smart contracts for your token sales with just a few clicks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Deployment Form */}
        <Card className="p-4 sm:p-8">
          <h2 className="text-xl font-semibold mb-6">Deploy New ICO Contract</h2>
          
          <div className="space-y-4 sm:space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Basic Information</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Project Name *</label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    placeholder="My Awesome Project"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Token Name *</label>
                  <input
                    type="text"
                    name="tokenName"
                    value={formData.tokenName}
                    onChange={handleInputChange}
                    placeholder="Awesome Token"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Token Symbol *</label>
                  <input
                    type="text"
                    name="tokenSymbol"
                    value={formData.tokenSymbol}
                    onChange={handleInputChange}
                    placeholder="AWE"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Decimals</label>
                  <input
                    type="number"
                    name="decimals"
                    value={formData.decimals}
                    onChange={handleInputChange}
                    placeholder="18"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Token Economics */}
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Token Economics</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Total Supply</label>
                  <input
                    type="number"
                    name="totalSupply"
                    value={formData.totalSupply}
                    onChange={handleInputChange}
                    placeholder="1000000"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Token Price (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="tokenPrice"
                    value={formData.tokenPrice}
                    onChange={handleInputChange}
                    placeholder="0.50"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Fundraising Target (USD)</label>
                <input
                  type="number"
                  name="fundraisingTarget"
                  value={formData.fundraisingTarget}
                  onChange={handleInputChange}
                  placeholder="500000"
                  className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
            </div>

            {/* Sale Period */}
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Sale Period</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Security Features</h3>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="escrowEnabled"
                    checked={formData.escrowEnabled}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary bg-surface border-on-surface/20 rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm">Enable Escrow Management</span>
                </label>
                
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="kycRequired"
                    checked={formData.kycRequired}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary bg-surface border-on-surface/20 rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm">Require KYC/AML Verification</span>
                </label>
              </div>
            </div>

            {/* Deploy Button */}
            <button
              onClick={handleDeploy}
              disabled={isDeploying || !formData.projectName || !formData.tokenName || !formData.tokenSymbol}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
            >
              {isDeploying ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Deploying Contract...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Deploy Contract</span>
                </>
              )}
            </button>
          </div>
        </Card>

        {/* Deployed Contracts */}
        <Card className="p-4 sm:p-8">
          <h2 className="text-xl font-semibold mb-6">Your Deployed Contracts</h2>
          
          <div className="space-y-4">
            {deployedContracts.map((contract) => (
              <div key={contract.id} className="bg-surface/50 rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{contract.projectName}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="bg-accent px-2 py-1 rounded text-xs font-medium text-white">
                        {contract.network}
                      </span>
                      <span className="bg-primary px-2 py-1 rounded text-xs font-medium text-white">
                        {contract.status}
                      </span>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface/60">Contract Address:</span>
                    <button
                      onClick={() => copyToClipboard(contract.contractAddress)}
                      className="flex items-center space-x-1 text-primary hover:text-primary/80"
                    >
                      <span className="font-mono text-xs">{contract.contractAddress.slice(0, 10)}...{contract.contractAddress.slice(-8)}</span>
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface/60">Deployed:</span>
                    <span>{new Date(contract.deployDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {deployedContracts.length === 0 && (
              <div className="text-center py-8 text-on-surface/60">
                <Code className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No contracts deployed yet</p>
                <p className="text-sm">Deploy your first ICO contract to get started</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ContractDeployer;
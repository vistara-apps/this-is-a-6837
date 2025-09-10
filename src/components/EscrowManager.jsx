import React, { useState } from 'react';
import { Shield, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

const EscrowManager = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const escrowProjects = [
    {
      id: 1,
      projectName: 'DeFi Nexus',
      totalFunds: 2500000,
      escrowAddress: '0x742d35Cc8Bb1932c0C8e6e2a9F0e3C2f7d8A5f2B',
      milestones: [
        {
          id: 1,
          description: 'Smart Contract Development',
          targetValue: 25,
          currentValue: 25,
          status: 'completed',
          releasePercentage: 25
        },
        {
          id: 2,
          description: 'Frontend Development',
          targetValue: 50,
          currentValue: 35,
          status: 'active',
          releasePercentage: 25
        },
        {
          id: 3,
          description: 'Security Audit',
          targetValue: 75,
          currentValue: 0,
          status: 'pending',
          releasePercentage: 25
        },
        {
          id: 4,
          description: 'Mainnet Launch',
          targetValue: 100,
          currentValue: 0,
          status: 'pending',
          releasePercentage: 25
        }
      ]
    },
    {
      id: 2,
      projectName: 'GameVerse',
      totalFunds: 1800000,
      escrowAddress: '0x8B7c9a2F4e1D6C0b5A3f2E9d8C7B6A5F4E3D2C1B',
      milestones: [
        {
          id: 1,
          description: 'Game Engine Setup',
          targetValue: 20,
          currentValue: 20,
          status: 'completed',
          releasePercentage: 20
        },
        {
          id: 2,
          description: 'Asset Creation',
          targetValue: 40,
          currentValue: 40,
          status: 'completed',
          releasePercentage: 20
        },
        {
          id: 3,
          description: 'Beta Testing',
          targetValue: 70,
          currentValue: 15,
          status: 'active',
          releasePercentage: 30
        },
        {
          id: 4,
          description: 'Full Launch',
          targetValue: 100,
          currentValue: 0,
          status: 'pending',
          releasePercentage: 30
        }
      ]
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-accent" />;
      case 'active':
        return <Clock className="w-5 h-5 text-primary" />;
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-on-surface/40" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-accent';
      case 'active':
        return 'text-primary';
      case 'pending':
        return 'text-yellow-500';
      default:
        return 'text-on-surface/40';
    }
  };

  const handleReleaseFunds = (projectId, milestoneId) => {
    alert(`Funds released for milestone ${milestoneId} of project ${projectId}`);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-accent" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">RaiseManager Escrow</h1>
        <p className="text-on-surface/60 max-w-2xl mx-auto">
          Secure fund distribution based on predefined milestones, ensuring transparency and accountability for all stakeholders.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">
            ${(escrowProjects.reduce((sum, p) => sum + p.totalFunds, 0) / 1000000).toFixed(1)}M
          </p>
          <p className="text-sm text-on-surface/60">Total in Escrow</p>
        </Card>
        
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-accent/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-accent" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">{escrowProjects.length}</p>
          <p className="text-sm text-on-surface/60">Active Projects</p>
        </Card>
        
        <Card className="p-4 sm:p-6 text-center">
          <div className="bg-yellow-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-yellow-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold">
            {escrowProjects.reduce((sum, p) => sum + p.milestones.filter(m => m.status === 'completed').length, 0)}
          </p>
          <p className="text-sm text-on-surface/60">Milestones Completed</p>
        </Card>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-6">Escrow Projects</h2>
        <div className="space-y-4 sm:space-y-6">
          {escrowProjects.map((project) => {
            const totalProgress = project.milestones.reduce((sum, m) => sum + (m.status === 'completed' ? m.releasePercentage : 0), 0);
            const activeMilestone = project.milestones.find(m => m.status === 'active');
            
            return (
              <Card key={project.id} className="p-4 sm:p-6">
                <div className="space-y-4 sm:space-y-6">
                  {/* Project Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                    <div>
                      <h3 className="text-lg font-semibold">{project.projectName}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm text-on-surface/60">
                        <span>Total Funds: ${project.totalFunds.toLocaleString()}</span>
                        <span className="hidden sm:block">•</span>
                        <span className="font-mono text-xs">{project.escrowAddress}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-accent">{totalProgress}%</p>
                      <p className="text-sm text-on-surface/60">Released</p>
                    </div>
                  </div>
                  
                  {/* Overall Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Overall Progress</span>
                      <span className="text-sm text-accent">{totalProgress}%</span>
                    </div>
                    <ProgressBar progress={totalProgress} variant="success" />
                  </div>
                  
                  {/* Milestones */}
                  <div>
                    <h4 className="font-medium mb-4">Milestones</h4>
                    <div className="space-y-3">
                      {project.milestones.map((milestone, index) => (
                        <div key={milestone.id} className="flex items-center justify-between p-3 sm:p-4 bg-surface/50 rounded-lg">
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            {getStatusIcon(milestone.status)}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm sm:text-base truncate">{milestone.description}</p>
                              <p className="text-xs text-on-surface/60">
                                {milestone.releasePercentage}% of funds • Target: {milestone.targetValue}%
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className={`text-sm font-medium capitalize ${getStatusColor(milestone.status)}`}>
                              {milestone.status}
                            </span>
                            {milestone.status === 'completed' && (
                              <button
                                onClick={() => handleReleaseFunds(project.id, milestone.id)}
                                className="bg-accent text-white px-3 py-1 rounded text-xs font-medium hover:bg-accent/90 transition-all"
                              >
                                Released
                              </button>
                            )}
                            {milestone.status === 'active' && milestone.currentValue >= milestone.targetValue && (
                              <button
                                onClick={() => handleReleaseFunds(project.id, milestone.id)}
                                className="bg-primary text-white px-3 py-1 rounded text-xs font-medium hover:bg-primary/90 transition-all"
                              >
                                Release
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EscrowManager;
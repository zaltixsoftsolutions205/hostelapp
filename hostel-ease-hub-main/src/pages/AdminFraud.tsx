import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Shield, AlertTriangle, Eye, Ban, CheckCircle, Clock } from 'lucide-react';

const AdminFraud = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock fraud detection data
  const [fraudulentActivities, setFraudulentActivities] = useState([
    {
      id: 1,
      type: "Duplicate Hostels",
      targetName: "Paradise Inn",
      ownerName: "Fake Owner 1",
      riskLevel: "High",
      details: "Same address and photos used for multiple hostel listings with different names.",
      flaggedDate: "2024-01-15",
      status: "Under Review"
    },
    {
      id: 2,
      type: "Suspicious Payments",
      targetName: "John Doe",
      ownerName: "Multiple failed payment attempts",
      riskLevel: "Medium",
      details: "Multiple failed payment attempts from different cards within short time span.",
      flaggedDate: "2024-01-14",
      status: "Monitoring"
    },
    {
      id: 3,
      type: "Fake Documents",
      targetName: "Dream Hostel",
      ownerName: "Suspicious Owner",
      riskLevel: "High",
      details: "Verification documents appear to be digitally manipulated. Poor image quality and inconsistent details.",
      flaggedDate: "2024-01-13",
      status: "Under Review"
    },
    {
      id: 4,
      type: "Repeated Complaints",
      targetName: "Budget Stay PG",
      ownerName: "Problem Owner",
      riskLevel: "Medium",
      details: "High frequency of complaints about same issues despite multiple 'resolutions'.",
      flaggedDate: "2024-01-12",
      status: "Action Required"
    }
  ]);

  const handleBlock = (activityId: number, targetName: string) => {
    setFraudulentActivities(prev => 
      prev.map(a => a.id === activityId ? { ...a, status: 'Blocked' } : a)
    );
    toast({
      title: "Account Blocked! 🚫",
      description: `${targetName} has been blocked for suspicious activity.`,
      variant: "destructive"
    });
  };

  const handleSuspend = (activityId: number, targetName: string) => {
    setFraudulentActivities(prev => 
      prev.map(a => a.id === activityId ? { ...a, status: 'Suspended' } : a)
    );
    toast({
      title: "Account Suspended! ⏸️",
      description: `${targetName} has been temporarily suspended.`,
    });
  };

  const handleViewAuditLog = (activityId: number) => {
    toast({
      title: "Opening Audit Log 📋",
      description: "Loading detailed activity history...",
    });
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Under Review': return 'bg-orange-100 text-orange-800';
      case 'Monitoring': return 'bg-blue-100 text-blue-800';
      case 'Action Required': return 'bg-red-100 text-red-800';
      case 'Blocked': return 'bg-gray-100 text-gray-800';
      case 'Suspended': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Duplicate Hostels': return '🏢';
      case 'Suspicious Payments': return '💳';
      case 'Fake Documents': return '📄';
      case 'Repeated Complaints': return '📢';
      default: return '⚠️';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-purple-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate('/admin-dashboard')}
              variant="outline"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Fraud Detection</h1>
              <p className="text-sm text-slate-600">Monitor and prevent fraudulent activities</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">
                    {fraudulentActivities.filter(a => a.riskLevel === 'High').length}
                  </h3>
                  <p className="opacity-90">High Risk</p>
                </div>
                <AlertTriangle className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">
                    {fraudulentActivities.filter(a => a.status === 'Under Review').length}
                  </h3>
                  <p className="opacity-90">Under Review</p>
                </div>
                <Clock className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{fraudulentActivities.length}</h3>
                  <p className="opacity-90">Total Flagged</p>
                </div>
                <Shield className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fraudulent Activities List */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-slate-800">
            Flagged Activities
          </h3>
          
          {fraudulentActivities.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Shield className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-slate-800 mb-2">All Clear! 🛡️</h4>
                <p className="text-slate-600">No fraudulent activities detected.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {fraudulentActivities.map((activity) => (
                <Card key={activity.id} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className="text-2xl">{getTypeIcon(activity.type)}</span>
                          <h4 className="text-lg font-semibold text-slate-800">
                            {activity.type}
                          </h4>
                          <Badge className={getRiskColor(activity.riskLevel)}>
                            {activity.riskLevel} Risk
                          </Badge>
                          <Badge className={getStatusColor(activity.status)}>
                            {activity.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="text-sm text-slate-600">
                            <strong>Target:</strong> {activity.targetName}
                          </div>
                          <div className="text-sm text-slate-600">
                            <strong>Owner:</strong> {activity.ownerName}
                          </div>
                          <div className="text-sm text-slate-600">
                            <strong>Flagged:</strong> {activity.flaggedDate}
                          </div>
                          <div className="text-sm text-slate-600">
                            <strong>Risk Level:</strong> {activity.riskLevel}
                          </div>
                        </div>
                        
                        <div className="bg-slate-50 rounded-lg p-4 mb-4">
                          <p className="text-sm text-slate-700">{activity.details}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={() => handleViewAuditLog(activity.id)}
                        variant="outline"
                        size="sm"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Audit Log
                      </Button>
                      
                      {activity.status !== 'Blocked' && activity.status !== 'Suspended' && (
                        <>
                          <Button
                            onClick={() => handleSuspend(activity.id, activity.targetName)}
                            variant="default"
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            Suspend Account
                          </Button>
                          <Button
                            onClick={() => handleBlock(activity.id, activity.targetName)}
                            variant="destructive"
                            size="sm"
                          >
                            <Ban className="h-4 w-4 mr-2" />
                            Block Account
                          </Button>
                        </>
                      )}
                      
                      {(activity.status === 'Blocked' || activity.status === 'Suspended') && (
                        <Badge variant="secondary" className="px-3 py-1">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Action Taken
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminFraud;

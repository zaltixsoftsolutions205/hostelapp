import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, AlertTriangle, User, Building, Clock, CheckCircle } from 'lucide-react';

const AdminComplaints = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [selectedFilter, setSelectedFilter] = useState('all');
  
  // Mock complaints data
  const [complaints, setComplaints] = useState([
    {
      id: 1,
      complainantName: "Arjun Singh",
      type: "Room",
      hostelName: "Sunrise Boys Hostel",
      timestamp: "2024-01-15 14:30",
      description: "Room heater is not working properly and room is very cold during nights.",
      status: "Open",
      priority: "Medium"
    },
    {
      id: 2,
      complainantName: "Sneha Patel",
      type: "Food",
      hostelName: "Green Valley Girls PG",
      timestamp: "2024-01-15 10:15",
      description: "Food quality has degraded recently. Lunch was not fresh yesterday.",
      status: "In Progress",
      priority: "High"
    },
    {
      id: 3,
      complainantName: "Rahul Kumar",
      type: "Staff",
      hostelName: "Tech Hub Hostel",
      timestamp: "2024-01-14 18:45",
      description: "Security guard was rude and unhelpful when asked about visitor policy.",
      status: "Open",
      priority: "Low"
    },
    {
      id: 4,
      complainantName: "Priya Sharma",
      type: "Billing",
      hostelName: "City Center PG",
      timestamp: "2024-01-14 12:00",
      description: "Charged extra amount for electricity without prior notice or explanation.",
      status: "Resolved",
      priority: "High"
    },
    {
      id: 5,
      complainantName: "Vikram Joshi",
      type: "Maintenance",
      hostelName: "Student Paradise",
      timestamp: "2024-01-13 16:20",
      description: "WiFi connection is very slow and keeps disconnecting frequently.",
      status: "In Progress",
      priority: "Medium"
    }
  ]);

  const filterButtons = [
    { key: 'all', label: 'All', count: complaints.length },
    { key: 'Open', label: 'Open', count: complaints.filter(c => c.status === 'Open').length },
    { key: 'In Progress', label: 'In Progress', count: complaints.filter(c => c.status === 'In Progress').length },
    { key: 'Resolved', label: 'Resolved', count: complaints.filter(c => c.status === 'Resolved').length }
  ];

  const filteredComplaints = selectedFilter === 'all' 
    ? complaints 
    : complaints.filter(c => c.status === selectedFilter);

  const handleUpdateStatus = (complaintId: number, newStatus: string) => {
    setComplaints(prev => 
      prev.map(c => c.id === complaintId ? { ...c, status: newStatus } : c)
    );
    toast({
      title: "Status Updated! 📝",
      description: `Complaint status changed to ${newStatus}.`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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
              <h1 className="text-2xl font-bold text-slate-800">Complaints Management</h1>
              <p className="text-sm text-slate-600">Monitor and resolve user complaints</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Filter Buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {filterButtons.map((filter) => (
              <Button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                variant={selectedFilter === filter.key ? "default" : "outline"}
                className="relative"
              >
                {filter.label}
                {filter.count > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filter.count}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats Card */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{filteredComplaints.length}</h3>
                  <p className="opacity-90">
                    {selectedFilter === 'all' ? 'Total Complaints' : `${selectedFilter} Complaints`}
                  </p>
                </div>
                <AlertTriangle className="h-12 w-12 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-slate-800">
            {selectedFilter === 'all' ? 'All Complaints' : `${selectedFilter} Complaints`}
          </h3>
          
          {filteredComplaints.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-slate-800 mb-2">No Complaints Found! 🎉</h4>
                <p className="text-slate-600">
                  {selectedFilter === 'all' 
                    ? 'No complaints to display.' 
                    : `No ${selectedFilter.toLowerCase()} complaints at the moment.`}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredComplaints.map((complaint) => (
                <Card key={complaint.id} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <AlertTriangle className="h-5 w-5 text-orange-600" />
                          <h4 className="text-lg font-semibold text-slate-800">
                            {complaint.type} Complaint
                          </h4>
                          <Badge className={getStatusColor(complaint.status)}>
                            {complaint.status}
                          </Badge>
                          <Badge className={getPriorityColor(complaint.priority)}>
                            {complaint.priority}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center space-x-2 text-slate-600">
                            <User className="h-4 w-4" />
                            <span className="text-sm">By: {complaint.complainantName}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Building className="h-4 w-4" />
                            <span className="text-sm">{complaint.hostelName}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-600">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{complaint.timestamp}</span>
                          </div>
                          <div className="text-sm text-slate-600">
                            <strong>Type:</strong> {complaint.type}
                          </div>
                        </div>
                        
                        <div className="bg-slate-50 rounded-lg p-4 mb-4">
                          <p className="text-sm text-slate-700">{complaint.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      {complaint.status === 'Open' && (
                        <Button
                          onClick={() => handleUpdateStatus(complaint.id, 'In Progress')}
                          variant="default"
                          size="sm"
                          className="bg-yellow-600 hover:bg-yellow-700"
                        >
                          Mark In Progress
                        </Button>
                      )}
                      {complaint.status === 'In Progress' && (
                        <Button
                          onClick={() => handleUpdateStatus(complaint.id, 'Resolved')}
                          variant="default"
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Resolved
                        </Button>
                      )}
                      {complaint.status === 'Resolved' && (
                        <Button
                          onClick={() => handleUpdateStatus(complaint.id, 'Open')}
                          variant="outline"
                          size="sm"
                        >
                          Reopen
                        </Button>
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

export default AdminComplaints;

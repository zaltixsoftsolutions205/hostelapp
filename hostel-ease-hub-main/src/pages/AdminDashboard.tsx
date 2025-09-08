import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { 
  Home, Users, Clock, DollarSign, CheckCircle, 
  AlertTriangle, Shield, Bell, LogOut, User, Edit, Tag
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [showProfile, setShowProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Profile data (mock for now)
  const [profile, setProfile] = useState({
    name: "Admin",
    photo: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    mobile: "+91 9876543210",
    email: "admin@hostelease.com",
  });

  const [editData, setEditData] = useState(profile);

  const handleLogout = () => {
    toast({
      title: "Logged Out Successfully 👋",
      description: "Admin session ended.",
    });
    navigate('/');
  };

  const handleEditSave = () => {
    setProfile(editData);
    setIsEditing(false);
    toast({ title: "Profile Updated ✅", description: "Changes saved successfully." });
  };

  // Mock data - in real app, fetch from API
  const [dashboardData] = useState({
    totalHostels: 245,
    activeUsers: 1847,
    pendingVerifications: 12,
    totalRevenue: 2847500,
    pendingComplaints: 8,
    flaggedAccounts: 3,
    activeOffers: 5,
  });

  // Summary cards with Offers card clickable
  const summaryCards = [
    {
      title: "Total Hostels",
      value: dashboardData.totalHostels.toLocaleString(),
      icon: Home,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Active Users",
      value: dashboardData.activeUsers.toLocaleString(),
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Pending Verifications",
      value: dashboardData.pendingVerifications,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-500/10",
      badge: dashboardData.pendingVerifications > 0
    },
    {
      title: "Total Revenue",
      value: `₹${(dashboardData.totalRevenue / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10"
    }
  ];

  const navigationButtons = [
    {
      title: "Verification",
      description: "Review pending hostel approvals",
      icon: CheckCircle,
      color: "bg-blue-500 hover:bg-blue-600",
      route: "/admin-verification",
      badge: dashboardData.pendingVerifications
    },
    {
      title: "Complaints",
      description: "Manage user complaints & issues",
      icon: AlertTriangle,
      color: "bg-orange-500 hover:bg-orange-600",
      route: "/admin-complaints",
      badge: dashboardData.pendingComplaints
    },
    {
      title: "Fraud Detection",
      description: "Monitor suspicious activities",
      icon: Shield,
      color: "bg-red-500 hover:bg-red-600",
      route: "/admin-fraud",
      badge: dashboardData.flaggedAccounts
    },
    {
      title: "Notifications",
      description: "Send announcements & updates",
      icon: Bell,
      color: "bg-purple-500 hover:bg-purple-600",
      route: "/admin-notifications"
    },
    {
      title: "Offers",
      description: "Create and manage promotional offers",
      icon: Tag,
      color: "bg-pink-500 hover:bg-pink-600",
      route: "/admin-offers"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between relative">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
                <p className="text-sm text-slate-600">HostelEase Control Panel</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center space-x-3 relative">
              <div className="relative">
                <Button variant="outline" size="sm" onClick={() => setShowProfile(!showProfile)}>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>

                {showProfile && (
                  <Card className="absolute right-0 mt-2 w-80 shadow-xl border border-slate-200 z-20">
                    <CardContent className="p-4 space-y-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={profile.photo}
                          alt="Profile"
                          className="w-16 h-16 rounded-full border"
                        />
                        <div className="flex-1">
                          {!isEditing ? (
                            <>
                              <p className="font-semibold text-slate-800">{profile.name}</p>
                              <p className="text-xs text-slate-500">{profile.email}</p>
                            </>
                          ) : (
                            <>
                              <Input
                                value={editData.name}
                                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                className="mb-2"
                              />
                              <Input
                                value={editData.email}
                                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                              />
                            </>
                          )}
                        </div>
                      </div>

                      <div className="text-sm text-slate-700">
                        {!isEditing ? (
                          <p><strong>Mobile:</strong> {profile.mobile}</p>
                        ) : (
                          <Input
                            value={editData.mobile}
                            onChange={(e) => setEditData({ ...editData, mobile: e.target.value })}
                          />
                        )}
                      </div>

                      {/* Buttons */}
                      {!isEditing ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-full"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit className="h-4 w-4 mr-2" /> Edit Profile
                        </Button>
                      ) : (
                        <div className="flex space-x-2">
                          <Button size="sm" className="flex-1" onClick={handleEditSave}>
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => {
                              setEditData(profile);
                              setIsEditing(false);
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              <Button onClick={handleLogout} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">
            Welcome back, Admin! 👋
          </h2>
          <p className="text-slate-600">
            Monitor and manage the HostelEase platform from your control center.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {summaryCards.map((card, index) => {
            const Icon = card.icon;
            const handleCardClick = () => {
              if (card.title === "Offers") {
                navigate("/admin-offers");
              }
            };
            return (
              <div
                key={index}
                onClick={handleCardClick}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleCardClick();
                  }
                }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center`}>
                        <Icon className={`h-6 w-6 ${card.color}`} />
                      </div>
                      {card.badge && (
                        <Badge variant="destructive" className="text-xs">
                          {card.value}
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                      <p className="text-sm text-slate-600">{card.title}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {navigationButtons.map((button, index) => {
              const Icon = button.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0">
                  <CardContent className="p-0">
                    <Button
                      onClick={() => navigate(button.route)}
                      className={`w-full h-full p-6 ${button.color} text-white rounded-lg flex items-center justify-between group-hover:scale-105 transition-all duration-300`}
                      variant="default"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-lg font-semibold">{button.title}</h4>
                          <p className="text-sm opacity-90">{button.description}</p>
                        </div>
                      </div>
                      {button.badge && button.badge > 0 && (
                        <Badge variant="secondary" className="bg-white text-slate-800">
                          {button.badge}
                        </Badge>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

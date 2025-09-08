import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Eye,
  MapPin,
  User,
  Building,
} from "lucide-react";

const AdminVerification = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock pending verifications data
  const [pendingHostels, setPendingHostels] = useState([
    {
      id: 1,
      hostelName: "Sunrise Boys Hostel",
      ownerName: "Rajesh Kumar",
      location: "Sector 15, Noida",
      submittedDate: "2024-01-15",
      status: "pending_verification",
      totalRooms: 24,
      contactNumber: "+91 9876543210",
    },
    {
      id: 2,
      hostelName: "Green Valley Girls PG",
      ownerName: "Priya Sharma",
      location: "Koramangala, Bangalore",
      submittedDate: "2024-01-14",
      status: "pending_verification",
      totalRooms: 18,
      contactNumber: "+91 8765432109",
    },
    {
      id: 3,
      hostelName: "Tech Hub Hostel",
      ownerName: "Amit Patel",
      location: "Baner, Pune",
      submittedDate: "2024-01-13",
      status: "pending_verification",
      totalRooms: 32,
      contactNumber: "+91 7654321098",
    },
  ]);

  const handleApprove = (hostelId: number, hostelName: string) => {
    setPendingHostels((prev) => prev.filter((h) => h.id !== hostelId));
    toast({
      title: "Hostel Approved! ✅",
      description: `${hostelName} has been approved and owner notified.`,
    });
  };

  const handleReject = (hostelId: number, hostelName: string) => {
    setPendingHostels((prev) => prev.filter((h) => h.id !== hostelId));
    toast({
      title: "Hostel Rejected ❌",
      description: `${hostelName} verification rejected. Owner will be notified.`,
      variant: "destructive",
    });
  };

  const handleViewDetails = (hostelId: number) => {
    toast({
      title: "Opening Details 👁️",
      description: "Viewing full hostel profile...",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => navigate("/admin-dashboard")}
                variant="outline"
                size="sm"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Hostel Verification
                </h1>
                <p className="text-sm text-slate-600">
                  Review pending hostel registrations
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
            Pending Approvals 🏠
          </h2>
          <p className="text-slate-600">
            Manage and verify hostel registrations submitted by owners.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <Card className="shadow-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-0">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {pendingHostels.length}
                </h3>
                <p className="opacity-90">Pending Verifications</p>
              </div>
              <CheckCircle className="h-10 sm:h-12 w-10 sm:w-12 opacity-80" />
            </CardContent>
          </Card>
        </div>

        {/* Pending Hostels List */}
        <div className="space-y-6">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-4">
            Hostels Awaiting Approval
          </h3>

          {pendingHostels.length === 0 ? (
            <Card className="shadow-md">
              <CardContent className="p-6 sm:p-8 text-center">
                <CheckCircle className="h-12 sm:h-16 w-12 sm:w-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-base sm:text-lg font-semibold text-slate-800 mb-2">
                  All Caught Up! 🎉
                </h4>
                <p className="text-slate-600">
                  No pending verifications at the moment.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingHostels.map((hostel) => (
                <Card
                  key={hostel.id}
                  className="shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center flex-wrap gap-2">
                        <Building className="h-5 w-5 text-purple-600" />
                        <h4 className="text-base sm:text-lg font-semibold text-slate-800">
                          {hostel.hostelName}
                        </h4>
                        <Badge
                          variant="secondary"
                          className="bg-purple-100 text-purple-800"
                        >
                          Pending
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center space-x-2 text-slate-600">
                        <User className="h-4 w-4" />
                        <span className="text-sm">
                          Owner: {hostel.ownerName}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{hostel.location}</span>
                      </div>
                      <div className="text-sm text-slate-600">
                        <strong>Rooms:</strong> {hostel.totalRooms}
                      </div>
                      <div className="text-sm text-slate-600">
                        <strong>Submitted:</strong> {hostel.submittedDate}
                      </div>
                    </div>

                    <div className="text-sm text-slate-600 mb-4">
                      <strong>Contact:</strong> {hostel.contactNumber}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={() => handleViewDetails(hostel.id)}
                        variant="outline"
                        size="sm"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button
                        onClick={() =>
                          handleApprove(hostel.id, hostel.hostelName)
                        }
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        onClick={() =>
                          handleReject(hostel.id, hostel.hostelName)
                        }
                        variant="destructive"
                        size="sm"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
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

export default AdminVerification;

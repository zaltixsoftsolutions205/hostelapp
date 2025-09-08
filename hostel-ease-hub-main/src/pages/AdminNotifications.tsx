import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Bell, Send, Users, Calendar, CheckCircle } from 'lucide-react';

const AdminNotifications = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [notificationForm, setNotificationForm] = useState({
    title: '',
    message: '',
    target: '',
    scheduleDate: '',
    scheduleTime: ''
  });

  // Mock sent notifications data
  const [sentNotifications, setSentNotifications] = useState([
    {
      id: 1,
      title: "New Safety Guidelines",
      message: "Updated safety protocols are now in effect. Please review the new guidelines.",
      target: "All Users",
      sentDate: "2024-01-15 14:30",
      deliveryStatus: "Delivered",
      recipientCount: 2156
    },
    {
      id: 2,
      title: "Hostel Verification Update",
      message: "Your hostel verification is complete. Welcome to HostelEase!",
      target: "Hostel Owners",
      sentDate: "2024-01-15 10:15",
      deliveryStatus: "Delivered",
      recipientCount: 45
    },
    {
      id: 3,
      title: "Payment Due Reminder",
      message: "Your monthly payment is due in 3 days. Please make the payment to avoid service interruption.",
      target: "Specific Hostel",
      sentDate: "2024-01-14 16:00",
      deliveryStatus: "Delivered",
      recipientCount: 1
    }
  ]);

  const targetOptions = [
    { value: 'all', label: 'All Users', icon: '👥' },
    { value: 'students', label: 'Students Only', icon: '🎓' },
    { value: 'owners', label: 'Hostel Owners', icon: '🏢' },
    { value: 'specific', label: 'Specific Hostel', icon: '🎯' }
  ];

  const handleSendNotification = () => {
    if (!notificationForm.title || !notificationForm.message || !notificationForm.target) {
      toast({
        title: "Missing Information ⚠️",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const newNotification = {
      id: sentNotifications.length + 1,
      title: notificationForm.title,
      message: notificationForm.message,
      target: targetOptions.find(t => t.value === notificationForm.target)?.label || 'Unknown',
      sentDate: new Date().toLocaleString(),
      deliveryStatus: "Delivering...",
      recipientCount: Math.floor(Math.random() * 1000) + 50
    };

    setSentNotifications(prev => [newNotification, ...prev]);
    
    // Simulate delivery completion
    setTimeout(() => {
      setSentNotifications(prev => 
        prev.map(n => n.id === newNotification.id ? { ...n, deliveryStatus: "Delivered" } : n)
      );
    }, 2000);

    setNotificationForm({
      title: '',
      message: '',
      target: '',
      scheduleDate: '',
      scheduleTime: ''
    });

    toast({
      title: "Notification Sent! 📢",
      description: `Message delivered to ${newNotification.target.toLowerCase()}.`,
    });
  };

  const handleScheduleNotification = () => {
    if (!notificationForm.title || !notificationForm.message || !notificationForm.target || 
        !notificationForm.scheduleDate || !notificationForm.scheduleTime) {
      toast({
        title: "Missing Information ⚠️",
        description: "Please fill in all fields including schedule date and time.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Notification Scheduled! ⏰",
      description: `Message scheduled for ${notificationForm.scheduleDate} at ${notificationForm.scheduleTime}.`,
    });

    setNotificationForm({
      title: '',
      message: '',
      target: '',
      scheduleDate: '',
      scheduleTime: ''
    });
  };

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Delivering...': return 'bg-yellow-100 text-yellow-800';
      case 'Failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-50 to-purple-200">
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
              <h1 className="text-2xl font-bold text-slate-800">Notifications Center</h1>
              <p className="text-sm text-slate-600">Send announcements and updates to users</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Create Notification Form */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-purple-600" />
                  <span>Create Notification</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Notification Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter notification title"
                    value={notificationForm.title}
                    onChange={(e) => setNotificationForm({...notificationForm, title: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter your message here..."
                    rows={4}
                    value={notificationForm.message}
                    onChange={(e) => setNotificationForm({...notificationForm, message: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target">Target Audience</Label>
                  <Select value={notificationForm.target} onValueChange={(value) => 
                    setNotificationForm({...notificationForm, target: value})
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select target audience" />
                    </SelectTrigger>
                    <SelectContent>
                      {targetOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <span className="flex items-center space-x-2">
                            <span>{option.icon}</span>
                            <span>{option.label}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="scheduleDate">Schedule Date (Optional)</Label>
                    <Input
                      id="scheduleDate"
                      type="date"
                      value={notificationForm.scheduleDate}
                      onChange={(e) => setNotificationForm({...notificationForm, scheduleDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scheduleTime">Schedule Time (Optional)</Label>
                    <Input
                      id="scheduleTime"
                      type="time"
                      value={notificationForm.scheduleTime}
                      onChange={(e) => setNotificationForm({...notificationForm, scheduleTime: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleSendNotification}
                    className="flex-1"
                    variant="default"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Now
                  </Button>
                  <Button
                    onClick={handleScheduleNotification}
                    className="flex-1"
                    variant="outline"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sent Notifications History */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Notification History</span>
                  <Badge variant="secondary">
                    {sentNotifications.length} sent
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                {sentNotifications.map((notification) => (
                  <div key={notification.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-semibold text-slate-800">{notification.title}</h4>
                      <Badge className={getDeliveryStatusColor(notification.deliveryStatus)}>
                        {notification.deliveryStatus}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Users className="h-3 w-3" />
                          <span>{notification.target}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>{notification.recipientCount} recipients</span>
                        </span>
                      </div>
                      <span>{notification.sentDate}</span>
                    </div>
                  </div>
                ))}
                
                {sentNotifications.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    <Bell className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No notifications sent yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{sentNotifications.length}</h3>
                  <p className="opacity-90">Total Sent</p>
                </div>
                <Send className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">
                    {sentNotifications.filter(n => n.deliveryStatus === 'Delivered').length}
                  </h3>
                  <p className="opacity-90">Delivered</p>
                </div>
                <CheckCircle className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">
                    {sentNotifications.reduce((sum, n) => sum + n.recipientCount, 0).toLocaleString()}
                  </h3>
                  <p className="opacity-90">Total Reach</p>
                </div>
                <Users className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminNotifications;

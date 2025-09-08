import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { BedDouble, Building2, Home } from "lucide-react"; // hostel-themed icons

export const AdminAuthForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [signUpForm, setSignUpForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const [signInForm, setSignInForm] = useState({
    emailOrMobile: '',
    password: ''
  });

  // Regex validations
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidMobile = (mobile: string) =>
    /^\+?[0-9]{10,15}$/.test(mobile);

  const isStrongPassword = (password: string) =>
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/.test(password);

  const handleSignUp = () => {
    const { fullName, email, mobile, password, confirmPassword } = signUpForm;

    if (!fullName.trim()) {
      return toast({ title: 'Full Name Required', description: 'Please enter your name.', variant: 'destructive' });
    }

    if (!isValidEmail(email)) {
      return toast({ title: 'Invalid Email', description: 'Enter a valid email address.', variant: 'destructive' });
    }

    if (!isValidMobile(mobile)) {
      return toast({ title: 'Invalid Mobile Number', description: 'Mobile must be 10-15 digits (with optional +).', variant: 'destructive' });
    }

    if (!isStrongPassword(password)) {
      return toast({
        title: 'Weak Password',
        description: 'Password must be at least 6 characters, including letters and numbers.',
        variant: 'destructive',
      });
    }

    if (password !== confirmPassword) {
      return toast({ title: 'Password Mismatch', description: 'Passwords do not match.', variant: 'destructive' });
    }

    toast({
      title: 'Admin Account Created 🛡️',
      description: 'Welcome to the HostelEase admin panel.',
    });

    setTimeout(() => {
      navigate('/admin-dashboard');
    }, 1500);
  };

  const handleSignIn = () => {
    const { emailOrMobile, password } = signInForm;

    if (!emailOrMobile.trim()) {
      return toast({ title: 'Missing Email or Mobile', description: 'Please provide a valid email or mobile.', variant: 'destructive' });
    }

    const isEmail = isValidEmail(emailOrMobile);
    const isMobile = isValidMobile(emailOrMobile);

    if (!isEmail && !isMobile) {
      return toast({
        title: 'Invalid Email or Mobile',
        description: 'Please enter a valid email or mobile number.',
        variant: 'destructive',
      });
    }

    if (!password.trim()) {
      return toast({
        title: 'Password Required',
        description: 'Please enter your password.',
        variant: 'destructive',
      });
    }

    toast({
      title: 'Admin Access Granted 🔐',
      description: 'Welcome to the administrative dashboard.',
    });

    setTimeout(() => {
      navigate('/admin-dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden 
                    bg-gradient-to-br from-purple-100 via-purple-50 to-purple-200">
      
      {/* Hostel background icons */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 text-purple-400"><BedDouble size={100} /></div>
        <div className="absolute bottom-20 right-20 text-purple-300"><Building2 size={120} /></div>
        <div className="absolute top-1/2 left-1/4 text-purple-200"><Home size={90} /></div>
      </div>

      <div className="w-full max-w-md mx-auto animate-fade-in relative z-10">
        <Tabs defaultValue="signup" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
            <TabsTrigger value="signin">Sign In</TabsTrigger>
          </TabsList>

          {/* Sign Up */}
          <TabsContent value="signup">
            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 border-2 border-accent/20 backdrop-blur-xl bg-white/90">
              <CardHeader>
                <CardTitle className="text-center text-2xl bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
                  🛡️ Admin Registration
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground">
                  Zaltix Administrative Access
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminName">Full Name</Label>
                  <Input
                    id="adminName"
                    placeholder="Enter your full name"
                    value={signUpForm.fullName}
                    onChange={(e) => setSignUpForm({ ...signUpForm, fullName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Email Address</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    placeholder="admin@zaltix.com"
                    value={signUpForm.email}
                    onChange={(e) => setSignUpForm({ ...signUpForm, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminMobile">Mobile Number</Label>
                  <Input
                    id="adminMobile"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={signUpForm.mobile}
                    onChange={(e) => setSignUpForm({ ...signUpForm, mobile: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminPassword">Create Password</Label>
                  <Input
                    id="adminPassword"
                    type="password"
                    placeholder="Choose a strong password"
                    value={signUpForm.password}
                    onChange={(e) => setSignUpForm({ ...signUpForm, password: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminConfirmPassword">Confirm Password</Label>
                  <Input
                    id="adminConfirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={signUpForm.confirmPassword}
                    onChange={(e) => setSignUpForm({ ...signUpForm, confirmPassword: e.target.value })}
                  />
                </div>

                <Button onClick={handleSignUp} className="w-full" variant="success" size="lg">
                  Sign Up ✅
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sign In */}
          <TabsContent value="signin">
            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 border-2 border-accent/20 backdrop-blur-xl bg-white/90">
              <CardHeader>
                <CardTitle className="text-center text-2xl bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
                  🔑 Admin Sign In
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground">
                  Zaltix Administrative Access
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminEmailOrMobile">Email or Mobile Number</Label>
                  <Input
                    id="adminEmailOrMobile"
                    placeholder="admin@zaltix.com or phone"
                    value={signInForm.emailOrMobile}
                    onChange={(e) => setSignInForm({ ...signInForm, emailOrMobile: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adminSigninPassword">Password</Label>
                  <Input
                    id="adminSigninPassword"
                    type="password"
                    placeholder="Enter your password"
                    value={signInForm.password}
                    onChange={(e) => setSignInForm({ ...signInForm, password: e.target.value })}
                  />
                </div>

                <Button onClick={handleSignIn} className="w-full" variant="success" size="lg">
                  Sign In 🔓
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

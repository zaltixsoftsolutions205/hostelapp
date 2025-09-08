import { AdminAuthForm } from "@/components/AdminAuthForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              HostelEase
            </span>{" "}
            🏠
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Manage your hostel life smarter, smoother, and more secure.
          </p>

          {/* Admin Login Card */}
          <div className="bg-gradient-card p-6 rounded-lg shadow-card max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              🔑 Admin Login
            </h2>
            <p className="text-muted-foreground mb-6">
              Please enter your credentials to access the admin dashboard.
            </p>
            <AdminAuthForm />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-sm text-muted-foreground">
            Powered by Zaltix • Secure • Reliable • Efficient
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
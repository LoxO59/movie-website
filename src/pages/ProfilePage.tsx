import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { User, Settings, LogOut, CreditCard, Bell } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-white mb-8">Profile</h1>

        <div className="space-y-6">
          {/* User Info Card */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-white">John Doe</CardTitle>
                  <CardDescription className="text-gray-400">john.doe@email.com</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="bg-transparent border-gray-700 text-white hover:bg-gray-800">
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                <Settings className="h-5 w-5 mr-3" />
                General Settings
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                <CreditCard className="h-5 w-5 mr-3" />
                Subscription & Billing
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                <Bell className="h-5 w-5 mr-3" />
                Notifications
              </Button>
            </CardContent>
          </Card>

          {/* Subscription Info */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Subscription</CardTitle>
              <CardDescription className="text-gray-400">Premium Plan</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-4">Next billing date: November 28, 2025</p>
              <Button variant="outline" className="bg-transparent border-gray-700 text-white hover:bg-gray-800">
                Manage Subscription
              </Button>
            </CardContent>
          </Card>

          {/* Sign Out */}
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="pt-6">
              <Button
                variant="ghost"
                className="w-full justify-start text-red-500 hover:bg-red-950 hover:text-red-400"
              >
                <LogOut className="h-5 w-5 mr-3" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

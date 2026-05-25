import { useEffect,useState } from 'react';
import {
  LayoutDashboard,
  MapPin,
  Users,
  CloudRain,
  Bell,
  History,
  FileText,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { DashboardOverview } from './dashboard/DashboardOverview';
import { StaffManagement } from './dashboard/StaffManagement';
import { AlertsNotifications } from './dashboard/AlertsNotifications';
import { HistoricalData } from './dashboard/HistoricalData';
import { Reports } from './dashboard/Reports';

import {
  collection,
  query,
  where,
  getDocs
} from "firebase/firestore";

import {
  auth,
  db
} from "../../firebase/firebase";

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentZone, setCurrentZone] = useState('Bird Zone');
  const [userData, setUserData] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);

  
  function PawLogo({ size = 20 }: { size?: number }) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
          <ellipse cx="9" cy="4.5" rx="2.1" ry="2.6" />
          <ellipse cx="15" cy="4.5" rx="2.1" ry="2.6" />
          <ellipse cx="5.2" cy="9.2" rx="2.1" ry="2.6" />
          <ellipse cx="18.8" cy="9.2" rx="2.1" ry="2.6" />
          <path d="M12 9.5c-3.8 0-6.5 2.8-6.5 5.8 0 2.2 1.5 4.8 3.2 5.4.9.3 2 .5 3.3.5s2.4-.2 3.3-.5c1.7-.6 3.2-3.2 3.2-5.4 0-3-2.7-5.8-6.5-5.8z" />
        </svg>
      );
    }

  const navigationItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard
  },

  {
    id: 'staff',
    label: 'Staff Management',
    icon: Users
  },

  {
    id: 'alerts',
    label: 'Alerts & Notifications',
    icon: Bell
  },

  {
    id: 'historical',
    label: 'Historical Data',
    icon: History
  },

  {
    id: 'reports',
    label: 'Reports',
    icon: FileText
  },

  ];

  const currentTime = new Date().toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

useEffect(() => {

  const unsubscribe =
    auth.onAuthStateChanged(
      async (currentUser) => {

        if (!currentUser)
          return;

        try {

          const q = query(
            collection(db, "users"),
            where(
              "email",
              "==",
              currentUser.email
            )
          );

          const querySnapshot =
            await getDocs(q);

          if (
            !querySnapshot.empty
          ) {

            const userDoc =
              querySnapshot.docs[0];

            setUserData(
              userDoc.data()
            );

          }

        } catch (error) {

          console.log(error);

        }

      }
    );

  return () =>
    unsubscribe();

}, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'staff':
        return <StaffManagement />;
      case 'alerts':
        return <AlertsNotifications />;
      case 'historical':
        return <HistoricalData />;
      case 'reports':
        return <Reports />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-0'} bg-gradient-to-b from-emerald-600 to-green-700 text-white transition-all duration-300 overflow-hidden`}>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white shadow-lg shadow-emerald-900/30">
  <PawLogo size={18} />
</div>
            <div>
              <h1 className="text-xl">ZooCast</h1>
              <p className="text-xs text-emerald-100">Admin Portal</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-white text-emerald-600 shadow-lg'
                      : 'text-white hover:bg-emerald-500'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}

            <button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/";
  }}
  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-white hover:bg-red-500 transition-all mt-8"
>
  <LogOut className="w-5 h-5" />
  <span className="text-sm">Logout</span>
</button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div>
                <p className="text-sm text-gray-500">{currentTime}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              
              <div className="relative">

                    <button
                      onClick={() =>
                        setShowProfile(
                          !showProfile
                        )
                      }
                      className="flex items-center space-x-3 pl-4 border-l border-gray-200"
                    >

                      <div className="text-right">

                        <p className="text-sm text-gray-800">
                          {userData?.fullName || "Admin User"}
                        </p>

                        <p className="text-xs text-gray-500">
                          {userData?.staffId || "ADM001"}
                        </p>

                      </div>

                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white">

                        {
                          userData?.fullName?.charAt(0)
                          || "A"
                        }

                      </div>

                    </button>

                    {showProfile && (

                      <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border p-5 z-50">

                        <div className="flex items-center gap-3 mb-4">

                          <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl font-bold">

                            {
                              userData?.fullName?.charAt(0)
                              || "A"
                            }

                          </div>

                          <div>

                            <h2 className="font-bold text-lg">
                              {userData?.fullName || "Admin"}
                            </h2>

                            <p className="text-gray-500 text-sm">
                              {userData?.role || "Administrator"}
                            </p>

                          </div>

                        </div>

                        <div className="space-y-3 text-sm">

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Staff ID
                            </span>

                            <span>
                              {userData?.staffId || "-"}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Email
                            </span>

                            <span>
                              {userData?.email || "-"}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Phone
                            </span>

                            <span>
                              {userData?.phone || "-"}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Personal Email
                            </span>

                            <span>
                              {userData?.personalEmail || "-"}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Status
                            </span>

                            <span className="text-green-600 font-semibold">
                              {userData?.status || "Active"}
                            </span>
                          </div>

                        </div>

                      </div>

                    )}

                  </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

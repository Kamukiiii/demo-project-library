
import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import FeatureCard from './components/FeatureCard';
import MapView, { TrackerData } from './components/MapView';
import TrackerDetailView from './components/TrackerDetailView';
import HistoryView from './components/HistoryView';
// import FullHistoryView from './components/FullHistoryView';
import RouteView from './components/RouteView';
import CameraView from './components/CameraView';
import SOSView from './components/SOSView';
import NumberLocatorView from './components/NumberLocatorView';
import LocationSearchView from './components/LocationSearchView';
import GeoFenceView from './components/GeoFenceView';
import InvitationCodeView from './components/InvitationCodeView';
import InviteTrackerView from './components/InviteTrackerView';
import InviteReceiverFlowView from './components/InviteReceiverFlowView';
import InviteReceiverAppView from './components/InviteReceiverAppView';
import InvitedFlowView from './components/InvitedFlowView';
import InvitedBindResultView from './components/InvitedBindResultView';
import InvitedLanguageView from './components/InvitedLanguageView';
import DashboardTrackTutorial from './components/DashboardTrackTutorial';
import ManageTrackerView from './components/ManageTrackerView';
import GuideView from './components/GuideView';
import PermissionView from './components/PermissionView';
import SettingsView from './components/SettingsView';
import EditProfileView from './components/EditProfileView';
import DeviceSetupView from './components/DeviceSetupView';
import PhoneNumberIntroView from './components/PhoneNumberIntroView';
import LocationSubscriptionView from './components/LocationSubscriptionView';
import LocationResultView from './components/LocationResultView';
import NumberSearchingView from './components/NumberSearchingView';
import NotificationSettingsView from './components/NotificationSettingsView';
import SubscriptionView from './components/SubscriptionView';
import LocationPermissionDialog from './components/LocationPermissionDialog';
import BackgroundLocationDialog from './components/BackgroundLocationDialog';
import SystemLocationSettingsView from './components/SystemLocationSettingsView';
import SystemNotificationDialog from './components/SystemNotificationDialog';
import CustomNotificationDialog from './components/CustomNotificationDialog';
import SOSNoContactDialog from './components/SOSNoContactDialog';
import { 
  Plus, 
  Smartphone, 
  LocateFixed, 
  Ticket, 
  UserPlus, 
  Settings, 
  Camera, 
  ShieldAlert, 
  ToggleLeft,
  ToggleRight,
  RotateCcw,
  UserPlus as UserPlusIcon,
  Play,
  AlertTriangle,
  MessageSquare,
  X,
  Bug,
  Trash2,
  Share2,
  Copy,
  Check,
  QrCode,
  Link2,
  MapPin as MapPinIcon,
  Users as UsersIcon,
  Bell,
  Crown,
  ChevronRight
} from 'lucide-react';

interface DashboardActionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  iconClassName: string;
  onClick: () => void;
  ariaLabel: string;
}

const DashboardActionCard: React.FC<DashboardActionCardProps> = ({
  title,
  description,
  icon,
  iconClassName,
  onClick,
  ariaLabel
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={ariaLabel}
    className="w-full min-h-[64px] px-3 py-2.5 rounded-2xl bg-white border border-slate-100 shadow-[0_5px_16px_rgba(15,23,42,0.06)] flex items-center gap-3 text-left transition-all active:scale-[0.985] hover:shadow-[0_7px_20px_rgba(15,23,42,0.1)]"
  >
    <span className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${iconClassName}`}>
      {icon}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[14px] leading-5 font-extrabold text-slate-900">{title}</span>
      <span className="block mt-0.5 text-[11px] leading-4 font-semibold text-slate-500 truncate">{description}</span>
    </span>
    <span className="w-8 h-8 shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
      <ChevronRight size={18} strokeWidth={2.8} />
    </span>
  </button>
);

enum ViewState {
  PHONE_NUMBER_INTRO,
  PHONE_NUMBER_SEARCHING,
  PHONE_NUMBER_SUBSCRIPTION,
  PHONE_NUMBER_RESULT,
  DEVICE_SETUP,
  DASHBOARD,
  TRACKER,
  TRACKER_DETAIL,
  HISTORY,
  FULL_HISTORY,
  ROUTE,
  FRIENDS,
  CAMERA,
  ALERTS,
  SOS,
  NUMBER_LOCATOR,
  LOCATION_SEARCH,
  INVITATION_CODE,
  INVITE_TRACKER,
  INVITE_RECEIVER_FLOW,
  INVITE_RECEIVER_APP,
  INVITED_FLOW,
  INVITED_BIND_RESULT_SETUP,
  INVITED_BIND_RESULT_GO,
  INVITED_LANGUAGE,
  MANAGE_TRACKERS,
  GUIDE,
  SETTINGS,
  PERMISSIONS,
  NOTIFICATION_SETTINGS,
  SUBSCRIPTION,
  EDIT_PROFILE,
  GUIDE_SHARE, // Split view for Guide (Share tab)
  MANAGE_TRACKING_ME // Split view for Manage Trackers (Tracking tab)
}

// --- MOCK DATABASE ---
const MOCK_USERS: TrackerData[] = [
  { 
    id: '1', 
    name: 'Alice', 
    battery: 52, 
    address: 'Manhattan, New York, NY',
    lastUpdate: 'Just now', 
    initial: 'A', 
    color: 'from-cyan-500 to-sky-500', 
    code: '8392',
    permissions: { location: true, background: true },
    lat: 40.7128,
    lng: -74.0060,
    isOnline: true,
    isDemo: false,
    isActivated: true
  }
];

// Mock for "Tracking Me" population
const MOCK_TRACKING_ME_USERS = [
    { id: 'tm1', name: 'Mom', initial: 'M', color: 'bg-blue-400' },
    { id: 'tm2', name: 'Dad', initial: 'D', color: 'bg-blue-400' }
];

const App: React.FC = () => {
  // The demo always starts from Device Setup so the setup flow is visible
  // on every fresh page load, even after a previous completion.
  const [view, setView] = useState<ViewState>(ViewState.DEVICE_SETUP);
  const [preSetupPhoneNumber, setPreSetupPhoneNumber] = useState('');
  const [prevView, setPrevView] = useState<ViewState>(ViewState.DASHBOARD);
  const lastViewRef = useRef<ViewState>(view);
  const permissionFlowTimerRef = useRef<number | null>(null);

  const [invitationCodePrefill, setInvitationCodePrefill] = useState<string | undefined>(undefined);
  const [invitationVariant, setInvitationVariant] = useState<'default' | 'invited'>('default');
  const [invitationInviterName, setInvitationInviterName] = useState<string | undefined>(undefined);
  const [invitedAlreadyConnected, setInvitedAlreadyConnected] = useState(false);
  const [invitedLanguageCompleted, setInvitedLanguageCompleted] = useState(false);
  const [showInvitedAlreadyConnectedDialog, setShowInvitedAlreadyConnectedDialog] = useState(false);
  const [showDashboardTrackTutorial, setShowDashboardTrackTutorial] = useState(false);
  const [friendsWithMapTab, setFriendsWithMapTab] = useState(false);
  const [manageTrackerFromMap, setManageTrackerFromMap] = useState(false);

  useEffect(() => {
    const applyHash = (source: 'initial' | 'hashchange') => {
      const rawHash = (window.location.hash || '').replace(/^#/, '');
      if (!rawHash) return;
      const [rawRoute, rawQuery = ''] = rawHash.split('?');
      const route = (rawRoute || '').toLowerCase();
      const params = new URLSearchParams(rawQuery);
      const searchParams = new URLSearchParams(window.location.search);
      const deepLinkEnabled = params.get('deeplink') === '1' || searchParams.get('deeplink') === '1';

      if (source === 'initial' && !deepLinkEnabled) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }

      if (route === 'invite' || route === 'ios-invite' || route === 'android-invite') {
        const code = params.get('code') || '';
        const from = (params.get('from') || '').toLowerCase();
        const inviter = params.get('inviter') || undefined;
        setInvitationCodePrefill(code || undefined);
        setInvitationVariant(from === 'invited' ? 'invited' : 'default');
        setInvitationInviterName(inviter);
        setView(ViewState.INVITATION_CODE);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      if (route === 'invited-flow') {
        setView(ViewState.INVITED_FLOW);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      if (route === 'invite-receiver' || route === 'receiver-flow') {
        setView(ViewState.INVITE_RECEIVER_FLOW);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      if (route === 'receiver-app') {
        setView(ViewState.INVITE_RECEIVER_APP);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      if (route === 'dashboard' || route === 'home') {
        setView(ViewState.DASHBOARD);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      if (route === 'setup' || route === 'device-setup') {
        setView(ViewState.DEVICE_SETUP);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    applyHash('initial');
    const onHashChange = () => applyHash('hashchange');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (view !== ViewState.DASHBOARD) return;
    if (showDashboardTrackTutorial) return;
    const key = 'tutorial_track_map_seen_v1';
    let seen = false;
    try {
      seen = window.localStorage.getItem(key) === '1';
    } catch {
      seen = false;
    }
    if (seen) return;
    const t = window.setTimeout(() => setShowDashboardTrackTutorial(true), 250);
    return () => window.clearTimeout(t);
  }, [showDashboardTrackTutorial, view]);

  // --- Data State ---
  // Initialize with MOCK_USERS to ensure data is present and up-to-date
  const [trackers, setTrackers] = useState<TrackerData[]>(MOCK_USERS);
  
  // DEV: Sync existing trackers with MOCK_USERS updates (for hot-reload/dev adjustments)
  useEffect(() => {
      setTrackers(current => {
          return current.map(t => {
              const mock = MOCK_USERS.find(m => m.id === t.id);
              return mock ? { ...t, ...mock } : t;
          });
      });
  }, []);

  // Tracking Me state elevated to App for SOS check
  const [trackingMe, setTrackingMe] = useState<{id: string, name: string, initial: string, color: string}[]>([]);
  
  // --- User Profile State ---
  const [userProfile, setUserProfile] = useState<{name: string, avatar: { color: string, icon: string | null }}>({ 
      name: '', 
      avatar: { color: '', icon: null } 
  });

  // --- Permission State ---
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [hasBackgroundLocationPermission, setHasBackgroundLocationPermission] = useState(false);
  const [hasNotificationPermission, setHasNotificationPermission] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [permissionFlowMode, setPermissionFlowMode] = useState<'full' | 'single' | null>(null);
  
  // --- User Location State ---
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  // --- Dialog Visibility State ---
  const [showLocationDialog, setShowLocationDialog] = useState(false);
  const [showBackgroundDialog, setShowBackgroundDialog] = useState(false);
  const [showSystemSettings, setShowSystemSettings] = useState(false);
  
  const [showSystemNotifDialog, setShowSystemNotifDialog] = useState(false);
  const [showCustomNotifDialog, setShowCustomNotifDialog] = useState(false);
  const [showSOSNoContactDialog, setShowSOSNoContactDialog] = useState(false);
  
  // --- Toast State ---
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // --- Logic State ---
  const [notificationPromptCount, setNotificationPromptCount] = useState(0);
  // Track selected date in TrackerDetailView to pass to HistoryView
  const [selectedHistoryDate, setSelectedHistoryDate] = useState<Date | null>(null);
  // Track selected tracker for details view
  const [selectedTracker, setSelectedTracker] = useState<TrackerData | null>(null);

  // --- Data Logic ---
  const addTrackerByCode = (code: string) => {
      const user = MOCK_USERS.find(u => u.code === code);
      if (user) {
          if (!trackers.some(t => t.id === user.id)) {
              // 为每个新添加的用户生成稍微不同的位置，避免重叠
              const latOffset = (Math.random() - 0.5) * 0.1; // ±0.05度偏移
              const lngOffset = (Math.random() - 0.5) * 0.1;
              const newUser = {
                  ...user,
                  lat: (user.lat || 0) + latOffset,
                  lng: (user.lng || 0) + lngOffset
              };
              setTrackers([...trackers, newUser]);
              return true;
          }
      }
      return false;
  };

  const removeTracker = (id: string) => {
      setTrackers(trackers.filter(t => t.id !== id));
  };

  const activateDemoTracker = (tracker: TrackerData) => {
      setTrackers(current => current.map(item => item.id === tracker.id ? {
          ...item,
          address: 'Manhattan, New York, NY',
          lastUpdate: 'Just now',
          battery: 86,
          lat: 40.7128,
          lng: -74.0060,
          isOnline: true,
          isActivated: true
      } : item));
      showToast(`${tracker.name} is now active`);
  };
  
  const removeTrackingMe = (id: string) => {
      setTrackingMe(trackingMe.filter(t => t.id !== id));
  };

  // --- DEV: Mock Data Helper ---
  const addMockTracker = () => {
    const names = ["Alice", "Bob", "Charlie", "Diana", "Evan"];
    const colors = ["from-cyan-500 to-sky-500", "from-blue-500 to-cyan-500", "from-blue-500 to-indigo-500", "from-emerald-400 to-teal-500"];
    const addresses = [
        { addr: 'Manhattan, New York, NY', lat: 40.7128, lng: -74.0060 },
        { addr: 'Beverly Hills, Los Angeles, CA', lat: 34.0736, lng: -118.4004 },
        { addr: 'South Beach, Miami, FL', lat: 25.7907, lng: -80.1300 },
        { addr: 'Downtown, Chicago, IL', lat: 41.8781, lng: -87.6298 },
        { addr: 'Pike Place, Seattle, WA', lat: 47.6062, lng: -122.3321 }
    ];
    const idx = trackers.length % names.length;
    const addrIdx = trackers.length % addresses.length;
    const location = addresses[addrIdx];
    
    const newTracker: TrackerData = {
        id: `dev-${Date.now()}`,
        name: names[idx],
        battery: Math.floor(Math.random() * 100),
        address: location.addr,
        lastUpdate: 'Just now',
        initial: names[idx][0],
        color: colors[idx % colors.length],
        code: 'DEV' + Math.floor(Math.random()*1000),
        lat: location.lat + (Math.random() * 0.02 - 0.01),
        lng: location.lng + (Math.random() * 0.02 - 0.01),
        permissions: { location: true, background: true }, // Default permissions
        isOnline: true // Default online for dev
    };
    setTrackers(prev => [...prev, newTracker]);
    showToast(`Added ${newTracker.name} to Map`);
  };

  const addMockTrackingMe = () => {
      const id = `tm-dev-${Date.now()}`;
      const newContact = { id, name: 'Dev Stalker', initial: 'D', color: 'bg-slate-500' };
      setTrackingMe(prev => [...prev, newContact]);
      showToast("Added 'Tracking Me' User");
  };

  const clearAllData = () => {
      setTrackers([]);
      setTrackingMe([]);
      showToast("All data cleared");
  };

  // --- Navigation Logic ---
  const handleNavigate = (targetView: ViewState) => {
    setView(targetView);
  };
  
  // --- Location Permission Logic ---
  const handleRequestLocationPermission = () => {
    setPermissionFlowMode('single');
    setShowLocationDialog(true);
  };
  
  // --- Mock User Location for Demo ---
  useEffect(() => {
    // 模拟用户位置（实际应用中会通过浏览器API获取）
    if (hasLocationPermission) {
      setUserLocation({ lat: 34.0522, lng: -118.2437 }); // 洛杉矶坐标
    }
  }, [hasLocationPermission]);

  const handleDeviceSetupComplete = (name: string, avatar: { color: string, icon: string | null }) => {
      setUserProfile({ name, avatar });
      setView(ViewState.DASHBOARD);
      showToast(`Welcome, ${name}!`);
  };

  // --- Toast Handler ---
  const showToast = (msg: string) => {
      setToastMessage(msg);
      setTimeout(() => setToastMessage(null), 3000);
  };

  // --- SOS Logic ---
  const handleSOSClick = () => {
      // 1. Check Location Permission
      if (!hasLocationPermission) {
          setPermissionFlowMode('single');
          setShowLocationDialog(true);
          setPendingAction('SOS');
          return;
      }
      
      executeSOSFlow();
  };

  const executeSOSFlow = () => {
      // 2. Check Relationship (Is anyone tracking me?)
      // Update: If user has friends (trackers) OR is being tracked, allow SOS.
      if (trackingMe.length === 0 && trackers.length === 0) {
          setShowSOSNoContactDialog(true);
          setPendingAction(null);
          return;
      }

      // 3. Proceed to SOS
      setView(ViewState.SOS);
      setPendingAction(null);
  };
  
  const [pendingAction, setPendingAction] = useState<'SOS' | null>(null);

  // Effect to retry pending action after permission grant
  useEffect(() => {
      if (pendingAction === 'SOS' && hasLocationPermission) {
          executeSOSFlow();
      }
  }, [hasLocationPermission, pendingAction]);

  const handleConnectSOS = (code: string) => {
      // Simulate adding a contact who tracks me
      const newContact = MOCK_TRACKING_ME_USERS[0]; // Just pick Mom for demo
      if (!trackingMe.some(u => u.id === newContact.id)) {
        setTrackingMe([...trackingMe, newContact]);
      }
      setShowSOSNoContactDialog(false);
      showToast("Connection established!");
      // Optionally auto-navigate to SOS or let user click again. 
      // Let's auto navigate for better UX
      setTimeout(() => setView(ViewState.SOS), 500);
  };

  useEffect(() => {
    const fromView = lastViewRef.current;
    lastViewRef.current = view;
    setPrevView(fromView);

    if (permissionFlowTimerRef.current !== null) {
      clearTimeout(permissionFlowTimerRef.current);
      permissionFlowTimerRef.current = null;
    }

    const enteredMapFromHome =
      (view === ViewState.TRACKER || view === ViewState.ALERTS) &&
      (fromView === ViewState.DASHBOARD || fromView === ViewState.DEVICE_SETUP);

    const missingAnyPermission =
      !hasLocationPermission || !hasBackgroundLocationPermission || !hasNotificationPermission;

    const anyPermissionModalOpen =
      showLocationDialog ||
      showBackgroundDialog ||
      showSystemSettings ||
      showSystemNotifDialog ||
      showCustomNotifDialog;

    if (enteredMapFromHome && missingAnyPermission && !anyPermissionModalOpen) {
      setPermissionFlowMode('full');
      permissionFlowTimerRef.current = window.setTimeout(() => {
        triggerPermissionFlow();
      }, 600);
    }

    if (view !== ViewState.TRACKER && view !== ViewState.ALERTS) {
      setPermissionFlowMode(null);
    }
  }, [view]);

  const triggerPermissionFlow = () => {
      setPermissionFlowMode('full');
      // Full chain: Location -> Background -> Notification
      if (!hasLocationPermission) {
          setShowLocationDialog(true);
      } else if (!hasBackgroundLocationPermission) {
          setShowBackgroundDialog(true);
      } else {
          checkAndShowNotificationPrompt();
      }
  };

  // --- Permission Chain Handlers ---
  const handleLocationGrant = () => {
      setHasLocationPermission(true);
      setShowLocationDialog(false);
      
      if (permissionFlowMode === 'full') {
          setTimeout(() => {
              if (!hasBackgroundLocationPermission) {
                  setShowBackgroundDialog(true);
              } else {
                  proceedToNotificationCheck();
              }
          }, 300);
      }
  };

  const handleLocationClose = () => {
      setShowLocationDialog(false);
      setPendingAction(null);
      setPermissionFlowMode(null);
  };

  const handleBackgroundGrantClick = () => {
      setShowSystemSettings(true);
  };

  const handleBackgroundClose = () => {
      setShowBackgroundDialog(false);
      setPermissionFlowMode(null);
  };

  const handleSystemSettingsBack = () => {
      setShowSystemSettings(false);
      setShowBackgroundDialog(false);
      
      if (permissionFlowMode === 'full') proceedToNotificationCheck();
  };

  const proceedToNotificationCheck = () => {
      setTimeout(() => {
          checkAndShowNotificationPrompt();
      }, 400);
  };

  const checkAndShowNotificationPrompt = () => {
      if (hasNotificationPermission) return;
      if (notificationPromptCount < 2) {
          setShowSystemNotifDialog(true);
          setNotificationPromptCount(prev => prev + 1);
      } else {
          setShowCustomNotifDialog(true);
      }
  };

  const handleSystemNotifAllow = () => {
      setHasNotificationPermission(true);
      setShowSystemNotifDialog(false);
      setPermissionFlowMode(null);
  };

  const handleSystemNotifDeny = () => {
      setShowSystemNotifDialog(false);
      setPermissionFlowMode(null);
  };

  const handleCustomNotifEnable = () => {
      setHasNotificationPermission(true);
      setShowCustomNotifDialog(false);
      setPermissionFlowMode(null);
  };

  const handleCustomNotifClose = () => {
      setShowCustomNotifDialog(false);
      setPermissionFlowMode(null);
  };

  // --- General Navigation ---
  const handleHelp = () => { setPrevView(view); setView(ViewState.GUIDE); };
  const handleSettings = () => { setPrevView(view); setView(ViewState.SETTINGS); };
  const handleBackFromGuide = () => { setView(prevView); };
  const handleBackFromSettings = () => { setView(ViewState.DASHBOARD); };

  const FriendsView = ({ showMapTab = false }: { showMapTab?: boolean }) => {
    const [activeTab, setActiveTab] = useState<'share' | 'add'>('share');
    const [friendCode, setFriendCode] = useState('');
    const [copied, setCopied] = useState(false);
    const myCode = 'TRK001';

    const copyCode = async () => {
      try {
        await navigator.clipboard.writeText(myCode);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        showToast(`My code is ${myCode}`);
      }
    };

    const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    const connectFriend = () => {
      if (friendCode.length < 6) return;
      setInvitationCodePrefill(friendCode);
      setInvitationVariant('default');
      setInvitationInviterName(undefined);
      setView(ViewState.INVITATION_CODE);
    };

    return (
      <div className="relative h-full flex flex-col bg-white font-sans animate-in slide-in-from-right-4 duration-300">
        <div className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-slate-100">
          <button onClick={() => setView(ViewState.DASHBOARD)} className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-50">
            ←
          </button>
          <h1 className="text-[20px] font-extrabold text-slate-900">Friends</h1>
        </div>

        <div className="px-5 pt-4">
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-blue-50 border border-blue-100">
            <button type="button" onClick={() => setActiveTab('share')} className={`h-10 rounded-xl text-[13px] font-extrabold transition-all ${activeTab === 'share' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-blue-700'}`}>
              Share my code
            </button>
            <button type="button" onClick={() => setActiveTab('add')} className={`h-10 rounded-xl text-[13px] font-extrabold transition-all ${activeTab === 'add' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-blue-700'}`}>
              Add a friend
            </button>
          </div>
        </div>

        {activeTab === 'share' ? (
          <div className={`flex-1 overflow-y-auto px-6 pt-7 flex flex-col items-center ${showMapTab ? 'pb-24' : 'pb-8'}`}>
            <h2 className="text-[24px] font-extrabold text-slate-900">Share My Code</h2>
            <p className="mt-2 text-[14px] text-slate-500 font-medium">Share to <span className="text-blue-600 font-extrabold">mutually share</span> locations</p>

            <div className="relative mt-7 w-[174px] h-[174px] rounded-[30px] bg-white border border-blue-100 shadow-[0_14px_35px_rgba(124,58,237,0.18)] flex items-center justify-center">
              <div className="absolute inset-4 rounded-[22px] border-2 border-dashed border-blue-200"></div>
              <div className="grid grid-cols-5 gap-1.5 opacity-80">
                {Array.from({ length: 25 }).map((_, index) => <span key={index} className={`w-3 h-3 rounded-[2px] ${[0, 1, 4, 5, 9, 10, 14, 15, 19, 20, 21, 24, 7, 12, 17].includes(index) ? 'bg-slate-800' : 'bg-blue-100'}`}></span>)}
              </div>
              <div className="absolute w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30"><QrCode size={23} /></div>
            </div>

            <div className="w-full mt-8">
              <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">My Code</div>
              <button type="button" onClick={copyCode} className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3.5 flex items-center justify-between active:scale-[0.99] transition-transform">
                <span className="text-[25px] font-black tracking-[0.24em] font-mono text-slate-800 ml-2">{myCode}</span>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center border ${copied ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200 text-slate-500'}`}>{copied ? <Check size={18} strokeWidth={3} /> : <Copy size={18} />}</span>
              </button>
              <div className="text-center mt-2 text-xs font-semibold text-slate-400">{copied ? 'Copied to clipboard!' : 'Tap card to copy code'}</div>
            </div>

            <button type="button" onClick={() => navigator.share?.({ title: 'CyanLocate', text: `Use my code ${myCode} to connect.` })} className="w-full mt-7 h-13 min-h-[52px] rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-[0.98]"><Link2 size={18} /> Share Link</button>
            <button type="button" onClick={copyCode} className="w-full mt-3 h-13 min-h-[52px] rounded-full bg-blue-50 text-blue-700 font-extrabold flex items-center justify-center gap-2"><QrCode size={18} /> Share the code</button>
          </div>
        ) : (
          <div className={`flex-1 overflow-y-auto px-6 pt-6 ${showMapTab ? 'pb-24' : 'pb-8'}`}>
            <div className="flex justify-center">
              <svg viewBox="0 0 260 150" className="w-[250px] h-[150px]" role="img" aria-label="Connect with a friend illustration">
                <circle cx="76" cy="74" r="46" fill="#F3E8FF" />
                <circle cx="185" cy="74" r="46" fill="#EDE9FE" />
                <rect x="50" y="33" width="52" height="84" rx="11" fill="#7C3AED" />
                <rect x="56" y="42" width="40" height="55" rx="5" fill="#FFFFFF" />
                <circle cx="76" cy="70" r="12" fill="#C4B5FD" />
                <path d="M66 91c3-9 17-9 20 0" fill="none" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
                <circle cx="185" cy="65" r="20" fill="#60A5FA" />
                <path d="M158 111c5-27 49-27 54 0" fill="#8B5CF6" />
                <path d="M107 74h42" stroke="#C084FC" strokeWidth="5" strokeDasharray="8 8" strokeLinecap="round" />
                <circle cx="129" cy="74" r="12" fill="#FFFFFF" stroke="#A855F7" strokeWidth="4" />
                <path d="M123 74h12M129 68v12" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="text-center text-[24px] font-extrabold text-slate-900 mt-2">Enter Friend&apos;s Code</h2>
            <p className="text-center text-sm text-slate-500 font-medium mt-2">Enter the 6-character code your friend shared with you.</p>

            <div className="mt-8 relative" onClick={() => document.getElementById('friend-code-input')?.focus()}>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, index) => <div key={index} className={`h-[56px] rounded-2xl border-2 flex items-center justify-center text-xl font-black font-mono ${index === friendCode.length ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-slate-50'}`}>{friendCode[index] || '−'}</div>)}
              </div>
              <input id="friend-code-input" value={friendCode} onChange={event => setFriendCode(normalizeCode(event.target.value))} maxLength={6} autoCapitalize="characters" autoComplete="off" className="absolute inset-0 w-full h-full opacity-0" aria-label="Friend invitation code" />
            </div>

            <button type="button" disabled={friendCode.length < 6} onClick={connectFriend} className={`w-full mt-8 h-[56px] rounded-full font-extrabold text-[16px] transition-all ${friendCode.length === 6 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20' : 'bg-blue-100 text-blue-300'}`}>Connect <span className="text-xl ml-1">›</span></button>
            <div className="flex items-center gap-3 my-6"><div className="flex-1 h-px bg-slate-200"></div><span className="text-xs font-extrabold text-slate-400">OR</span><div className="flex-1 h-px bg-slate-200"></div></div>
            <button type="button" onClick={() => showToast('Code scanner coming soon')} className="w-full h-[54px] rounded-full bg-blue-50 text-blue-700 font-extrabold flex items-center justify-center gap-2"><QrCode size={19} /> Scan Code</button>
            <div className="mt-7 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400"><ShieldAlert size={16} /> You can stop sharing anytime.</div>
          </div>
        )}
        {showMapTab && (
          <nav className="absolute inset-x-0 bottom-0 z-40 h-[68px] border-t border-slate-100 bg-white/95 px-4 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md" aria-label="Map and friends navigation">
            <div className="grid h-full grid-cols-2 gap-2">
              <button type="button" onClick={() => setView(ViewState.TRACKER)} className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-slate-400 transition-colors hover:text-blue-600" aria-label="Open map">
                <MapPinIcon size={22} strokeWidth={2.2} />
                <span className="text-[11px] font-bold">Map</span>
              </button>
              <button type="button" className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-blue-600" aria-current="page">
                <UsersIcon size={22} strokeWidth={2.4} />
                <span className="text-[11px] font-extrabold">Friends</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    );
  };

  const renderScreenContent = (targetView: ViewState) => {
    switch (targetView) {
      case ViewState.PHONE_NUMBER_INTRO:
        return (
          <PhoneNumberIntroView
            onContinue={(phoneNumber) => {
              setPreSetupPhoneNumber(phoneNumber);
              setView(ViewState.PHONE_NUMBER_SEARCHING);
            }}
            onSkip={() => setView(ViewState.DASHBOARD)}
          />
        );
      case ViewState.PHONE_NUMBER_SEARCHING:
        return (
          <NumberSearchingView
            phoneNumber={preSetupPhoneNumber}
            onBack={() => setView(ViewState.PHONE_NUMBER_SUBSCRIPTION)}
            onComplete={() => setView(ViewState.PHONE_NUMBER_SUBSCRIPTION)}
          />
        );
      case ViewState.PHONE_NUMBER_SUBSCRIPTION:
        return (
          <LocationSubscriptionView
            phoneNumber={preSetupPhoneNumber}
            onBack={() => setView(ViewState.DASHBOARD)}
            onContinue={() => setView(ViewState.PHONE_NUMBER_RESULT)}
            onGoToTrack={() => setView(ViewState.TRACKER)}
            directExit
          />
        );
      case ViewState.PHONE_NUMBER_RESULT:
        return (
          <LocationResultView
            phoneNumber={preSetupPhoneNumber}
            onBack={() => setView(ViewState.DASHBOARD)}
            onShare={() => showToast('Location shared')}
            onHelp={() => showToast('Help is coming soon')}
          />
        );
      case ViewState.DEVICE_SETUP:
        return <DeviceSetupView onComplete={handleDeviceSetupComplete} />;
      case ViewState.TRACKER:
        return (
          <div className="animate-in fade-in duration-300 h-full relative">
            <MapView 
              trackers={trackers}
              onBack={() => setView(ViewState.DASHBOARD)} 
              onSelectDevice={(tracker) => {
                  setSelectedTracker(tracker);
                  setView(ViewState.TRACKER_DETAIL);
              }} 
              onActivateTracker={activateDemoTracker}
              onPhoneNumberLocation={() => setView(ViewState.NUMBER_LOCATOR)}
              onSOS={handleSOSClick}
              onHelp={handleHelp}
              onNavigateToManageTracker={() => {
                setManageTrackerFromMap(true);
                setView(ViewState.MANAGE_TRACKERS);
              }}
              hasNotificationPermission={hasNotificationPermission}
              onRequestNotificationPermission={checkAndShowNotificationPrompt}
              hasLocationPermission={hasLocationPermission}
              userLocation={userLocation}
              onRequestLocationPermission={handleRequestLocationPermission}
              userProfile={userProfile}
            />
          </div>
        );
      case ViewState.TRACKER_DETAIL:
        return (
          <TrackerDetailView 
            onBack={() => setView(ViewState.TRACKER)} 
            onMoreDetails={(date) => {
              if (date) setSelectedHistoryDate(date);
              setView(ViewState.HISTORY);
            }}
            onRoute={() => setView(ViewState.ROUTE)}
            onNavigator={() => setView(ViewState.ROUTE)} // Mock navigator to route for now
            onPhoneNumberLocation={() => setView(ViewState.NUMBER_LOCATOR)}
            tracker={selectedTracker || MOCK_USERS[0]} // Use selected tracker or fallback to Alice
          />
        );
      case ViewState.HISTORY:
        return (
          <HistoryView 
            onBack={() => setView(ViewState.TRACKER_DETAIL)} 
            onRoute={() => setView(ViewState.ROUTE)}
            initialDate={selectedHistoryDate}
          />
        );
      // case ViewState.FULL_HISTORY:
      //   return <FullHistoryView onBack={() => setView(ViewState.HISTORY)} onBackToMap={() => setView(ViewState.TRACKER)} />;
      case ViewState.ROUTE:
        return <RouteView onBack={() => setView(ViewState.HISTORY)} />;
      case ViewState.SOS:
        return <SOSView onCancel={() => setView(ViewState.TRACKER)} />;
      case ViewState.CAMERA:
        return <CameraView onClose={() => setView(ViewState.DASHBOARD)} />;
      case ViewState.NUMBER_LOCATOR:
        return (
          <NumberLocatorView 
            onBack={() => setView(prevView || ViewState.DASHBOARD)}
            onGoToTrack={() => setView(ViewState.TRACKER)}
          />
        );
      case ViewState.LOCATION_SEARCH:
        return (
          <LocationSearchView
            onBack={() => setView(ViewState.DASHBOARD)}
            onSelectLocation={(address) => {
              setView(ViewState.DASHBOARD);
              showToast(`Selected ${address}`);
            }}
          />
        );
      case ViewState.FRIENDS:
        return <FriendsView showMapTab={friendsWithMapTab} />;
      case ViewState.ALERTS:
        return <GeoFenceView onBack={() => setView(ViewState.DASHBOARD)} />;
      case ViewState.INVITATION_CODE:
        return (
          <InvitationCodeView
            initialCode={invitationCodePrefill}
            onBack={() => setView(ViewState.DASHBOARD)}
            onNavigateToInviteTracker={() => setView(ViewState.INVITE_TRACKER)}
            variant={invitationVariant}
            inviterName={invitationInviterName}
            onConnect={
              invitationVariant === 'invited'
                ? () => {
                    if (invitedAlreadyConnected) {
                      setShowInvitedAlreadyConnectedDialog(true);
                      return;
                    }
                    if (!invitedLanguageCompleted) {
                      setView(ViewState.INVITED_BIND_RESULT_SETUP);
                      return;
                    }
                    setView(ViewState.INVITED_BIND_RESULT_GO);
                  }
                : undefined
            }
          />
        );
      case ViewState.INVITE_TRACKER:
        return <InviteTrackerView onBack={() => setView(ViewState.DASHBOARD)} onNavigateToInvitationCode={() => setView(ViewState.INVITATION_CODE)} onHelp={handleHelp} />;
      case ViewState.INVITE_RECEIVER_FLOW:
        return <InviteReceiverFlowView onBack={() => setView(ViewState.DASHBOARD)} />;
      case ViewState.INVITE_RECEIVER_APP:
        return <InviteReceiverAppView onBack={() => setView(ViewState.DASHBOARD)} inviteCode="TRK001" />;
      case ViewState.INVITED_FLOW:
        return <InvitedFlowView onBack={() => setView(ViewState.DASHBOARD)} inviteCode="TRK001" />;
      case ViewState.INVITED_BIND_RESULT_SETUP:
        return (
          <InvitedBindResultView
            onBack={() => setView(ViewState.INVITATION_CODE)}
            title="Connected"
            message="You're connected. Complete a quick setup to unlock the best experience."
            primaryActionLabel="Complete Setup"
            onPrimaryAction={() => setView(ViewState.INVITED_LANGUAGE)}
          />
        );
      case ViewState.INVITED_BIND_RESULT_GO:
        return (
          <InvitedBindResultView
            onBack={() => setView(ViewState.INVITATION_CODE)}
            title="Connected"
            message="You're connected. View your friend's location on the map."
            primaryActionLabel="Go to Map"
            onPrimaryAction={() => setView(ViewState.TRACKER)}
          />
        );
      case ViewState.INVITED_LANGUAGE:
        return (
          <InvitedLanguageView
            onBack={() => setView(ViewState.INVITED_BIND_RESULT_SETUP)}
            onContinue={() => {
              setInvitedLanguageCompleted(true);
              setView(ViewState.DASHBOARD);
            }}
          />
        );
      case ViewState.MANAGE_TRACKERS:
      case ViewState.MANAGE_TRACKING_ME:
        return (
          <ManageTrackerView 
              trackers={trackers}
              onAcceptRequest={(request) => setTrackers(current => current.some(item => item.id === request.id) ? current : [...current, {
                id: request.id,
                name: request.name,
                battery: 100,
                address: 'Waiting for first location',
                lastUpdate: 'Just now',
                initial: request.initial,
                color: request.color,
                code: 'REQ' + request.id.slice(-4),
                permissions: { location: true, background: true },
                isOnline: false,
                isDemo: false,
                isActivated: false,
              }])}
              onRemoveTracker={removeTracker}
              onBack={() => {
                setView(manageTrackerFromMap ? ViewState.TRACKER : ViewState.DASHBOARD);
                setManageTrackerFromMap(false);
              }} 
              onNavigateToMap={() => {
                setManageTrackerFromMap(false);
                handleNavigate(ViewState.TRACKER);
              }} 
              onNavigateToInvite={() => setView(ViewState.INVITE_TRACKER)} 
              showMapTab={manageTrackerFromMap}
          />
        );
      case ViewState.GUIDE:
        return <GuideView onBack={handleBackFromGuide} initialTab="track" mode="paged" />;
      case ViewState.GUIDE_SHARE:
        return <GuideView onBack={handleBackFromGuide} initialTab="share" mode="paged" />;
      case ViewState.SETTINGS:
        return (
          <SettingsView 
            userProfile={userProfile}
            onBack={handleBackFromSettings} 
            onNavigateToPermissions={() => setView(ViewState.PERMISSIONS)}
            onNavigateToGuide={handleHelp}
            onNavigateToManageTracker={() => setView(ViewState.MANAGE_TRACKERS)}
            onNavigateToNotificationSettings={() => setView(ViewState.NOTIFICATION_SETTINGS)}
            onNavigateToPremium={() => setView(ViewState.SUBSCRIPTION)}
            onNavigateToEditProfile={() => setView(ViewState.EDIT_PROFILE)}
            isPremium={isPremium}
          />
        );
      case ViewState.PERMISSIONS:
        return <PermissionView onBack={() => setView(ViewState.SETTINGS)} />;
      case ViewState.NOTIFICATION_SETTINGS:
        return (
          <NotificationSettingsView
            onBack={() => setView(ViewState.SETTINGS)}
            hasNotificationPermission={hasNotificationPermission}
            onRequestSystemPermission={() => setShowSystemNotifDialog(true)}
          />
        );
      case ViewState.EDIT_PROFILE:
        return <EditProfileView onBack={() => setView(ViewState.SETTINGS)} />;
      case ViewState.SUBSCRIPTION:
        return (
          <SubscriptionView
            onClose={() => setView(ViewState.DASHBOARD)}
            onSuccess={() => {
              setIsPremium(true);
              setView(ViewState.DASHBOARD);
              showToast('Subscription activated');
            }}
          />
        );
      default:
        return (
          <>
            <div className="animate-in fade-in duration-300">
              {!hasNotificationPermission && (
                <div className="px-3 pt-3 mb-3">
                  <DashboardActionCard
                    title="Turn on notifications"
                    description="Get important location updates"
                    icon={<Bell size={20} strokeWidth={2.5} />}
                    iconClassName="bg-blue-50 text-blue-600"
                    onClick={checkAndShowNotificationPrompt}
                    ariaLabel="Enable notification permission"
                  />
                </div>
              )}

              <Hero 
                onTrack={() => handleNavigate(ViewState.TRACKER)} 
              />

              {hasNotificationPermission && !isPremium && (
                <div className="px-3 mb-3">
                  <DashboardActionCard
                    title="Unlock Premium"
                    description="Enjoy more location features"
                    icon={<Crown size={20} strokeWidth={2.5} />}
                    iconClassName="bg-sky-50 text-sky-600"
                    onClick={() => setView(ViewState.SUBSCRIPTION)}
                    ariaLabel="Open subscription"
                  />
                </div>
              )}
              
              <div className="px-3 mt-4 mb-2">
                <h2 className="text-[15px] font-extrabold tracking-tight text-slate-800">Essentials</h2>
              </div>

              <div className="px-3 grid grid-cols-2 gap-3 mb-5">
                <FeatureCard 
                  title="Phone Locate" 
                  icon={<Smartphone size={24} className="text-emerald-500" />}
                  iconBgColor="bg-emerald-50"
                  onClick={() => setView(ViewState.NUMBER_LOCATOR)}
                />
                <FeatureCard 
                  title="Safe Zones" 
                  icon={<LocateFixed size={24} className="text-blue-500" />}
                  iconBgColor="bg-blue-50"
                  onClick={() => handleNavigate(ViewState.ALERTS)}
                />
   
                <FeatureCard 
                  title="Friends" 
                  icon={<UserPlus size={24} className="text-orange-400" />}
                  iconBgColor="bg-orange-50"
                  onClick={() => {
                    setFriendsWithMapTab(false);
                    setView(ViewState.FRIENDS);
                  }}
                />
                <FeatureCard 
                  title="Trackers" 
                  icon={<Settings size={24} className="text-blue-500" />}
                  iconBgColor="bg-blue-50"
                  onClick={() => {
                    setManageTrackerFromMap(false);
                    setView(ViewState.MANAGE_TRACKERS);
                  }}
                />
              </div>

              <div className="px-3 mb-2">
                <h2 className="text-[15px] font-extrabold tracking-tight text-slate-600">More tools</h2>
              </div>

              <div className="px-3 grid grid-cols-2 gap-3 mb-6">
                <FeatureCard 
                  title="Nearby Places" 
                  icon={<LocateFixed size={24} className="text-blue-400" />}
                  iconBgColor="bg-blue-50"
                  muted
                  onClick={() => setView(ViewState.LOCATION_SEARCH)}
                />
                <FeatureCard 
                  title="Camera" 
                  icon={<Camera size={24} className="text-cyan-400" />}
                  iconBgColor="bg-cyan-50"
                  muted
                  onClick={() => setView(ViewState.CAMERA)}
                />
              </div>
              {!hasNotificationPermission && !isPremium && (
                <div className="px-3 mb-6">
                  <DashboardActionCard
                    title="Unlock Premium"
                    description="Enjoy more location features"
                    icon={<Crown size={20} strokeWidth={2.5} />}
                    iconClassName="bg-sky-50 text-sky-600"
                    onClick={() => setView(ViewState.SUBSCRIPTION)}
                    ariaLabel="Open subscription"
                  />
                </div>
              )}
              <div className="h-10"></div>
            </div>

            <DashboardTrackTutorial
              isOpen={view === ViewState.DASHBOARD && showDashboardTrackTutorial}
              targetId="dashboard-track-now"
              onSkip={() => {
                setShowDashboardTrackTutorial(false);
                try {
                  window.localStorage.setItem('tutorial_track_map_seen_v1', '1');
                } catch {}
              }}
              onPrimary={() => {
                setShowDashboardTrackTutorial(false);
                try {
                  window.localStorage.setItem('tutorial_track_map_seen_v1', '1');
                } catch {}
                setView(ViewState.TRACKER);
              }}
            />
          </>
        );
    }
  };

  const renderContent = () => renderScreenContent(view);

  const isFullScreenView = (targetView: ViewState) => {
    return (
        targetView === ViewState.TRACKER || 
        targetView === ViewState.PHONE_NUMBER_INTRO ||
        targetView === ViewState.PHONE_NUMBER_SEARCHING ||
        targetView === ViewState.PHONE_NUMBER_SUBSCRIPTION ||
        targetView === ViewState.PHONE_NUMBER_RESULT ||
        targetView === ViewState.TRACKER_DETAIL || 
        targetView === ViewState.HISTORY || 
        targetView === ViewState.FULL_HISTORY ||
        targetView === ViewState.ROUTE ||
        targetView === ViewState.SOS ||
        targetView === ViewState.CAMERA ||
        targetView === ViewState.FRIENDS ||
        targetView === ViewState.NUMBER_LOCATOR ||
        targetView === ViewState.LOCATION_SEARCH ||
        targetView === ViewState.ALERTS ||
        targetView === ViewState.INVITATION_CODE ||
        targetView === ViewState.INVITE_TRACKER ||
        targetView === ViewState.INVITE_RECEIVER_FLOW ||
        targetView === ViewState.INVITE_RECEIVER_APP ||
        targetView === ViewState.INVITED_FLOW ||
        targetView === ViewState.INVITED_BIND_RESULT_SETUP ||
        targetView === ViewState.INVITED_BIND_RESULT_GO ||
        targetView === ViewState.INVITED_LANGUAGE ||
        targetView === ViewState.MANAGE_TRACKERS ||
        targetView === ViewState.MANAGE_TRACKING_ME ||
        targetView === ViewState.GUIDE ||
        targetView === ViewState.GUIDE_SHARE ||
        targetView === ViewState.SETTINGS || 
        targetView === ViewState.NOTIFICATION_SETTINGS ||
        targetView === ViewState.PERMISSIONS ||
        targetView === ViewState.SUBSCRIPTION ||
        targetView === ViewState.EDIT_PROFILE
    );
  };

  const isFullScreen = isFullScreenView(view);

  // --- DESIGN NAVIGATION LIST DATA ---
  const designPages = [
      { id: ViewState.PHONE_NUMBER_INTRO, label: "Phone Number Intro" },
      { id: ViewState.DEVICE_SETUP, label: "Initial Setup" },
      { id: ViewState.DASHBOARD, label: "Dashboard (Home)" },
      { id: ViewState.TRACKER, label: "Map Tracker" },
      { id: ViewState.TRACKER_DETAIL, label: "Tracker Detail" },
      { id: ViewState.HISTORY, label: "History List" },
      { id: ViewState.FULL_HISTORY, label: "Full History" },
      { id: ViewState.ROUTE, label: "Route Playback" },
      { id: ViewState.CAMERA, label: "Camera View" },
      { id: ViewState.ALERTS, label: "Geo Fence (Alerts)" },
      { id: ViewState.SOS, label: "SOS Screen" },
      { id: ViewState.NUMBER_LOCATOR, label: "Number Locator" },
      { id: ViewState.INVITATION_CODE, label: "Enter Friend's Code" },
      { id: ViewState.INVITE_TRACKER, label: "Share My Code" },
      { id: ViewState.INVITE_RECEIVER_FLOW, label: "Invite Receiver Flow" },
      { id: ViewState.INVITE_RECEIVER_APP, label: "Receiver App Flow" },
      { id: ViewState.MANAGE_TRACKERS, label: "Manage Trackers (Trackers)" },
      { id: ViewState.MANAGE_TRACKING_ME, label: "Manage Trackers (Tracking Me)" },
      { id: ViewState.GUIDE, label: "User Guide (Track)" },
      { id: ViewState.GUIDE_SHARE, label: "User Guide (Share)" },
      { id: ViewState.SETTINGS, label: "Settings" },
      { id: ViewState.PERMISSIONS, label: "Permissions Info" },
      { id: ViewState.EDIT_PROFILE, label: "Edit Profile" },
  ];

  const [isDevPanelOpen, setIsDevPanelOpen] = useState(true);

  // --- DEV PANEL COMPONENT ---
  const DevPanel = () => {
    if (!isDevPanelOpen) {
      return (
        <button
          onClick={() => setIsDevPanelOpen(true)}
          className="fixed right-4 top-24 z-[99999] w-10 h-10 bg-slate-900/90 backdrop-blur-xl rounded-full border border-white/10 shadow-xl flex items-center justify-center text-cyan-400 hover:scale-110 transition-transform"
          title="Open Dev Panel"
        >
          <Bug size={20} />
        </button>
      );
    }

    return (
    <div className="fixed right-4 top-24 z-[99999] w-64 bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden text-white pointer-events-auto animate-in slide-in-from-right-10 duration-200">
         
         {/* Header */}
         <div className="p-3 border-b border-white/10 bg-gradient-to-r from-slate-800 to-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Bug size={14} className="text-cyan-400" />
                <span className="font-bold text-xs tracking-wide">Dev Panel</span>
            </div>
            <button 
              onClick={() => setIsDevPanelOpen(false)}
              className="text-white/50 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
         </div>
         
         <div className="p-4 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
             
             {/* 1. Permissions Toggle Section (Manual Control) */}
             <div>
                <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <ShieldAlert size={10} /> Permission State
                </h3>
                <div className="space-y-2">
                    {/* Location Toggle */}
                    <button 
                        onClick={() => {
                            const newState = !hasLocationPermission;
                            setHasLocationPermission(newState);
                            if (!newState) setHasBackgroundLocationPermission(false); // Cascading deny
                            showToast(`Location ${newState ? 'Granted' : 'Revoked'}`);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all ${hasLocationPermission ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'}`}
                    >
                        <span className="text-xs font-bold">Location</span>
                        <div className={`w-8 h-4 rounded-full p-0.5 flex transition-all ${hasLocationPermission ? 'bg-green-500 justify-end' : 'bg-red-500 justify-start'}`}>
                            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </button>

                    {/* Background Toggle */}
                    <button 
                        onClick={() => {
                            const newState = !hasBackgroundLocationPermission;
                            setHasBackgroundLocationPermission(newState);
                            if (newState) setHasLocationPermission(true); // Cascading allow
                            showToast(`Background ${newState ? 'Granted' : 'Revoked'}`);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all ${hasBackgroundLocationPermission ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'}`}
                    >
                        <span className="text-xs font-bold">Background</span>
                         <div className={`w-8 h-4 rounded-full p-0.5 flex transition-all ${hasBackgroundLocationPermission ? 'bg-green-500 justify-end' : 'bg-red-500 justify-start'}`}>
                            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </button>

                     {/* Notification Toggle */}
                     <button 
                        onClick={() => {
                            const newState = !hasNotificationPermission;
                            setHasNotificationPermission(newState);
                            showToast(`Notification ${newState ? 'Granted' : 'Revoked'}`);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all ${hasNotificationPermission ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'}`}
                    >
                        <span className="text-xs font-bold">Notification</span>
                         <div className={`w-8 h-4 rounded-full p-0.5 flex transition-all ${hasNotificationPermission ? 'bg-green-500 justify-end' : 'bg-red-500 justify-start'}`}>
                            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </button>
                </div>
             </div>

             {/* 2. Data / Add User Section */}
             <div>
                <h3 className="text-[10px] font-bold text-teal-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <UserPlusIcon size={10} /> Mock Data
                </h3>
                <div className="space-y-2">
                    <button 
                        onClick={addMockTracker}
                        className="w-full text-left px-3 py-2 rounded-lg bg-gradient-to-r from-teal-500/20 to-teal-500/10 hover:bg-teal-500/20 text-teal-200 border border-teal-500/30 text-xs font-bold transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Plus size={12} /> Add Tracker (Friend)
                    </button>
                    <button 
                        onClick={addMockTrackingMe}
                        className="w-full text-left px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500/20 to-indigo-500/10 hover:bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 text-xs font-bold transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Plus size={12} /> Add "Tracking Me"
                    </button>
                     <button 
                        onClick={clearAllData}
                        className="w-full text-left px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Trash2 size={12} /> Clear All Data
                    </button>
                </div>
             </div>

             {/* Invited Flow Entry */}
             <div>
                 <h3 className="text-[10px] font-bold text-sky-300 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <Share2 size={10} /> Invited Flow
                 </h3>
                 <div className="space-y-2">
                    <button
                        onClick={() => setView(ViewState.INVITED_FLOW)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors border flex items-center justify-between ${
                          view === ViewState.INVITED_FLOW
                            ? 'bg-sky-600 text-white border-sky-500'
                            : 'border-slate-600 text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                         <div className="flex items-center gap-2">
                            <Share2 size={12} />
                            <span>Open Invited Flow</span>
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            const next = !invitedAlreadyConnected;
                            setInvitedAlreadyConnected(next);
                            showToast(next ? 'Invited: Already connected' : 'Invited: Not connected');
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all ${
                          invitedAlreadyConnected ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'
                        }`}
                    >
                        <span className="text-xs font-bold">Already Friends</span>
                        <div className={`w-8 h-4 rounded-full p-0.5 flex transition-all ${invitedAlreadyConnected ? 'bg-green-500 justify-end' : 'bg-red-500 justify-start'}`}>
                            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            const next = !invitedLanguageCompleted;
                            setInvitedLanguageCompleted(next);
                            showToast(next ? 'Invited: Language completed' : 'Invited: Language not completed');
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all ${
                          invitedLanguageCompleted ? 'bg-green-500/20 border-green-500/50 text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-300'
                        }`}
                    >
                        <span className="text-xs font-bold">Language Completed</span>
                        <div className={`w-8 h-4 rounded-full p-0.5 flex transition-all ${invitedLanguageCompleted ? 'bg-green-500 justify-end' : 'bg-red-500 justify-start'}`}>
                            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </button>
                 </div>
             </div>

             {/* 3. Debug Section */}
             <div>
                 <h3 className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <Settings size={10} /> System
                 </h3>
                 <div className="space-y-2">
                    <button
                        onClick={() => {
                            try {
                                window.localStorage.removeItem('tutorial_track_map_seen_v1');
                            } catch {}
                            setShowDashboardTrackTutorial(false);
                            showToast('Dashboard tutorial reset');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors border border-slate-600 text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white flex items-center justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <RotateCcw size={12} />
                            <span>Reset Dashboard Tutorial</span>
                        </div>
                    </button>

                    <button
                        onClick={() => {
                            try {
                                window.localStorage.removeItem('tutorial_track_map_seen_v1');
                            } catch {}
                            setView(ViewState.DASHBOARD);
                            setShowDashboardTrackTutorial(true);
                            showToast('Dashboard tutorial shown');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors border border-blue-500/50 text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 flex items-center justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <Play size={12} />
                            <span>Show Dashboard Tutorial</span>
                        </div>
                    </button>
                 </div>
             </div>
             
             {/* Navigation Shortcuts */}
             <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Pages</h3>
                <div className="grid grid-cols-2 gap-1">
                    {designPages.map(page => (
                        <button
                            key={page.id}
                            onClick={() => setView(page.id)}
                            className={`text-[10px] px-2 py-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-left truncate ${view === page.id ? 'text-blue-300' : ''}`}
                        >
                            {page.label}
                        </button>
                    ))}
                </div>
             </div>

         </div>
    </div>
  );
  };

  return (
    <>
      <Layout 
        showHeader={!isFullScreen} 
        fullScreen={isFullScreen}
        onHelp={handleHelp}
        onSettings={handleSettings}
        onPremium={() => setView(ViewState.SETTINGS)}
      >
        {renderContent()}

        <LocationPermissionDialog 
          isOpen={showLocationDialog}
          onClose={handleLocationClose} 
          onGrant={handleLocationGrant}
        />
        <BackgroundLocationDialog 
          isOpen={showBackgroundDialog}
          onClose={handleBackgroundClose} 
          onGrant={handleBackgroundGrantClick}
        />
        <SystemLocationSettingsView 
          isOpen={showSystemSettings}
          onBack={handleSystemSettingsBack}
          currentPermissionState={hasBackgroundLocationPermission ? 'always' : (hasLocationPermission ? 'while_using' : 'deny')}
          onSelectionChange={(state) => {
            if (state === 'always') {
              setHasLocationPermission(true);
              setHasBackgroundLocationPermission(true);
            } else if (state === 'while_using') {
              setHasLocationPermission(true);
              setHasBackgroundLocationPermission(false);
            } else {
              setHasLocationPermission(false);
              setHasBackgroundLocationPermission(false);
            }
          }}
        />
        <SystemNotificationDialog 
          isOpen={showSystemNotifDialog}
          onAllow={handleSystemNotifAllow}
          onDeny={handleSystemNotifDeny}
        />
        <CustomNotificationDialog 
          isOpen={showCustomNotifDialog}
          onClose={handleCustomNotifClose}
          onEnable={handleCustomNotifEnable}
        />
        
        <SOSNoContactDialog 
          isOpen={showSOSNoContactDialog}
          onClose={() => setShowSOSNoContactDialog(false)}
          onConnect={handleConnectSOS}
        />

        {showInvitedAlreadyConnectedDialog && (
          <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center px-6">
            <div className="w-full max-w-[320px] bg-white rounded-3xl border border-slate-100 shadow-2xl p-5">
              <div className="text-[16px] font-extrabold text-slate-900">Already connected</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-2 leading-relaxed">
                You and this friend are already connected. Go to the map to view their location.
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowInvitedAlreadyConnectedDialog(false)}
                  className="h-[46px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold text-[13px] active:scale-[0.98] transition-transform"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowInvitedAlreadyConnectedDialog(false);
                    setView(ViewState.TRACKER);
                  }}
                  className="h-[46px] rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[13px] shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-transform"
                >
                  Go to Map
                </button>
              </div>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 fade-in duration-300">
            <div className="bg-slate-800 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3">
              <AlertTriangle size={18} className="text-yellow-400" />
              <span className="text-sm font-bold">{toastMessage}</span>
            </div>
          </div>
        )}
      </Layout>

      <DevPanel />
    </>
  );
};

export default App;

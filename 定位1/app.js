const onboardingOverlay = document.getElementById("onboardingOverlay");
const onboardingDismissBtn = document.getElementById("onboardingDismissBtn");
const coachBubbleBtn = document.getElementById("coachBubbleBtn");
const preFlow = document.getElementById("preFlow");
const preFlowViews = Array.from(document.querySelectorAll("[data-preflow-view]"));
const preFlowLanguageContinueBtn = document.getElementById("preFlowLanguageContinueBtn");
const preFlowLanguageBackBtn = document.getElementById("preFlowLanguageBackBtn");
const preFlowPermissionContinueBtn = document.getElementById("preFlowPermissionContinueBtn");
const preFlowDeviceContinueBtn = document.getElementById("preFlowDeviceContinueBtn");
const preFlowDeviceNameInput = document.getElementById("preFlowDeviceNameInput");
const preFlowLanguageOptions = Array.from(document.querySelectorAll("[data-preflow-language]"));
const preFlowPermissionButtons = Array.from(document.querySelectorAll("[data-preflow-permission]"));
const preFlowLoadingFill = document.getElementById("preFlowLoadingFill");
const preFlowLoadingPercent = document.getElementById("preFlowLoadingPercent");
const homeHelpBtn = document.getElementById("homeHelpBtn");
const layersBtn = document.getElementById("layersBtn");
const homeFabBtn = document.getElementById("homeFabBtn");
const sosBtn = document.getElementById("sosBtn");
const homePremiumBtn = document.getElementById("homePremiumBtn");
const homeLocationTabBtn = document.getElementById("homeLocationTabBtn");
const homeZoneTabBtn = document.getElementById("homeZoneTabBtn");
const homeTrackersTabBtn = document.getElementById("homeTrackersTabBtn");
const homeSettingsTabBtn = document.getElementById("homeSettingsTabBtn");
const permissionCard = document.getElementById("permissionCard");
const permissionCloseBtn = permissionCard?.querySelector(".permission-close");
const permissionContinueBtn = permissionCard?.querySelector(".permission-cta");
const friendHomeUi = document.getElementById("friendHomeUi");
const friendMapMarker = document.getElementById("friendMapMarker");
const friendLocationCard = document.getElementById("friendLocationCard");
const friendMiniDock = document.getElementById("friendMiniDock");
const friendMiniAddBtn = document.getElementById("friendMiniAddBtn");
const friendMiniPrimaryChip = document.getElementById("friendMiniPrimaryChip");
const friendExpandedDock = document.getElementById("friendExpandedDock");
const friendExpandedRow = document.getElementById("friendExpandedRow");
const friendDetailFlow = document.getElementById("friendDetailFlow");
const friendDetailBackBtn = document.getElementById("friendDetailBackBtn");
const friendDetailActionBtn = document.getElementById("friendDetailActionBtn");
const friendDetailName = document.getElementById("friendDetailName");
const friendDetailHistoryBtn = document.getElementById("friendDetailHistoryBtn");
const friendDetailRouteBtn = document.getElementById("friendDetailRouteBtn");
const historyFlow = document.getElementById("historyFlow");
const historyTitle = document.getElementById("historyTitle");
const historyBackBtn = document.getElementById("historyBackBtn");
const historyBackMapBtn = document.getElementById("historyBackMapBtn");
const routeFlow = document.getElementById("routeFlow");
const routeBackBtn = document.getElementById("routeBackBtn");
const routeRefreshBtn = document.getElementById("routeRefreshBtn");
const routePlayBtn = document.querySelector(".route-play");
const routeSliderTrack = document.querySelector(".route-slider-track");
const routeSliderThumb = document.querySelector(".route-slider-thumb");
const routeMarkerOne = document.querySelector(".route-marker-start");
const routeMarkerTwo = document.querySelector(".route-marker-mid");
const routeDayLabel = document.querySelector(".route-day-row span");
const friendLocationSince = document.querySelector(".friend-location-head > span");
const friendLocationBattery = document.querySelector(".friend-location-battery em");
const friendLocationAddress = document.querySelector(".friend-location-card p");
const friendDetailSheet = document.querySelector(".friend-detail-sheet");
const friendDetailTop = document.querySelector(".friend-detail-top");
const friendDetailUpdated = document.querySelector(".friend-detail-top p");
const friendDetailBattery = document.querySelector(".friend-detail-metrics span");
const friendDetailDistance = document.querySelector(".friend-detail-metrics em");
const friendDetailSince = document.querySelector(".friend-detail-address > span");
const friendDetailAddress = document.querySelector(".friend-detail-address p");
const friendDetailAddressBox = document.querySelector(".friend-detail-address");
const historySince = document.querySelector(".history-entry p:first-child");
const historyAddress = document.querySelector(".history-entry p:last-child");
const historyDateArrows = Array.from(document.querySelectorAll(".history-date-arrow"));
const routeDayArrows = Array.from(document.querySelectorAll(".route-day-arrow"));

const homeScreen = document.querySelector(".phone-screen");
const homeSheetLayer = document.getElementById("homeSheetLayer");
const homeSheetBackdrop = document.getElementById("homeSheetBackdrop");
const mapLayersSheet = document.getElementById("mapLayersSheet");
const connectSheet = document.getElementById("connectSheet");
const mapLayersCloseBtn = document.getElementById("mapLayersCloseBtn");
const connectCloseBtn = document.getElementById("connectCloseBtn");
const mapLayerOptions = Array.from(document.querySelectorAll("[data-map-style]"));
const copyTrackerCodeBtn = document.getElementById("copyTrackerCodeBtn");
const shareTrackerCodeBtn = document.getElementById("shareTrackerCodeBtn");
const connectStatusText = document.getElementById("connectStatusText");
const trackerCodeText = document.getElementById("trackerCodeText");
const invitationCodeBtn = document.getElementById("invitationCodeBtn");
const connectShareLinkBtn = document.getElementById("connectShareLinkBtn");
const connectDefaultState = document.getElementById("connectDefaultState");
const connectHowBtn = document.getElementById("connectHowBtn");
const connectHelpFlow = document.getElementById("connectHelpFlow");
const connectHelpBackBtn = document.getElementById("connectHelpBackBtn");
const trackOthersCardBtn = document.getElementById("trackOthersCardBtn");
const shareLocationCardBtn = document.getElementById("shareLocationCardBtn");
const connectHelpDetailFlow = document.getElementById("connectHelpDetailFlow");
const connectHelpDetailBackBtn = document.getElementById("connectHelpDetailBackBtn");
const connectHelpDetailTitle = document.getElementById("connectHelpDetailTitle");
const connectHelpStepLabel = document.getElementById("connectHelpStepLabel");
const connectHelpStepCopy = document.getElementById("connectHelpStepCopy");
const connectHelpDemoStage = document.getElementById("connectHelpDemoStage");
const connectHelpProgress = document.getElementById("connectHelpProgress");
const connectHelpNextBtn = document.getElementById("connectHelpNextBtn");
const connectHelpDetailBody = document.getElementById("connectHelpDetailBody");
const invitationFlow = document.getElementById("invitationFlow");
const invitationBackBtn = document.getElementById("invitationBackBtn");
const invitationInput = document.getElementById("invitationInput");
const invitationConfirmBtn = document.getElementById("invitationConfirmBtn");
const sosFlow = document.getElementById("sosFlow");
const sosViews = Array.from(document.querySelectorAll("[data-sos-view]"));
const sosCountdownValue = document.getElementById("sosCountdownValue");
const sosCancelBtn = document.getElementById("sosCancelBtn");
const sosNoneCloseBtn = document.getElementById("sosNoneCloseBtn");
const sosAddTrackerBtn = document.getElementById("sosAddTrackerBtn");
const sosCodeInput = document.getElementById("sosCodeInput");
const sosCodeCancelBtn = document.getElementById("sosCodeCancelBtn");
const sosCodeConfirmBtn = document.getElementById("sosCodeConfirmBtn");
const sosSuccessOkBtn = document.getElementById("sosSuccessOkBtn");
const settingsFlow = document.getElementById("settingsFlow");
const settingsPermissionCard = document.getElementById("settingsPermissionCard");
const settingsLocationTabBtn = document.getElementById("settingsLocationTabBtn");
const settingsZoneTabBtn = document.getElementById("settingsZoneTabBtn");
const settingsTrackersTabBtn = document.getElementById("settingsTrackersTabBtn");
const settingsPremiumBtn = document.getElementById("settingsPremiumBtn");
const settingsEditProfileBtn = document.getElementById("settingsEditProfileBtn");
const settingsPhoneLocationBtn = document.getElementById("settingsPhoneLocationBtn");
const settingsHowToUseBtn = document.getElementById("settingsHowToUseBtn");
const settingsLanguageBtn = document.getElementById("settingsLanguageBtn");
const settingsRateBtn = document.getElementById("settingsRateBtn");
const rateOverlay = document.getElementById("rateOverlay");
const rateOverlayBackdrop = document.getElementById("rateOverlayBackdrop");
const ratePopupHero = document.getElementById("ratePopupHero");
const rateStoreBtn = document.getElementById("rateStoreBtn");
const rateStarButtons = Array.from(document.querySelectorAll("[data-rate-value]"));
const permissionsFlow = document.getElementById("permissionsFlow");
const permissionsMainScreen = document.getElementById("permissionsMainScreen");
const permissionSettingsScreen = document.getElementById("permissionSettingsScreen");
const permissionsBackBtn = document.getElementById("permissionsBackBtn");
const permissionSettingsBackBtn = document.getElementById("permissionSettingsBackBtn");
const permissionsGoSettingsBtn = document.getElementById("permissionsGoSettingsBtn");
const permissionNotificationBtn = document.getElementById("permissionNotificationBtn");
const permissionLocationBtn = document.getElementById("permissionLocationBtn");
const permissionBackgroundBtn = document.getElementById("permissionBackgroundBtn");
const permissionBatteryBtn = document.getElementById("permissionBatteryBtn");
const permissionsModalLayer = document.getElementById("permissionsModalLayer");
const permissionsModalBackdrop = document.getElementById("permissionsModalBackdrop");
const permissionLocationModal = document.getElementById("permissionLocationModal");
const permissionLocationCloseBtn = document.getElementById("permissionLocationCloseBtn");
const permissionLocationGrantBtn = document.getElementById("permissionLocationGrantBtn");
const permissionBackgroundModal = document.getElementById("permissionBackgroundModal");
const permissionBackgroundCloseBtn = document.getElementById("permissionBackgroundCloseBtn");
const permissionBackgroundGrantBtn = document.getElementById("permissionBackgroundGrantBtn");
const permissionSystemDialog = document.getElementById("permissionSystemDialog");
const permissionSystemDialogTitle = document.getElementById("permissionSystemDialogTitle");
const permissionSystemDialogBody = document.getElementById("permissionSystemDialogBody");
const permissionSystemCancelBtn = document.getElementById("permissionSystemCancelBtn");
const permissionSystemAllowBtn = document.getElementById("permissionSystemAllowBtn");
const permissionSettingsIcon = document.getElementById("permissionSettingsIcon");
const permissionSettingsTitle = document.getElementById("permissionSettingsTitle");
const permissionSettingsDescription = document.getElementById("permissionSettingsDescription");
const permissionSettingsPrimaryBtn = document.getElementById("permissionSettingsPrimaryBtn");
const permissionSettingsSecondaryBtn = document.getElementById("permissionSettingsSecondaryBtn");
const zoneFlow = document.getElementById("zoneFlow");
const zoneViews = Array.from(document.querySelectorAll("[data-zone-view]"));
const zonePremiumBtn = document.getElementById("zonePremiumBtn");
const zoneList = document.getElementById("zoneList");
const zoneAddBtn = document.getElementById("zoneAddBtn");
const zoneLocationTabBtn = document.getElementById("zoneLocationTabBtn");
const zoneTrackersTabBtn = document.getElementById("zoneTrackersTabBtn");
const zoneSettingsTabBtn = document.getElementById("zoneSettingsTabBtn");
const zoneMapBackBtn = document.getElementById("zoneMapBackBtn");
const zoneMapSaveBtn = document.getElementById("zoneMapSaveBtn");
const zoneDetailView = document.getElementById("zoneDetailView");
const zoneDetailBackBtn = document.getElementById("zoneDetailBackBtn");
const zoneDetailSaveBtn = document.getElementById("zoneDetailSaveBtn");
const zoneDetailEditBtn = document.getElementById("zoneDetailEditBtn");
const zoneDetailName = document.getElementById("zoneDetailName");
const zoneDetailAddress = document.getElementById("zoneDetailAddress");
const zoneDetailTracking = document.getElementById("zoneDetailTracking");
const zoneDetailFriendCard = document.getElementById("zoneDetailFriendCard");
const zoneDetailFriendChip = document.getElementById("zoneDetailFriendChip");
const zoneDetailFriendName = document.getElementById("zoneDetailFriendName");
const zoneDetailFriendMeta = document.getElementById("zoneDetailFriendMeta");
const zoneEditorBackBtn = document.getElementById("zoneEditorBackBtn");
const zoneEditorSaveBtn = document.getElementById("zoneEditorSaveBtn");
const zoneEditorTitle = document.getElementById("zoneEditorTitle");
const zoneSelectLocationBtn = document.getElementById("zoneSelectLocationBtn");
const zoneNameRowBtn = document.getElementById("zoneNameRowBtn");
const zoneAddressRowBtn = document.getElementById("zoneAddressRowBtn");
const zoneTrackingBtn = document.getElementById("zoneTrackingBtn");
const zoneDeleteBtn = document.getElementById("zoneDeleteBtn");
const zoneNameValue = document.getElementById("zoneNameValue");
const zoneMapAddressText = document.getElementById("zoneMapAddressText");
const zoneEditorAddressText = document.getElementById("zoneEditorAddressText");
const zoneTrackingValue = document.getElementById("zoneTrackingValue");
const zoneEditorFriendChip = document.getElementById("zoneEditorFriendChip");
const zoneEditorFriendName = document.getElementById("zoneEditorFriendName");
const zoneEditorFriendMeta = document.getElementById("zoneEditorFriendMeta");
const zoneRadiusRangeMap = document.getElementById("zoneRadiusRangeMap");
const zoneRadiusRangeEditor = document.getElementById("zoneRadiusRangeEditor");
const zoneRadiusFillMap = document.getElementById("zoneRadiusFillMap");
const zoneRadiusFillEditor = document.getElementById("zoneRadiusFillEditor");
const zoneRadiusThumbMap = document.getElementById("zoneRadiusThumbMap");
const zoneRadiusThumbEditor = document.getElementById("zoneRadiusThumbEditor");
const zoneRadiusTextMap = document.getElementById("zoneRadiusTextMap");
const zoneRadiusTextEditor = document.getElementById("zoneRadiusTextEditor");
const zoneNameOverlay = document.getElementById("zoneNameOverlay");
const zoneNameInput = document.getElementById("zoneNameInput");
const zoneNameDialogTitle = document.getElementById("zoneNameDialogTitle");
const zoneNameCancelBtn = document.getElementById("zoneNameCancelBtn");
const zoneNameConfirmBtn = document.getElementById("zoneNameConfirmBtn");
const zoneTrackerOverlay = document.getElementById("zoneTrackerOverlay");
const zoneTrackerList = document.getElementById("zoneTrackerList");
const zoneTrackerCancelBtn = document.getElementById("zoneTrackerCancelBtn");
const zoneTrackerConfirmBtn = document.getElementById("zoneTrackerConfirmBtn");
const zoneDeleteOverlay = document.getElementById("zoneDeleteOverlay");
const zoneDeleteCancelBtn = document.getElementById("zoneDeleteCancelBtn");
const zoneDeleteConfirmBtn = document.getElementById("zoneDeleteConfirmBtn");
const zoneMapSelectView = document.getElementById("zoneMapSelectView");
const zoneEditorView = document.getElementById("zoneEditorView");
const zoneMapRangeCircle = document.getElementById("zoneMapRangeCircle");
const zoneEditorRangeCircle = document.getElementById("zoneEditorRangeCircle");
const zoneMapPin = document.getElementById("zoneMapPin");
const zoneEditorPin = document.getElementById("zoneEditorPin");
const editProfileFlow = document.getElementById("editProfileFlow");
const editProfileBackBtn = document.getElementById("editProfileBackBtn");
const editProfileSaveBtn = document.getElementById("editProfileSaveBtn");
const editProfileNameField = document.getElementById("editProfileNameField");
const editProfileYearField = document.getElementById("editProfileYearField");
const editProfileGenderField = document.getElementById("editProfileGenderField");
const editProfileMobileField = document.getElementById("editProfileMobileField");
const editProfileNameValue = document.getElementById("editProfileNameValue");
const editProfileYearValue = document.getElementById("editProfileYearValue");
const editProfileGenderValue = document.getElementById("editProfileGenderValue");
const editProfileMobileValue = document.getElementById("editProfileMobileValue");
const editProfileOverlay = document.getElementById("editProfileOverlay");
const editYearSheet = document.getElementById("editYearSheet");
const editGenderSheet = document.getElementById("editGenderSheet");
const editYearConfirmBtn = document.getElementById("editYearConfirmBtn");
const editGenderConfirmBtn = document.getElementById("editGenderConfirmBtn");
const editYearOptions = Array.from(document.querySelectorAll("[data-year-option]"));
const editGenderOptions = Array.from(document.querySelectorAll("[data-gender-option]"));
const androidKeyboard = document.getElementById("androidKeyboard");
const androidKeyboardTitle = document.getElementById("androidKeyboardTitle");
const androidKeyboardKeys = document.getElementById("androidKeyboardKeys");
const androidKeyboardDoneBtn = document.getElementById("androidKeyboardDoneBtn");
const manageTrackerFlow = document.getElementById("manageTrackerFlow");
const manageTrackerBackBtn = document.getElementById("manageTrackerBackBtn");
const manageTrackerBlacklistBtn = document.getElementById("manageTrackerBlacklistBtn");
const blacklistScreen = document.getElementById("blacklistScreen");
const blacklistBackBtn = document.getElementById("blacklistBackBtn");
const blacklistList = document.getElementById("blacklistList");
const blacklistLocationTabBtn = document.getElementById("blacklistLocationTabBtn");
const blacklistZoneTabBtn = document.getElementById("blacklistZoneTabBtn");
const blacklistTrackersTabBtn = document.getElementById("blacklistTrackersTabBtn");
const blacklistSettingsTabBtn = document.getElementById("blacklistSettingsTabBtn");
const manageTrackersLocationTabBtn = document.getElementById("manageTrackersLocationTabBtn");
const manageTrackersZoneTabBtn = document.getElementById("manageTrackersZoneTabBtn");
const manageTrackersSettingsTabBtn = document.getElementById("manageTrackersSettingsTabBtn");
const manageTrackerList = document.getElementById("manageTrackerList");
const manageTrackerOverlay = document.getElementById("manageTrackerOverlay");
const manageTrackerCancelBtn = document.getElementById("manageTrackerCancelBtn");
const manageTrackerDeleteBtn = document.getElementById("manageTrackerDeleteBtn");
const manageTrackerBlockToggle = document.getElementById("manageTrackerBlockToggle");
const manageTrackerEditOverlay = document.getElementById("manageTrackerEditOverlay");
const manageTrackerEditName = document.getElementById("manageTrackerEditName");
const manageTrackerEditAvatar = document.getElementById("manageTrackerEditAvatar");
const manageTrackerShareToggle = document.getElementById("manageTrackerShareToggle");
const manageTrackerEditCancelBtn = document.getElementById("manageTrackerEditCancelBtn");
const manageTrackerEditDeleteBtn = document.getElementById("manageTrackerEditDeleteBtn");
const appToast = document.getElementById("appToast");
const appToastMessage = document.getElementById("appToastMessage");

const locationCardBtn = document.getElementById("locationCardBtn");

const phoneFlow = document.getElementById("phoneFlow");
const phoneViews = Array.from(document.querySelectorAll("[data-phone-view]"));
const phoneNumberInput = document.getElementById("phoneNumberInput");
const phoneNumberInvalidInput = document.getElementById("phoneNumberInvalidInput");
const countryCodeBtn = document.getElementById("countryCodeBtn");
const countryCodeInvalidBtn = document.getElementById("countryCodeInvalidBtn");
const phoneContactBtn = document.getElementById("phoneContactBtn");
const phoneInvalidContactBtn = document.getElementById("phoneInvalidContactBtn");
const phoneSearchBtn = document.getElementById("phoneSearchBtn");
const phoneInvalidSearchBtn = document.getElementById("phoneInvalidSearchBtn");
const phoneToastBtn = document.getElementById("phoneToastBtn");
const weeklyPlanBtn = document.getElementById("weeklyPlanBtn");
const monthlyPlanBtn = document.getElementById("monthlyPlanBtn");
const weeklyPlanRadio = weeklyPlanBtn?.querySelector(".plan-radio");
const monthlyPlanRadio = monthlyPlanBtn?.querySelector(".plan-radio");
const phoneContinueBtn = document.getElementById("phoneContinueBtn");
const phoneHowBtn = document.getElementById("phoneHowBtn");
const premiumFlow = document.getElementById("premiumFlow");
const premiumCloseBtn = document.getElementById("premiumCloseBtn");
const premiumWeeklyPlanBtn = document.getElementById("premiumWeeklyPlanBtn");
const premiumMonthlyPlanBtn = document.getElementById("premiumMonthlyPlanBtn");
const premiumWeeklyPlanRadio = premiumWeeklyPlanBtn?.querySelector(".premium-plan-radio");
const premiumMonthlyPlanRadio = premiumMonthlyPlanBtn?.querySelector(".premium-plan-radio");
const premiumContinueBtn = document.getElementById("premiumContinueBtn");
const premiumPrivacyBtn = document.getElementById("premiumPrivacyBtn");
const premiumRefundBtn = document.getElementById("premiumRefundBtn");

const guideFlow = document.getElementById("guideFlow");
const guideViews = Array.from(document.querySelectorAll("[data-guide-view]"));
const guideNextBtn = document.getElementById("guideNextBtn");
const guideNextPageTwoBtn = document.getElementById("guideNextPageTwoBtn");
const guideDoneBtn = document.getElementById("guideDoneBtn");

const allBackButtons = [
  document.getElementById("phoneInputBackBtn"),
  document.getElementById("phoneInvalidBackBtn"),
  document.getElementById("phoneSearchingBackBtn"),
  document.getElementById("phoneVerifiedBackBtn"),
  document.getElementById("phonePaywallBackBtn"),
  document.getElementById("phoneResultBackBtn"),
];

let phoneViewHistory = [];
let phoneTimer = null;
let guideReturnContext = "home";
let activeHomeSheet = null;
let connectStatusTimer = null;
let connectHelpReturnContext = "connect";
let connectHelpDetailFlowName = null;
let connectHelpDetailStepIndex = 0;
let appToastTimer = null;
let sosViewHistory = [];
let sosCountdownTimer = null;
let selectedFriendId = null;
let isFriendCardVisible = false;
let isFriendDockExpanded = false;
let routeAnimationFrame = null;
let routeIsPlaying = false;
let routeProgress = 0;
let routeDayOffset = 0;
let selectedPhonePlan = "weekly";
let selectedPremiumPlan = "weekly";
let phoneFlowSource = "home";
let premiumFlowSource = "home";
let activeEditProfileOverlay = null;
let activeKeyboardField = null;
let pendingYearValue = "2024";
let pendingGenderValue = "Female";
let pendingDeleteFriendId = null;
let pendingEditFriendId = null;
let connectedFriends = [];
let blockedFriends = [];
let zoneFlowSource = "home";
let zoneMode = "create";
let selectedZoneKey = null;
let pendingZoneTrackerId = null;
let activeZoneOverlay = null;
let tempZoneDraft = null;
let activeZoneDragPointerId = null;
let preFlowTimer = null;
let preFlowProgress = 0;
let selectedPreFlowLanguage = "English";
let grantedPreFlowPermissions = new Set();
let preFlowContext = "startup";
let selectedRateValue = 0;
let permissionsReturnContext = "home";
let activePermissionModal = null;
let activeSystemPermissionKey = null;
let activeSettingsPermissionKey = null;
let homePermissionCardDismissed = false;

const editProfileState = {
  name: "SM-A2515",
  year: "2024",
  gender: "Female",
  mobile: "184562332548",
};

const zoneTemplates = [
  {
    key: "home",
    type: "home",
    placeholder: "Add your home",
    defaultName: "Home",
    dialogTitle: "Add your home",
    iconClass: "zone-template-icon-home",
  },
  {
    key: "company",
    type: "company",
    placeholder: "Add your company",
    defaultName: "Company",
    dialogTitle: "Add your company",
    iconClass: "zone-template-icon-company",
  },
  {
    key: "school",
    type: "school",
    placeholder: "Add your school",
    defaultName: "School",
    dialogTitle: "Add your school",
    iconClass: "zone-template-icon-school",
  },
  {
    key: "custom",
    type: "custom",
    placeholder: "Custom1",
    defaultName: "Custom1",
    dialogTitle: "Add your custom zone",
    iconClass: "zone-template-icon-custom",
  },
];

let zones = [];

const permissionState = {
  notification: false,
  location: false,
  background: false,
  battery: false,
};

const zoneLocationPresets = [
  {
    x: 180,
    y: 285,
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
  },
  {
    x: 230,
    y: 252,
    address: "17 Ataturk Blvd, Cankaya, Ankara, Turkiye, 06420",
  },
  {
    x: 133,
    y: 360,
    address: "42 Nile St, Khartoum, Sudan, 11111",
  },
  {
    x: 248,
    y: 372,
    address: "8 Sultan Qaboos St, Muscat, Oman, 112",
  },
];

const keyboardLayouts = {
  name: [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M", "backspace"],
    ["space"],
  ],
  mobile: [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["0", "backspace"],
  ],
};

const CONNECTED_FRIENDS_STORAGE_KEY = "location1-connected-friends";
const BLOCKED_FRIENDS_STORAGE_KEY = "location1-blocked-friends";
const ZONE_STORAGE_KEY = "location1-zones";
const PREFLOW_COMPLETED_STORAGE_KEY = "location1-preflow-completed";

historyDateArrows.forEach((arrow, index) => {
  arrow.textContent = index === 0 ? "‹" : "›";
});

routeDayArrows.forEach((arrow, index) => {
  arrow.textContent = index === 0 ? "‹" : "›";
});

if (routePlayBtn) {
  routePlayBtn.textContent = "Play";
}

if (friendDetailSheet && !friendDetailSheet.querySelector(".friend-detail-handle")) {
  const handle = document.createElement("div");
  handle.className = "friend-detail-handle";
  friendDetailSheet.prepend(handle);
}

if (friendDetailAddressBox && !friendDetailAddressBox.querySelector(".friend-detail-navigate")) {
  const navigateBtn = document.createElement("button");
  navigateBtn.className = "friend-detail-navigate";
  navigateBtn.type = "button";
  navigateBtn.setAttribute("aria-label", "Navigate");
  friendDetailAddressBox.appendChild(navigateBtn);
}

function updateInvitationConfirmState() {
  if (!invitationInput || !invitationConfirmBtn) {
    return;
  }

  const hasValue = invitationInput.value.trim().length > 0;
  invitationConfirmBtn.disabled = !hasValue;
  invitationConfirmBtn.classList.toggle("is-enabled", hasValue);
}

function updateSosCodeConfirmState() {
  if (!sosCodeConfirmBtn || !sosCodeInput) {
    return;
  }

  const hasValue = sosCodeInput.value.trim().length > 0;
  sosCodeConfirmBtn.disabled = !hasValue;
  sosCodeConfirmBtn.classList.toggle("is-enabled", hasValue);
}

function setHomeTabState(activeTab = "location") {
  homeLocationTabBtn?.classList.toggle("is-active", activeTab === "location");
  homeZoneTabBtn?.classList.toggle("is-active", activeTab === "zone");
  homeTrackersTabBtn?.classList.toggle("is-active", activeTab === "trackers");
  homeSettingsTabBtn?.classList.toggle("is-active", activeTab === "settings");
}

function renderEditProfileState() {
  if (editProfileNameValue) {
    editProfileNameValue.value = editProfileState.name || "";
    editProfileNameValue.placeholder = "SM-A716U";
  }

  if (editProfileYearValue) {
    editProfileYearValue.textContent = editProfileState.year || "Year of birth";
    editProfileYearValue.classList.toggle("is-placeholder", !editProfileState.year);
  }

  if (editProfileGenderValue) {
    editProfileGenderValue.textContent = editProfileState.gender || "Gender";
    editProfileGenderValue.classList.toggle("is-placeholder", !editProfileState.gender);
  }

  if (editProfileMobileValue) {
    editProfileMobileValue.value = editProfileState.mobile || "";
    editProfileMobileValue.placeholder = "Your mobile number";
  }
}

function hideEditProfileOverlays() {
  activeEditProfileOverlay = null;
  editProfileOverlay?.setAttribute("hidden", "");
  editYearSheet?.setAttribute("hidden", "");
  editGenderSheet?.setAttribute("hidden", "");
  androidKeyboard?.setAttribute("hidden", "");
  editProfileNameField?.classList.remove("is-active");
  editProfileMobileField?.classList.remove("is-active");
  editProfileNameValue?.blur();
  editProfileMobileValue?.blur();
  activeKeyboardField = null;
}

function openEditProfileFlow() {
  closeHomeSheet();
  settingsFlow?.setAttribute("hidden", "");
  editProfileFlow?.removeAttribute("hidden");
  hideEditProfileOverlays();
  renderEditProfileState();
}

function closeEditProfileFlow() {
  hideEditProfileOverlays();
  editProfileFlow?.setAttribute("hidden", "");
  openSettingsFlow();
}

function normalizeTrackerFriend(friend) {
  const presetByCode = validCodeMap[friend.code?.toLowerCase?.() ?? ""];
  const presetById = Object.values(validCodeMap).find((item) => item.id === friend.id);
  const preset = presetByCode ?? presetById ?? {};

  return {
    ...preset,
    ...friend,
    phone: friend.phone ?? preset.phone ?? "12365851365",
  };
}

function renderManageTrackerList() {
  if (!manageTrackerList) {
    return;
  }

  manageTrackerList.innerHTML = "";

  if (!connectedFriends.length) {
    const empty = document.createElement("div");
    empty.className = "manage-tracker-empty";
    manageTrackerList.appendChild(empty);
    return;
  }

  connectedFriends.forEach((friend, index) => {
    const item = document.createElement("article");
    const displayFriend = normalizeTrackerFriend(friend);
    item.className = "manage-tracker-item";
    item.innerHTML = `
      <span class="manage-tracker-chip tracker-avatar-${index % 4}">${displayFriend.shortLabel ?? "SM"}</span>
      <div class="manage-tracker-copy">
        <strong>${displayFriend.name ?? "SM-A452369"}</strong>
      </div>
      <button class="manage-tracker-edit" type="button" aria-label="Tracker settings"></button>
    `;

    const editBtn = item.querySelector(".manage-tracker-edit");
    editBtn?.addEventListener("click", () => {
      pendingEditFriendId = friend.id;
      const normalized = normalizeTrackerFriend(friend);
      manageTrackerEditName.textContent = normalized.name ?? "Tracker";
      manageTrackerEditAvatar.textContent = normalized.shortLabel ?? "SM";
      manageTrackerShareToggle.checked = friend.shareLocation !== false;
      manageTrackerEditOverlay?.removeAttribute("hidden");
    });

    manageTrackerList.appendChild(item);
  });
}

function closeManageTrackerEdit() {
  manageTrackerEditOverlay?.setAttribute("hidden", "");
  pendingEditFriendId = null;
}

function renderBlacklistList() {
  if (!blacklistList) return;
  blacklistList.innerHTML = "";
  if (!blockedFriends.length) {
    blacklistList.innerHTML = '<div class="blacklist-empty"><strong>No blocked friends</strong><span>Friends you block will appear here.</span></div>';
    return;
  }
  blockedFriends.forEach((friend, index) => {
    const item = document.createElement("article");
    const normalized = normalizeTrackerFriend(friend);
    item.className = "blacklist-item";
    item.innerHTML = `<span class="manage-tracker-chip tracker-avatar-${index % 4}">${normalized.shortLabel ?? "SM"}</span><div class="blacklist-copy"><strong>${normalized.name}</strong><span>Blocked</span></div><button class="blacklist-unblock" type="button">Unblock</button>`;
    item.querySelector(".blacklist-unblock")?.addEventListener("click", () => {
      blockedFriends = blockedFriends.filter((entry) => entry.id !== friend.id);
      writeBlockedFriends();
      renderBlacklistList();
      showAppToast("Friend unblocked. They can be added again.");
    });
    blacklistList.appendChild(item);
  });
}

function openBlacklistFlow() {
  manageTrackerFlow?.querySelector(".manage-tracker-screen")?.setAttribute("hidden", "");
  blacklistScreen?.removeAttribute("hidden");
  renderBlacklistList();
}

function closeBlacklistFlow() {
  blacklistScreen?.setAttribute("hidden", "");
  manageTrackerFlow?.querySelector(".manage-tracker-screen")?.removeAttribute("hidden");
  renderManageTrackerList();
}

function openManageTrackerFlow() {
  closeHomeSheet();
  onboardingOverlay?.setAttribute("hidden", "");
  preFlow?.setAttribute("hidden", "");
  premiumFlow?.setAttribute("hidden", "");
  permissionsFlow?.setAttribute("hidden", "");
  rateOverlay?.setAttribute("hidden", "");
  settingsFlow?.setAttribute("hidden", "");
  zoneFlow?.setAttribute("hidden", "");
  editProfileFlow?.setAttribute("hidden", "");
  phoneFlow?.setAttribute("hidden", "");
  connectHelpFlow?.setAttribute("hidden", "");
  connectHelpDetailFlow?.setAttribute("hidden", "");
  guideFlow?.setAttribute("hidden", "");
  friendDetailFlow?.setAttribute("hidden", "");
  renderManageTrackerList();
  closeBlacklistFlow();
  closeManageTrackerEdit();
  manageTrackerOverlay?.setAttribute("hidden", "");
  manageTrackerFlow?.removeAttribute("hidden");
  setHomeTabState("trackers");
}

function closeManageTrackerFlow() {
  leaveManageTrackerFlow();
  openSettingsFlow();
}

function leaveManageTrackerFlow() {
  manageTrackerOverlay?.setAttribute("hidden", "");
  closeManageTrackerEdit();
  closeBlacklistFlow();
  pendingDeleteFriendId = null;
  manageTrackerFlow?.setAttribute("hidden", "");
}

function closeManageTrackerDialog() {
  manageTrackerOverlay?.setAttribute("hidden", "");
  pendingDeleteFriendId = null;
  if (manageTrackerBlockToggle) manageTrackerBlockToggle.checked = false;
}

function confirmManageTrackerDelete() {
  if (!pendingDeleteFriendId) {
    closeManageTrackerDialog();
    return;
  }

  const friendToDelete = connectedFriends.find((friend) => friend.id === pendingDeleteFriendId);
  const shouldBlock = Boolean(manageTrackerBlockToggle?.checked);

  connectedFriends = connectedFriends.filter((friend) => friend.id !== pendingDeleteFriendId);

  if (shouldBlock && friendToDelete) {
    blockedFriends = [
      ...blockedFriends.filter((friend) => friend.id !== friendToDelete.id),
      { ...friendToDelete, shareLocation: false },
    ];
    writeBlockedFriends();
  }
  zones = zones.map((zone) =>
    zone.trackerId === pendingDeleteFriendId
      ? {
          ...zone,
          trackerId: null,
        }
      : zone,
  );

  if (selectedFriendId === pendingDeleteFriendId) {
    selectedFriendId = connectedFriends[0]?.id ?? null;
    isFriendCardVisible = false;
  }

  pendingDeleteFriendId = null;
  writeConnectedFriends();
  writeZones();
  renderConnectedHome();
  renderManageTrackerList();
  closeManageTrackerDialog();
}

function readZones() {
  try {
    const raw = window.localStorage.getItem(ZONE_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeZones() {
  try {
    window.localStorage.setItem(ZONE_STORAGE_KEY, JSON.stringify(zones));
  } catch {
    // Ignore preview storage failures.
  }
}

function getZoneTemplate(zoneKey) {
  return zoneTemplates.find((template) => template.key === zoneKey) ?? zoneTemplates[zoneTemplates.length - 1];
}

function getZoneByKey(zoneKey) {
  return zones.find((zone) => zone.key === zoneKey) ?? null;
}

function createZoneDraft(templateKey = "custom", keyOverride = null) {
  const template = getZoneTemplate(templateKey);
  return {
    key: keyOverride ?? template.key,
    templateKey: template.key,
    type: template.type,
    name: template.defaultName,
    placeholder: template.placeholder,
    dialogTitle: template.dialogTitle,
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
    radius: 500,
    mapPosition: { x: 180, y: 285 },
    trackerId: null,
    saved: false,
  };
}

function normalizeZone(zoneLike) {
  const knownTemplateKey = zoneTemplates.some((item) => item.key === zoneLike?.key) ? zoneLike.key : "custom";
  const template = getZoneTemplate(zoneLike?.templateKey ?? knownTemplateKey);
  return {
    ...createZoneDraft(template.key, zoneLike?.key ?? template.key),
    ...zoneLike,
    key: zoneLike?.key ?? template.key,
    templateKey: template.key,
    type: template.type,
    placeholder: template.placeholder,
    dialogTitle: template.dialogTitle,
    mapPosition: {
      x: zoneLike?.mapPosition?.x ?? 180,
      y: zoneLike?.mapPosition?.y ?? 285,
    },
  };
}

function clampZonePinPosition(x, y) {
  return {
    x: Math.min(Math.max(x, 74), 286),
    y: Math.min(Math.max(y, 110), 450),
  };
}

function radiusToCircleSize(radius) {
  const min = 100;
  const max = 1000;
  const ratio = (Math.min(Math.max(radius, min), max) - min) / (max - min);
  return 180 + ratio * 180;
}

function getNearestZoneAddress(position) {
  return zoneLocationPresets.reduce((best, preset) => {
    const bestDistance = Math.hypot(best.x - position.x, best.y - position.y);
    const nextDistance = Math.hypot(preset.x - position.x, preset.y - position.y);
    return nextDistance < bestDistance ? preset : best;
  }, zoneLocationPresets[0]);
}

function renderZoneMapGeometry() {
  if (!tempZoneDraft) {
    return;
  }

  const position = clampZonePinPosition(tempZoneDraft.mapPosition?.x ?? 180, tempZoneDraft.mapPosition?.y ?? 285);
  const circleSize = radiusToCircleSize(tempZoneDraft.radius ?? 500);
  tempZoneDraft.mapPosition = position;

  [zoneMapSelectView, zoneEditorView, zoneDetailView].forEach((view) => {
    if (!view) {
      return;
    }

    view.style.setProperty("--zone-pin-x", `${position.x}px`);
    view.style.setProperty("--zone-pin-y", `${position.y}px`);
    view.style.setProperty("--zone-circle-size", `${circleSize}px`);
  });
}

function syncZoneAddressFromPin() {
  if (!tempZoneDraft) {
    return;
  }

  const nearest = getNearestZoneAddress(tempZoneDraft.mapPosition ?? { x: 180, y: 285 });
  tempZoneDraft.address = nearest.address;
  renderZoneEditor();
}

function updateZonePinFromPointer(view, event) {
  if (!tempZoneDraft || !view) {
    return;
  }

  const rect = view.getBoundingClientRect();
  const next = clampZonePinPosition(event.clientX - rect.left, event.clientY - rect.top);
  tempZoneDraft.mapPosition = next;
  renderZoneMapGeometry();
}

function startZoneMapDrag(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !tempZoneDraft) {
    return;
  }

  if (target.closest(".zone-editor-header, .zone-map-select-sheet, .zone-editor-sheet")) {
    return;
  }

  const view = event.currentTarget;
  if (!(view instanceof HTMLElement)) {
    return;
  }

  activeZoneDragPointerId = event.pointerId;
  view.setPointerCapture?.(event.pointerId);
  updateZonePinFromPointer(view, event);
}

function moveZoneMapDrag(event) {
  if (activeZoneDragPointerId !== event.pointerId) {
    return;
  }

  const view = event.currentTarget;
  if (!(view instanceof HTMLElement)) {
    return;
  }

  updateZonePinFromPointer(view, event);
}

function endZoneMapDrag(event) {
  if (activeZoneDragPointerId !== event.pointerId) {
    return;
  }

  activeZoneDragPointerId = null;
  syncZoneAddressFromPin();
}

function setZoneView(nextView) {
  zoneViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.zoneView === nextView);
  });
}

function updateZoneRangeUI(rangeInput, fillEl, thumbEl, textEl, suffix = "m") {
  if (!rangeInput || !fillEl || !thumbEl || !textEl) {
    return;
  }

  const min = Number(rangeInput.min || 100);
  const max = Number(rangeInput.max || 1000);
  const value = Number(rangeInput.value || 500);
  const progress = `${((value - min) / (max - min)) * 100}%`;

  fillEl.style.setProperty("--zone-range-progress", progress);
  thumbEl.style.setProperty("--zone-range-progress", progress);
  textEl.textContent = suffix === "m Zone" ? `${value}m Zone` : `${value}m`;
}

function syncZoneRanges(value) {
  if (zoneRadiusRangeMap) {
    zoneRadiusRangeMap.value = String(value);
  }

  if (zoneRadiusRangeEditor) {
    zoneRadiusRangeEditor.value = String(value);
  }

  updateZoneRangeUI(zoneRadiusRangeMap, zoneRadiusFillMap, zoneRadiusThumbMap, zoneRadiusTextMap, "m Zone");
  updateZoneRangeUI(zoneRadiusRangeEditor, zoneRadiusFillEditor, zoneRadiusThumbEditor, zoneRadiusTextEditor, "m");
  renderZoneMapGeometry();
}

function getZoneTrackerName(trackerId) {
  if (!trackerId) {
    return "Not selected";
  }

  const friend = connectedFriends.find((item) => item.id === trackerId);
  return friend?.name ?? "Not selected";
}

function renderZoneEditor() {
  if (!tempZoneDraft) {
    return;
  }

  const zone = normalizeZone(tempZoneDraft);
  tempZoneDraft = zone;

  if (zoneNameValue) {
    zoneNameValue.textContent = zone.name;
  }

  if (zoneMapAddressText) {
    zoneMapAddressText.textContent = zone.address;
  }

  if (zoneEditorAddressText) {
    zoneEditorAddressText.textContent = zone.address;
  }

  if (zoneTrackingValue) {
    zoneTrackingValue.textContent = getZoneTrackerName(zone.trackerId);
  }

  const editorFriend = connectedFriends.find((item) => item.id === zone.trackerId) ?? null;
  if (zoneEditorFriendChip) {
    zoneEditorFriendChip.textContent = editorFriend?.shortLabel ?? "—";
  }
  if (zoneEditorFriendName) {
    zoneEditorFriendName.textContent = editorFriend?.name ?? "No tracker selected";
  }
  if (zoneEditorFriendMeta) {
    zoneEditorFriendMeta.textContent = editorFriend ? "Location sharing enabled" : "Choose a tracker for this zone";
  }

  if (zoneDeleteBtn) {
    zoneDeleteBtn.hidden = zoneMode !== "edit";
  }

  if (zoneEditorTitle) {
    zoneEditorTitle.textContent = zoneMode === "edit" ? "Edit Zone" : "New Zone";
  }

  if (zoneEditorSaveBtn) {
    zoneEditorSaveBtn.textContent = zoneMode === "edit" ? "Update" : "Save";
  }

  syncZoneRanges(zone.radius);
  renderZoneMapGeometry();
}

function renderZoneList() {
  if (!zoneList) {
    return;
  }

  zoneList.innerHTML = "";

  zoneTemplates.forEach((template) => {
    const savedZone = getZoneByKey(template.key);
    const item = document.createElement("button");
    const label = savedZone?.saved ? savedZone.name : template.placeholder;
    item.type = "button";
    item.className = "zone-template-item";
    item.innerHTML = `
      <span class="zone-template-icon ${template.iconClass}" aria-hidden="true"></span>
      <span class="zone-template-copy${savedZone?.saved ? "" : " is-placeholder"}">${label}</span>
      <span class="${savedZone?.saved ? "zone-template-arrow" : "zone-template-add"}" aria-hidden="true"></span>
    `;
    item.addEventListener("click", () => {
      if (savedZone?.saved) {
        openZoneDetailFlow(savedZone.key);
        return;
      }

      openZoneEditorFlow(template.key, "create");
    });
    zoneList.appendChild(item);
  });

  zones
    .filter((zone) => zone.saved && !zoneTemplates.some((template) => template.key === zone.key))
    .forEach((zone) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "zone-template-item zone-saved-item";
      item.innerHTML = `
        <span class="zone-template-icon zone-template-icon-custom" aria-hidden="true"></span>
        <span class="zone-template-copy">${zone.name}</span>
        <span class="zone-template-arrow" aria-hidden="true"></span>
      `;
      item.addEventListener("click", () => openZoneDetailFlow(zone.key));
      zoneList.appendChild(item);
    });
}

function renderZoneDetail() {
  const zone = selectedZoneKey ? getZoneByKey(selectedZoneKey) : null;
  if (!zone?.saved) {
    return;
  }

  const normalized = normalizeZone(zone);
  tempZoneDraft = normalized;
  zoneDetailName && (zoneDetailName.textContent = normalized.name);
  zoneDetailAddress && (zoneDetailAddress.textContent = normalized.address);
  zoneDetailTracking && (zoneDetailTracking.textContent = normalized.trackerId ? "Tracking enabled" : "Tracking off");

  const friend = connectedFriends.find((item) => item.id === normalized.trackerId) ?? null;
  zoneDetailFriendCard?.classList.toggle("is-empty", !friend);
  if (zoneDetailFriendChip) {
    zoneDetailFriendChip.textContent = friend?.shortLabel ?? "!";
  }
  if (zoneDetailFriendName) {
    zoneDetailFriendName.textContent = friend?.name ?? "Tracker unavailable";
  }
  if (zoneDetailFriendMeta) {
    zoneDetailFriendMeta.textContent = friend ? `Last update · ${friend.lastUpdate ?? "Recently"}` : "A tracking friend is required for this Zone";
  }
  renderZoneMapGeometry();
}

function hideZoneOverlays() {
  activeZoneOverlay = null;
  zoneNameOverlay?.setAttribute("hidden", "");
  zoneTrackerOverlay?.setAttribute("hidden", "");
  zoneDeleteOverlay?.setAttribute("hidden", "");
}

function openZoneOverlay(name) {
  activeZoneOverlay = name;
  zoneNameOverlay?.toggleAttribute("hidden", name !== "name");
  zoneTrackerOverlay?.toggleAttribute("hidden", name !== "tracker");
  zoneDeleteOverlay?.toggleAttribute("hidden", name !== "delete");
}

function renderZoneTrackerSheet() {
  if (!zoneTrackerList) {
    return;
  }

  zoneTrackerList.innerHTML = "";

  if (!connectedFriends.length) {
    zoneTrackerList.innerHTML = `<p class="zone-tracker-empty">No tracker yet. Add a family member first.</p>`;
    return;
  }

  connectedFriends.forEach((friend) => {
    const item = document.createElement("button");
    const isSelected = pendingZoneTrackerId === friend.id;
    item.type = "button";
    item.className = `zone-tracker-item${isSelected ? " is-selected" : ""}`;
    item.innerHTML = `
      <span class="zone-tracker-chip">${friend.shortLabel}</span>
      <span class="zone-tracker-name">${friend.name}</span>
      <span class="zone-tracker-check" aria-hidden="true"></span>
    `;
    item.addEventListener("click", () => {
      pendingZoneTrackerId = friend.id;
      renderZoneTrackerSheet();
    });
    zoneTrackerList.appendChild(item);
  });
}

function openZoneTrackingSheet() {
  pendingZoneTrackerId = tempZoneDraft?.trackerId ?? connectedFriends[0]?.id ?? null;
  renderZoneTrackerSheet();
  openZoneOverlay("tracker");
}

function openZoneNameDialog() {
  if (!tempZoneDraft) {
    return;
  }

  zoneNameDialogTitle && (zoneNameDialogTitle.textContent = tempZoneDraft.dialogTitle);
  if (zoneNameInput) {
    zoneNameInput.value = tempZoneDraft.name;
    window.setTimeout(() => {
      zoneNameInput.focus();
      zoneNameInput.setSelectionRange(zoneNameInput.value.length, zoneNameInput.value.length);
    }, 30);
  }
  openZoneOverlay("name");
}

function saveZoneDraft() {
  if (!tempZoneDraft) {
    return;
  }

  const hasValidTracker = Boolean(tempZoneDraft.trackerId && connectedFriends.some((friend) => friend.id === tempZoneDraft.trackerId));
  if (!hasValidTracker) {
    showAppToast("Please select at least 1 friend to add to Zone");
    openZoneTrackingSheet();
    return;
  }

  const normalized = normalizeZone({
    ...tempZoneDraft,
    saved: true,
  });
  const existingIndex = zones.findIndex((zone) => zone.key === normalized.key);

  if (existingIndex >= 0) {
    zones.splice(existingIndex, 1, normalized);
  } else {
    zones.push(normalized);
  }

  const editing = zoneMode === "edit";
  writeZones();
  renderZoneList();
  selectedZoneKey = normalized.key;
  tempZoneDraft = normalized;
  zoneMode = "edit";
  if (editing) {
    renderZoneDetail();
    setZoneView("detail");
  } else {
    setZoneView("list");
  }
  showAppToast(editing ? "Updated" : "Saved");
}

function openZoneEditorFlow(zoneKey = "custom", mode = "create") {
  const existing = getZoneByKey(zoneKey);
  selectedZoneKey = zoneKey;
  zoneMode = existing?.saved && mode !== "create" ? "edit" : mode;
  const draft = existing?.saved
    ? existing
    : zoneKey === "custom"
      ? createZoneDraft("custom", `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`)
      : createZoneDraft(zoneKey);
  tempZoneDraft = normalizeZone(draft);
  renderZoneEditor();
  setZoneView("editor");
  zoneFlow?.removeAttribute("hidden");
  setHomeTabState("zone");
}

function openZoneDetailFlow(zoneKey) {
  const zone = getZoneByKey(zoneKey);
  if (!zone?.saved) {
    openZoneEditorFlow(zoneKey, "create");
    return;
  }

  selectedZoneKey = zoneKey;
  zoneMode = "edit";
  tempZoneDraft = normalizeZone(zone);
  renderZoneDetail();
  setZoneView("detail");
  zoneFlow?.removeAttribute("hidden");
  setHomeTabState("zone");
}

function openZoneFlow(source = "home") {
  zoneFlowSource = source;
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();
  settingsFlow?.setAttribute("hidden", "");
  editProfileFlow?.setAttribute("hidden", "");
  manageTrackerFlow?.setAttribute("hidden", "");
  phoneFlow?.setAttribute("hidden", "");
  invitationFlow?.setAttribute("hidden", "");
  connectHelpFlow?.setAttribute("hidden", "");
  connectHelpDetailFlow?.setAttribute("hidden", "");
  friendDetailFlow?.setAttribute("hidden", "");
  historyFlow?.setAttribute("hidden", "");
  routeFlow?.setAttribute("hidden", "");
  hideZoneOverlays();
  renderZoneList();
  renderZoneEditor();
  setZoneView("list");
  zoneFlow?.removeAttribute("hidden");
  setHomeTabState("zone");
}

function closeZoneFlow() {
  hideZoneOverlays();
  zoneFlow?.setAttribute("hidden", "");
  setZoneView("list");

  if (zoneFlowSource === "settings") {
    openSettingsFlow();
  } else {
    setHomeTabState("location");
  }

  zoneFlowSource = "home";
}

function confirmZoneName() {
  if (!tempZoneDraft) {
    hideZoneOverlays();
    return;
  }

  const nextName = zoneNameInput?.value?.trim() || tempZoneDraft.name;
  tempZoneDraft.name = nextName;
  renderZoneEditor();
  hideZoneOverlays();
}

function confirmZoneTracker() {
  if (!tempZoneDraft) {
    hideZoneOverlays();
    return;
  }

  tempZoneDraft.trackerId = pendingZoneTrackerId;
  renderZoneEditor();
  hideZoneOverlays();
}

function confirmZoneDelete() {
  if (!selectedZoneKey) {
    hideZoneOverlays();
    return;
  }

  zones = zones.filter((zone) => zone.key !== selectedZoneKey);
  writeZones();
  renderZoneList();
  tempZoneDraft = null;
  selectedZoneKey = null;
  hideZoneOverlays();
  setZoneView("list");
  showAppToast("Zone deleted");
}

function openEditProfileOverlay(type) {
  activeEditProfileOverlay = type;
  editProfileOverlay?.removeAttribute("hidden");
  editYearSheet?.toggleAttribute("hidden", type !== "year");
  editGenderSheet?.toggleAttribute("hidden", type !== "gender");
  androidKeyboard?.toggleAttribute("hidden", type !== "keyboard");
}

function renderPickerSelection(options, selectedValue, dataKey) {
  options.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset[dataKey] === selectedValue);
  });
}

function openYearPicker() {
  editProfileNameField?.classList.remove("is-active");
  editProfileMobileField?.classList.remove("is-active");
  editProfileNameValue?.blur();
  editProfileMobileValue?.blur();
  pendingYearValue = editProfileState.year || "2024";
  renderPickerSelection(editYearOptions, pendingYearValue, "yearOption");
  openEditProfileOverlay("year");
}

function openGenderPicker() {
  editProfileNameField?.classList.remove("is-active");
  editProfileMobileField?.classList.remove("is-active");
  editProfileNameValue?.blur();
  editProfileMobileValue?.blur();
  pendingGenderValue = editProfileState.gender || "Female";
  renderPickerSelection(editGenderOptions, pendingGenderValue, "genderOption");
  openEditProfileOverlay("gender");
}

function renderKeyboard() {
  if (!androidKeyboardKeys || !activeKeyboardField) {
    return;
  }

  const layout = keyboardLayouts[activeKeyboardField];
  const currentValue = activeKeyboardField === "name" ? editProfileState.name : editProfileState.mobile;

  if (androidKeyboardTitle) {
    androidKeyboardTitle.textContent = activeKeyboardField === "name" ? "Name" : "Your mobile number";
  }

  androidKeyboardKeys.innerHTML = "";
  layout.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "android-keyboard-row";

    row.forEach((key) => {
      const keyBtn = document.createElement("button");
      keyBtn.type = "button";
      keyBtn.className = "android-keyboard-key";

      if (key === "space") {
        keyBtn.classList.add("android-keyboard-key-space");
        keyBtn.textContent = "Space";
      } else if (key === "backspace") {
        keyBtn.classList.add("android-keyboard-key-backspace");
        keyBtn.textContent = "⌫";
      } else {
        keyBtn.textContent = key;
      }

      keyBtn.addEventListener("click", () => {
        const stateKey = activeKeyboardField === "name" ? "name" : "mobile";
        let nextValue = editProfileState[stateKey];

        if (key === "backspace") {
          nextValue = nextValue.slice(0, -1);
        } else if (key === "space") {
          if (activeKeyboardField === "name") {
            nextValue += " ";
          }
        } else if (activeKeyboardField === "mobile") {
          nextValue += key;
        } else {
          nextValue += key;
        }

        editProfileState[stateKey] = nextValue;
        renderEditProfileState();
        renderKeyboard();
      });

      rowEl.appendChild(keyBtn);
    });

    androidKeyboardKeys.appendChild(rowEl);
  });
}

function openAndroidKeyboard(field) {
  activeKeyboardField = field;
  const input = field === "name" ? editProfileNameValue : editProfileMobileValue;
  const fieldRow = field === "name" ? editProfileNameField : editProfileMobileField;

  editProfileNameField?.classList.toggle("is-active", field === "name");
  editProfileMobileField?.classList.toggle("is-active", field === "mobile");
  openEditProfileOverlay("keyboard");
  input?.focus();
  input?.setSelectionRange(input.value.length, input.value.length);
  fieldRow?.scrollIntoView({ block: "center", behavior: "smooth" });
  renderKeyboard();
}

function commitYearPicker() {
  editProfileState.year = pendingYearValue;
  renderEditProfileState();
  hideEditProfileOverlays();
}

function commitGenderPicker() {
  editProfileState.gender = pendingGenderValue;
  renderEditProfileState();
  hideEditProfileOverlays();
}

function openFriendDock() {
  if (!connectedFriends.length) {
    return;
  }

  isFriendDockExpanded = true;
  isFriendCardVisible = false;
  renderConnectedHome();
}

function closeFriendDock() {
  isFriendDockExpanded = false;
  isFriendCardVisible = false;
  renderConnectedHome();
}

function openFriendDetailFlow() {
  const friend = getSelectedFriend();
  if (!friend) {
    return;
  }

  populateFriendContent(friend);
  stopRoutePlayback();
  closeHomeSheet();
  invitationFlow?.setAttribute("hidden", "");
  friendDetailFlow?.removeAttribute("hidden");
  historyFlow?.setAttribute("hidden", "");
  routeFlow?.setAttribute("hidden", "");
}

function closeFriendDetailFlow() {
  friendDetailFlow?.setAttribute("hidden", "");
}

function openHistoryFlow() {
  const friend = getSelectedFriend();
  if (!friend) {
    return;
  }

  populateFriendContent(friend);
  closeFriendDetailFlow();
  routeFlow?.setAttribute("hidden", "");
  historyFlow?.removeAttribute("hidden");

  if (historyTitle) {
    historyTitle.textContent = friend.name;
  }
}

function closeHistoryFlow() {
  historyFlow?.setAttribute("hidden", "");
  openFriendDetailFlow();
}

function openRouteFlow() {
  const friend = getSelectedFriend();
  if (!friend) {
    return;
  }

  populateFriendContent(friend);
  routeProgress = 0;
  routeDayOffset = 0;
  updateRouteDayLabel();
  stopRoutePlayback();
  syncRouteVisuals();
  closeFriendDetailFlow();
  historyFlow?.setAttribute("hidden", "");
  routeFlow?.removeAttribute("hidden");
}

function updateRouteDayLabel() {
  if (!routeDayLabel) {
    return;
  }

  routeDayLabel.textContent = routeDayOffset === 0 ? "Today" : routeDayOffset < 0 ? "Yesterday" : "Tomorrow";
}

function closeRouteFlow() {
  stopRoutePlayback();
  routeFlow?.setAttribute("hidden", "");
  openFriendDetailFlow();
}

const connectHelpTutorials = {
  track: {
    title: "Track others location",
    steps: [
      {
        label: "Step 1:",
        copy: "On the loaction screen，click the “+”button",
        demo: "track-step-1",
        action: "Next",
      },
      {
        label: "Step 2:",
        copy: "Pop-up with code will open.Share your track code to the people who you want to track.",
        demo: "track-step-2",
        action: "Next",
      },
      {
        label: "Step 3:",
        copy: "Your friend enters your code in their app and confirm sharing.",
        demo: "track-step-3",
        action: "Next",
      },
      {
        label: "Step 4:",
        copy: "Done ! Location your family and friends wherever you want !",
        demo: "track-step-4",
        action: "Done",
      },
    ],
  },
  share: {
    title: "Share Your Location",
    steps: [
      {
        label: "Step 1:",
        copy: "On the loaction screen，click the “+”button",
        demo: "share-step-1",
        action: "Next",
      },
      {
        label: "Step 2:",
        copy: "Ask you friend to send you the location code.Enter your friend's code and confirm sharing.",
        demo: "share-step-2",
        action: "Done",
      },
    ],
  },
};

const validCodeMap = {
  abodf: {
    id: "sm-a716u",
    code: "abodf",
    name: "SM-A716U",
    shortLabel: "SM",
    status: "100%",
    distance: "8m",
    since: "09-28 12:19",
    updated: "2025-09-28 09:29",
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
    homeMarker: { x: 180, y: 316 },
    route: [
      { x: 158, y: 304 },
      { x: 182, y: 336 },
      { x: 208, y: 388 },
      { x: 232, y: 448 },
    ],
  },
  family88: {
    id: "sm-a720f",
    code: "family88",
    name: "SM-A720F",
    shortLabel: "SM",
    status: "100%",
    distance: "8m",
    since: "09-28 12:19",
    updated: "2025-09-28 09:29",
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
    homeMarker: { x: 180, y: 316 },
    route: [
      { x: 156, y: 304 },
      { x: 174, y: 330 },
      { x: 198, y: 374 },
      { x: 220, y: 430 },
    ],
  },
  eu5nu5: {
    id: "sm-a726b",
    code: "eu5nu5",
    name: "SM-A726B",
    shortLabel: "SM",
    status: "91%",
    distance: "31m",
    since: "09-28 12:19",
    updated: "2025-09-28 09:29",
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
    homeMarker: { x: 180, y: 316 },
    route: [
      { x: 160, y: 304 },
      { x: 198, y: 346 },
      { x: 238, y: 420 },
      { x: 286, y: 548 },
    ],
  },
};

function readConnectedFriends() {
  try {
    const raw = window.localStorage.getItem(CONNECTED_FRIENDS_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeConnectedFriends() {
  try {
    window.localStorage.setItem(CONNECTED_FRIENDS_STORAGE_KEY, JSON.stringify(connectedFriends));
  } catch {
    // Ignore storage issues in preview mode.
  }
}

function readBlockedFriends() {
  try {
    const raw = window.localStorage.getItem(BLOCKED_FRIENDS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBlockedFriends() {
  try {
    window.localStorage.setItem(BLOCKED_FRIENDS_STORAGE_KEY, JSON.stringify(blockedFriends));
  } catch {
    // Ignore storage issues in preview mode.
  }
}

function getSelectedFriend() {
  if (!connectedFriends.length) {
    return null;
  }

  if (!selectedFriendId) {
    return connectedFriends[0];
  }

  return connectedFriends.find((friend) => friend.id === selectedFriendId) ?? connectedFriends[0];
}

function setMarkerPosition(marker, x, y) {
  if (!marker) {
    return;
  }

  marker.style.setProperty("--marker-x", `${x}px`);
  marker.style.setProperty("--marker-y", `${y}px`);
}

function setFriendLocationCardPosition(x, y) {
  if (!friendLocationCard) {
    return;
  }

  const cardWidth = 182;
  const horizontalPadding = 18;
  const maxLeft = 360 - cardWidth - horizontalPadding;
  const nextLeft = Math.min(Math.max(x - cardWidth / 2, horizontalPadding), maxLeft);
  const cardHeight = friendLocationCard.offsetHeight || 96;
  const nextTop = Math.min(Math.max(y - 26 - cardHeight - 10, 46), 520);

  friendLocationCard.style.left = `${nextLeft}px`;
  friendLocationCard.style.top = `${nextTop}px`;
}

function resetHomeFriendDockState() {
  isFriendDockExpanded = false;
  isFriendCardVisible = false;
}

function clearSosTimer() {
  if (sosCountdownTimer) {
    window.clearTimeout(sosCountdownTimer);
    sosCountdownTimer = null;
  }
}

function setSosView(nextView, options = {}) {
  const { push = true, reset = false, replace = false } = options;

  if (reset) {
    sosViewHistory = [nextView];
  } else if (replace) {
    if (sosViewHistory.length) {
      sosViewHistory[sosViewHistory.length - 1] = nextView;
    } else {
      sosViewHistory = [nextView];
    }
  } else if (push) {
    const last = sosViewHistory[sosViewHistory.length - 1];
    if (last !== nextView) {
      sosViewHistory.push(nextView);
    }
  }

  sosViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.sosView === nextView);
  });
}

function closeSosFlow() {
  clearSosTimer();
  sosFlow?.setAttribute("hidden", "");
  sosViewHistory = [];
  if (sosCodeInput) {
    sosCodeInput.value = "";
  }
  updateSosCodeConfirmState();
}

function openSettingsFlow() {
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();
  premiumFlow?.setAttribute("hidden", "");
  permissionsFlow?.setAttribute("hidden", "");
  zoneFlow?.setAttribute("hidden", "");
  editProfileFlow?.setAttribute("hidden", "");
  manageTrackerFlow?.setAttribute("hidden", "");
  rateOverlay?.setAttribute("hidden", "");
  settingsFlow?.removeAttribute("hidden");
  setHomeTabState("settings");
  renderPermissionUI();
}

function closeSettingsFlow() {
  settingsFlow?.setAttribute("hidden", "");
  resetHomeFriendDockState();
  renderConnectedHome();
  setHomeTabState("location");
}

function areCorePermissionsGranted() {
  return permissionState.notification && permissionState.location && permissionState.background;
}

function shouldShowHomePermissionCard() {
  return !areCorePermissionsGranted();
}

function areAllPermissionTasksComplete() {
  return areCorePermissionsGranted() && permissionState.battery;
}

function getFirstPendingPermission() {
  const order = ["notification", "location", "background", "battery"];
  return order.find((key) => !permissionState[key]) ?? null;
}

function getPermissionButtonByKey(key) {
  return {
    notification: permissionNotificationBtn,
    location: permissionLocationBtn,
    background: permissionBackgroundBtn,
    battery: permissionBatteryBtn,
  }[key] ?? null;
}

function hidePermissionModalLayer() {
  activePermissionModal = null;
  activeSystemPermissionKey = null;
  permissionsModalLayer?.setAttribute("hidden", "");
  permissionLocationModal?.setAttribute("hidden", "");
  permissionBackgroundModal?.setAttribute("hidden", "");
  permissionSystemDialog?.setAttribute("hidden", "");
}

function showPermissionModal(type) {
  hidePermissionModalLayer();
  activePermissionModal = type;
  permissionsModalLayer?.removeAttribute("hidden");

  if (type === "location") {
    permissionLocationModal?.removeAttribute("hidden");
    return;
  }

  if (type === "background") {
    permissionBackgroundModal?.removeAttribute("hidden");
    return;
  }
}

function openPermissionSystemDialog(permissionKey) {
  activeSystemPermissionKey = permissionKey;
  hidePermissionModalLayer();
  permissionsModalLayer?.removeAttribute("hidden");
  permissionSystemDialog?.removeAttribute("hidden");

  if (!permissionSystemDialogTitle || !permissionSystemDialogBody) {
    return;
  }

  if (permissionKey === "notification") {
    permissionSystemDialogTitle.textContent = "Allow Phone Tracker to send notifications?";
    permissionSystemDialogBody.textContent = "You can receive SOS alerts and location updates from your family.";
    return;
  }

  permissionSystemDialogTitle.textContent = "Allow Phone Tracker to send notifications?";
  permissionSystemDialogBody.textContent = "You can receive SOS alerts and location updates from your family.";
}

function openPermissionSettingsScreen(permissionKey) {
  activeSettingsPermissionKey = permissionKey;
  permissionsMainScreen?.setAttribute("hidden", "");
  permissionSettingsScreen?.removeAttribute("hidden");

  if (!permissionSettingsIcon || !permissionSettingsTitle || !permissionSettingsDescription || !permissionSettingsPrimaryBtn) {
    return;
  }

  permissionSettingsIcon.className = "permissions-settings-icon";

  if (permissionKey === "location") {
    permissionSettingsIcon.classList.add("permissions-settings-icon-location");
    permissionSettingsTitle.textContent = "Allow location while using the app";
    permissionSettingsDescription.textContent = "Simulate opening system settings and choose “Allow while using the app” for Phone Tracker.";
    permissionSettingsPrimaryBtn.textContent = "Allow while using the app";
    return;
  }

  if (permissionKey === "background") {
    permissionSettingsIcon.classList.add("permissions-settings-icon-background");
    permissionSettingsTitle.textContent = "Allow location all the time";
    permissionSettingsDescription.textContent = "Simulate opening system settings and change location access to “Allow all the time”.";
    permissionSettingsPrimaryBtn.textContent = "Allow all the time";
    return;
  }

  permissionSettingsIcon.classList.add("permissions-settings-icon-battery");
  permissionSettingsTitle.textContent = "Turn off battery optimization";
  permissionSettingsDescription.textContent = "Simulate opening Battery Optimization and allow Phone Tracker to keep updating in the background.";
  permissionSettingsPrimaryBtn.textContent = "Turn it on";
}

function markPermissionGranted(permissionKey) {
  if (!permissionKey) {
    return;
  }

  permissionState[permissionKey] = true;
  homePermissionCardDismissed = false;
  renderPermissionUI();

  const labelMap = {
    notification: "Notification permission granted",
    location: "Location permission granted",
    background: "Background location granted",
    battery: "Battery optimization allowed",
  };

  showAppToast(labelMap[permissionKey] ?? "Permission granted");
}

function handlePermissionAction(permissionKey) {
  if (!permissionKey || permissionState[permissionKey]) {
    return;
  }

  if (permissionKey === "notification") {
    openPermissionSystemDialog(permissionKey);
    return;
  }

  if (permissionKey === "location") {
    showPermissionModal("location");
    return;
  }

  if (permissionKey === "background") {
    if (!permissionState.location) {
      showPermissionModal("location");
      return;
    }

    showPermissionModal("background");
    return;
  }

  openPermissionSettingsScreen("battery");
}

function renderPermissionUI() {
  const permissionButtons = {
    notification: permissionNotificationBtn,
    location: permissionLocationBtn,
    background: permissionBackgroundBtn,
    battery: permissionBatteryBtn,
  };

  Object.entries(permissionButtons).forEach(([key, button]) => {
    button?.classList.toggle("is-granted", Boolean(permissionState[key]));
  });

  const shouldShowHomeCard = shouldShowHomePermissionCard() && !homePermissionCardDismissed;
  if (permissionCard) {
    permissionCard.hidden = !shouldShowHomeCard;
  }

  if (homeScreen) {
    homeScreen.classList.toggle("has-home-permission-card", shouldShowHomeCard);
  }

  if (settingsPermissionCard) {
    settingsPermissionCard.hidden = !areAllPermissionTasksComplete();
  }

  if (permissionsGoSettingsBtn) {
    const nextMissing = getFirstPendingPermission();
    permissionsGoSettingsBtn.disabled = !nextMissing;
    permissionsGoSettingsBtn.textContent = nextMissing ? "Go to Settings" : "All Granted";
  }
}

function openPermissionsFlow(context = "home") {
  permissionsReturnContext = context;
  closeHomeSheet();
  onboardingOverlay?.setAttribute("hidden", "");
  settingsFlow?.setAttribute("hidden", "");
  phoneFlow?.setAttribute("hidden", "");
  premiumFlow?.setAttribute("hidden", "");
  permissionsFlow?.removeAttribute("hidden");
  permissionsMainScreen?.removeAttribute("hidden");
  permissionSettingsScreen?.setAttribute("hidden", "");
  hidePermissionModalLayer();
  renderPermissionUI();
}

function closePermissionsFlow() {
  permissionsFlow?.setAttribute("hidden", "");
  permissionSettingsScreen?.setAttribute("hidden", "");
  permissionsMainScreen?.removeAttribute("hidden");
  hidePermissionModalLayer();

  if (permissionsReturnContext === "settings") {
    openSettingsFlow();
    return;
  }

  resetHomeFriendDockState();
  renderConnectedHome();
}

function getRateHeroByValue(value) {
  if (value >= 5) {
    return "./assets/rate-5star.png";
  }

  if (value >= 4) {
    return "./assets/rate-4star.png";
  }

  if (value >= 1) {
    return "./assets/rate-1-3star.png";
  }

  return "./assets/rate-nostar.png";
}

function renderRatePopup() {
  if (ratePopupHero) {
    ratePopupHero.src = getRateHeroByValue(selectedRateValue);
  }

  rateStarButtons.forEach((button) => {
    const starValue = Number(button.dataset.rateValue ?? 0);
    button.classList.toggle("is-active", starValue <= selectedRateValue);
  });

  rateStoreBtn?.classList.toggle("is-enabled", selectedRateValue > 0);
  if (rateStoreBtn) {
    rateStoreBtn.textContent =
      selectedRateValue === 0 || selectedRateValue === 5 ? "Rate on Google Play Store" : "Rate";
  }
}

function openRatePopup() {
  selectedRateValue = 0;
  renderRatePopup();
  rateOverlay?.removeAttribute("hidden");
}

function closeRatePopup() {
  rateOverlay?.setAttribute("hidden", "");
}

function openPremiumFlow(source = "home") {
  premiumFlowSource = source;
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();
  selectedPremiumPlan = "weekly";
  renderPremiumPlanSelection();
  premiumFlow?.removeAttribute("hidden");
}

function closePremiumFlow() {
  premiumFlow?.setAttribute("hidden", "");
  if (premiumFlowSource === "home") {
    resetHomeFriendDockState();
    renderConnectedHome();
  }
  premiumFlowSource = "home";
}

function openSosFlow() {
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();

  const hasTrackers = connectedFriends.length > 0;
  sosFlow?.removeAttribute("hidden");

  if (hasTrackers) {
    startSosSignalFlow();
    return;
  }

  if (sosCodeInput) {
    sosCodeInput.value = "";
  }
  updateSosCodeConfirmState();
  setSosView("none", { reset: true });
}

function startSosSignalFlow() {
  clearSosTimer();
  let count = 3;

  if (sosCountdownValue) {
    sosCountdownValue.textContent = String(count);
  }

  setSosView("signal", { reset: true });

  const step = () => {
    count -= 1;

    if (count > 0) {
      if (sosCountdownValue) {
        sosCountdownValue.textContent = String(count);
      }
      sosCountdownTimer = window.setTimeout(step, 1000);
      return;
    }

    if (sosCountdownValue) {
      sosCountdownValue.textContent = "1";
    }

    sosCountdownTimer = window.setTimeout(() => {
      setSosView("success", { replace: true });
      sosCountdownTimer = null;
    }, 900);
  };

  sosCountdownTimer = window.setTimeout(step, 1000);
}

function openSosCodePopup() {
  if (sosCodeInput) {
    sosCodeInput.value = "";
  }
  updateSosCodeConfirmState();
  setSosView("code", { push: true });
  sosCodeInput?.focus();
}

function goBackSosFlow() {
  clearSosTimer();

  if (sosViewHistory.length <= 1) {
    closeSosFlow();
    return;
  }

  sosViewHistory.pop();
  const previousView = sosViewHistory[sosViewHistory.length - 1] ?? "none";
  setSosView(previousView, { push: false });
}

function submitSosCode() {
  const code = sosCodeInput?.value?.trim() ?? "";
  const normalizedCode = code.toLowerCase();
  const myCode = (trackerCodeText?.textContent?.trim() ?? "wxh3cd").toLowerCase();

  if (!code) {
    showAppToast("Please enter invitation code");
    return;
  }

  if (!/^[a-zA-Z0-9]+$/.test(code)) {
    showAppToast("Please enter a valid code");
    return;
  }

  if (normalizedCode === myCode) {
    showAppToast("You can't add your own invite code");
    return;
  }

  const nextFriend = validCodeMap[normalizedCode];

  if (!nextFriend) {
    if (code.length !== 6) {
      showAppToast("Please enter 6-digit code");
      return;
    }

    showAppToast("Invite code not found");
    return;
  }

  if (blockedFriends.some((friend) => friend.id === nextFriend.id || friend.code?.toLowerCase?.() === normalizedCode)) {
    showAppToast("This friend is blocked");
    return;
  }

  if (!connectedFriends.some((friend) => friend.id === nextFriend.id)) {
    connectedFriends.push(nextFriend);
  }

  selectedFriendId = null;
  isFriendCardVisible = false;
  writeConnectedFriends();
  renderConnectedHome();
  closeSosFlow();
  showAppToast("Connect with your family successfully");
}

function interpolatePoint(points, progress) {
  if (!points?.length) {
    return { x: 180, y: 316 };
  }

  if (points.length === 1) {
    return points[0];
  }

  const segments = points.length - 1;
  const scaled = Math.min(Math.max(progress, 0), 1) * segments;
  const index = Math.min(Math.floor(scaled), segments - 1);
  const local = scaled - index;
  const start = points[index];
  const end = points[index + 1];

  return {
    x: start.x + (end.x - start.x) * local,
    y: start.y + (end.y - start.y) * local,
  };
}

function parseBatteryStatus(statusText) {
  const numeric = Number.parseInt(String(statusText ?? "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(numeric) ? Math.min(Math.max(numeric, 0), 100) : 100;
}

function getBatteryLevelName(value) {
  if (value >= 80) {
    return "full";
  }

  if (value >= 50) {
    return "high";
  }

  if (value >= 20) {
    return "medium";
  }

  return "low";
}

function renderBatteryReadout(container, statusText) {
  if (!container) {
    return;
  }

  const batteryValue = parseBatteryStatus(statusText);
  const batteryLevel = getBatteryLevelName(batteryValue);

  container.innerHTML = `
    <span class="battery-icon battery-icon--${batteryLevel}" style="--battery-ratio:${batteryValue / 100}">
      <span class="battery-icon-fill"></span>
    </span>
    <strong>${statusText}</strong>
  `;
}

function syncRouteVisuals() {
  const friend = getSelectedFriend();
  const route = friend?.route ?? [];
  const leadPoint = interpolatePoint(route, routeProgress);
  const followPoint = interpolatePoint(route, Math.max(0, routeProgress - 0.18));

  routeSliderTrack?.style.setProperty("--route-progress", `${routeProgress * 100}%`);
  routeSliderThumb?.style.setProperty("--route-progress", `${routeProgress * 100}%`);
  setMarkerPosition(routeMarkerOne, leadPoint.x, leadPoint.y);
  setMarkerPosition(routeMarkerTwo, followPoint.x, followPoint.y);
}

function stopRoutePlayback() {
  if (routeAnimationFrame) {
    window.cancelAnimationFrame(routeAnimationFrame);
    routeAnimationFrame = null;
  }

  routeIsPlaying = false;

  if (routePlayBtn) {
    routePlayBtn.textContent = "Play";
  }
}

function startRoutePlayback() {
  if (routeIsPlaying) {
    return;
  }

  routeIsPlaying = true;
  routePlayBtn && (routePlayBtn.textContent = "Pause");
  let last = performance.now();

  const tick = (now) => {
    const elapsed = now - last;
    last = now;
    routeProgress += elapsed / 6000;

    if (routeProgress >= 1) {
      routeProgress = 1;
      syncRouteVisuals();
      stopRoutePlayback();
      return;
    }

    syncRouteVisuals();
    routeAnimationFrame = window.requestAnimationFrame(tick);
  };

  routeAnimationFrame = window.requestAnimationFrame(tick);
}

function populateFriendContent(friend) {
  if (!friend) {
    return;
  }

  const presetById = validCodeMap[friend.code?.toLowerCase?.() ?? ""] ?? Object.values(validCodeMap).find((item) => item.id === friend.id) ?? {};
  const fullFriend = {
    since: "09-28 12:19",
    updated: "2025-09-28 09:29",
    address: "268 Paiwei Rd, Tai JiangQu, Fu Zhou Shi, Fu JianSheng, China, 350009",
    status: "100%",
    distance: "8m",
    shortLabel: "SM",
    homeMarker: { x: 180, y: 316 },
    route: [
      { x: 156, y: 304 },
      { x: 174, y: 330 },
      { x: 198, y: 374 },
      { x: 220, y: 430 },
    ],
    ...presetById,
    ...friend,
  };
  const sinceTime = fullFriend.since.includes(" ") ? fullFriend.since.split(" ").at(-1) : fullFriend.since;

  if (friendLocationSince) {
    friendLocationSince.textContent = fullFriend.since;
  }

  if (friendLocationBattery) {
    friendLocationBattery.textContent = fullFriend.status;
  }

  if (friendLocationAddress) {
    friendLocationAddress.textContent = fullFriend.address;
  }

  if (friendMapMarker) {
    friendMapMarker.textContent = fullFriend.shortLabel;
  }

  if (friendDetailName) {
    friendDetailName.textContent = fullFriend.name;
  }

  if (friendDetailUpdated) {
    friendDetailUpdated.textContent = `Last update:${fullFriend.updated}`;
  }

  if (friendDetailBattery) {
    renderBatteryReadout(friendDetailBattery, fullFriend.status);
  }

  if (friendDetailDistance) {
    friendDetailDistance.textContent = fullFriend.distance;
  }

  if (friendDetailSince) {
    friendDetailSince.textContent = `Since: ${sinceTime ?? "12:19"}`;
  }

  if (friendDetailAddress) {
    friendDetailAddress.textContent = fullFriend.address;
  }

  if (historySince) {
    historySince.textContent = `Since: ${sinceTime ?? "12:19"}`;
  }

  if (historyAddress) {
    historyAddress.textContent = fullFriend.address;
  }
}

function hideFriendPanels() {
  friendLocationCard?.setAttribute("hidden", "");
  friendMapMarker?.setAttribute("hidden", "");
}

function renderConnectedHome() {
  const hasFriends = connectedFriends.length > 0;

  if (homeScreen) {
    homeScreen.classList.toggle("has-friends", hasFriends);
  }

  if (friendHomeUi) {
    friendHomeUi.hidden = !hasFriends;
  }

  if (!hasFriends) {
    hideFriendPanels();
    selectedFriendId = null;
    isFriendCardVisible = false;
    isFriendDockExpanded = false;
    friendMiniDock?.setAttribute("hidden", "");
    friendExpandedDock?.setAttribute("hidden", "");
    return;
  }

  const selectedFriend = getSelectedFriend();
  if (selectedFriend && !selectedFriendId) {
    selectedFriendId = selectedFriend.id;
  }
  if (selectedFriend) {
    populateFriendContent(selectedFriend);
  }

  if (friendMiniPrimaryChip && selectedFriend) {
    friendMiniPrimaryChip.textContent = selectedFriend.shortLabel;
  }

  if (friendExpandedRow) {
    friendExpandedRow.innerHTML = "";

    const addItem = document.createElement("button");
    addItem.type = "button";
    addItem.className = "friend-expanded-item";
    addItem.innerHTML = `
      <span class="friend-expanded-chip friend-expanded-add">+</span>
      <span class="friend-expanded-label">Add</span>
    `;
    addItem.addEventListener("click", () => {
      openHomeSheet("connect");
    });
    friendExpandedRow.appendChild(addItem);

    connectedFriends.forEach((friend) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "friend-expanded-item";
      const isSelected = isFriendCardVisible && selectedFriendId === friend.id;
      item.innerHTML = `
        <span class="friend-expanded-chip${isSelected ? " is-selected" : ""}">${friend.shortLabel}</span>
        <span class="friend-expanded-label">${friend.name}</span>
      `;
      item.addEventListener("click", () => {
        selectedFriendId = friend.id;
        isFriendCardVisible = true;
        renderConnectedHome();
      });
      friendExpandedRow.appendChild(item);
    });
  }

  if (isFriendDockExpanded) {
    friendMiniDock?.setAttribute("hidden", "");
    friendExpandedDock?.removeAttribute("hidden");
  } else {
    friendMiniDock?.removeAttribute("hidden");
    friendExpandedDock?.setAttribute("hidden", "");
  }

  if (!selectedFriend) {
    hideFriendPanels();
    return;
  }

  const marker = selectedFriend.homeMarker ?? validCodeMap[selectedFriend.code?.toLowerCase?.() ?? ""]?.homeMarker ?? { x: 180, y: 316 };
  setMarkerPosition(friendMapMarker, marker.x, marker.y);
  friendMapMarker?.removeAttribute("hidden");

  if (!isFriendCardVisible) {
    friendLocationCard?.setAttribute("hidden", "");
  } else {
    setFriendLocationCardPosition(marker.x, marker.y);
    friendLocationCard?.removeAttribute("hidden");
  }
}

function clearPhoneTimer() {
  if (phoneTimer) {
    window.clearTimeout(phoneTimer);
    phoneTimer = null;
  }
}

function clearConnectStatusTimer() {
  if (connectStatusTimer) {
    window.clearTimeout(connectStatusTimer);
    connectStatusTimer = null;
  }
}

function clearAppToastTimer() {
  if (appToastTimer) {
    window.clearTimeout(appToastTimer);
    appToastTimer = null;
  }
}

function showAppToast(message) {
  if (!appToast || !appToastMessage) {
    return;
  }

  clearAppToastTimer();
  appToastMessage.textContent = message;
  appToast.hidden = false;

  window.requestAnimationFrame(() => {
    appToast.classList.add("is-visible");
  });

  appToastTimer = window.setTimeout(() => {
    appToast.classList.remove("is-visible");
    window.setTimeout(() => {
      appToast.hidden = true;
    }, 180);
    appToastTimer = null;
  }, 1800);
}

function setConnectStatus(message) {
  if (!connectStatusText) {
    return;
  }

  clearConnectStatusTimer();
  connectStatusText.textContent = message;

  if (message !== "Click here to share") {
    connectStatusTimer = window.setTimeout(() => {
      connectStatusText.textContent = "Click here to share";
      connectStatusTimer = null;
    }, 1400);
  }
}

function openHomeSheet(sheetName) {
  const nextSheet = sheetName === "mapLayers" ? mapLayersSheet : connectSheet;
  const otherSheet = sheetName === "mapLayers" ? connectSheet : mapLayersSheet;

  if (!nextSheet || !homeSheetLayer) {
    return;
  }

  onboardingOverlay?.setAttribute("hidden", "");
  homeSheetLayer.hidden = false;
  homeSheetLayer.classList.add("is-open");
  nextSheet.hidden = false;
  otherSheet?.setAttribute("hidden", "");

  window.requestAnimationFrame(() => {
    nextSheet.classList.add("is-active");
  });

  otherSheet?.classList.remove("is-active");
  activeHomeSheet = sheetName;
}

function closeHomeSheet() {
  const currentSheet = activeHomeSheet === "mapLayers" ? mapLayersSheet : activeHomeSheet === "connect" ? connectSheet : null;

  if (!currentSheet || !homeSheetLayer) {
    return;
  }

  currentSheet.classList.remove("is-active");
  homeSheetLayer.classList.remove("is-open");

  window.setTimeout(() => {
    currentSheet.hidden = true;
    if (!mapLayersSheet?.classList.contains("is-active") && !connectSheet?.classList.contains("is-active")) {
      homeSheetLayer.hidden = true;
    }
  }, 220);

  activeHomeSheet = null;
}

function setPhoneView(nextView, options = {}) {
  const { push = true, reset = false, replace = false } = options;

  if (reset) {
    phoneViewHistory = [nextView];
  } else if (replace) {
    if (phoneViewHistory.length) {
      phoneViewHistory[phoneViewHistory.length - 1] = nextView;
    } else {
      phoneViewHistory = [nextView];
    }
  } else if (push) {
    const last = phoneViewHistory[phoneViewHistory.length - 1];
    if (last !== nextView) {
      phoneViewHistory.push(nextView);
    }
  }

  phoneViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.phoneView === nextView);
  });
}

function setGuideView(nextView) {
  guideViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.guideView === nextView);
  });
}

function readPreFlowCompleted() {
  try {
    return window.localStorage.getItem(PREFLOW_COMPLETED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writePreFlowCompleted(value) {
  try {
    if (value) {
      window.localStorage.setItem(PREFLOW_COMPLETED_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(PREFLOW_COMPLETED_STORAGE_KEY);
    }
  } catch {
    // Ignore storage issues in preview mode.
  }
}

function clearPreFlowTimer() {
  if (!preFlowTimer) {
    return;
  }

  window.clearInterval(preFlowTimer);
  preFlowTimer = null;
}

function setPreFlowView(nextView) {
  preFlowViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.preflowView === nextView);
  });
}

function renderPreFlowLanguageSelection() {
  preFlowLanguageOptions.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.preflowLanguage === selectedPreFlowLanguage);
  });

  if (preFlowLanguageBackBtn) {
    preFlowLanguageBackBtn.hidden = preFlowContext !== "settings";
  }
}

function renderPreFlowDeviceSetup() {
  if (!preFlowDeviceNameInput) {
    return;
  }

  preFlowDeviceNameInput.value = (preFlowDeviceNameInput.value.trim() || editProfileState.name || "SM-A2515").trim();
}

function renderPreFlowPermissions() {
  const requiredPermissions = ["location", "contacts", "notifications"];

  preFlowPermissionButtons.forEach((button) => {
    const permissionKey = button.dataset.preflowPermission ?? "";
    const isGranted = grantedPreFlowPermissions.has(permissionKey);
    const stateLabel = button.querySelector(".preflow-permission-state");

    button.classList.toggle("is-granted", isGranted);
    if (stateLabel) {
      stateLabel.textContent = isGranted ? "Granted" : "Not granted";
    }
  });

  if (preFlowPermissionContinueBtn) {
    preFlowPermissionContinueBtn.disabled = !requiredPermissions.every((permission) => grantedPreFlowPermissions.has(permission));
  }
}

function renderPreFlowLoadingProgress() {
  if (preFlowLoadingFill) {
    preFlowLoadingFill.style.width = `${preFlowProgress}%`;
  }

  if (preFlowLoadingPercent) {
    preFlowLoadingPercent.textContent = `${Math.round(preFlowProgress)}%`;
  }
}

function openPreFlowPermission() {
  preFlow?.removeAttribute("hidden");
  setPreFlowView("permission");
  renderPreFlowPermissions();
}

function completePreFlow() {
  clearPreFlowTimer();
  writePreFlowCompleted(true);
  preFlow?.setAttribute("hidden", "");
  onboardingOverlay?.setAttribute("hidden", "");
  resetHomeFriendDockState();
  renderConnectedHome();
}

function openPreFlow() {
  clearPreFlowTimer();
  preFlowContext = "startup";
  onboardingOverlay?.setAttribute("hidden", "");
  preFlow?.removeAttribute("hidden");
  setPreFlowView("loading");
  renderPreFlowLanguageSelection();
  preFlowProgress = 0;
  renderPreFlowLoadingProgress();

  preFlowTimer = window.setInterval(() => {
    preFlowProgress = Math.min(preFlowProgress + 4, 100);
    renderPreFlowLoadingProgress();

    if (preFlowProgress < 100) {
      return;
    }

    clearPreFlowTimer();

    if (readPreFlowCompleted()) {
      preFlow?.setAttribute("hidden", "");
      resetHomeFriendDockState();
      renderConnectedHome();
      return;
    }

    setPreFlowView("language");
  }, 65);
}

function openSettingsLanguageFlow() {
  preFlowContext = "settings";
  settingsFlow?.setAttribute("hidden", "");
  preFlow?.removeAttribute("hidden");
  setPreFlowView("language");
  renderPreFlowLanguageSelection();
}

function closeSettingsLanguageFlow() {
  preFlow?.setAttribute("hidden", "");
  preFlowContext = "startup";
  openSettingsFlow();
}

function renderPhonePlanSelection() {
  const isWeekly = selectedPhonePlan === "weekly";

  weeklyPlanBtn?.classList.toggle("plan-card-active", isWeekly);
  monthlyPlanBtn?.classList.toggle("plan-card-active", !isWeekly);
  weeklyPlanRadio?.classList.toggle("plan-radio-empty", !isWeekly);
  monthlyPlanRadio?.classList.toggle("plan-radio-empty", isWeekly);
}

function renderPremiumPlanSelection() {
  const isWeekly = selectedPremiumPlan === "weekly";

  premiumWeeklyPlanBtn?.classList.toggle("premium-plan-card-active", isWeekly);
  premiumMonthlyPlanBtn?.classList.toggle("premium-plan-card-active", !isWeekly);
  premiumWeeklyPlanRadio?.classList.toggle("premium-plan-radio-empty", !isWeekly);
  premiumMonthlyPlanRadio?.classList.toggle("premium-plan-radio-empty", isWeekly);
}

renderPhonePlanSelection();
renderPremiumPlanSelection();

function openGuideFlow(context = "home") {
  guideReturnContext = context;
  onboardingOverlay?.setAttribute("hidden", "");
  preFlow?.setAttribute("hidden", "");
  closeHomeSheet();
  connectHelpFlow?.setAttribute("hidden", "");
  guideFlow?.removeAttribute("hidden");
  setGuideView("page1");
}

function closeGuideFlow() {
  guideFlow?.setAttribute("hidden", "");

  if (guideReturnContext === "preflow") {
    preFlow?.removeAttribute("hidden");
    setPreFlowView("device");
    renderPreFlowDeviceSetup();
    guideReturnContext = "home";
    return;
  }

  if (guideReturnContext === "phone") {
    phoneFlow?.removeAttribute("hidden");
  }

  guideReturnContext = "home";
}

function openPhoneFlow(source = "home") {
  clearPhoneTimer();
  selectedPhonePlan = "weekly";
  renderPhonePlanSelection();
  phoneFlowSource = source;
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();
  settingsFlow?.setAttribute("hidden", "");
  connectHelpFlow?.setAttribute("hidden", "");
  guideFlow?.setAttribute("hidden", "");
  phoneFlow?.removeAttribute("hidden");
  setPhoneView("input", { reset: true });
}

function closePhoneFlow() {
  clearPhoneTimer();
  phoneFlow?.setAttribute("hidden", "");
  phoneViewHistory = [];

  if (phoneFlowSource === "settings") {
    openSettingsFlow();
  } else {
    resetHomeFriendDockState();
    renderConnectedHome();
  }

  phoneFlowSource = "home";
}

function openInvitationFlow() {
  onboardingOverlay?.setAttribute("hidden", "");
  closeHomeSheet();
  closeFriendDock();
  closeFriendDetailFlow();
  historyFlow?.setAttribute("hidden", "");
  routeFlow?.setAttribute("hidden", "");
  connectHelpFlow?.setAttribute("hidden", "");
  connectHelpDetailFlow?.setAttribute("hidden", "");
  phoneFlow?.setAttribute("hidden", "");
  invitationFlow?.removeAttribute("hidden");
  if (invitationInput) {
    invitationInput.value = "";
  }
  updateInvitationConfirmState();
  invitationInput?.focus();
}

function closeInvitationFlow() {
  invitationFlow?.setAttribute("hidden", "");
  openHomeSheet("connect");
}

function submitInvitationCode() {
  const code = invitationInput?.value?.trim() ?? "";
  const normalizedCode = code.toLowerCase();
  const myCode = (trackerCodeText?.textContent?.trim() ?? "wxh3cd").toLowerCase();

  if (!code) {
    showAppToast("Please enter invitation code");
    return;
  }

  if (normalizedCode === myCode) {
    showAppToast("You can't add your own invite code");
    return;
  }

  const nextFriend = validCodeMap[normalizedCode];

  if (!nextFriend) {
    showAppToast("Invite code not found");
    return;
  }

  if (blockedFriends.some((friend) => friend.id === nextFriend.id || friend.code?.toLowerCase?.() === normalizedCode)) {
    showAppToast("This friend is blocked");
    return;
  }

  if (!connectedFriends.some((friend) => friend.id === nextFriend.id)) {
    connectedFriends.push(nextFriend);
  }

  selectedFriendId = null;
  isFriendCardVisible = false;
  writeConnectedFriends();
  renderConnectedHome();
  invitationFlow?.setAttribute("hidden", "");
  showAppToast("Connect with your family successfully");
}

function openConnectHelpFlow(context = "connect") {
  connectHelpReturnContext = context;
  onboardingOverlay?.setAttribute("hidden", "");
  guideFlow?.setAttribute("hidden", "");
  phoneFlow?.setAttribute("hidden", "");
  invitationFlow?.setAttribute("hidden", "");
  settingsFlow?.setAttribute("hidden", "");
  closeHomeSheet();
  connectHelpDetailFlow?.setAttribute("hidden", "");
  connectHelpFlow?.removeAttribute("hidden");
}

function closeConnectHelpFlow() {
  connectHelpFlow?.setAttribute("hidden", "");

  if (connectHelpReturnContext === "connect") {
    openHomeSheet("connect");
  } else if (connectHelpReturnContext === "settings") {
    openSettingsFlow();
  } else if (connectHelpReturnContext === "phone") {
    phoneFlow?.removeAttribute("hidden");
  }

  connectHelpReturnContext = "connect";
}

function animateConnectHelpDetail() {
  if (!connectHelpDetailBody) {
    return;
  }

  connectHelpDetailBody.classList.remove("is-animating");
  void connectHelpDetailBody.offsetWidth;
  connectHelpDetailBody.classList.add("is-animating");

  window.setTimeout(() => {
    connectHelpDetailBody.classList.remove("is-animating");
  }, 240);
}

function renderConnectHelpDetailStep() {
  const tutorial = connectHelpDetailFlowName ? connectHelpTutorials[connectHelpDetailFlowName] : null;
  const step = tutorial?.steps[connectHelpDetailStepIndex];

  if (!tutorial || !step) {
    return;
  }

  if (connectHelpDetailTitle) {
    connectHelpDetailTitle.textContent = tutorial.title;
  }

  if (connectHelpStepLabel) {
    connectHelpStepLabel.textContent = step.label;
  }

  if (connectHelpStepCopy) {
    connectHelpStepCopy.textContent = step.copy;
  }

  if (connectHelpDemoStage) {
    connectHelpDemoStage.dataset.demo = step.demo;
  }

  if (connectHelpNextBtn) {
    connectHelpNextBtn.textContent = step.action;
  }

  if (connectHelpProgress) {
    connectHelpProgress.innerHTML = "";
    tutorial.steps.forEach((_, index) => {
      const marker = document.createElement("span");
      marker.classList.toggle("is-active", index === connectHelpDetailStepIndex);
      connectHelpProgress.appendChild(marker);
    });
  }

  animateConnectHelpDetail();
}

function openConnectHelpDetailFlow(flowName) {
  if (!connectHelpTutorials[flowName]) {
    return;
  }

  connectHelpDetailFlowName = flowName;
  connectHelpDetailStepIndex = 0;
  connectHelpFlow?.setAttribute("hidden", "");
  connectHelpDetailFlow?.removeAttribute("hidden");
  renderConnectHelpDetailStep();
}

function closeConnectHelpDetailFlow() {
  connectHelpDetailFlow?.setAttribute("hidden", "");
  connectHelpFlow?.removeAttribute("hidden");
  connectHelpDetailFlowName = null;
  connectHelpDetailStepIndex = 0;
}

function goBackConnectHelpDetailFlow() {
  if (!connectHelpDetailFlowName) {
    return;
  }

  if (connectHelpDetailStepIndex === 0) {
    closeConnectHelpDetailFlow();
    return;
  }

  connectHelpDetailStepIndex -= 1;
  renderConnectHelpDetailStep();
}

function goForwardConnectHelpDetailFlow() {
  const tutorial = connectHelpDetailFlowName ? connectHelpTutorials[connectHelpDetailFlowName] : null;

  if (!tutorial) {
    return;
  }

  if (connectHelpDetailStepIndex >= tutorial.steps.length - 1) {
    closeConnectHelpDetailFlow();
    return;
  }

  connectHelpDetailStepIndex += 1;
  renderConnectHelpDetailStep();
}

function goBackPhoneFlow() {
  clearPhoneTimer();

  if (phoneViewHistory.length <= 1) {
    closePhoneFlow();
    return;
  }

  phoneViewHistory.pop();
  const previousView = phoneViewHistory[phoneViewHistory.length - 1] ?? "input";
  setPhoneView(previousView, { push: false });
}

function currentDigits() {
  return (phoneNumberInput?.value ?? "").replace(/\D/g, "");
}

function syncInputs(value) {
  if (phoneNumberInput) {
    phoneNumberInput.value = value;
  }

  if (phoneNumberInvalidInput) {
    phoneNumberInvalidInput.value = value;
  }
}

function syncCountry(value) {
  if (countryCodeBtn) {
    countryCodeBtn.textContent = value;
  }

  if (countryCodeInvalidBtn) {
    countryCodeInvalidBtn.textContent = value;
  }
}

function beginSearch() {
  const digits = currentDigits();
  const country = countryCodeBtn?.textContent?.trim() ?? "+86";

  if (digits.length < 8 || digits.length > 15 || country !== "+86") {
    syncInputs(phoneNumberInput?.value ?? "");
    syncCountry(country);
    setPhoneView("invalid");
    return;
  }

  setPhoneView("searching");
  phoneTimer = window.setTimeout(() => {
    setPhoneView("verified", { replace: true });
    phoneTimer = window.setTimeout(() => {
      setPhoneView("paywall", { replace: true });
      phoneTimer = null;
    }, 1150);
  }, 1450);
}

onboardingDismissBtn?.addEventListener("click", () => {
  onboardingOverlay?.setAttribute("hidden", "");
});

preFlowLanguageOptions.forEach((button) => {
  button.addEventListener("click", () => {
    selectedPreFlowLanguage = button.dataset.preflowLanguage ?? "English";
    renderPreFlowLanguageSelection();
  });
});

preFlowLanguageContinueBtn?.addEventListener("click", () => {
  if (preFlowContext === "settings") {
    closeSettingsLanguageFlow();
    return;
  }

  openGuideFlow("preflow");
});

preFlowLanguageBackBtn?.addEventListener("click", () => {
  if (preFlowContext === "settings") {
    closeSettingsLanguageFlow();
  }
});

preFlowDeviceContinueBtn?.addEventListener("click", () => {
  const nextDeviceName = preFlowDeviceNameInput?.value.trim() ?? "";

  if (!nextDeviceName) {
    preFlowDeviceNameInput?.focus();
    return;
  }

  editProfileState.name = nextDeviceName;
  renderEditProfileState();
  completePreFlow();
});

preFlowPermissionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const permissionKey = button.dataset.preflowPermission ?? "";

    if (!permissionKey) {
      return;
    }

    if (grantedPreFlowPermissions.has(permissionKey)) {
      grantedPreFlowPermissions.delete(permissionKey);
    } else {
      grantedPreFlowPermissions.add(permissionKey);
    }

    renderPreFlowPermissions();
  });
});

preFlowPermissionContinueBtn?.addEventListener("click", () => {
  if (preFlowPermissionContinueBtn.disabled) {
    return;
  }

  completePreFlow();
});

coachBubbleBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  openGuideFlow("home");
});

homeHelpBtn?.addEventListener("click", () => {
  openGuideFlow(phoneFlow?.hasAttribute("hidden") ? "home" : "phone");
});

layersBtn?.addEventListener("click", () => {
  openHomeSheet("mapLayers");
});

homeFabBtn?.addEventListener("click", () => {
  openHomeSheet("connect");
});

homePremiumBtn?.addEventListener("click", () => {
  openPremiumFlow("home");
});

homeSettingsTabBtn?.addEventListener("click", () => {
  openSettingsFlow();
});

homeZoneTabBtn?.addEventListener("click", () => {
  openZoneFlow("home");
});

homeTrackersTabBtn?.addEventListener("click", () => {
  openManageTrackerFlow();
});

homeLocationTabBtn?.addEventListener("click", () => {
  closeSettingsFlow();
});

settingsLocationTabBtn?.addEventListener("click", () => {
  closeSettingsFlow();
});

settingsZoneTabBtn?.addEventListener("click", () => {
  openZoneFlow("settings");
});

settingsTrackersTabBtn?.addEventListener("click", () => {
  openManageTrackerFlow();
});

settingsEditProfileBtn?.addEventListener("click", () => {
  openEditProfileFlow();
});

zoneTrackersTabBtn?.addEventListener("click", () => {
  openManageTrackerFlow();
});

permissionCard?.addEventListener("click", () => {
  openPermissionsFlow("home");
});

permissionContinueBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  openPermissionsFlow("home");
});

permissionCloseBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  homePermissionCardDismissed = true;
  renderPermissionUI();
});

settingsPermissionCard?.addEventListener("click", () => {
  openPermissionsFlow("settings");
});

permissionsBackBtn?.addEventListener("click", () => {
  closePermissionsFlow();
});

permissionSettingsBackBtn?.addEventListener("click", () => {
  permissionSettingsScreen?.setAttribute("hidden", "");
  permissionsMainScreen?.removeAttribute("hidden");
  activeSettingsPermissionKey = null;
});

permissionsGoSettingsBtn?.addEventListener("click", () => {
  const nextMissing = getFirstPendingPermission();
  if (nextMissing) {
    handlePermissionAction(nextMissing);
  }
});

permissionNotificationBtn?.addEventListener("click", () => {
  handlePermissionAction("notification");
});

permissionLocationBtn?.addEventListener("click", () => {
  handlePermissionAction("location");
});

permissionBackgroundBtn?.addEventListener("click", () => {
  handlePermissionAction("background");
});

permissionBatteryBtn?.addEventListener("click", () => {
  handlePermissionAction("battery");
});

permissionsModalBackdrop?.addEventListener("click", () => {
  hidePermissionModalLayer();
});

permissionLocationCloseBtn?.addEventListener("click", () => {
  hidePermissionModalLayer();
});

permissionBackgroundCloseBtn?.addEventListener("click", () => {
  hidePermissionModalLayer();
});

permissionLocationGrantBtn?.addEventListener("click", () => {
  hidePermissionModalLayer();
  openPermissionSettingsScreen("location");
});

permissionBackgroundGrantBtn?.addEventListener("click", () => {
  hidePermissionModalLayer();
  openPermissionSettingsScreen("background");
});

permissionSystemCancelBtn?.addEventListener("click", () => {
  hidePermissionModalLayer();
});

permissionSystemAllowBtn?.addEventListener("click", () => {
  markPermissionGranted(activeSystemPermissionKey);
  hidePermissionModalLayer();
});

permissionSettingsPrimaryBtn?.addEventListener("click", () => {
  markPermissionGranted(activeSettingsPermissionKey);
  permissionSettingsScreen?.setAttribute("hidden", "");
  permissionsMainScreen?.removeAttribute("hidden");
  activeSettingsPermissionKey = null;
});

permissionSettingsSecondaryBtn?.addEventListener("click", () => {
  permissionSettingsScreen?.setAttribute("hidden", "");
  permissionsMainScreen?.removeAttribute("hidden");
  activeSettingsPermissionKey = null;
});

settingsPremiumBtn?.addEventListener("click", () => {
  openPremiumFlow("settings");
});

zoneLocationTabBtn?.addEventListener("click", () => {
  hideZoneOverlays();
  zoneFlow?.setAttribute("hidden", "");
  resetHomeFriendDockState();
  renderConnectedHome();
  setHomeTabState("location");
  zoneFlowSource = "home";
});

zoneSettingsTabBtn?.addEventListener("click", () => {
  openSettingsFlow();
});

zonePremiumBtn?.addEventListener("click", () => {
  openPremiumFlow("zone");
});

zoneAddBtn?.addEventListener("click", () => {
  openZoneEditorFlow("custom", "create");
});

zoneDetailBackBtn?.addEventListener("click", () => {
  setZoneView("list");
  hideZoneOverlays();
});

zoneDetailSaveBtn?.addEventListener("click", () => {
  setZoneView("list");
  hideZoneOverlays();
});

zoneDetailEditBtn?.addEventListener("click", () => {
  if (selectedZoneKey) {
    openZoneEditorFlow(selectedZoneKey, "edit");
  }
});

zoneMapBackBtn?.addEventListener("click", () => {
  setZoneView("editor");
});

zoneEditorBackBtn?.addEventListener("click", () => {
  setZoneView(zoneMode === "edit" ? "detail" : "list");
  if (zoneMode === "edit") {
    renderZoneDetail();
  }
  hideZoneOverlays();
});

zoneSelectLocationBtn?.addEventListener("click", () => {
  syncZoneAddressFromPin();
  setZoneView("editor");
  renderZoneEditor();
});

zoneMapSaveBtn?.addEventListener("click", () => {
  setZoneView("editor");
  renderZoneEditor();
});

zoneEditorSaveBtn?.addEventListener("click", () => {
  saveZoneDraft();
});

zoneNameRowBtn?.addEventListener("click", () => {
  openZoneNameDialog();
});

zoneAddressRowBtn?.addEventListener("click", () => {
  setZoneView("mapselect");
});

zoneTrackingBtn?.addEventListener("click", () => {
  openZoneTrackingSheet();
});

zoneDeleteBtn?.addEventListener("click", () => {
  openZoneOverlay("delete");
});

zoneNameCancelBtn?.addEventListener("click", () => {
  hideZoneOverlays();
});

zoneNameConfirmBtn?.addEventListener("click", () => {
  confirmZoneName();
});

zoneTrackerCancelBtn?.addEventListener("click", () => {
  hideZoneOverlays();
});

zoneTrackerConfirmBtn?.addEventListener("click", () => {
  confirmZoneTracker();
});

zoneDeleteCancelBtn?.addEventListener("click", () => {
  hideZoneOverlays();
});

zoneDeleteConfirmBtn?.addEventListener("click", () => {
  confirmZoneDelete();
});

[zoneNameOverlay, zoneTrackerOverlay, zoneDeleteOverlay].forEach((overlay) => {
  overlay?.addEventListener("click", (event) => {
    if (event.target === overlay || (event.target instanceof HTMLElement && event.target.classList.contains("zone-overlay-dim"))) {
      hideZoneOverlays();
    }
  });
});

[zoneRadiusRangeMap, zoneRadiusRangeEditor].forEach((rangeInput) => {
  rangeInput?.addEventListener("input", () => {
    if (!tempZoneDraft) {
      return;
    }

    tempZoneDraft.radius = Number(rangeInput.value || 500);
    syncZoneRanges(tempZoneDraft.radius);
  });
});

[zoneMapSelectView, zoneEditorView].forEach((view) => {
  view?.addEventListener("pointerdown", (event) => {
    startZoneMapDrag(event);
  });
  view?.addEventListener("pointermove", (event) => {
    moveZoneMapDrag(event);
  });
  view?.addEventListener("pointerup", (event) => {
    endZoneMapDrag(event);
  });
  view?.addEventListener("pointercancel", (event) => {
    endZoneMapDrag(event);
  });
});

editProfileBackBtn?.addEventListener("click", () => {
  closeEditProfileFlow();
});

editProfileNameField?.addEventListener("click", () => {
  openAndroidKeyboard("name");
});

editProfileYearField?.addEventListener("click", () => {
  openYearPicker();
});

editProfileGenderField?.addEventListener("click", () => {
  openGenderPicker();
});

editProfileMobileField?.addEventListener("click", () => {
  openAndroidKeyboard("mobile");
});

editProfileNameValue?.addEventListener("focus", () => {
  openAndroidKeyboard("name");
});

editProfileMobileValue?.addEventListener("focus", () => {
  openAndroidKeyboard("mobile");
});

editProfileNameValue?.addEventListener("input", () => {
  editProfileState.name = editProfileNameValue.value;
});

editProfileMobileValue?.addEventListener("input", () => {
  editProfileMobileValue.value = editProfileMobileValue.value.replace(/[^\d+]/g, "");
  editProfileState.mobile = editProfileMobileValue.value;
});

editProfileSaveBtn?.addEventListener("click", () => {
  hideEditProfileOverlays();
  renderEditProfileState();
  showAppToast("Saved");
});

androidKeyboardDoneBtn?.addEventListener("click", () => {
  hideEditProfileOverlays();
});

editYearConfirmBtn?.addEventListener("click", () => {
  commitYearPicker();
});

editGenderConfirmBtn?.addEventListener("click", () => {
  commitGenderPicker();
});

editProfileOverlay?.addEventListener("click", (event) => {
  if (
    event.target === editProfileOverlay ||
    (event.target instanceof HTMLElement && event.target.classList.contains("edit-profile-dim"))
  ) {
    hideEditProfileOverlays();
  }
});

editYearOptions.forEach((button) => {
  button.addEventListener("click", () => {
    pendingYearValue = button.dataset.yearOption ?? pendingYearValue;
    renderPickerSelection(editYearOptions, pendingYearValue, "yearOption");
  });
});

editGenderOptions.forEach((button) => {
  button.addEventListener("click", () => {
    pendingGenderValue = button.dataset.genderOption ?? pendingGenderValue;
    renderPickerSelection(editGenderOptions, pendingGenderValue, "genderOption");
  });
});

manageTrackerBackBtn?.addEventListener("click", () => {
  closeManageTrackerFlow();
});

manageTrackerBlacklistBtn?.addEventListener("click", openBlacklistFlow);
blacklistBackBtn?.addEventListener("click", closeBlacklistFlow);
blacklistTrackersTabBtn?.addEventListener("click", closeBlacklistFlow);
blacklistLocationTabBtn?.addEventListener("click", () => { leaveManageTrackerFlow(); closeSettingsFlow(); });
blacklistZoneTabBtn?.addEventListener("click", () => { leaveManageTrackerFlow(); openZoneFlow("trackers"); });
blacklistSettingsTabBtn?.addEventListener("click", () => { leaveManageTrackerFlow(); openSettingsFlow(); });

manageTrackerEditCancelBtn?.addEventListener("click", closeManageTrackerEdit);
manageTrackerEditDeleteBtn?.addEventListener("click", () => {
  pendingDeleteFriendId = pendingEditFriendId;
  if (manageTrackerBlockToggle) manageTrackerBlockToggle.checked = false;
  closeManageTrackerEdit();
  manageTrackerOverlay?.removeAttribute("hidden");
});
manageTrackerShareToggle?.addEventListener("change", () => {
  if (!pendingEditFriendId) return;
  connectedFriends = connectedFriends.map((friend) => friend.id === pendingEditFriendId ? { ...friend, shareLocation: manageTrackerShareToggle.checked } : friend);
  writeConnectedFriends();
});
manageTrackerEditOverlay?.addEventListener("click", (event) => {
  if (event.target === manageTrackerEditOverlay || (event.target instanceof HTMLElement && event.target.classList.contains("manage-tracker-dim"))) closeManageTrackerEdit();
});

manageTrackersLocationTabBtn?.addEventListener("click", () => {
  leaveManageTrackerFlow();
  closeSettingsFlow();
});

manageTrackersZoneTabBtn?.addEventListener("click", () => {
  leaveManageTrackerFlow();
  openZoneFlow("trackers");
});

manageTrackersSettingsTabBtn?.addEventListener("click", () => {
  leaveManageTrackerFlow();
  openSettingsFlow();
});

manageTrackerCancelBtn?.addEventListener("click", () => {
  closeManageTrackerDialog();
});

manageTrackerDeleteBtn?.addEventListener("click", () => {
  confirmManageTrackerDelete();
});

manageTrackerOverlay?.addEventListener("click", (event) => {
  if (
    event.target === manageTrackerOverlay ||
    (event.target instanceof HTMLElement && event.target.classList.contains("manage-tracker-dim"))
  ) {
    closeManageTrackerDialog();
  }
});

sosBtn?.addEventListener("click", () => {
  openSosFlow();
});

friendMiniAddBtn?.addEventListener("click", () => {
  openHomeSheet("connect");
});

friendMiniPrimaryChip?.addEventListener("click", () => {
  openFriendDock();
});

friendMapMarker?.addEventListener("click", () => {
  if (!connectedFriends.length) {
    return;
  }

  if (!selectedFriendId) {
    selectedFriendId = connectedFriends[0].id;
  }

  isFriendCardVisible = true;
  renderConnectedHome();
});

friendLocationCard?.addEventListener("click", () => {
  openFriendDetailFlow();
});

homeScreen?.addEventListener("click", (event) => {
  if (!isFriendCardVisible || !connectedFriends.length) {
    return;
  }

  const target = event.target;
  if (!(target instanceof Node)) {
    return;
  }

  const ignoreCollapse = [friendMapMarker, friendLocationCard, friendMiniDock, friendExpandedDock].some(
    (element) => element?.contains(target),
  );

  if (ignoreCollapse) {
    return;
  }

  isFriendCardVisible = false;
  renderConnectedHome();
});

homeSheetBackdrop?.addEventListener("click", () => {
  closeHomeSheet();
});

mapLayersCloseBtn?.addEventListener("click", () => {
  closeHomeSheet();
});

connectCloseBtn?.addEventListener("click", () => {
  closeHomeSheet();
});

mapLayerOptions.forEach((button) => {
  button.addEventListener("click", () => {
    const nextStyle = button.dataset.mapStyle ?? "default";
    mapLayerOptions.forEach((option) => {
      option.classList.toggle("is-active", option === button);
    });

    if (homeScreen) {
      if (nextStyle === "default") {
        delete homeScreen.dataset.mapStyle;
      } else {
        homeScreen.dataset.mapStyle = nextStyle;
      }
    }
  });
});

copyTrackerCodeBtn?.addEventListener("click", async () => {
  const value = trackerCodeText?.textContent?.trim() ?? "wxh3cd";

  try {
    await navigator.clipboard.writeText(value);
    setConnectStatus("Tracker code copied");
  } catch {
    setConnectStatus("Copy unavailable in preview");
  }
});

shareTrackerCodeBtn?.addEventListener("click", async () => {
  const value = trackerCodeText?.textContent?.trim() ?? "wxh3cd";

  if (navigator.share) {
    try {
      await navigator.share({ text: value });
      setConnectStatus("Tracker code shared");
      return;
    } catch {
      // Keep the lightweight fallback below.
    }
  }

  setConnectStatus("Share ready: wxh3cd");
});

invitationCodeBtn?.addEventListener("click", () => {
  openInvitationFlow();
});

connectShareLinkBtn?.addEventListener("click", () => {
  setConnectStatus("Share link prepared");
});

connectHowBtn?.addEventListener("click", () => {
  openConnectHelpFlow("connect");
});

guideNextBtn?.addEventListener("click", () => {
  setGuideView("page2");
});

guideNextPageTwoBtn?.addEventListener("click", () => {
  setGuideView("page3");
});

guideDoneBtn?.addEventListener("click", () => {
  closeGuideFlow();
});

locationCardBtn?.addEventListener("click", () => {
  openPhoneFlow("home");
});

settingsPhoneLocationBtn?.addEventListener("click", () => {
  openPhoneFlow("settings");
});

settingsHowToUseBtn?.addEventListener("click", () => {
  openConnectHelpFlow("settings");
});

settingsLanguageBtn?.addEventListener("click", () => {
  openSettingsLanguageFlow();
});

settingsRateBtn?.addEventListener("click", () => {
  openRatePopup();
});

rateOverlayBackdrop?.addEventListener("click", () => {
  closeRatePopup();
});

rateStarButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRateValue = Number(button.dataset.rateValue ?? 0);
    renderRatePopup();
  });
});

rateStoreBtn?.addEventListener("click", () => {
  if (!selectedRateValue) {
    return;
  }

  closeRatePopup();
  showAppToast(selectedRateValue >= 5 ? "Thanks for your five-star support!" : "Thanks for your feedback!");
});

phoneSearchBtn?.addEventListener("click", () => {
  beginSearch();
});

phoneInvalidSearchBtn?.addEventListener("click", () => {
  setPhoneView("input");
});

phoneToastBtn?.addEventListener("click", () => {
  setPhoneView("input");
});

phoneContactBtn?.addEventListener("click", () => {
  syncInputs("131252365423");
});

phoneInvalidContactBtn?.addEventListener("click", () => {
  syncInputs("131252365423");
  setPhoneView("input");
});

phoneNumberInput?.addEventListener("input", () => {
  syncInputs(phoneNumberInput.value);
});

phoneNumberInvalidInput?.addEventListener("input", () => {
  syncInputs(phoneNumberInvalidInput.value);
});

countryCodeBtn?.addEventListener("click", () => {
  syncCountry("+868");
});

countryCodeInvalidBtn?.addEventListener("click", () => {
  syncCountry("+86");
  setPhoneView("input");
});

weeklyPlanBtn?.addEventListener("click", () => {
  selectedPhonePlan = "weekly";
  renderPhonePlanSelection();
});

monthlyPlanBtn?.addEventListener("click", () => {
  selectedPhonePlan = "monthly";
  renderPhonePlanSelection();
});

premiumWeeklyPlanBtn?.addEventListener("click", () => {
  selectedPremiumPlan = "weekly";
  renderPremiumPlanSelection();
});

premiumMonthlyPlanBtn?.addEventListener("click", () => {
  selectedPremiumPlan = "monthly";
  renderPremiumPlanSelection();
});

phoneContinueBtn?.addEventListener("click", () => {
  setPhoneView("result");
});

premiumContinueBtn?.addEventListener("click", () => {
  showAppToast(selectedPremiumPlan === "weekly" ? "Weekly plan selected" : "Monthly plan selected");
  closePremiumFlow();
});

premiumCloseBtn?.addEventListener("click", () => {
  closePremiumFlow();
});

premiumPrivacyBtn?.addEventListener("click", () => {
  showAppToast("Privacy Policy");
});

premiumRefundBtn?.addEventListener("click", () => {
  showAppToast("Cancel & Refund");
});

phoneHowBtn?.addEventListener("click", () => {
  phoneFlow?.setAttribute("hidden", "");
  openConnectHelpFlow("phone");
});

connectHelpBackBtn?.addEventListener("click", () => {
  closeConnectHelpFlow();
});

trackOthersCardBtn?.addEventListener("click", () => {
  openConnectHelpDetailFlow("track");
});

shareLocationCardBtn?.addEventListener("click", () => {
  openConnectHelpDetailFlow("share");
});

connectHelpDetailBackBtn?.addEventListener("click", () => {
  goBackConnectHelpDetailFlow();
});

connectHelpNextBtn?.addEventListener("click", () => {
  goForwardConnectHelpDetailFlow();
});

invitationBackBtn?.addEventListener("click", () => {
  closeInvitationFlow();
});

invitationConfirmBtn?.addEventListener("click", () => {
  submitInvitationCode();
});

sosCancelBtn?.addEventListener("click", () => {
  closeSosFlow();
});

sosNoneCloseBtn?.addEventListener("click", () => {
  closeSosFlow();
});

sosAddTrackerBtn?.addEventListener("click", () => {
  openSosCodePopup();
});

sosCodeCancelBtn?.addEventListener("click", () => {
  goBackSosFlow();
});

sosCodeConfirmBtn?.addEventListener("click", () => {
  submitSosCode();
});

sosSuccessOkBtn?.addEventListener("click", () => {
  closeSosFlow();
});

invitationInput?.addEventListener("input", () => {
  updateInvitationConfirmState();
});

sosCodeInput?.addEventListener("input", () => {
  updateSosCodeConfirmState();
});

invitationInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    submitInvitationCode();
  }
});

sosCodeInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    submitSosCode();
  }
});

zoneNameInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    confirmZoneName();
  }
});

friendDetailBackBtn?.addEventListener("click", () => {
  closeFriendDetailFlow();
  openFriendDock();
});

friendDetailActionBtn?.addEventListener("click", () => {
  openFriendDock();
});

friendDetailHistoryBtn?.addEventListener("click", () => {
  openHistoryFlow();
});

friendDetailRouteBtn?.addEventListener("click", () => {
  openRouteFlow();
});

historyBackBtn?.addEventListener("click", () => {
  closeHistoryFlow();
});

historyBackMapBtn?.addEventListener("click", () => {
  closeHistoryFlow();
});

routeBackBtn?.addEventListener("click", () => {
  closeRouteFlow();
});

routeRefreshBtn?.addEventListener("click", () => {
  openHistoryFlow();
});

routeDayArrows.forEach((arrow, index) => {
  arrow.addEventListener("click", () => {
    routeDayOffset = Math.min(1, Math.max(-1, routeDayOffset + (index === 0 ? -1 : 1)));
    updateRouteDayLabel();
    routeProgress = 0;
    syncRouteVisuals();
    stopRoutePlayback();
  });
});

routePlayBtn?.addEventListener("click", () => {
  if (routeIsPlaying) {
    stopRoutePlayback();
    return;
  }

  if (routeProgress >= 1) {
    routeProgress = 0;
    syncRouteVisuals();
  }

  startRoutePlayback();
});

routeSliderTrack?.addEventListener("click", (event) => {
  const rect = routeSliderTrack.getBoundingClientRect();
  const next = (event.clientX - rect.left) / rect.width;
  routeProgress = Math.min(Math.max(next, 0), 1);
  syncRouteVisuals();
});

allBackButtons.forEach((button) => {
  button?.addEventListener("click", () => {
    goBackPhoneFlow();
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !permissionsFlow?.hasAttribute("hidden")) {
    if (!permissionsModalLayer?.hasAttribute("hidden")) {
      hidePermissionModalLayer();
      return;
    }

    if (!permissionSettingsScreen?.hasAttribute("hidden")) {
      permissionSettingsScreen?.setAttribute("hidden", "");
      permissionsMainScreen?.removeAttribute("hidden");
      activeSettingsPermissionKey = null;
      return;
    }

    closePermissionsFlow();
    return;
  }

  if (event.key === "Escape" && !zoneFlow?.hasAttribute("hidden")) {
    if (activeZoneOverlay) {
      hideZoneOverlays();
    } else if ((zoneViews.find((view) => view.classList.contains("is-active"))?.dataset.zoneView ?? "list") !== "list") {
      setZoneView("list");
    } else {
      closeZoneFlow();
    }
    return;
  }

  if (event.key === "Escape" && !manageTrackerFlow?.hasAttribute("hidden")) {
    if (!manageTrackerOverlay?.hasAttribute("hidden")) {
      closeManageTrackerDialog();
    } else {
      closeManageTrackerFlow();
    }
    return;
  }

  if (event.key === "Escape" && !editProfileFlow?.hasAttribute("hidden")) {
    if (activeEditProfileOverlay) {
      hideEditProfileOverlays();
    } else {
      closeEditProfileFlow();
    }
    return;
  }

  if (event.key === "Escape" && !settingsFlow?.hasAttribute("hidden")) {
    closeSettingsFlow();
    return;
  }

  if (event.key === "Escape" && !sosFlow?.hasAttribute("hidden")) {
    if ((sosViewHistory[sosViewHistory.length - 1] ?? "") === "code") {
      goBackSosFlow();
    } else {
      closeSosFlow();
    }
    return;
  }

  if (event.key === "Escape" && activeHomeSheet) {
    closeHomeSheet();
    return;
  }

  if (event.key === "Escape" && !connectHelpFlow?.hasAttribute("hidden")) {
    closeConnectHelpFlow();
    return;
  }

  if (event.key === "Escape" && !connectHelpDetailFlow?.hasAttribute("hidden")) {
    goBackConnectHelpDetailFlow();
    return;
  }

  if (event.key === "Escape" && !invitationFlow?.hasAttribute("hidden")) {
    closeInvitationFlow();
    return;
  }

  if (event.key === "Escape" && !routeFlow?.hasAttribute("hidden")) {
    closeRouteFlow();
    return;
  }

  if (event.key === "Escape" && !historyFlow?.hasAttribute("hidden")) {
    closeHistoryFlow();
    return;
  }

  if (event.key === "Escape" && !friendDetailFlow?.hasAttribute("hidden")) {
    closeFriendDetailFlow();
    openFriendDock();
  }
});

connectedFriends = readConnectedFriends().filter((friend) => friend && friend.id && friend.name && friend.shortLabel);
blockedFriends = readBlockedFriends().filter((friend) => friend && friend.id && friend.name && friend.shortLabel);
zones = readZones().map((zone) => normalizeZone(zone));
const legacyCustomZone = zones.find((zone) => zone.saved && zone.key === "custom");
if (legacyCustomZone) {
  legacyCustomZone.key = `custom-${Date.now()}-legacy`;
  legacyCustomZone.templateKey = "custom";
  writeZones();
}
selectedFriendId = null;
renderConnectedHome();
renderEditProfileState();
renderPermissionUI();
renderZoneList();
syncZoneRanges(500);
updateInvitationConfirmState();
updateSosCodeConfirmState();
renderPreFlowLanguageSelection();
openPreFlow();

// Allow the Figma capture flow to open a specific screen before serialization.
// Normal visits without this query parameter keep the existing Location default.
const captureView = new URLSearchParams(window.location.search).get("capture");
if (captureView === "trackers") {
  window.setTimeout(() => openManageTrackerFlow(), 7200);
}
if (captureView === "tracker-edit") {
  window.setTimeout(() => {
    openManageTrackerFlow();
    const friend = connectedFriends[0];
    if (!friend) return;
    const normalized = normalizeTrackerFriend(friend);
    pendingEditFriendId = friend.id;
    if (manageTrackerEditName) manageTrackerEditName.textContent = normalized.name ?? "Tracker";
    if (manageTrackerEditAvatar) manageTrackerEditAvatar.textContent = normalized.shortLabel ?? "SM";
    if (manageTrackerShareToggle) manageTrackerShareToggle.checked = friend.shareLocation !== false;
    manageTrackerEditOverlay?.removeAttribute("hidden");
  }, 7200);
}
if (captureView === "blacklist") {
  window.setTimeout(() => {
    openManageTrackerFlow();
    window.setTimeout(() => openBlacklistFlow(), 200);
  }, 7200);
}
if (captureView === "blacklist-filled") {
  window.setTimeout(() => {
    blockedFriends = [{ ...validCodeMap.family88, shareLocation: false }];
    openManageTrackerFlow();
    window.setTimeout(() => openBlacklistFlow(), 200);
  }, 7200);
}
if (captureView === "settings") {
  window.setTimeout(() => openSettingsFlow(), 7200);
}

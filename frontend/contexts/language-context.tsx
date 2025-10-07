"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "yo" | "pid" | "ha" | "ig"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    home: "Home",
    dashboard: "Dashboard",
    useVoice: "Use voice",

    // Sidebar
    send: "Send",
    receive: "Receive",
    save: "Save",
    support: "Support",
    settings: "Settings",
    help: "Help",
    openMenu: "Open menu",
    closeMenu: "Close menu",

    // Landing Page
    heroTitle: "Your Trusted Financial Companion",
    heroSubtitle: "Manage money, save smart, and grow your wealth - all in your language, with your voice",
    getStarted: "Get Started",
    learnMore: "Learn More",

    featureVoiceTitle: "Voice-First Banking",
    featureVoiceDesc: "Speak naturally in your language - no typing needed",
    featureMultilingualTitle: "Multilingual Support",
    featureMultilingualDesc: "English, Yoruba, Pidgin, Hausa, and Igbo",
    featureSavingsTitle: "Smart Savings",
    featureSavingsDesc: "Set goals and track your progress effortlessly",

    whyChooseTitle: "Why Choose PadiMama?",
    whyTrustTitle: "Built for Trust",
    whyTrustDesc: "Bank-level security with local understanding",
    whySimpleTitle: "Simple & Accessible",
    whySimpleDesc: "No complex forms or confusing terms",
    whyCommunityTitle: "Community-Driven",
    whyCommunityDesc: "Designed with everyday Nigerians in mind",

    readyTitle: "Ready to Take Control of Your Finances?",
    readySubtitle: "Join thousands of Nigerians managing their money smarter",
    startToday: "Start Today",

    footerTagline: "Your trusted financial companion",
    footerRights: "All rights reserved",

    // Dashboard
    welcomeBack: "Welcome back",
    totalBalance: "Total Balance",
    savings: "Savings",
    expenses: "Expenses",
    savingsGoal: "Savings Goal",
    recentTransactions: "Recent Transactions",
    viewAll: "View All",

    // Send Page
    sendMoney: "Send Money",
    recipientName: "Recipient Name",
    phoneNumber: "Phone Number",
    amount: "Amount",
    note: "Note (Optional)",
    sendNow: "Send Now",
    recentRecipients: "Recent Recipients",

    // Receive Page
    receiveMoney: "Receive Money",
    yourAccountDetails: "Your Account Details",
    accountName: "Account Name",
    accountNumber: "Account Number",
    bankName: "Bank Name",
    shareDetails: "Share Details",
    qrCode: "QR Code",
    scanToReceive: "Scan to receive payment",

    // Save Page
    savingsGoals: "Savings Goals",
    createNewGoal: "Create New Goal",
    goalName: "Goal Name",
    targetAmount: "Target Amount",
    currentAmount: "Current Amount",
    deadline: "Deadline",
    addFunds: "Add Funds",

    // Support Page
    supportCenter: "Support Center",
    howCanWeHelp: "How can we help you today?",
    searchPlaceholder: "Search for help...",
    commonQuestions: "Common Questions",
    contactSupport: "Contact Support",
    callUs: "Call Us",
    emailUs: "Email Us",
    liveChat: "Live Chat",

    // Settings Page
    accountSettings: "Account Settings",
    languagePreference: "Language Preference",
    selectLanguage: "Select your preferred language",
    securitySettings: "Security Settings",
    changePin: "Change PIN",
    enableBiometric: "Enable Biometric",
    connectedDevices: "Connected Devices",
    notifications: "Notifications",
    pushNotifications: "Push Notifications",
    emailNotifications: "Email Notifications",
    smsAlerts: "SMS Alerts",
    saveChanges: "Save Changes",

    // 404 Page
    pageNotFound: "Page Not Found",
    pageNotFoundDesc: "The page you're looking for doesn't exist or has been moved",
    backToHome: "Back to Home",
    redirecting: "Redirecting to home in",
    seconds: "seconds",
  },
  yo: {
    // Header
    home: "Ilé",
    dashboard: "Àkójọpọ̀",
    useVoice: "Lo ohùn",

    // Sidebar
    send: "Fíránṣẹ́",
    receive: "Gbà",
    save: "Fipamọ́",
    support: "Ìrànlọ́wọ́",
    settings: "Ètò",
    help: "Ìrànlọ́wọ́",
    openMenu: "Ṣí àkójọ",
    closeMenu: "Tì àkójọ",

    // Landing Page
    heroTitle: "Ọ̀rẹ́ Owó Tí O Lè Gbẹ́kẹ̀lé",
    heroSubtitle: "Ṣàkóso owó, fipamọ́ dáadáa, kí owó rẹ sì pọ̀ sí i - ní èdè rẹ, pẹ̀lú ohùn rẹ",
    getStarted: "Bẹ̀rẹ̀",
    learnMore: "Kọ́ Síi",

    featureVoiceTitle: "Ìfowópamọ́ Ohùn",
    featureVoiceDesc: "Sọ̀rọ̀ ní èdè rẹ - kò sí ìtẹ̀wé",
    featureMultilingualTitle: "Èdè Púpọ̀",
    featureMultilingualDesc: "Gẹ̀ẹ́sì, Yorùbá, Pidgin, Hausa, àti Igbo",
    featureSavingsTitle: "Ìfipamọ́ Ọlọ́gbọ́n",
    featureSavingsDesc: "Ṣètò àfojúsùn kí o sì tọ́jú ìlọsíwájú rẹ",

    whyChooseTitle: "Kí Ló Fà Tí O Fẹ́ Yan PadiMama?",
    whyTrustTitle: "A Kọ́ Fún Ìgbẹ́kẹ̀lé",
    whyTrustDesc: "Ààbò tó dára pẹ̀lú òye ìbílẹ̀",
    whySimpleTitle: "Rọrùn & Wà Fún Gbogbo Ènìyàn",
    whySimpleDesc: "Kò sí fọ́ọ̀mù tó nira tàbí ọ̀rọ̀ tó ń dààmú",
    whyCommunityTitle: "Àwùjọ Ni Ó Ṣe É",
    whyCommunityDesc: "A ṣe é fún àwọn ará Nàìjíríà lójoojúmọ́",

    readyTitle: "Ṣe O Ti Ṣetán Láti Ṣàkóso Owó Rẹ?",
    readySubtitle: "Darapọ̀ mọ́ ẹgbẹẹgbẹ̀rún ará Nàìjíríà tó ń ṣàkóso owó wọn dáadáa",
    startToday: "Bẹ̀rẹ̀ Lónìí",

    footerTagline: "Ọ̀rẹ́ owó tí o lè gbẹ́kẹ̀lé",
    footerRights: "Gbogbo ẹ̀tọ́ wà",

    // Dashboard
    welcomeBack: "Káàbọ̀ padà",
    totalBalance: "Àpapọ̀ Owó",
    savings: "Ìfipamọ́",
    expenses: "Ìnáwó",
    savingsGoal: "Àfojúsùn Ìfipamọ́",
    recentTransactions: "Àwọn Ìṣòwò Tuntun",
    viewAll: "Wo Gbogbo Rẹ̀",

    // Send Page
    sendMoney: "Fíránṣẹ́ Owó",
    recipientName: "Orúkọ Olùgbà",
    phoneNumber: "Nọ́mbà Fóònù",
    amount: "Iye Owó",
    note: "Àkọsílẹ̀ (Tí O Bá Fẹ́)",
    sendNow: "Fíránṣẹ́ Báyìí",
    recentRecipients: "Àwọn Olùgbà Tuntun",

    // Receive Page
    receiveMoney: "Gbà Owó",
    yourAccountDetails: "Àlàyé Àkáǹtì Rẹ",
    accountName: "Orúkọ Àkáǹtì",
    accountNumber: "Nọ́mbà Àkáǹtì",
    bankName: "Orúkọ Bánkì",
    shareDetails: "Pín Àlàyé",
    qrCode: "Kóòdù QR",
    scanToReceive: "Ṣàyẹ̀wò láti gbà owó",

    // Save Page
    savingsGoals: "Àwọn Àfojúsùn Ìfipamọ́",
    createNewGoal: "Ṣẹ̀dá Àfojúsùn Tuntun",
    goalName: "Orúkọ Àfojúsùn",
    targetAmount: "Iye Owó Àfojúsùn",
    currentAmount: "Iye Owó Báyìí",
    deadline: "Ọjọ́ Ìparí",
    addFunds: "Fi Owó Kún",

    // Support Page
    supportCenter: "Ilé Ìrànlọ́wọ́",
    howCanWeHelp: "Báwo Ni A Ṣe Lè Ràn Ọ́ Lọ́wọ́ Lónìí?",
    searchPlaceholder: "Wá ìrànlọ́wọ́...",
    commonQuestions: "Àwọn Ìbéèrè Tó Wọ́pọ̀",
    contactSupport: "Kàn Sí Ìrànlọ́wọ́",
    callUs: "Pe Wá",
    emailUs: "Fi Ímeèlì Ránṣẹ́",
    liveChat: "Ìfọ̀rọ̀wérọ̀ Láìfọwọ́yí",

    // Settings Page
    accountSettings: "Ètò Àkáǹtì",
    languagePreference: "Èdè Tí O Fẹ́ràn",
    selectLanguage: "Yan èdè tí o fẹ́ràn",
    securitySettings: "Ètò Ààbò",
    changePin: "Yí PIN Padà",
    enableBiometric: "Mú Biometric Ṣiṣẹ́",
    connectedDevices: "Àwọn Ẹ̀rọ Tó Sopọ̀",
    notifications: "Àwọn Ìfitọ́nilétí",
    pushNotifications: "Ìfitọ́nilétí Títa",
    emailNotifications: "Ìfitọ́nilétí Ímeèlì",
    smsAlerts: "Ìkìlọ̀ SMS",
    saveChanges: "Fi Àyípadà Pamọ́",

    // 404 Page
    pageNotFound: "A Kò Rí Ojú Ìwé Náà",
    pageNotFoundDesc: "Ojú ìwé tí o ń wá kò sí tàbí a ti gbé e lọ",
    backToHome: "Padà Sí Ilé",
    redirecting: "Ń darí padà sí ilé ní",
    seconds: "ìṣẹ́jú àáyá",
  },
  pid: {
    // Header
    home: "Home",
    dashboard: "Dashboard",
    useVoice: "Use voice",

    // Sidebar
    send: "Send",
    receive: "Collect",
    save: "Save",
    support: "Help",
    settings: "Settings",
    help: "Help",
    openMenu: "Open menu",
    closeMenu: "Close menu",

    // Landing Page
    heroTitle: "Your Padi Wey You Fit Trust For Money Matter",
    heroSubtitle: "Manage your money, save well-well, make your money grow - for your language, with your voice",
    getStarted: "Start Now",
    learnMore: "Learn More",

    featureVoiceTitle: "Talk Your Money",
    featureVoiceDesc: "Just talk for your language - no need to dey type",
    featureMultilingualTitle: "Plenty Language",
    featureMultilingualDesc: "English, Yoruba, Pidgin, Hausa, and Igbo",
    featureSavingsTitle: "Smart Savings",
    featureSavingsDesc: "Set your target and see how you dey progress",

    whyChooseTitle: "Why You Go Choose PadiMama?",
    whyTrustTitle: "We Build Am For Trust",
    whyTrustDesc: "Bank level security wey understand our people",
    whySimpleTitle: "E Simple & Everybody Fit Use Am",
    whySimpleDesc: "No wahala form or confusing words",
    whyCommunityTitle: "Na Community Build Am",
    whyCommunityDesc: "We design am for everyday Naija people",

    readyTitle: "You Don Ready To Control Your Money?",
    readySubtitle: "Join thousands of Naija people wey dey manage their money better",
    startToday: "Start Today",

    footerTagline: "Your padi wey you fit trust for money matter",
    footerRights: "All rights reserved",

    // Dashboard
    welcomeBack: "Welcome back",
    totalBalance: "Total Money",
    savings: "Savings",
    expenses: "Wetin You Spend",
    savingsGoal: "Savings Target",
    recentTransactions: "Recent Transactions",
    viewAll: "See All",

    // Send Page
    sendMoney: "Send Money",
    recipientName: "Person Name",
    phoneNumber: "Phone Number",
    amount: "How Much",
    note: "Note (If You Want)",
    sendNow: "Send Now",
    recentRecipients: "People Wey You Don Send Before",

    // Receive Page
    receiveMoney: "Collect Money",
    yourAccountDetails: "Your Account Details",
    accountName: "Account Name",
    accountNumber: "Account Number",
    bankName: "Bank Name",
    shareDetails: "Share Details",
    qrCode: "QR Code",
    scanToReceive: "Scan to collect money",

    // Save Page
    savingsGoals: "Savings Targets",
    createNewGoal: "Make New Target",
    goalName: "Target Name",
    targetAmount: "How Much You Wan Save",
    currentAmount: "Wetin You Get Now",
    deadline: "When You Wan Finish",
    addFunds: "Add Money",

    // Support Page
    supportCenter: "Help Center",
    howCanWeHelp: "How We Fit Help You Today?",
    searchPlaceholder: "Search for help...",
    commonQuestions: "Questions Wey People Dey Ask",
    contactSupport: "Contact Support",
    callUs: "Call Us",
    emailUs: "Email Us",
    liveChat: "Live Chat",

    // Settings Page
    accountSettings: "Account Settings",
    languagePreference: "Language Wey You Like",
    selectLanguage: "Choose your language",
    securitySettings: "Security Settings",
    changePin: "Change PIN",
    enableBiometric: "Use Fingerprint",
    connectedDevices: "Devices Wey Connect",
    notifications: "Notifications",
    pushNotifications: "Push Notifications",
    emailNotifications: "Email Notifications",
    smsAlerts: "SMS Alerts",
    saveChanges: "Save Changes",

    // 404 Page
    pageNotFound: "We No See This Page",
    pageNotFoundDesc: "The page wey you dey find no dey or dem don move am",
    backToHome: "Go Back Home",
    redirecting: "We dey take you go home for",
    seconds: "seconds",
  },
  ha: {
    // Header
    home: "Gida",
    dashboard: "Dashboard",
    useVoice: "Yi amfani da murya",

    // Sidebar
    send: "Aika",
    receive: "Karɓa",
    save: "Ajiye",
    support: "Taimako",
    settings: "Saitunan",
    help: "Taimako",
    openMenu: "Buɗe menu",
    closeMenu: "Rufe menu",

    // Landing Page
    heroTitle: "Abokin Kuɗi Wanda Kake Amincewa",
    heroSubtitle: "Sarrafa kuɗi, ajiye da kyau, kuma ƙara kuɗinka - a cikin harshenka, da muryarka",
    getStarted: "Fara",
    learnMore: "Ƙara Koyo",

    featureVoiceTitle: "Banking Ta Murya",
    featureVoiceDesc: "Yi magana a harshenka - babu buƙatar rubutu",
    featureMultilingualTitle: "Harsuna Da Yawa",
    featureMultilingualDesc: "Turanci, Yarbanci, Pidgin, Hausa, da Igbo",
    featureSavingsTitle: "Ajiyar Kuɗi Mai Wayo",
    featureSavingsDesc: "Saita manufa kuma bi ci gaban ka",

    whyChooseTitle: "Me Yasa Za Ka Zaɓi PadiMama?",
    whyTrustTitle: "An Gina Shi Don Amana",
    whyTrustDesc: "Tsaro kamar na banki tare da fahimtar gida",
    whySimpleTitle: "Sauƙi & Mai Sauƙin Amfani",
    whySimpleDesc: "Babu fom masu wuyar gaske ko kalmomi masu ruɗewa",
    whyCommunityTitle: "Al'umma Ta Gina Shi",
    whyCommunityDesc: "An tsara shi don 'yan Najeriya na yau da kullun",

    readyTitle: "Shin Ka Shirya Don Sarrafa Kuɗinka?",
    readySubtitle: "Shiga cikin dubban 'yan Najeriya da ke sarrafa kuɗinsu da kyau",
    startToday: "Fara Yau",

    footerTagline: "Abokin kuɗi wanda kake amincewa",
    footerRights: "Duk haƙƙoƙi an keɓe",

    // Dashboard
    welcomeBack: "Barka da dawowa",
    totalBalance: "Jimlar Kuɗi",
    savings: "Ajiya",
    expenses: "Kashe Kuɗi",
    savingsGoal: "Manufar Ajiya",
    recentTransactions: "Mu'amala Na Baya-bayan Nan",
    viewAll: "Duba Duka",

    // Send Page
    sendMoney: "Aika Kuɗi",
    recipientName: "Sunan Mai Karɓa",
    phoneNumber: "Lambar Waya",
    amount: "Adadin Kuɗi",
    note: "Bayanin Kula (Idan Kana So)",
    sendNow: "Aika Yanzu",
    recentRecipients: "Masu Karɓa Na Baya-bayan Nan",

    // Receive Page
    receiveMoney: "Karɓi Kuɗi",
    yourAccountDetails: "Bayanan Asusun Ka",
    accountName: "Sunan Asusu",
    accountNumber: "Lambar Asusu",
    bankName: "Sunan Banki",
    shareDetails: "Raba Bayani",
    qrCode: "Lambar QR",
    scanToReceive: "Duba don karɓar kuɗi",

    // Save Page
    savingsGoals: "Manufofin Ajiya",
    createNewGoal: "Ƙirƙiri Sabuwar Manufa",
    goalName: "Sunan Manufa",
    targetAmount: "Adadin Da Ake Nema",
    currentAmount: "Adadin Yanzu",
    deadline: "Ranar Ƙarshe",
    addFunds: "Ƙara Kuɗi",

    // Support Page
    supportCenter: "Cibiyar Taimako",
    howCanWeHelp: "Ta Yaya Za Mu Taimake Ka Yau?",
    searchPlaceholder: "Nemo taimako...",
    commonQuestions: "Tambayoyin Da Ake Yawan Yi",
    contactSupport: "Tuntuɓi Taimako",
    callUs: "Kira Mu",
    emailUs: "Aika Mana Imel",
    liveChat: "Tattaunawa Kai Tsaye",

    // Settings Page
    accountSettings: "Saitunan Asusu",
    languagePreference: "Zaɓin Harshe",
    selectLanguage: "Zaɓi harshen da kake so",
    securitySettings: "Saitunan Tsaro",
    changePin: "Canja PIN",
    enableBiometric: "Kunna Biometric",
    connectedDevices: "Na'urorin Da Aka Haɗa",
    notifications: "Sanarwa",
    pushNotifications: "Sanarwar Tura",
    emailNotifications: "Sanarwar Imel",
    smsAlerts: "Faɗakarwar SMS",
    saveChanges: "Ajiye Canje-canje",

    // 404 Page
    pageNotFound: "Ba A Sami Shafin Ba",
    pageNotFoundDesc: "Shafin da kake nema ba ya wanzu ko an motsa shi",
    backToHome: "Koma Gida",
    redirecting: "Ana mayar da kai gida cikin",
    seconds: "daƙiƙa",
  },
  ig: {
    // Header
    home: "Ụlọ",
    dashboard: "Dashboard",
    useVoice: "Jiri olu",

    // Sidebar
    send: "Zipu",
    receive: "Nata",
    save: "Chekwaa",
    support: "Enyemaka",
    settings: "Ntọala",
    help: "Enyemaka",
    openMenu: "Meghee menu",
    closeMenu: "Mechie menu",

    // Landing Page
    heroTitle: "Enyi Ego Gị Nke Ị Nwere Ike Ịtụkwasị Obi",
    heroSubtitle: "Jikwaa ego, chekwaa nke ọma, mee ka ego gị too - n'asụsụ gị, site n'olu gị",
    getStarted: "Malite",
    learnMore: "Mụtakwuo",

    featureVoiceTitle: "Banking Site N'Olu",
    featureVoiceDesc: "Kwuo okwu n'asụsụ gị - ọ dịghị mkpa ịpị mkpụrụedemede",
    featureMultilingualTitle: "Ọtụtụ Asụsụ",
    featureMultilingualDesc: "Bekee, Yoruba, Pidgin, Hausa, na Igbo",
    featureSavingsTitle: "Nchekwa Ego Nwere Ọgụgụ Isi",
    featureSavingsDesc: "Tọọ ebumnuche ma soro ọganihu gị",

    whyChooseTitle: "Gịnị Mere Ị Ga-Ahọrọ PadiMama?",
    whyTrustTitle: "E Wuru Ya Maka Ntụkwasị Obi",
    whyTrustDesc: "Nchekwa dị ka nke ụlọ akụ na ntụkwasị obi obodo",
    whySimpleTitle: "Dị Mfe & Dị Mfe Iji",
    whySimpleDesc: "Enweghị fọọm siri ike ma ọ bụ okwu na-agbagwoju anya",
    whyCommunityTitle: "Obodo Wuru Ya",
    whyCommunityDesc: "E mere ya maka ndị Naịjirịa nkịtị",

    readyTitle: "Ị Dị Njikere Ịchịkwa Ego Gị?",
    readySubtitle: "Sonyere ọtụtụ puku ndị Naịjirịa na-achịkwa ego ha nke ọma",
    startToday: "Malite Taa",

    footerTagline: "Enyi ego gị nke ị nwere ike ịtụkwasị obi",
    footerRights: "Ikike niile echekwabara",

    // Dashboard
    welcomeBack: "Nnọọ ọzọ",
    totalBalance: "Ngụkọta Ego",
    savings: "Nchekwa",
    expenses: "Mmefu",
    savingsGoal: "Ebumnuche Nchekwa",
    recentTransactions: "Azụmahịa Na-adịbeghị Anya",
    viewAll: "Lee Ha Niile",

    // Send Page
    sendMoney: "Zipu Ego",
    recipientName: "Aha Onye Nnata",
    phoneNumber: "Nọmba Ekwentị",
    amount: "Ego Ole",
    note: "Ndetu (Ọ Bụrụ Na Ị Chọrọ)",
    sendNow: "Zipu Ugbu A",
    recentRecipients: "Ndị Nnata Na-adịbeghị Anya",

    // Receive Page
    receiveMoney: "Nata Ego",
    yourAccountDetails: "Nkọwa Akaụntụ Gị",
    accountName: "Aha Akaụntụ",
    accountNumber: "Nọmba Akaụntụ",
    bankName: "Aha Ụlọ Akụ",
    shareDetails: "Kesaa Nkọwa",
    qrCode: "Koodu QR",
    scanToReceive: "Nyochaa iji nata ego",

    // Save Page
    savingsGoals: "Ebumnuche Nchekwa",
    createNewGoal: "Mepụta Ebumnuche Ọhụrụ",
    goalName: "Aha Ebumnuche",
    targetAmount: "Ego A Na-achọ",
    currentAmount: "Ego Dị Ugbu A",
    deadline: "Ụbọchị Ikpeazụ",
    addFunds: "Tinye Ego",

    // Support Page
    supportCenter: "Ebe Enyemaka",
    howCanWeHelp: "Kedu Ka Anyị Ga-Esi Nyere Gị Aka Taa?",
    searchPlaceholder: "Chọọ enyemaka...",
    commonQuestions: "Ajụjụ Ndị A Na-ajụkarị",
    contactSupport: "Kpọtụrụ Enyemaka",
    callUs: "Kpọọ Anyị",
    emailUs: "Zitere Anyị Email",
    liveChat: "Mkparịta Ụka Dị Ndụ",

    // Settings Page
    accountSettings: "Ntọala Akaụntụ",
    languagePreference: "Asụsụ Ị Họọrọ",
    selectLanguage: "Họrọ asụsụ ị họọrọ",
    securitySettings: "Ntọala Nchekwa",
    changePin: "Gbanwee PIN",
    enableBiometric: "Mee Ka Biometric Rụọ Ọrụ",
    connectedDevices: "Ngwaọrụ Ejikọtara",
    notifications: "Ọkwa",
    pushNotifications: "Ọkwa Ntinye",
    emailNotifications: "Ọkwa Email",
    smsAlerts: "Ọkwa SMS",
    saveChanges: "Chekwaa Mgbanwe",

    // 404 Page
    pageNotFound: "Ahụghị Ibe Ahụ",
    pageNotFoundDesc: "Ibe ị na-achọ adịghị ma ọ bụ e bugharịala ya",
    backToHome: "Laghachi N'ụlọ",
    redirecting: "Na-eweghachi gị n'ụlọ n'ime",
    seconds: "sekọnd",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  // Load language from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("padi_language") as Language
    if (saved && translations[saved]) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("padi_language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}

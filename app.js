// Clean Sri Lanka හරිත මාවත - Interactive Prototype Logic (Multilingual + Auth + Persistent Language)

const STORAGE_LANG_KEY = 'csl_haritha_saved_lang';
const STORAGE_LOGGED_BEFORE_KEY = 'csl_haritha_logged_before';

const I18N = {
  si: {
    langLabel: 'සිංහල',
    brandSub: 'හරිත මාවත',
    appSubHeader: 'ජාතික හරිත ආරක්ෂක යෙදුම',
    heroBadge: 'නිල පුරවැසි ගස් රැකවරණ වැඩසටහන',
    welcomeSub: 'ශ්‍රී ලංකාවේ හරිත අනාගතය සුරකින ඩිජිටල් මාවතට සාදරයෙන් පිළිගනිමු.',
    selectLangPrompt: 'ඔබගේ භාෂාව තෝරන්න',
    currentLangLabel: 'වත්මන් භාෂාව:',
    changeLangBtn: 'භාෂාව වෙනස් කරන්න',
    loginBtn: 'පිවිසෙන්න (Login)',
    signupBtn: 'ලියාපදිංචි වන්න (Sign In)',
    logoutTitle: 'පිටවන්න',
    // Login Screen
    backBtn: '← ආපසු',
    loginScreenTag: 'පරිශීලක පිවිසුම',
    loginScreenTitle: 'ගිණුමට පිවිසෙන්න',
    loginScreenDesc: 'ඔබගේ විද්‍යුත් තැපෑල හෝ දුරකථන අංකය සහ මුරපදය ඇතුළත් කර පිවිසෙන්න.',
    loginIdentifierLabel: 'විද්‍යුත් තැපෑල හෝ දුරකථන අංකය *',
    loginIdentifierPlaceholder: 'name@mail.com හෝ 07X XXX XXXX',
    loginPasswordLabel: 'මුරපදය *',
    loginPasswordPlaceholder: 'ඔබගේ මුරපදය ඇතුළත් කරන්න',
    loginSubmitBtn: 'පිවිසෙන්න',
    switchToSignupText: 'ගිණුමක් නොමැතිද? ලියාපදිංචි වන්න',
    // Registration / Profile Screen
    regStepTag: 'නව ගිණුමක් සෑදීම',
    regTitle: 'පැතිකඩ ලියාපදිංචිය',
    autoFillBtn: '✨ නිදසුන් දත්ත',
    profileHelperTitle: 'ඕනෑම අයෙකුට මූලික තොරතුරු පුරවා ලියාපදිංචි විය හැක. ගසක් රැකබලා ගැනීමට පහත කොටස විවෘත කරන්න.',
    fullNameLabel: 'සම්පූර්ණ නම *',
    fullNamePlaceholder: 'උදා: ගිතාරා විජේසිංහ',
    nameHelp: 'ඔබගේ සම්පූර්ණ නම ඇතුළත් කරන්න',
    emailLabel: 'විද්‍යුත් තැපැල් ලිපිනය *',
    emailPlaceholder: 'උදා: name@mail.com',
    emailHelp: 'විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න',
    phoneLabel: 'දුරකථන අංකය *',
    phonePlaceholder: '07X XXX XXXX',
    phoneHelp: 'ජංගම දුරකථන අංකය ඇතුළත් කරන්න',
    passwordLabel: 'මුරපදය *',
    passwordPlaceholder: 'අවම අකුරු 6ක මුරපදයක්',
    passwordHelp: 'ආරක්ෂිත මුරපදයක් ඇතුළත් කරන්න',
    confirmPasswordLabel: 'මුරපදය තහවුරු කරන්න *',
    confirmPasswordPlaceholder: 'මුරපදය නැවත ඇතුළත් කරන්න',
    confirmPasswordHelp: 'ඉහත මුරපදයම නැවත යොදන්න',
    caretakerToggleTitle: '🌱 ගසක් රැකබලා ගන්නෙකු වන්න',
    caretakerToggleSub: 'ගසක් භාරගෙන නඩත්තු කිරීමට අමතර විස්තර එක් කිරීමට ක්ලික් කරන්න',
    addressLabel: 'පදිංචි ලිපිනය *',
    addressPlaceholder: 'අංකය, වීදිය සහ නගරය',
    addressHelp: 'ඔබගේ පදිංචි ලිපිනය ඇතුළත් කරන්න',
    districtLabel: 'දිස්ත්‍රික්කය *',
    districtHelp: 'ඔබගේ දිස්ත්‍රික්කය තෝරන්න',
    dsLabel: 'ප්‍රාදේශීය ලේකම් කොට්ඨාසය *',
    dsHelp: 'ප්‍රාදේශීය ලේකම් කොට්ඨාසය තෝරන්න',
    gpsCardHeading: '🛰️ ඉදිරියට යාමට GPS සක්‍රීය කරන්න',
    gpsTitle: 'ගස් රැකබලා ගන්නෙකු ලෙස ලියාපදිංචි වීමට GPS අවශ්‍ය වේ',
    gpsTurnOnBtn: '📍 GPS ඔන් කරන්න',
    gpsActiveBtn: '✓ GPS සක්‍රීයයි',
    gpsVerified: 'GPS ස්ථානය තහවුරු කරන ලදී! (6.9061° N, 79.9196° E)',
    gpsModalTitle: 'GPS සක්‍රීය කරන්න',
    gpsModalDesc: 'ගස් නඩත්තු කිරීමේදී ඔබ ගසට මීටර් 5–10ක් ඇතුළත සිටින බව තහවුරු කිරීමට GPS භාවිතා කෙරේ.',
    gpsAllowBtn: 'GPS අවසර ලබා දෙන්න',
    gpsNotNowBtn: 'පසුව කරන්න',
    registerSubmitBtn: 'ලියාපදිංචිය සම්පූර්ණ කරන්න',
    switchToLoginText: 'දැනටමත් ගිණුමක් තිබේද? පිවිසෙන්න',
    passwordMismatchToast: 'මුරපද දෙක එකිනෙකට නොගැලපේ!',
    // Map Screen
    gpsSimTitle: '🛰️ GPS දුර පරීක්ෂකය',
    gpsSimSub: 'සක්‍රීය කිරීමට මීටර් 5–10ක් ඇතුළතට ගෙන එන්න',
    walkCloserBtn: '🏃 ළඟට යන්න (6m)',
    stepBackBtn: '↩ දුරට යන්න (45m)',
    distanceAwayText: 'ආසන්නම ගසට දුර:',
    youLabel: 'ඔබ',
    tapToCare: '✨ නඩත්තු කරන්න',
    assignedTreesTitle: 'මට අනුයුක්ත ගස් (3)',
    assignedTreesHint: 'නඩත්තු කිරීමට සක්‍රීය ගසක් මත ටැප් කරන්න',
    careActionBadge: 'නඩත්තු →',
    tooFarBadge: 'දුර වැඩියි',
    moveCloserToast: 'ගස සක්‍රීය කිරීමට ළඟට යන්න! (මීටර් 5–10ක් ඇතුළත)',
    proximityActiveMsg: 'ඔබ ගස අසල සිටී! නඩත්තු කිරීමට ගස මත ටැප් කරන්න.',
    proximityInactiveMsg: 'ගසෙන් දුරින් සිටී — සක්‍රීය කිරීමට මීටර් 10ක් ඇතුළතට යන්න.',
    // Tree Care Screen
    backToMapBtn: '← සිතියම',
    gpsActivePill: '📍 GPS සක්‍රීයයි (6m)',
    moistureLabel: 'තෙතමනය',
    nutrientsLabel: 'පෝෂණය',
    guardLabel: 'ආරක්ෂාව',
    fencedStatus: 'ආරක්ෂිතයි ✓',
    unfencedStatus: 'වැටක් නැත',
    oneTapHeading: 'සරල නඩත්තු බොත්තම් (තනි ටැප් කිරීමකින්)',
    waterTitle: 'ජලය',
    waterSub: 'වතුර දැමීම',
    fertTitle: 'පොහොර',
    fertSub: 'පොහොර දැමීම',
    fenceTitle: 'ආරක්ෂක වැට',
    fenceSub: 'වැටක් ගැසීම',
    photoProofTitle: '📸 නඩත්තු ඡායාරූප තහවුරු කිරීම',
    photoSnapBtn: '📷 ඡායාරූප',
    photoUploadBtn: 'උඩුගත කරන්න',
    photoPrompt: 'අමතර ලකුණු +15ක් සඳහා ඡායාරූපයක් එක් කරන්න',
    photoDone: 'ස්ථානය තහවුරු කළ ඡායාරූපය එක් කරන ලදී ✓',
    // Public Reviews Screen
    publicReviewsTitle: 'මහජන ගස් සහ සමාලෝචන',
    publicReviewsSub: 'ප්‍රජාව විසින් සිටුවා රැකබලා ගන්නා ගස් පරීක්ෂා කරන්න',
    filterAll: 'සියල්ල',
    filterHealthy: 'සෞඛ්‍යසම්පන්න',
    filterIdle: '⚠️ අක්‍රීය',
    healthyPill: '🌿 සෞඛ්‍යසම්පන්න',
    idlePill: '⚠️ මාස 2+ අක්‍රීයයි',
    protectedByPrefix: 'ආරක්ෂා කරන්නේ:',
    idleAlertTitle: '⚠️ අක්‍රීය ගස් නිවේදනය (දින',
    idleAlertDesc: 'මාස 2කට වඩා නඩත්තු කර නැත. මෙම ගස භාරගෙන රැකබලා ගන්න!',
    takeoverBtn: '🤝 ගස භාර ගැනීමට ඉල්ලුම් කරන්න',
    takeoverSentBtn: '✓ භාර ගැනීමේ ඉල්ලීම යොමු කෙරිණි',
    leaveReviewTitle: 'මහජන සමාලෝචනයක් එක් කරන්න',
    reviewPlaceholder: 'මෙම ගසේ වත්මන් තත්ත්වය පිළිබඳව ඔබගේ අදහස ලියන්න...',
    attachPhotoBtn: '📷 ඡායාරූපයක් එක් කරන්න',
    photoAttachedBtn: '📷 ඡායාරූපය එක් කෙරිණි ✓',
    postReviewBtn: 'පළ කරන්න',
    recentVerificationsHeading: 'මෑත කාලීන මහජන සමාලෝචන',
    // Time-lapse & Nav
    milestoneTag: 'වසර 1ක හරිත සන්ධිස්ථානය',
    timelapseTitle: 'වර්ධන කාල-රාමු වීඩියෝව (Time-Lapse)',
    timelapseSub: 'පැළයේ සිට විශාල ගසක් දක්වා වර්ධනය වූ තත්පර 10ක මතකාවර්ජනය',
    shareSocialsHeading: 'සමාජ මාධ්‍ය වෙත බෙදාගන්න',
    navMap: 'සිතියම',
    navCare: 'නඩත්තුව',
    navPublic: 'මහජන',
    navMemories: 'මතකයන්',
    demoNav1: '1. භාෂාව',
    demoNav2: '2. ලියාපදිංචිය',
    demoNav3: '3. සිතියම',
    demoNav4: '4. නඩත්තුව',
    demoNav5: '5. සමාලෝචන',
    demoNav6: '6. වීඩියෝව'
  },
  ta: {
    langLabel: 'தமிழ்',
    brandSub: 'பசுமைப் பாதை',
    appSubHeader: 'தேசிய பசுமைப் பாதுகாவலர் செயலி',
    heroBadge: 'அதிகாரப்பூர்வ குடிமக்கள் மரப் பராமரிப்பு திட்டம்',
    welcomeSub: 'இலங்கையின் பசுமை எதிர்காலத்தை பாதுகாக்கும் டிஜிட்டல் பாதைக்கு வரவேற்கிறோம்.',
    selectLangPrompt: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    currentLangLabel: 'தற்போதைய மொழி:',
    changeLangBtn: 'மொழியை மாற்று',
    loginBtn: 'உள்நுழைய (Login)',
    signupBtn: 'பதிவு செய்க (Sign In)',
    logoutTitle: 'வெளியேறு',
    // Login Screen
    backBtn: '← பின்செல்',
    loginScreenTag: 'பயனர் உள்நுழைவு',
    loginScreenTitle: 'கணக்கில் உள்நுழைய',
    loginScreenDesc: 'உங்கள் மின்னஞ்சல் அல்லது தொலைபேசி எண் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.',
    loginIdentifierLabel: 'மின்னஞ்சல் அல்லது தொலைபேசி எண் *',
    loginIdentifierPlaceholder: 'name@mail.com அல்லது 07X XXX XXXX',
    loginPasswordLabel: 'கடவுச்சொல் *',
    loginPasswordPlaceholder: 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்',
    loginSubmitBtn: 'உள்நுழைய',
    switchToSignupText: 'கணக்கு இல்லையா? பதிவு செய்க',
    // Registration / Profile Screen
    regStepTag: 'புதிய கணக்கு உருவாக்கம்',
    regTitle: 'சுயவிவரப் பதிவு',
    autoFillBtn: '✨ மாதிரி தரவு',
    profileHelperTitle: 'யாரும் அடிப்படை விவரங்களை நிரப்பி உள்நுழையலாம். மரத்தை பராமரிக்க கீழே உள்ள பகுதியைத் திறக்கவும்.',
    fullNameLabel: 'முழுப் பெயர் *',
    fullNamePlaceholder: 'எ.கா: கிதாரா விஜேசிங்க',
    nameHelp: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
    emailLabel: 'மின்னஞ்சல் முகவரி *',
    emailPlaceholder: 'எ.கா: name@mail.com',
    emailHelp: 'செயலில் உள்ள மின்னஞ்சல் முகவரியை உள்ளிடவும்',
    phoneLabel: 'தொலைபேசி எண் *',
    phonePlaceholder: '07X XXX XXXX',
    phoneHelp: 'கைபேசி எண்ணை உள்ளிடவும்',
    passwordLabel: 'கடவுச்சொல் *',
    passwordPlaceholder: 'குறைந்தது 6 எழுத்துகள்',
    passwordHelp: 'பாதுகாப்பான கடவுச்சொல்லை உருவாக்கவும்',
    confirmPasswordLabel: 'கடவுச்சொல்லை உறுதிப்படுத்தவும் *',
    confirmPasswordPlaceholder: 'கடவுச்சொல்லை மீண்டும் உள்ளிடவும்',
    confirmPasswordHelp: 'மேலே உள்ள கடவுச்சொல்லை மீண்டும் உள்ளிடவும்',
    caretakerToggleTitle: '🌱 மரப் பாதுகாவலராக மாறுங்கள்',
    caretakerToggleSub: 'மரத்தை தத்தெடுத்து பராமரிக்க முகவரி விவரங்களைச் சேர்க்க இங்கே தட்டவும்',
    addressLabel: 'வீட்டு முகவரி *',
    addressPlaceholder: 'இலக்கம், வீதி மற்றும் நகரம்',
    addressHelp: 'உங்கள் வீட்டு முகவரியை உள்ளிடவும்',
    districtLabel: 'மாவட்டம் *',
    districtHelp: 'உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
    dsLabel: 'பிரதேச செயலகப் பிரிவு *',
    dsHelp: 'பிரதேச செயலகப் பிரிவைத் தேர்ந்தெடுக்கவும்',
    gpsCardHeading: '🛰️ தொடர GPS ஐ இயக்கவும்',
    gpsTitle: 'மரப் பாதுகாவலராகப் பதிவு செய்ய GPS அனுமதி தேவை',
    gpsTurnOnBtn: '📍 GPS இயக்கு',
    gpsActiveBtn: '✓ GPS செயலில்',
    gpsVerified: 'GPS இருப்பிடம் உறுதிப்படுத்தப்பட்டது! (6.9061° N, 79.9196° E)',
    gpsModalTitle: 'GPS ஐ இயக்கவும்',
    gpsModalDesc: 'மரப் பராமரிப்பின் போது நீங்கள் மரத்திலிருந்து 5–10 மீட்டருக்குள் இருப்பதை GPS உறுதிப்படுத்துகிறது.',
    gpsAllowBtn: 'துல்லியமான GPS அனுமதி',
    gpsNotNowBtn: 'இப்போது வேண்டாம்',
    registerSubmitBtn: 'பதிவை நிறைவு செய்க',
    switchToLoginText: 'ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைய',
    passwordMismatchToast: 'கடவுச்சொற்கள் பொருந்தவில்லை!',
    // Map Screen
    gpsSimTitle: '🛰️ GPS தூர மாதிரி',
    gpsSimSub: 'மரத்தை இயக்க 5–10மீ அருகில் கொண்டு செல்லவும்',
    walkCloserBtn: '🏃 அருகில் செல் (6m)',
    stepBackBtn: '↩ பின்னால் செல் (45m)',
    distanceAwayText: 'மரத்திற்கான தூரம்:',
    youLabel: 'நீங்கள்',
    tapToCare: '✨ பராமரிக்க',
    assignedTreesTitle: 'எனது மரங்கள் (3)',
    assignedTreesHint: 'பராமரிக்க ஒளிரும் மரத்தைத் தட்டவும்',
    careActionBadge: 'பராமரி →',
    tooFarBadge: 'மிகத் தூரம்',
    moveCloserToast: 'மரத்தை இயக்க அருகில் செல்லவும்! (5-10m)',
    proximityActiveMsg: 'நீங்கள் மரத்தின் அருகில் உள்ளீர்கள்! பராமரிக்க தட்டவும்.',
    proximityInactiveMsg: 'மரத்திலிருந்து தூரத்தில் உள்ளீர்கள் — 10மீ அருகில் செல்லவும்.',
    // Tree Care Screen
    backToMapBtn: '← வரைபடம்',
    gpsActivePill: '📍 GPS செயலில் (6m)',
    moistureLabel: 'ஈரப்பதம்',
    nutrientsLabel: 'ஊட்டச்சத்து',
    guardLabel: 'பாதுகாப்பு',
    fencedStatus: 'பாதுகாப்பு ✓',
    unfencedStatus: 'வேலி இல்லை',
    oneTapHeading: 'எளிய பராமரிப்பு பொத்தான்கள்',
    waterTitle: 'நீர்',
    waterSub: 'நீர் ஊற்றுதல்',
    fertTitle: 'உரம்',
    fertSub: 'உரமிடுதல்',
    fenceTitle: 'வேலி',
    fenceSub: 'வேலி அமைத்தல்',
    photoProofTitle: '📸 பராமரிப்பு புகைப்படச் சான்று',
    photoSnapBtn: '📷 புகைப்படம்',
    photoUploadBtn: 'பதிவேற்று',
    photoPrompt: '+15 போனஸ் புள்ளிகளுக்கு புகைப்படம் எடுக்கவும்',
    photoDone: 'இருப்பிடச் சான்று புகைப்படம் இணைக்கப்பட்டது ✓',
    // Public Reviews Screen
    publicReviewsTitle: 'பொது மரங்கள் மற்றும் விமர்சனங்கள்',
    publicReviewsSub: 'மக்களால் நடப்பட்டு பராமரிக்கப்படும் மரங்களைப் பார்வையிடவும்',
    filterAll: 'அனைத்தும்',
    filterHealthy: 'நலமானவை',
    filterIdle: '⚠️ கவனிப்பற்றவை',
    healthyPill: '🌿 நலமானது',
    idlePill: '⚠️ 2+ மாதம் கவனிப்பற்றது',
    protectedByPrefix: 'பாதுகாப்பவர்:',
    idleAlertTitle: '⚠️ கவனிப்பற்ற மர எச்சரிக்கை (நாட்கள்:',
    idleAlertDesc: '2 மாதங்களுக்கும் மேலாக பராமரிக்கப்படவில்லை. இந்த மரத்தை தத்தெடுக்கவும்!',
    takeoverBtn: '🤝 மரத்தை பொறுப்பேற்க கோரிக்கை',
    takeoverSentBtn: '✓ பொறுப்பேற்பு கோரிக்கை அனுப்பப்பட்டது',
    leaveReviewTitle: 'பொது விமர்சனத்தை பதிவிடவும்',
    reviewPlaceholder: 'இந்த மரத்தின் வளர்ச்சி குறித்து உங்கள் கருத்தை எழுதுங்கள்...',
    attachPhotoBtn: '📷 புகைப்படம் இணை',
    photoAttachedBtn: '📷 புகைப்படம் இணைக்கப்பட்டது ✓',
    postReviewBtn: 'பதிவிடு',
    recentVerificationsHeading: 'சமீபத்திய மக்கள் விமர்சனங்கள்',
    // Time-lapse & Nav
    milestoneTag: '1-ஆண்டு பசுமை மைல்கல்',
    timelapseTitle: 'வளர்ச்சி கால-வீடியோ (Time-Lapse)',
    timelapseSub: 'கன்றிலிருந்து பெரிய மரமாக வளர்ந்த 10 வினாடி நினைவுத் தொகுப்பு',
    shareSocialsHeading: 'சமூக ஊடகங்களில் பகிரவும்',
    navMap: 'வரைபடம்',
    navCare: 'பராமரிப்பு',
    navPublic: 'பொது',
    navMemories: 'நினைவுகள்',
    demoNav1: '1. மொழி',
    demoNav2: '2. பதிவு',
    demoNav3: '3. வரைபடம்',
    demoNav4: '4. பராமரிப்பு',
    demoNav5: '5. விமர்சனம்',
    demoNav6: '6. வீடியோ'
  },
  en: {
    langLabel: 'English',
    brandSub: 'Haritha Mawatha',
    appSubHeader: 'National Green Guardian App',
    heroBadge: 'Official Citizen Tree Care Initiative',
    welcomeSub: 'Welcome to Sri Lanka’s smart citizen-led reforestation & tree care network.',
    selectLangPrompt: 'Choose your preferred language',
    currentLangLabel: 'Current Language:',
    changeLangBtn: 'Change Language',
    loginBtn: 'Login',
    signupBtn: 'Sign In / Register',
    logoutTitle: 'Log Out',
    // Login Screen
    backBtn: '← Back',
    loginScreenTag: 'Member Access',
    loginScreenTitle: 'Login to Your Account',
    loginScreenDesc: 'Enter your registered email or phone number and password to sign in.',
    loginIdentifierLabel: 'Email or Phone Number *',
    loginIdentifierPlaceholder: 'name@mail.com or 07X XXX XXXX',
    loginPasswordLabel: 'Password *',
    loginPasswordPlaceholder: 'Enter your password',
    loginSubmitBtn: 'Login',
    switchToSignupText: 'New here? Create an Account',
    // Registration / Profile Screen
    regStepTag: 'Account Creation',
    regTitle: 'Create Your Profile',
    autoFillBtn: '✨ Auto-Fill Demo',
    profileHelperTitle: 'Fill in the basic details below to join. Want to adopt and care for a tree? Expand the Tree Caretaker section below.',
    fullNameLabel: 'Full Name *',
    fullNamePlaceholder: 'e.g. Githara Wijesinghe',
    nameHelp: 'Enter your full legal or display name',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'e.g. you@example.com',
    emailHelp: 'Enter an active email address for updates',
    phoneLabel: 'Phone Number *',
    phonePlaceholder: '07X XXX XXXX',
    phoneHelp: 'Enter your Sri Lankan mobile number',
    passwordLabel: 'Password *',
    passwordPlaceholder: 'Minimum 6 characters',
    passwordHelp: 'Create a strong account password',
    confirmPasswordLabel: 'Confirm Password *',
    confirmPasswordPlaceholder: 'Re-enter your password',
    confirmPasswordHelp: 'Must match the password entered above',
    caretakerToggleTitle: '🌱 Become a Tree Caretaker',
    caretakerToggleSub: 'Click here to fill address & location details to adopt a tree',
    addressLabel: 'Residential Address *',
    addressPlaceholder: 'Street No, Road & City',
    addressHelp: 'Enter your residential street address',
    districtLabel: 'District *',
    districtHelp: 'Select your administrative district',
    dsLabel: 'DS Division *',
    dsHelp: 'Select your Divisional Secretariat (DS) division',
    gpsCardHeading: '🛰️ Enable GPS to Continue',
    gpsTitle: 'GPS verification is required for Tree Caretakers',
    gpsTurnOnBtn: '📍 Turn On GPS',
    gpsActiveBtn: '✓ GPS Active',
    gpsVerified: 'Live GPS Locked! (6.9061° N, 79.9196° E • Accuracy ±4m)',
    gpsModalTitle: 'Enable GPS to Continue',
    gpsModalDesc: 'Clean Sri Lanka verifies that you are within 5–10 meters of your assigned tree during care updates.',
    gpsAllowBtn: 'Allow Precise GPS Location',
    gpsNotNowBtn: 'Not Now',
    registerSubmitBtn: 'Complete Registration',
    switchToLoginText: 'Already have an account? Login',
    passwordMismatchToast: 'Passwords do not match! Please check again.',
    // Map Screen
    gpsSimTitle: '🛰️ GPS Proximity Simulator',
    gpsSimSub: 'Slide within 5–10m to unlock active glow',
    walkCloserBtn: '🏃 Walk Closer (6m)',
    stepBackBtn: '↩ Step Back (45m)',
    distanceAwayText: 'Nearest tree:',
    youLabel: 'You',
    tapToCare: '✨ Tap to Care',
    assignedTreesTitle: 'My Assigned Trees (3)',
    assignedTreesHint: 'Tap an active tree to maintain',
    careActionBadge: 'Care →',
    tooFarBadge: 'Too Far',
    moveCloserToast: 'Move closer to the tree to activate! (Within 5–10m required)',
    proximityActiveMsg: 'Proximity Reached (6m)! Tap a glowing tree to maintain it.',
    proximityInactiveMsg: 'Out of range — Walk within 10m to unlock tree actions.',
    // Tree Care Screen
    backToMapBtn: '← Map',
    gpsActivePill: '📍 GPS Active (6m)',
    moistureLabel: 'Moisture',
    nutrientsLabel: 'Nutrients',
    guardLabel: 'Guard',
    fencedStatus: 'Protected ✓',
    unfencedStatus: 'Unfenced',
    oneTapHeading: 'One-Tap Care Actions',
    waterTitle: 'Watering',
    waterSub: 'Hydrate Roots',
    fertTitle: 'Fertilizing',
    fertSub: 'Add Nutrients',
    fenceTitle: 'Fencing',
    fenceSub: 'Guard Shield',
    photoProofTitle: '📸 Maintenance Photo Proof',
    photoSnapBtn: '📷 Snap',
    photoUploadBtn: 'Upload',
    photoPrompt: 'Snap or upload a live photo for +15 bonus points',
    photoDone: 'Verified Geo-Tagged Photo Attached ✓',
    // Public Reviews Screen
    publicReviewsTitle: 'Public Trees & Reviews',
    publicReviewsSub: 'Explore citizen-planted trees and community verifications',
    filterAll: 'All',
    filterHealthy: 'Healthy',
    filterIdle: '⚠️ Idle',
    healthyPill: '🌿 Healthy',
    idlePill: '⚠️ Idle > 2 Mo',
    protectedByPrefix: 'Protected by',
    idleAlertTitle: '⚠️ Idle Tree Alert (Days:',
    idleAlertDesc: 'Unmaintained for over 2 months. Adopt & restore this tree!',
    takeoverBtn: '🤝 Request Tree Takeover',
    takeoverSentBtn: '✓ Takeover Request Sent',
    leaveReviewTitle: 'Leave a Community Review',
    reviewPlaceholder: 'Share how this tree is growing (e.g. Healthy green leaves, fence intact!)...',
    attachPhotoBtn: '📷 Attach Photo',
    photoAttachedBtn: '📷 Photo Attached ✓',
    postReviewBtn: 'Post Review',
    recentVerificationsHeading: 'Recent Citizen Verifications',
    // Time-lapse & Nav
    milestoneTag: '1-Year Guardian Milestone',
    timelapseTitle: 'Growth Time-Lapse & Share',
    timelapseSub: '10-second automated growth memory from sapling to thriving canopy',
    shareSocialsHeading: 'Share to Socials',
    navMap: 'My Map',
    navCare: 'Care',
    navPublic: 'Public',
    navMemories: 'Memories',
    demoNav1: '1. Language',
    demoNav2: '2. Register',
    demoNav3: '3. Map Proximity',
    demoNav4: '4. Tree Care',
    demoNav5: '5. Public Reviews',
    demoNav6: '6. Time-Lapse'
  }
};

// Localized Sri Lankan Districts & DS Divisions
const DISTRICTS_I18N = [
  {
    id: 'Colombo',
    names: { si: 'කොළඹ', ta: 'கொழும்பு', en: 'Colombo' },
    ds: [
      { id: 'Kotte', names: { si: 'ශ්‍රී ජයවර්ධනපුර කෝට්ටේ', ta: 'ஸ்ரீ ஜயவர்தனபுர கோட்டே', en: 'Sri Jayawardenepura Kotte' } },
      { id: 'Colombo', names: { si: 'කොළඹ', ta: 'கொழும்பு', en: 'Colombo' } },
      { id: 'Maharagama', names: { si: 'මහරගම', ta: 'மஹரகம', en: 'Maharagama' } },
      { id: 'Kaduwela', names: { si: 'කඩුවෙල', ta: 'கடுவெல', en: 'Kaduwela' } },
      { id: 'Dehiwala', names: { si: 'දෙහිවල', ta: 'தெஹிவளை', en: 'Dehiwala' } }
    ]
  },
  {
    id: 'Gampaha',
    names: { si: 'ගම්පහ', ta: 'கம்பஹா', en: 'Gampaha' },
    ds: [
      { id: 'Gampaha', names: { si: 'ගම්පහ', ta: 'கம்பஹா', en: 'Gampaha' } },
      { id: 'Negombo', names: { si: 'මීගමුව', ta: 'நீர்கொழும்பு', en: 'Negombo' } },
      { id: 'Kelaniya', names: { si: 'කැලණිය', ta: 'களனி', en: 'Kelaniya' } },
      { id: 'Ja-Ela', names: { si: 'ජා-ඇල', ta: 'ஜா-எல', en: 'Ja-Ela' } }
    ]
  },
  {
    id: 'Kandy',
    names: { si: 'මහනුවර', ta: 'கண்டி', en: 'Kandy' },
    ds: [
      { id: 'Kandy', names: { si: 'මහනුවර කඩවත් සතර', ta: 'கண்டி', en: 'Kandy Four Gravets' } },
      { id: 'Peradeniya', names: { si: 'පේරාදෙණිය', ta: 'பேராதனை', en: 'Peradeniya' } },
      { id: 'Kundasale', names: { si: 'කුණ්ඩසාලේ', ta: 'குண்டசாலை', en: 'Kundasale' } }
    ]
  },
  {
    id: 'Galle',
    names: { si: 'ගාල්ල', ta: 'காலி', en: 'Galle' },
    ds: [
      { id: 'Galle', names: { si: 'ගාල්ල කඩවත් සතර', ta: 'காலி', en: 'Galle Four Gravets' } },
      { id: 'Hikkaduwa', names: { si: 'හික්කඩුව', ta: 'ஹிக்கடுவை', en: 'Hikkaduwa' } },
      { id: 'Ambalangoda', names: { si: 'අම්බලන්ගොඩ', ta: 'அம்பலாங்கொடை', en: 'Ambalangoda' } }
    ]
  },
  {
    id: 'Kurunegala',
    names: { si: 'කුරුණෑගල', ta: 'குருநாகல்', en: 'Kurunegala' },
    ds: [
      { id: 'Kurunegala', names: { si: 'කුරුණෑගල', ta: 'குருநாகல்', en: 'Kurunegala' } },
      { id: 'Kuliyapitiya', names: { si: 'කුලියාපිටිය', ta: 'குளியாப்பிட்டிய', en: 'Kuliyapitiya' } },
      { id: 'Mawathagama', names: { si: 'මාවතගම', ta: 'மாவத்தகம', en: 'Mawathagama' } }
    ]
  },
  {
    id: 'Jaffna',
    names: { si: 'යාපනය', ta: 'யாழ்ப்பாணம்', en: 'Jaffna' },
    ds: [
      { id: 'Jaffna', names: { si: 'යාපනය', ta: 'யாழ்ப்பாணம்', en: 'Jaffna' } },
      { id: 'Nallur', names: { si: 'නල්ලූර්', ta: 'நல்லூர்', en: 'Nallur' } },
      { id: 'Chavakachcheri', names: { si: 'චාවකච්චේරිය', ta: 'சாவகச்சேரி', en: 'Chavakachcheri' } }
    ]
  }
];

function safeGetStorage(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}
function safeSetStorage(key, val) {
  try { localStorage.setItem(key, val); } catch (_) {}
}

const initialSavedLang = safeGetStorage(STORAGE_LANG_KEY);
const initialLoggedBefore = safeGetStorage(STORAGE_LOGGED_BEFORE_KEY) === 'true';

const state = {
  currentScreen: 'language', // 'language' | 'login' | 'profile' | 'map' | 'maintain' | 'reviews' | 'timelapse'
  lang: initialSavedLang && I18N[initialSavedLang] ? initialSavedLang : 'si',
  hasLoggedBefore: initialLoggedBefore,
  langPickerExpanded: !initialLoggedBefore, // Collapsed automatically if returning user!
  isLoggedIn: false,
  isCaretakerExpanded: false,
  darkMode: false,
  greenPoints: 120,
  gpsEnabled: false,
  userProfile: {
    name: 'Githara Wijesinghe',
    address: 'No. 42, Parliament Road, Battaramulla',
    district: 'Colombo',
    dsDivision: 'Kotte',
    email: 'githara.w@cleansrilanka.lk',
    phone: '077 458 9210'
  },
  distanceMeters: 45,
  selectedTreeId: 'T-101',
  assignedTrees: [
    {
      id: 'T-101',
      names: {
        si: 'කුඹුක් ගස',
        ta: 'மருத மரம் (Kumbuk)',
        en: 'Kumbuk Tree'
      },
      scientific: 'Terminalia arjuna',
      locations: {
        si: 'දියත උයන ඉවුර • කලාපය A',
        ta: 'தியத்த உயன கரை • பிரிவு A',
        en: 'Diyatha Uyana Bank • Zone A'
      },
      x: 54,
      y: 44,
      growthStage: 2,
      waterLevel: 65,
      fertilizerLevel: 50,
      fenced: false,
      photoUploaded: false
    },
    {
      id: 'T-102',
      names: {
        si: 'මී ගස',
        ta: 'இலுப்பை மரம் (Mee)',
        en: 'Mee Tree'
      },
      scientific: 'Madhuca longifolia',
      locations: {
        si: 'පාර්ලිමේන්තු මාවත • කොටස 14',
        ta: 'பாராளுமன்ற நடைபாதை • பிரிவு 14',
        en: 'Parliament Walk • Plot 14'
      },
      x: 28,
      y: 63,
      growthStage: 3,
      waterLevel: 80,
      fertilizerLevel: 75,
      fenced: true,
      photoUploaded: false
    },
    {
      id: 'T-103',
      names: {
        si: 'නා ගස',
        ta: 'நாக மரம் (Ironwood)',
        en: 'Ceylon Ironwood (Na)'
      },
      scientific: 'Mesua ferrea',
      locations: {
        si: 'වෝටර්ස් එජ් හරිත තීරය • කොටස 08',
        ta: 'வாட்டர்ஸ் எட்ஜ் பசுமைப் பகுதி • பிரிவு 08',
        en: 'Waters Edge Green Belt • Plot 08'
      },
      x: 74,
      y: 29,
      growthStage: 1,
      waterLevel: 40,
      fertilizerLevel: 35,
      fenced: false,
      photoUploaded: false
    }
  ],
  publicFilter: 'all',
  selectedPublicTreeId: 'P-201',
  publicTrees: [
    {
      id: 'P-201',
      names: {
        si: 'කුඹුක් ගස (#201)',
        ta: 'மருத மரம் (#201)',
        en: 'Kumbuk Tree (#201)'
      },
      locations: {
        si: 'දියත උයන • බත්තරමුල්ල',
        ta: 'தியத்த உயன • பத்தரமுல்லை',
        en: 'Diyatha Uyana • Battaramulla'
      },
      guardian: 'Githara W.',
      badge: 'Green Guardian • Gold',
      status: 'healthy',
      idleDays: 2,
      rating: 4.9,
      takeoverRequested: false,
      reviews: [
        {
          author: 'Kasun Perera',
          role: 'Community Verifier',
          rating: 5,
          time: '2h ago',
          comment: 'ගස ඉතා හොඳින් වැඩෙනවා! වටේට ආරක්ෂිත වැටත් පිළිවෙලට හදලා තියෙනවා. 🌿👏',
          hasPhoto: true,
          photoLabel: 'Lush Green Canopy • Verified'
        },
        {
          author: 'Nimali Fernando',
          role: 'Public Visitor',
          rating: 5,
          time: 'Yesterday',
          comment: 'Spotted this healthy Kumbuk sapling during my morning walk. Clean Sri Lanka tag is clearly visible!',
          hasPhoto: false
        }
      ]
    },
    {
      id: 'P-202',
      names: {
        si: 'කොහොඹ ගස (#108)',
        ta: 'வேப்ப மரம் (#108)',
        en: 'Margosa / Neem Tree (#108)'
      },
      locations: {
        si: 'විහාරමහාදේවි උද්‍යාන මායිම • කොළඹ 07',
        ta: 'விஹாரமஹாதேவி பூங்கா • கொழும்பு 07',
        en: 'Viharamahadevi Park Border • Colombo 07'
      },
      guardian: 'Unattended (Prev: Ruwan D.)',
      badge: 'Needs Guardian',
      status: 'idle',
      idleDays: 68,
      rating: 3.4,
      takeoverRequested: false,
      reviews: [
        {
          author: 'System Idle Monitor',
          role: 'Automated Alert',
          rating: 3,
          time: '3d ago',
          comment: '⚠️ මාස 2කට වඩා නඩත්තු කර නැත (68 days without GPS check-in). Ready for Guardian Takeover!',
          hasPhoto: false
        }
      ]
    },
    {
      id: 'P-203',
      names: {
        si: 'ඇහැළ ගස (#312)',
        ta: 'கொன்றை மரம் (#312)',
        en: 'Golden Shower Tree (#312)'
      },
      locations: {
        si: 'නිදහස් චතුරස්‍ර මාවත • කොළඹ 07',
        ta: 'சுதந்திர சதுக்க வீதி • கொழும்பு 07',
        en: 'Independence Square Avenue • Colombo 07'
      },
      guardian: 'Ishara K.',
      badge: 'Green Guardian • Silver',
      status: 'healthy',
      idleDays: 5,
      rating: 4.8,
      takeoverRequested: false,
      reviews: [
        {
          author: 'Dilani Jayasinghe',
          role: 'Eco Volunteer',
          rating: 5,
          time: '4d ago',
          comment: 'New leaves sprouting nicely after last week’s organic fertilizer care!',
          hasPhoto: true,
          photoLabel: 'Fresh Leaf Sprouts'
        }
      ]
    }
  ],
  reviewDraftStars: 5,
  reviewPhotoAttached: false,
  timelapsePlaying: false,
  timelapseProgress: 100,
  timelapseTimer: null
};

// Toast Helper
let toastTimeout = null;
function showToast(message, type = 'info') {
  const toast = document.getElementById('app-toast');
  const toastText = document.getElementById('app-toast-text');
  const toastIcon = document.getElementById('app-toast-icon');
  if (!toast || !toastText) return;

  toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-[340px] w-[90%] px-4 py-3 rounded-2xl shadow-xl border flex items-center gap-3 transition-all duration-300';

  if (type === 'warning') {
    toast.classList.add('bg-amber-50', 'border-amber-300', 'text-amber-900');
    toastIcon.textContent = '⚠️';
  } else if (type === 'success') {
    toast.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-900');
    toastIcon.textContent = '🌿';
  } else {
    toast.classList.add('bg-sky-50', 'border-sky-300', 'text-sky-900');
    toastIcon.textContent = '📍';
  }

  toastText.textContent = message;
  toast.style.opacity = '1';
  toast.style.pointerEvents = 'auto';

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.pointerEvents = 'none';
  }, 3200);
}

// Language Selection & Persistence
function selectLanguage(langCode) {
  state.lang = langCode;
  safeSetStorage(STORAGE_LANG_KEY, langCode);
  if (state.hasLoggedBefore) {
    state.langPickerExpanded = false; // Auto-collapse back to "Current Language" display after picking
  }
  populateDistricts();
  updateLocalizedTexts();
  renderCurrentScreen();
}

function toggleLanguagePicker() {
  state.langPickerExpanded = !state.langPickerExpanded;
  renderLanguageScreen();
}

function openLanguageFromHeader() {
  state.langPickerExpanded = true;
  navigateTo('language');
}

function completeUserSessionLogin(displayName) {
  if (displayName) state.userProfile.name = displayName;
  state.isLoggedIn = true;
  state.hasLoggedBefore = true;
  state.langPickerExpanded = false;
  safeSetStorage(STORAGE_LANG_KEY, state.lang);
  safeSetStorage(STORAGE_LOGGED_BEFORE_KEY, 'true');

  const guardianNameEl = document.getElementById('hud-guardian-name');
  if (guardianNameEl) guardianNameEl.textContent = state.userProfile.name;

  const logoutBtn = document.getElementById('header-logout-btn');
  if (logoutBtn) logoutBtn.classList.remove('hidden');
}

function logoutToWelcome() {
  state.isLoggedIn = false;
  state.langPickerExpanded = false; // Keep saved language auto-selected & compact!
  const logoutBtn = document.getElementById('header-logout-btn');
  if (logoutBtn) logoutBtn.classList.add('hidden');
  navigateTo('language');
}

function renderCurrentScreen() {
  const s = state.currentScreen;
  if (s === 'language') renderLanguageScreen();
  if (s === 'profile') renderProfileScreen();
  if (s === 'map') renderMapScreen();
  if (s === 'maintain') renderMaintainScreen();
  if (s === 'reviews') renderReviewsScreen();
  if (s === 'timelapse') renderTimelapseScreen();
}

function updateLocalizedTexts() {
  const t = I18N[state.lang];
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setPlaceholder = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = val;
  };

  // Brand Subtitles ("Clean Sri Lanka" stays constant; "හරිත මාවත" localizes!)
  setTxt('brand-sub-header', t.brandSub);
  setTxt('brand-sub-hero', t.brandSub);
  setTxt('brand-sub-gps-modal', t.brandSub);
  setTxt('app-sub-header', t.appSubHeader);
  setTxt('header-lang-pill', t.langLabel);
  const logoutBtn = document.getElementById('header-logout-btn');
  if (logoutBtn) logoutBtn.title = t.logoutTitle;

  // Top Demo Pills
  setTxt('demo-pill-1', t.demoNav1);
  setTxt('demo-pill-2', t.demoNav2);
  setTxt('demo-pill-3', t.demoNav3);
  setTxt('demo-pill-4', t.demoNav4);
  setTxt('demo-pill-5', t.demoNav5);
  setTxt('demo-pill-6', t.demoNav6);

  // Screen 1: Welcome & Language
  setTxt('hero-badge-text', t.heroBadge);
  setTxt('lang-welcome-sub', t.welcomeSub);
  setTxt('lang-select-prompt', t.selectLangPrompt);
  setTxt('saved-lang-prefix', t.currentLangLabel);
  setTxt('saved-lang-name', t.langLabel);
  setTxt('change-lang-btn-text', t.changeLangBtn);
  setTxt('welcome-login-btn-text', t.loginBtn);
  setTxt('welcome-signup-btn-text', t.signupBtn);

  // Login Screen
  setTxt('login-back-btn', t.backBtn);
  setTxt('login-tag', t.loginScreenTag);
  setTxt('login-title', t.loginScreenTitle);
  setTxt('login-desc', t.loginScreenDesc);
  setTxt('label-login-id', t.loginIdentifierLabel);
  setPlaceholder('input-login-id', t.loginIdentifierPlaceholder);
  setTxt('label-login-pw', t.loginPasswordLabel);
  setPlaceholder('input-login-pw', t.loginPasswordPlaceholder);
  setTxt('login-submit-text', t.loginSubmitBtn);
  setTxt('login-to-signup-link', t.switchToSignupText);

  // Registration / Profile Screen
  setTxt('reg-back-btn', t.backBtn);
  setTxt('reg-step-tag', t.regStepTag);
  setTxt('reg-title', t.regTitle);
  setTxt('reg-autofill-btn', t.autoFillBtn);
  setTxt('prof-helper-banner', t.profileHelperTitle);

  setTxt('label-name', t.fullNameLabel);
  setPlaceholder('input-name', t.fullNamePlaceholder);
  setTxt('help-name', t.nameHelp);

  setTxt('label-email', t.emailLabel);
  setPlaceholder('input-email', t.emailPlaceholder);
  setTxt('help-email', t.emailHelp);

  setTxt('label-phone', t.phoneLabel);
  setPlaceholder('input-phone', t.phonePlaceholder);
  setTxt('help-phone', t.phoneHelp);

  setTxt('label-password', t.passwordLabel);
  setPlaceholder('input-password', t.passwordPlaceholder);
  setTxt('help-password', t.passwordHelp);

  setTxt('label-confirm-password', t.confirmPasswordLabel);
  setPlaceholder('input-confirm-password', t.confirmPasswordPlaceholder);
  setTxt('help-confirm-password', t.confirmPasswordHelp);

  setTxt('caretaker-toggle-title', t.caretakerToggleTitle);
  setTxt('caretaker-toggle-sub', t.caretakerToggleSub);

  setTxt('label-address', t.addressLabel);
  setPlaceholder('input-address', t.addressPlaceholder);
  setTxt('help-address', t.addressHelp);

  setTxt('label-district', t.districtLabel);
  setTxt('help-district', t.districtHelp);

  setTxt('label-ds', t.dsLabel);
  setTxt('help-ds', t.dsHelp);

  setTxt('gps-card-heading', t.gpsCardHeading);
  setTxt('gps-helper-text', state.gpsEnabled ? t.gpsVerified : t.gpsTitle);
  setTxt('gps-modal-title', t.gpsModalTitle);
  setTxt('gps-modal-desc', t.gpsModalDesc);
  setTxt('modal-allow-gps-btn', t.gpsAllowBtn);
  setTxt('modal-cancel-gps-btn', t.gpsNotNowBtn);
  setTxt('reg-submit-text', t.registerSubmitBtn);
  setTxt('reg-to-login-link', t.switchToLoginText);

  // Map Screen
  setTxt('gps-sim-title', t.gpsSimTitle);
  setTxt('gps-sim-sub', t.gpsSimSub);
  setTxt('map-you-label', t.youLabel);
  setTxt('assigned-trees-title', t.assignedTreesTitle);
  setTxt('assigned-trees-hint', t.assignedTreesHint);

  // Maintain / Tree Care Screen
  setTxt('maint-back-btn', t.backToMapBtn);
  setTxt('maint-gps-pill', t.gpsActivePill);
  setTxt('lbl-moisture', t.moistureLabel);
  setTxt('lbl-nutrients', t.nutrientsLabel);
  setTxt('lbl-guard', t.guardLabel);
  setTxt('onetap-heading', t.oneTapHeading);
  setTxt('title-water', t.waterTitle);
  setTxt('sub-water', t.waterSub);
  setTxt('title-fert', t.fertTitle);
  setTxt('sub-fert', t.fertSub);
  setTxt('title-fence', t.fenceTitle);
  setTxt('sub-fence', t.fenceSub);
  setTxt('photo-proof-title', t.photoProofTitle);
  setTxt('photo-snap-btn', t.photoSnapBtn);
  setTxt('photo-upload-lbl', t.photoUploadBtn);

  // Public Reviews Screen
  setTxt('pub-reviews-title', t.publicReviewsTitle);
  setTxt('pub-reviews-sub', t.publicReviewsSub);
  setTxt('pub-filter-all', t.filterAll);
  setTxt('pub-filter-healthy', t.filterHealthy);
  setTxt('pub-filter-idle', t.filterIdle);
  setTxt('leave-review-title', t.leaveReviewTitle);
  setPlaceholder('review-comment-input', t.reviewPlaceholder);
  setTxt('post-review-btn', t.postReviewBtn);
  setTxt('recent-verifications-heading', t.recentVerificationsHeading);

  // Timelapse & Bottom Nav
  setTxt('tl-milestone-tag', t.milestoneTag);
  setTxt('tl-title', t.timelapseTitle);
  setTxt('tl-sub', t.timelapseSub);
  setTxt('tl-share-heading', t.shareSocialsHeading);
  setTxt('nav-lbl-map', t.navMap);
  setTxt('nav-lbl-care', t.navCare);
  setTxt('nav-lbl-public', t.navPublic);
  setTxt('nav-lbl-memories', t.navMemories);
}

// Navigation
function navigateTo(screenId) {
  state.currentScreen = screenId;

  const screens = ['language', 'login', 'profile', 'map', 'maintain', 'reviews', 'timelapse'];
  screens.forEach((s) => {
    const el = document.getElementById(`screen-${s}`);
    if (el) {
      if (s === screenId) {
        el.classList.remove('hidden');
        el.classList.add('screen-enter');
      } else {
        el.classList.add('hidden');
        el.classList.remove('screen-enter');
      }
    }
  });

  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    const isAuthScreen = screenId === 'language' || screenId === 'login' || screenId === 'profile';
    bottomNav.classList.toggle('hidden', isAuthScreen);
  }

  document.querySelectorAll('[data-nav-target]').forEach((btn) => {
    const target = btn.getAttribute('data-nav-target');
    const isActive = target === screenId || (screenId === 'login' && target === 'language');
    if (btn.classList.contains('bottom-tab')) {
      btn.classList.toggle('text-[#34a6cc]', target === screenId);
      btn.classList.toggle('font-semibold', target === screenId);
      btn.classList.toggle('text-gray-400', target !== screenId);
    } else if (btn.classList.contains('demo-pill')) {
      if (isActive) {
        btn.className = 'demo-pill px-3 py-1.5 rounded-full text-xs font-semibold bg-[#34a6cc] text-white shadow-sm transition-all whitespace-nowrap';
      } else {
        btn.className = 'demo-pill px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-zinc-700 hover:border-[#34a6cc] transition-all whitespace-nowrap';
      }
    }
  });

  if (screenId === 'timelapse') {
    renderTimelapseScreen();
    startTimelapse();
  } else {
    stopTimelapse();
    renderCurrentScreen();
  }
}

// Dark Mode Toggle
function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  document.documentElement.classList.toggle('dark', state.darkMode);
  const icon = document.getElementById('theme-toggle-icon');
  if (icon) icon.textContent = state.darkMode ? '☀️' : '🌙';
}

// Screen 1: Welcome & Saved Language UI
function renderLanguageScreen() {
  const savedBanner = document.getElementById('saved-lang-banner');
  const langPickerWrap = document.getElementById('lang-cards-wrapper');

  if (savedBanner && langPickerWrap) {
    if (state.hasLoggedBefore && !state.langPickerExpanded) {
      savedBanner.classList.remove('hidden');
      langPickerWrap.classList.add('hidden');
    } else {
      savedBanner.classList.toggle('hidden', !state.hasLoggedBefore);
      langPickerWrap.classList.remove('hidden');
    }
  }

  ['si', 'ta', 'en'].forEach((code) => {
    const card = document.getElementById(`lang-card-${code}`);
    const check = document.getElementById(`lang-check-${code}`);
    if (!card || !check) return;

    if (state.lang === code) {
      card.className = 'w-full p-4 rounded-2xl border-2 border-[#8abd3f] bg-[#8abd3f]/10 dark:bg-[#8abd3f]/20 flex items-center justify-between transition-all shadow-sm';
      check.className = 'w-6 h-6 rounded-full bg-[#8abd3f] text-white flex items-center justify-center text-xs font-bold';
      check.innerHTML = '✓';
    } else {
      card.className = 'w-full p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/90 hover:border-[#34a6cc] flex items-center justify-between transition-all';
      check.className = 'w-6 h-6 rounded-full border-2 border-gray-300 dark:border-zinc-600 flex items-center justify-center text-xs';
      check.innerHTML = '';
    }
  });
}

// Login Handler
function submitLogin(e) {
  if (e) e.preventDefault();
  const idInput = document.getElementById('input-login-id');
  const rawVal = idInput ? idInput.value.trim() : '';
  const displayName = rawVal.includes('@') ? rawVal.split('@')[0] : state.userProfile.name;

  completeUserSessionLogin(displayName);
  showToast(`${I18N[state.lang].brandSub} — ${displayName}`, 'success');
  navigateTo('map');
}

// Districts & DS Divisions (Localized)
function populateDistricts() {
  const distSelect = document.getElementById('input-district');
  if (!distSelect) return;
  const currentVal = distSelect.value || state.userProfile.district;

  distSelect.innerHTML = DISTRICTS_I18N.map(
    (d) => `<option value="${d.id}" ${d.id === currentVal ? 'selected' : ''}>${d.names[state.lang]}</option>`
  ).join('');

  populateDSDivisions(distSelect.value);
}

function populateDSDivisions(districtId) {
  const dsSelect = document.getElementById('input-ds');
  if (!dsSelect) return;
  const distObj = DISTRICTS_I18N.find((d) => d.id === districtId) || DISTRICTS_I18N[0];
  const currentDs = dsSelect.value || state.userProfile.dsDivision;

  dsSelect.innerHTML = distObj.ds
    .map((ds) => `<option value="${ds.id}" ${ds.id === currentDs ? 'selected' : ''}>${ds.names[state.lang]}</option>`)
    .join('');
}

function toggleCaretakerSection() {
  state.isCaretakerExpanded = !state.isCaretakerExpanded;
  renderProfileScreen();
}

function fillDemoProfile() {
  document.getElementById('input-name').value = state.userProfile.name;
  document.getElementById('input-email').value = state.userProfile.email;
  document.getElementById('input-phone').value = state.userProfile.phone;
  document.getElementById('input-password').value = 'haritha2026';
  document.getElementById('input-confirm-password').value = 'haritha2026';
  document.getElementById('input-address').value = state.userProfile.address;
  populateDistricts();
  showToast('Demo details filled!', 'info');
}

function openGpsModal() {
  if (state.gpsEnabled) return;
  const modal = document.getElementById('gps-permission-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeGpsModal() {
  const modal = document.getElementById('gps-permission-modal');
  if (modal) modal.classList.add('hidden');
}

function grantGpsPermission() {
  setTimeout(() => {
    state.gpsEnabled = true;
    closeGpsModal();
    updateLocalizedTexts();
    renderProfileScreen();
    showToast(I18N[state.lang].gpsVerified, 'success');
  }, 350);
}

function renderProfileScreen() {
  const t = I18N[state.lang];
  const caretakerFields = document.getElementById('caretaker-extra-fields');
  const caretakerChevron = document.getElementById('caretaker-chevron');
  const caretakerBtn = document.getElementById('caretaker-toggle-btn');
  const addrInput = document.getElementById('input-address');

  if (caretakerFields && caretakerChevron && caretakerBtn) {
    caretakerFields.classList.toggle('hidden', !state.isCaretakerExpanded);
    caretakerChevron.textContent = state.isCaretakerExpanded ? '▲' : '▼';
    caretakerBtn.className = state.isCaretakerExpanded
      ? 'w-full p-4 rounded-2xl border-2 border-[#8abd3f] bg-[#8abd3f]/10 dark:bg-[#8abd3f]/20 flex items-center justify-between gap-3 text-left transition-all cursor-pointer'
      : 'w-full p-4 rounded-2xl border-2 border-dashed border-[#8abd3f]/60 bg-white dark:bg-zinc-800 hover:border-[#8abd3f] flex items-center justify-between gap-3 text-left transition-all cursor-pointer';
  }

  if (addrInput) {
    addrInput.required = state.isCaretakerExpanded;
  }

  const gpsCard = document.getElementById('gps-status-card');
  const gpsBtn = document.getElementById('enable-gps-btn');
  const regBtn = document.getElementById('register-submit-btn');

  if (gpsCard && gpsBtn) {
    if (state.gpsEnabled) {
      gpsCard.className = 'p-4 rounded-2xl border-2 border-[#8abd3f] bg-[#8abd3f]/10 dark:bg-[#8abd3f]/20 transition-all';
      gpsBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold bg-[#8abd3f] text-white flex items-center gap-1.5 cursor-default';
      gpsBtn.textContent = t.gpsActiveBtn;
    } else {
      gpsCard.className = 'p-4 rounded-2xl border-2 border-amber-300 bg-amber-50/90 dark:bg-amber-950/30 dark:border-amber-700 transition-all';
      gpsBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer';
      gpsBtn.textContent = t.gpsTurnOnBtn;
    }
  }

  // General users can register right away; Tree Caretakers require GPS enabled
  const canSubmit = !state.isCaretakerExpanded || state.gpsEnabled;
  if (regBtn) {
    regBtn.disabled = !canSubmit;
    regBtn.className = canSubmit
      ? 'w-full py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-[#34a6cc] to-[#8abd3f] shadow-lg shadow-[#8abd3f]/25 hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer'
      : 'w-full py-3.5 rounded-2xl font-bold text-gray-400 bg-gray-200 dark:bg-zinc-800 dark:text-zinc-500 cursor-not-allowed flex items-center justify-center gap-2 transition-all';
  }
}

function submitRegistration(e) {
  if (e) e.preventDefault();
  const t = I18N[state.lang];

  const pw = document.getElementById('input-password')?.value || '';
  const cpw = document.getElementById('input-confirm-password')?.value || '';
  if (pw !== cpw) {
    showToast(t.passwordMismatchToast, 'warning');
    return;
  }

  if (state.isCaretakerExpanded && !state.gpsEnabled) {
    openGpsModal();
    return;
  }

  const nameInput = document.getElementById('input-name');
  const finalName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : state.userProfile.name;

  completeUserSessionLogin(finalName);
  showToast(`${finalName} ✓`, 'success');
  navigateTo(state.isCaretakerExpanded ? 'map' : 'reviews');
}

// Screen 3: Map View & Proximity Simulator
function setProximityDistance(meters) {
  state.distanceMeters = Number(meters);
  const slider = document.getElementById('proximity-slider');
  if (slider) slider.value = state.distanceMeters;
  renderMapScreen();
}

function toggleQuickProximity() {
  if (state.distanceMeters > 10) {
    setProximityDistance(6);
    showToast(I18N[state.lang].proximityActiveMsg, 'success');
  } else {
    setProximityDistance(45);
    showToast(I18N[state.lang].proximityInactiveMsg, 'info');
  }
}

function renderMapScreen() {
  const isNear = state.distanceMeters <= 10;
  const t = I18N[state.lang];

  const distBadge = document.getElementById('map-distance-badge');
  const statusBanner = document.getElementById('map-proximity-banner');
  const quickWalkBtn = document.getElementById('quick-walk-btn');
  const userMarker = document.getElementById('map-user-marker');

  if (distBadge) {
    distBadge.textContent = `${t.distanceAwayText} ${state.distanceMeters}m`;
    distBadge.className = isNear
      ? 'px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-sm'
      : 'px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-sm';
  }

  if (statusBanner) {
    if (isNear) {
      statusBanner.className = 'px-3.5 py-2.5 rounded-2xl bg-emerald-500/95 text-white text-xs font-semibold shadow-lg flex items-center justify-between gap-2 backdrop-blur-sm';
      statusBanner.innerHTML = `<span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-lime-300 animate-ping shrink-0"></span><span>${t.proximityActiveMsg}</span></span>`;
    } else {
      statusBanner.className = 'px-3.5 py-2.5 rounded-2xl bg-amber-500/95 text-white text-xs font-semibold shadow-lg flex items-center justify-between gap-2 backdrop-blur-sm';
      statusBanner.innerHTML = `<span class="flex items-center gap-2"><span>🚶</span><span>${t.proximityInactiveMsg}</span></span>`;
    }
  }

  if (quickWalkBtn) {
    quickWalkBtn.className = isNear
      ? 'px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 transition-all shrink-0 cursor-pointer'
      : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#8abd3f] text-white shadow-md shadow-[#8abd3f]/30 hover:opacity-95 transition-all animate-pulse shrink-0 cursor-pointer';
    quickWalkBtn.textContent = isNear ? t.stepBackBtn : t.walkCloserBtn;
  }

  if (userMarker) {
    userMarker.style.left = isNear ? '49%' : '22%';
    userMarker.style.top = isNear ? '48%' : '82%';
  }

  const markersContainer = document.getElementById('map-tree-markers');
  if (markersContainer) {
    markersContainer.innerHTML = state.assignedTrees
      .map((tree) => {
        const markerStateClass = isNear
          ? 'tree-marker-active bg-gradient-to-br from-[#8abd3f] to-emerald-500 border-2 border-white text-white'
          : 'tree-marker-inactive bg-gray-300 border-2 border-gray-400 text-gray-600';

        return `
          <button
            onclick="handleTreeMarkerClick('${tree.id}')"
            style="left: ${tree.x}%; top: ${tree.y}%;"
            class="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none cursor-pointer"
            title="${tree.names[state.lang]}"
          >
            <div class="w-12 h-12 rounded-2xl ${markerStateClass} flex flex-col items-center justify-center shadow-lg transition-all">
              <span class="text-xl leading-none">🌳</span>
              <span class="text-[10px] font-bold leading-tight mt-0.5">${tree.id}</span>
            </div>
            <div class="mt-1 px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap shadow-sm ${
              isNear
                ? 'bg-emerald-950/85 text-lime-300 border border-lime-400/40'
                : 'bg-gray-800/80 text-gray-200'
            }">
              ${isNear ? t.tapToCare : '🔒 ' + tree.names[state.lang]}
            </div>
          </button>
        `;
      })
      .join('');
  }

  const listContainer = document.getElementById('assigned-tree-list');
  if (listContainer) {
    listContainer.innerHTML = state.assignedTrees
      .map(
        (tree) => `
          <div
            onclick="handleTreeMarkerClick('${tree.id}')"
            class="p-3 rounded-2xl bg-white dark:bg-zinc-800 border ${
              isNear
                ? 'border-[#8abd3f]/60 hover:border-[#8abd3f] shadow-sm'
                : 'border-gray-200 dark:border-zinc-700 opacity-80'
            } flex items-center justify-between gap-3 cursor-pointer transition-all"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                isNear
                  ? 'bg-[#8abd3f]/15 text-[#8abd3f]'
                  : 'bg-gray-100 dark:bg-zinc-700 grayscale'
              }">
                🌳
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <h4 class="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">${tree.names[state.lang]}</h4>
                  ${tree.fenced ? '<span title="Shielded" class="text-xs">🛡️</span>' : ''}
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400 truncate">${tree.locations[state.lang]}</p>
              </div>
            </div>
            <div class="shrink-0">
              ${
                isNear
                  ? `<span class="px-2.5 py-1 rounded-xl text-xs font-bold bg-[#8abd3f] text-white shadow-sm whitespace-nowrap">${t.careActionBadge}</span>`
                  : `<span class="px-2.5 py-1 rounded-xl text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 whitespace-nowrap">${t.tooFarBadge}</span>`
              }
            </div>
          </div>
        `
      )
      .join('');
  }
}

function handleTreeMarkerClick(treeId) {
  if (state.distanceMeters > 10) {
    showToast(I18N[state.lang].moveCloserToast, 'warning');
    return;
  }
  state.selectedTreeId = treeId;
  navigateTo('maintain');
}

// Screen 4: Tree Maintenance & Animations
function getSelectedTree() {
  return state.assignedTrees.find((tr) => tr.id === state.selectedTreeId) || state.assignedTrees[0];
}

function addGreenPoints(pts, label) {
  state.greenPoints += pts;
  const headerPts = document.getElementById('header-points-val');
  if (headerPts) {
    headerPts.textContent = state.greenPoints;
    headerPts.parentElement.classList.add('scale-110');
    setTimeout(() => headerPts.parentElement.classList.remove('scale-110'), 350);
  }

  const fxStage = document.getElementById('tree-fx-overlay');
  if (fxStage) {
    const badge = document.createElement('div');
    badge.className = 'floating-points absolute left-1/2 top-1/3 z-30 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#8abd3f] to-emerald-500 text-white font-extrabold text-sm shadow-lg whitespace-nowrap';
    badge.textContent = `+${pts} pts! ${label}`;
    fxStage.appendChild(badge);
    setTimeout(() => badge.remove(), 1300);
  }
}

function renderMaintainScreen() {
  const tree = getSelectedTree();
  const t = I18N[state.lang];
  if (!tree) return;

  document.getElementById('maint-tree-name').textContent = tree.names[state.lang];
  document.getElementById('maint-tree-meta').textContent = `${tree.id} • ${tree.scientific} • ${tree.locations[state.lang]}`;

  document.getElementById('bar-water').style.width = `${Math.min(100, tree.waterLevel)}%`;
  document.getElementById('val-water').textContent = `${Math.min(100, tree.waterLevel)}%`;

  document.getElementById('bar-fert').style.width = `${Math.min(100, tree.fertilizerLevel)}%`;
  document.getElementById('val-fert').textContent = `${Math.min(100, tree.fertilizerLevel)}%`;

  const shieldBadge = document.getElementById('val-fence');
  const guardBar = document.getElementById('bar-guard');
  if (shieldBadge) {
    shieldBadge.textContent = tree.fenced ? '100%' : '0%';
    shieldBadge.className = tree.fenced ? 'font-bold text-[#34a6cc]' : 'font-semibold text-amber-600';
  }
  if (guardBar) {
    guardBar.style.width = tree.fenced ? '100%' : '20%';
    guardBar.className = tree.fenced
      ? 'h-full bg-emerald-500 transition-all duration-500'
      : 'h-full bg-amber-400 transition-all duration-500';
  }
  const guardStatusSub = document.getElementById('sub-guard-status');
  if (guardStatusSub) {
    guardStatusSub.textContent = tree.fenced ? t.fencedStatus : t.unfencedStatus;
  }

  const scaleMap = { 1: 0.78, 2: 0.92, 3: 1.05, 4: 1.16 };
  const canopyGroup = document.getElementById('svg-tree-canopy');
  if (canopyGroup) {
    const sc = scaleMap[tree.growthStage] || 1;
    canopyGroup.style.transform = `scale(${sc})`;
    canopyGroup.style.transformOrigin = '120px 145px';
  }

  const stageLabel = document.getElementById('tree-stage-pill');
  const stageNames = {
    si: { 1: 'අදියර 1 • කුඩා පැළය 🌱', 2: 'අදියර 2 • වැඩෙන පැළය 🌿', 3: 'අදියර 3 • ශක්තිමත් ගස 🌳', 4: 'අදියර 4 • සරුසාර ගස ✨' },
    ta: { 1: 'நிலை 1 • இளம் கன்று 🌱', 2: 'நிலை 2 • வளரும் செடி 🌿', 3: 'நிலை 3 • ஆரோக்கிய மரம் 🌳', 4: 'நிலை 4 • செழிப்பான மரம் ✨' },
    en: { 1: 'Stage 1 • Young Sapling 🌱', 2: 'Stage 2 • Growing Shoot 🌿', 3: 'Stage 3 • Healthy Juvenile 🌳', 4: 'Stage 4 • Thriving Tree ✨' }
  };
  if (stageLabel) stageLabel.textContent = stageNames[state.lang][tree.growthStage] || stageNames[state.lang][2];

  const shieldSvg = document.getElementById('svg-guardian-shield');
  const fenceSvg = document.getElementById('svg-wood-fence');
  if (shieldSvg && fenceSvg) {
    shieldSvg.classList.toggle('hidden', !tree.fenced);
    shieldSvg.classList.toggle('shield-active', tree.fenced);
    fenceSvg.classList.toggle('hidden', !tree.fenced);
    fenceSvg.classList.toggle('fence-active', tree.fenced);
  }

  const photoPreviewBox = document.getElementById('maint-photo-preview');
  const photoStatusText = document.getElementById('maint-photo-status');
  if (photoPreviewBox && photoStatusText) {
    photoPreviewBox.classList.toggle('hidden', !tree.photoUploaded);
    photoStatusText.textContent = tree.photoUploaded ? t.photoDone : t.photoPrompt;
  }
}

function triggerWatering() {
  const tree = getSelectedTree();
  const fxStage = document.getElementById('tree-fx-overlay');
  const avatarWrap = document.getElementById('tree-avatar-svg');
  if (!fxStage) return;

  [28, 36, 44, 50, 56, 63, 70, 40, 60].forEach((leftPct, idx) => {
    const drop = document.createElement('div');
    drop.className = 'water-drop text-lg select-none';
    drop.style.left = `${leftPct}%`;
    drop.style.top = '10px';
    drop.style.animationDelay = `${idx * 70}ms`;
    drop.innerHTML = '💧';
    fxStage.appendChild(drop);
    setTimeout(() => drop.remove(), 1300);
  });

  const splash = document.createElement('div');
  splash.className = 'water-splash absolute bottom-6 left-1/2 w-28 h-5 rounded-full border-2 border-[#34a6cc] pointer-events-none';
  fxStage.appendChild(splash);
  setTimeout(() => splash.remove(), 950);

  document.querySelectorAll('.canopy-leaf').forEach((leaf) => {
    leaf.setAttribute('fill', '#22c55e');
    setTimeout(() => leaf.setAttribute('fill', '#8abd3f'), 900);
  });

  if (avatarWrap) {
    avatarWrap.classList.remove('tree-bounce');
    void avatarWrap.offsetWidth;
    avatarWrap.classList.add('tree-bounce');
  }

  tree.waterLevel = Math.min(100, tree.waterLevel + 20);
  if (tree.waterLevel >= 85 && tree.growthStage < 4) tree.growthStage += 1;

  addGreenPoints(10, '💧');
  renderMaintainScreen();
}

function triggerFertilizing() {
  const tree = getSelectedTree();
  const fxStage = document.getElementById('tree-fx-overlay');
  const avatarWrap = document.getElementById('tree-avatar-svg');
  if (!fxStage) return;

  ['🌱', '✨', '🟢', '🌿', '⭐', '✨', '🌱', '💚'].forEach((sym, idx) => {
    const p = document.createElement('div');
    p.className = 'nutrient-particle text-base select-none';
    p.style.left = `${26 + idx * 7}%`;
    p.style.bottom = '18px';
    p.style.animationDelay = `${idx * 80}ms`;
    p.textContent = sym;
    fxStage.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  });

  if (avatarWrap) {
    avatarWrap.classList.remove('tree-bounce');
    void avatarWrap.offsetWidth;
    avatarWrap.classList.add('tree-bounce');
  }

  tree.fertilizerLevel = Math.min(100, tree.fertilizerLevel + 25);
  if (tree.growthStage < 4) tree.growthStage += 1;

  addGreenPoints(15, '🌱');
  renderMaintainScreen();
}

function triggerFencing() {
  const tree = getSelectedTree();
  tree.fenced = true;
  renderMaintainScreen();
  addGreenPoints(20, '🛡️');
  showToast(I18N[state.lang].fencedStatus, 'success');
}

function handlePhotoUpload(event) {
  const tree = getSelectedTree();
  const file = event?.target?.files?.[0];
  const imgEl = document.getElementById('maint-uploaded-img');

  if (file && imgEl) {
    const reader = new FileReader();
    reader.onload = (e) => {
      imgEl.src = e.target.result;
      imgEl.classList.remove('hidden');
      document.getElementById('maint-simulated-snap').classList.add('hidden');
    };
    reader.readAsDataURL(file);
  }
  if (!tree.photoUploaded) {
    tree.photoUploaded = true;
    addGreenPoints(15, '📸');
  }
  renderMaintainScreen();
}

function triggerQuickCameraSnap() {
  const tree = getSelectedTree();
  const imgEl = document.getElementById('maint-uploaded-img');
  if (imgEl) imgEl.classList.add('hidden');
  const simSnap = document.getElementById('maint-simulated-snap');
  if (simSnap) simSnap.classList.remove('hidden');

  tree.photoUploaded = true;
  addGreenPoints(15, '📸');
  renderMaintainScreen();
}

// Screen 5: Public Map View & Community Reviews
function setPublicFilter(filter) {
  state.publicFilter = filter;
  renderReviewsScreen();
}

function selectPublicTree(treeId) {
  state.selectedPublicTreeId = treeId;
  renderReviewsScreen();
}

function requestTreeTakeover(treeId) {
  const tree = state.publicTrees.find((tr) => tr.id === treeId);
  if (!tree) return;
  tree.takeoverRequested = true;
  tree.guardian = `${state.userProfile.name}`;
  addGreenPoints(25, '🤝');
  showToast(I18N[state.lang].takeoverSentBtn, 'success');
  renderReviewsScreen();
}

function setReviewStars(count) {
  state.reviewDraftStars = count;
  renderStarPicker();
}

function renderStarPicker() {
  const container = document.getElementById('review-star-picker');
  if (!container) return;
  container.innerHTML = [1, 2, 3, 4, 5]
    .map(
      (n) => `
      <button type="button" onclick="setReviewStars(${n})" class="text-xl transition-transform hover:scale-110 focus:outline-none cursor-pointer">
        <span class="${n <= state.reviewDraftStars ? 'text-amber-400' : 'text-gray-300 dark:text-zinc-600'}">★</span>
      </button>
    `
    )
    .join('');
}

function toggleReviewPhotoTag() {
  state.reviewPhotoAttached = !state.reviewPhotoAttached;
  renderReviewsScreen();
}

function submitPublicReview(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('review-comment-input');
  const text = input ? input.value.trim() : '';
  if (!text) return;

  const tree = state.publicTrees.find((tr) => tr.id === state.selectedPublicTreeId) || state.publicTrees[0];
  tree.reviews.unshift({
    author: state.userProfile.name,
    role: 'Green Guardian',
    rating: state.reviewDraftStars,
    time: 'Just now',
    comment: text,
    hasPhoto: state.reviewPhotoAttached,
    photoLabel: 'Citizen Verification Snapshot'
  });

  if (input) input.value = '';
  state.reviewPhotoAttached = false;
  addGreenPoints(10, '💬');
  renderReviewsScreen();
}

function renderReviewsScreen() {
  const t = I18N[state.lang];

  ['all', 'healthy', 'idle'].forEach((f) => {
    const btn = document.getElementById(`pub-filter-${f}`);
    if (!btn) return;
    if (state.publicFilter === f) {
      btn.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-[#34a6cc] text-white shadow-sm text-center whitespace-nowrap transition-all cursor-pointer';
    } else {
      btn.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-zinc-700 text-center whitespace-nowrap transition-all cursor-pointer';
    }
  });

  const filtered = state.publicTrees.filter((tr) => state.publicFilter === 'all' || tr.status === state.publicFilter);
  if (!filtered.some((tr) => tr.id === state.selectedPublicTreeId) && filtered.length > 0) {
    state.selectedPublicTreeId = filtered[0].id;
  }

  const selectorEl = document.getElementById('public-tree-selector');
  if (selectorEl) {
    selectorEl.innerHTML = filtered
      .map((tree) => {
        const isSelected = tree.id === state.selectedPublicTreeId;
        const isIdle = tree.status === 'idle';
        return `
          <button
            onclick="selectPublicTree('${tree.id}')"
            class="min-w-[215px] text-left p-3 rounded-2xl border-2 transition-all shrink-0 cursor-pointer ${
              isSelected
                ? isIdle
                  ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 shadow-sm'
                  : 'border-[#8abd3f] bg-[#8abd3f]/10 dark:bg-[#8abd3f]/20 shadow-sm'
                : 'border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800'
            }"
          >
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-bold px-2 py-0.5 rounded-full ${
                isIdle ? 'bg-amber-500 text-white idle-alert-pulse' : 'bg-[#8abd3f]/20 text-[#5d8722] dark:text-lime-300'
              }">
                ${isIdle ? t.idlePill : t.healthyPill}
              </span>
              <span class="text-xs font-bold text-amber-500">★ ${tree.rating}</span>
            </div>
            <p class="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">${tree.names[state.lang]}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">🛡️ ${tree.guardian}</p>
          </button>
        `;
      })
      .join('');
  }

  const activeTree = state.publicTrees.find((tr) => tr.id === state.selectedPublicTreeId) || state.publicTrees[0];
  const detailEl = document.getElementById('public-tree-detail');
  if (detailEl && activeTree) {
    const isIdle = activeTree.status === 'idle';
    detailEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-white dark:bg-zinc-800 border ${
        isIdle ? 'border-amber-400' : 'border-gray-200 dark:border-zinc-700'
      } shadow-sm">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-base font-bold text-gray-900 dark:text-white">${activeTree.names[state.lang]}</h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">📍 ${activeTree.locations[state.lang]}</p>
          </div>
          <div class="px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-zinc-700 text-amber-600 dark:text-amber-300 text-xs font-bold shrink-0">
            ★ ${activeTree.rating} (${activeTree.reviews.length})
          </div>
        </div>

        <div class="mt-3 p-3 rounded-xl bg-[#F9F9F9] dark:bg-zinc-900/80 border border-gray-100 dark:border-zinc-700 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#34a6cc] to-[#8abd3f] text-white font-bold text-xs flex items-center justify-center shadow-sm">
              🛡️
            </div>
            <div>
              <p class="text-xs font-bold text-gray-800 dark:text-gray-100">${t.protectedByPrefix} ${activeTree.guardian}</p>
              <span class="inline-flex items-center gap-1 text-xs font-semibold text-[#8abd3f]">
                ✦ ${activeTree.badge}
              </span>
            </div>
          </div>
          <span class="text-xs text-gray-400">${activeTree.idleDays}d</span>
        </div>

        ${
          isIdle
            ? `
          <div class="mt-3 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700">
            <p class="text-xs font-extrabold text-amber-800 dark:text-amber-300">${t.idleAlertTitle} ${activeTree.idleDays})</p>
            <p class="text-xs text-amber-700 dark:text-amber-400 mt-0.5">${t.idleAlertDesc}</p>
            <button
              onclick="requestTreeTakeover('${activeTree.id}')"
              ${activeTree.takeoverRequested ? 'disabled' : ''}
              class="mt-2.5 w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTree.takeoverRequested
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm cursor-pointer'
              }"
            >
              ${activeTree.takeoverRequested ? t.takeoverSentBtn : t.takeoverBtn}
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;

    const reviewsListEl = document.getElementById('public-reviews-list');
    if (reviewsListEl) {
      reviewsListEl.innerHTML = activeTree.reviews
        .map(
          (r) => `
          <div class="p-3.5 rounded-2xl bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 shadow-sm">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-full bg-[#34a6cc]/15 text-[#34a6cc] font-bold text-xs flex items-center justify-center">
                  ${r.author.charAt(0)}
                </div>
                <div>
                  <p class="text-xs font-bold text-gray-800 dark:text-gray-100">${r.author}</p>
                  <p class="text-xs text-gray-400">${r.role} • ${r.time}</p>
                </div>
              </div>
              <div class="text-xs text-amber-400 font-bold">${'★'.repeat(r.rating)}</div>
            </div>
            <p class="text-xs text-gray-700 dark:text-gray-300 mt-2 leading-relaxed">${r.comment}</p>
            ${
              r.hasPhoto
                ? `
              <div class="mt-2.5 px-3 py-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/50 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                <span>📸</span>
                <span>${r.photoLabel || 'Verified Tree Photo'}</span>
              </div>
            `
                : ''
            }
          </div>
        `
        )
        .join('');
    }
  }

  renderStarPicker();
  const photoBtn = document.getElementById('review-photo-toggle');
  if (photoBtn) {
    photoBtn.className = state.reviewPhotoAttached
      ? 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#34a6cc]/15 text-[#34a6cc] border border-[#34a6cc] flex items-center gap-1.5 cursor-pointer'
      : 'px-3 py-1.5 rounded-xl text-xs font-medium bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 flex items-center gap-1.5 cursor-pointer';
    photoBtn.textContent = state.reviewPhotoAttached ? t.photoAttachedBtn : t.attachPhotoBtn;
  }
}

// Screen 6: 10-Second Time-Lapse & Social Share
function startTimelapse() {
  stopTimelapse();
  state.timelapseProgress = 0;
  state.timelapsePlaying = true;
  updateTimelapseVisuals();

  state.timelapseTimer = setInterval(() => {
    state.timelapseProgress += 2;
    if (state.timelapseProgress >= 100) {
      state.timelapseProgress = 100;
      state.timelapsePlaying = false;
      clearInterval(state.timelapseTimer);
    }
    updateTimelapseVisuals();
  }, 200);
}

function stopTimelapse() {
  if (state.timelapseTimer) {
    clearInterval(state.timelapseTimer);
    state.timelapseTimer = null;
  }
  state.timelapsePlaying = false;
}

function updateTimelapseVisuals() {
  const p = state.timelapseProgress;
  const bar = document.getElementById('timelapse-bar');
  const label = document.getElementById('timelapse-month-label');
  const treeGroup = document.getElementById('timelapse-tree-group');
  const playBtn = document.getElementById('timelapse-play-btn');

  if (bar) bar.style.width = `${p}%`;

  const month = Math.max(1, Math.ceil((p / 100) * 12));
  if (label) {
    if (state.lang === 'si') {
      label.textContent = p >= 90 ? 'මාස 12 • වසර 1ක සන්ධිස්ථානය සම්පූර්ණයි! 🎉🌳' : `මාස ${month} • ගස ශක්තිමත්ව වැඩෙමින් පවතී 🌿`;
    } else if (state.lang === 'ta') {
      label.textContent = p >= 90 ? 'மாதம் 12 • 1-ஆண்டு இலக்கு எட்டப்பட்டது! 🎉🌳' : `மாதம் ${month} • மரம் செழிப்பாக வளர்கிறது 🌿`;
    } else {
      label.textContent = p >= 90 ? 'Month 12 • 1-Year Milestone Reached! 🎉🌳' : `Month ${month} • Growing Strong 🌿`;
    }
  }

  if (treeGroup) {
    const scale = 0.38 + (p / 100) * 0.72;
    treeGroup.style.transform = `scale(${scale})`;
    treeGroup.style.transformOrigin = '120px 175px';
  }

  if (playBtn) {
    playBtn.textContent = state.timelapsePlaying ? '⏸ 10s Time-Lapse...' : '↻ Replay 10s Time-Lapse';
  }
}

function renderTimelapseScreen() {
  updateTimelapseVisuals();
}

function shareToSocial(platform) {
  addGreenPoints(10, '📣');
  showToast(`${platform} ✓ (+10 pts)`, 'success');
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  populateDistricts();
  const distEl = document.getElementById('input-district');
  if (distEl) {
    distEl.addEventListener('change', (e) => populateDSDivisions(e.target.value));
  }
  updateLocalizedTexts();
  navigateTo('language');
});

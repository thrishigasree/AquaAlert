/* AquaAlert India Coastal Safety Platform Logic */

// Translation Dictionary for Multilingual Support (English, Tamil, Hindi, Telugu, Malayalam)
const i18n = {
  en: {
    nav_dashboard: "Dashboard",
    nav_map: "Interactive Map",
    nav_ai: "AI Risk Model",
    nav_alerts: "Hazard Alerts",
    nav_sos: "SOS EMERGENCY",
    status_online: "System Live",
    welcome_title: "Indian Coastline Operations",
    welcome_subtitle: "Real-time sea state warnings for Bay of Bengal, Arabian Sea, and Indian Ocean.",
    select_beach_label: "Select Monitored Coast:",
    stat_wave_height: "Swell/Wave Height",
    stat_wind: "Wind Velocity",
    stat_temp: "Water Temperature",
    stat_tide: "Tide Amplitude",
    dashboard_map_title: "Live Indian Coastal Map",
    btn_fullscreen: "Expand Fullscreen",
    dashboard_ai_title: "AI Risk Matrix",
    risk_probability: "Safety Index",
    factor_rip: "Rip Currents",
    factor_waves: "Wave Size",
    factor_wind: "Crosswind Gusts",
    btn_full_analysis: "Run Full AI Simulation",
    dashboard_chart_title: "24-Hour Wave and Wind Forecast",
    legend_wave: "Wave Height (m)",
    legend_wind: "Wind Speed (kts)",
    search_placeholder: "Search beaches, hazards...",
    monitored_zones: "Monitored Zones",
    map_legend: "Map Legend",
    legend_low_risk: "Low Risk (Safe)",
    legend_med_risk: "Medium Risk (Caution)",
    legend_high_risk: "High Risk (Extreme)",
    ai_inputs_title: "Ocean Environmental Variables",
    ai_inputs_subtitle: "Adjust parameters to simulate risk levels and predict hazard warnings.",
    sim_swell_height: "Swell Height (meters)",
    sim_swell_period: "Swell Period (seconds)",
    sim_wind_speed: "Wind Velocity (knots)",
    sim_tide_stage: "Tide Current State",
    sim_rip_probability: "Rip Current Presence",
    tide_slack: "Slack (Low Tide)",
    tide_incoming: "Incoming (Flood Tide)",
    tide_high: "Slack (High Tide)",
    tide_outgoing: "Outgoing (Ebb Tide)",
    rip_none: "Undetected / None",
    rip_moderate: "Moderate Signs",
    rip_active: "Highly Active Rip Channels",
    btn_recalculate: "Update Risk Prediction",
    ai_output_title: "AI Risk Prediction Assessment",
    simulated_model: "Predictive Neural Model",
    risk_factors_analyzed: "Synthesized Safety Factors",
    risk_category_scores: "Calculated Threat Indices",
    rip_current_danger: "Rip Current Danger",
    drowning_hazard: "Wave Impact Force",
    navigation_difficulty: "Navigation Complexity",
    alerts_filter_title: "Alert Settings",
    filter_severity: "Filter Severity",
    filter_all: "All Alerts",
    level_high: "High Severity",
    level_medium: "Medium Warning",
    level_low: "Advisory",
    subscribe_notifications: "Instant Alerts Subscriptions",
    subscribe_text: "Enter your number to receive automated SMS updates regarding sudden hazardous ocean shifts.",
    btn_subscribe: "Subscribe via SMS",
    active_warnings: "Active Regional Ocean Hazards",
    sos_panel_title: "Emergency Rescue Broadcast",
    sos_panel_subtitle: "Press and hold the button for 3 seconds to broadcast your live GPS tracking metrics directly to Marine Coast Guard responders.",
    sos_hold: "HOLD TO ACTIVATE",
    sos_active_pulse: "BROADCASTING EMERGENCY BEACON",
    gps_latitude: "GPS Latitude:",
    gps_longitude: "GPS Longitude:",
    gps_precision: "Precision Radius:",
    rescue_tracker_title: "Dispatched Rescuer Tracker",
    rescue_inactive: "Beacon Standby",
    rescue_broadcasting: "Emergency Transmitting",
    step_1_title: "Beacon Broadcasting",
    step_1_desc: "Emergency request and precise positioning transmitted to regional base.",
    step_2_title: "Coast Guard Approved",
    step_2_desc: "Search and Rescue unit dispatch finalized. Search coordinator assigned.",
    step_3_title: "Rescue Vessel Launched",
    step_3_desc: "Inshore inflatable rescue boat or helicopter launched to direct coordinates.",
    step_4_title: "Visual Contact Made",
    step_4_desc: "Rescuers are actively recovering victims from the target marine zone.",
    survival_guide_title: "Critical Emergency Guide",
    guide_1_strong: "Surviving a Rip Current:",
    guide_1_text: "Do not swim directly against the current. Swim parallel to the shore until you break free, then swim at an angle toward land. Float if you grow exhausted.",
    guide_2_strong: "Tread Water & Save Energy:",
    guide_2_text: "Keep your head above water, move your arms and legs gently. Conserve your energy. Do not fight the waves; let them float you.",
    guide_3_strong: "Hypothermia Prevention:",
    guide_3_text: "If floating with others, huddle together in a circle to share warmth. Keep your arms close to your sides and curl your knees to conserve core warmth.",
    // New localizations for India version
    imd_bulletin_title: "IMD Cyclone & Sea State",
    basin_monitored: "Basin Area:",
    imd_warning_level: "Alert Color:",
    pfz_title: "Fishing Advisory (INCOIS)",
    pfz_chlorophyll: "Chlorophyll density:",
    pfz_status: "Sea Suitability:",
    disaster_contacts_title: "Coastal Disaster Response Directory",
    contact_icg: "Indian Coast Guard (ICG)",
    contact_ndrf: "NDRF Control Room",
    contact_sdma: "Coastal State SDMA",
    contact_fisheries: "Fisheries Department Helpline"
  },
  ta: {
    nav_dashboard: "முகப்பு",
    nav_map: "வரைபடம்",
    nav_ai: "AI அபாயக் கணிப்பு",
    nav_alerts: "அபாய எச்சரிக்கைகள்",
    nav_sos: "அவசர உதவி SOS",
    status_online: "நேரலை",
    welcome_title: "இந்திய கடற்கரை கண்காணிப்பு",
    welcome_subtitle: "வங்காள விரிகுடா, அரபிக்கடல் மற்றும் இந்தியப் பெருங்கடலின் நேரலை எச்சரிக்கைகள்.",
    select_beach_label: "கடற்கரையைத் தேர்ந்தெடுக்கவும்:",
    stat_wave_height: "அலையின் உயரம்",
    stat_wind: "காற்றின் வேகம்",
    stat_temp: "கடல் வெப்பநிலை",
    stat_tide: "அலை ஏற்ற இறக்கம்",
    dashboard_map_title: "நேரலை இந்திய வரைபடம்",
    btn_fullscreen: "முழுத்திரை",
    dashboard_ai_title: "AI அபாயக் குறிகாட்டிகள்",
    risk_probability: "பாதுகாப்பு குறியீடு",
    factor_rip: "எதிர்நீரோட்டம்",
    factor_waves: "அலையின் அளவு",
    factor_wind: "குறுக்குக் காற்று",
    btn_full_analysis: "முழு அபாய உருவகப்படுத்துதல்",
    dashboard_chart_title: "24 மணி நேர அலை/காற்று முன்னறிவிப்பு",
    legend_wave: "அலையின் உயரம் (m)",
    legend_wind: "காற்றின் வேகம் (kts)",
    search_placeholder: "தேடுக...",
    monitored_zones: "கண்காணிக்கப்படும் பகுதிகள்",
    map_legend: "வரைபட குறியீடுகள்",
    legend_low_risk: "குறைந்த அபாயம் (பாதுகாப்பானது)",
    legend_med_risk: "நடுத்தர அபாயம் (எச்சரிக்கை)",
    legend_high_risk: "அதிக அபாயம் (ஆபத்தானது)",
    ai_inputs_title: "கடல்சார் சுற்றுச்சூழல் காரணிகள்",
    ai_inputs_subtitle: "அளவுருக்களை மாற்றி அபாய அளவுகளை உருவகப்படுத்தவும் மற்றும் முன்னறிவிக்கவும்.",
    sim_swell_height: "அலையின் உயரம் (மீட்டர்)",
    sim_swell_period: "அலையின் கால அளவு (வினாடிகள்)",
    sim_wind_speed: "காற்றின் வேகம் (நாட்ஸ்)",
    sim_tide_stage: "அலையின் தற்போதைய நிலை",
    sim_rip_probability: "எதிர்நீரோட்டம் இருப்பு",
    tide_slack: "குறைந்த அலை (சிறு வற்றல்)",
    tide_incoming: "ஏறும் அலை (பெருக்கு)",
    tide_high: "உச்ச அலை (நிறைவு)",
    tide_outgoing: "இறங்கும் அலை (வற்றல்)",
    rip_none: "கண்டறியப்படவில்லை / இல்லை",
    rip_moderate: "மிதமான அறிகுறிகள்",
    rip_active: "அதிக செயலில் உள்ள எதிர்நீரோட்டங்கள்",
    btn_recalculate: "அபாய கணிப்பை புதுப்பிக்கவும்",
    ai_output_title: "AI அபாய மதிப்பீட்டு அறிக்கை",
    simulated_model: "முன்கணிப்பு நரம்பியல் மாதிரி",
    risk_factors_analyzed: "பகுப்பாய்வு செய்யப்பட்ட காரணிகள்",
    risk_category_scores: "கணக்கிடப்பட்ட அச்சுறுத்தல் குறியீடுகள்",
    rip_current_danger: "எதிர்நீரோட்ட ஆபத்து",
    drowning_hazard: "அலை தாக்க விசை",
    navigation_difficulty: "கப்பல் ஓட்டும் சவால்",
    alerts_filter_title: "எச்சரிக்கை அமைப்புகள்",
    filter_severity: "தீவிரம் வாரியாக பிரிக்கவும்",
    filter_all: "அனைத்து எச்சரிக்கைகள்",
    level_high: "உயர் ஆபத்து",
    level_medium: "மிதமான எச்சரிக்கை",
    level_low: "அறிவுறுத்தல்",
    subscribe_notifications: "உடனடி அறிவிப்பு பதிவு",
    subscribe_text: "உடனடி கடல் சீற்றங்கள் குறித்த எஸ்எம்எஸ் தகவல்களைப் பெற மொபைல் எண்ணை உள்ளிடவும்.",
    btn_subscribe: "எஸ்எம்எஸ் மூலம் பதிவு செய்க",
    active_warnings: "தற்போதைய கடல்சார் அபாயங்கள்",
    sos_panel_title: "அவசர மீட்பு ஒளிபரப்பு",
    sos_panel_subtitle: "உங்கள் ஜிபிஎஸ் இருப்பிடத்தை இந்திய கடலோர காவல்படைக்கு அனுப்ப பொத்தானை 3 வினாடிகள் அழுத்தி பிடிக்கவும்.",
    sos_hold: "அழுத்தவும்",
    sos_active_pulse: "அவசர சிக்னல் அனுப்பப்படுகிறது",
    gps_latitude: "ஜிபிஎஸ் அட்சரேகை:",
    gps_longitude: "ஜிபிஎஸ் தீர்க்கரேகை:",
    gps_precision: "துல்லிய ஆரம்:",
    rescue_tracker_title: "மீட்புப் படை கண்காணிப்பு",
    rescue_inactive: "சிக்னல் தயாராக உள்ளது",
    rescue_broadcasting: "சிக்னல் அனுப்பப்படுகிறது",
    step_1_title: "சிக்னல் ஒளிபரப்பு",
    step_1_desc: "அவசரக் கோரிக்கை மற்றும் சரியான இருப்பிடம் பிராந்திய தளத்திற்கு அனுப்பப்பட்டது.",
    step_2_title: "கடலோர காவல்படை ஒப்புதல்",
    step_2_desc: "தேடுதல் மற்றும் மீட்புப் படை அனுப்பப்படுவது உறுதி செய்யப்பட்டது. ஒருங்கிணைப்பாளர் நியமிக்கப்பட்டார்.",
    step_3_title: "மீட்புக் கப்பல் புறப்பட்டது",
    step_3_desc: "மீட்புப் படகு அல்லது ஹெலிகாப்டர் குறிப்பிட்ட இருப்பிடத்திற்கு விரைந்தது.",
    step_4_title: "மீட்புக் குழு தொடர்பு கொண்டது",
    step_4_desc: "மீட்புக் குழுவினர் பாதிக்கப்பட்டவர்களை மீட்கும் பணியில் தீவிரமாக ஈடுபட்டுள்ளனர்.",
    survival_guide_title: "அவசரக்கால வழிகாட்டி",
    guide_1_strong: "எதிர்நீரோட்டத்திலிருந்து தப்பித்தல்:",
    guide_1_text: "நீரோட்டத்திற்கு எதிராக நேராக நீந்த வேண்டாம். கரைக்கு இணையாக நீந்தி, பின் சாய்வாக கரைக்கு வரவும். சோர்வடைந்தால் மிதக்கவும்.",
    guide_2_strong: "நீரில் மிதந்து ஆற்றலை சேமிக்கவும்:",
    guide_2_text: "தலையை தண்ணீருக்கு மேல் வைத்து, கைகள் மற்றும் கால்களை மெதுவாக அசைக்கவும். அலைகளுடன் போராடாமல் மிதக்க பழகவும்.",
    guide_3_strong: "உடல் வெப்ப இழப்பைத் தடுத்தல்:",
    guide_3_text: "மற்றவர்களுடன் மிதக்கும் போது, வெப்பத்தைப் பகிர்ந்து கொள்ள ஒரு வட்டத்தில் ஒன்றாகக் கூடி இருங்கள். கைகளை உடலோடு இறுக்கி வைத்துக் கொள்ளவும்.",
    // New localizations for India version
    imd_bulletin_title: "இந்திய வானிலை எச்சரிக்கை",
    basin_monitored: "கடல் பகுதி:",
    imd_warning_level: "எச்சரிக்கை நிறம்:",
    pfz_title: "மீன்பிடி மண்டல வழிகாட்டி (INCOIS)",
    pfz_chlorophyll: "குளோரோபில் அளவு:",
    pfz_status: "கடலின் நிலை:",
    disaster_contacts_title: "அவசர உதவி எண்கள்",
    contact_icg: "இந்திய கடலோர காவல்படை (ICG)",
    contact_ndrf: "NDRF கட்டுப்பாட்டு அறை",
    contact_sdma: "மாநில பேரிடர் மேலாண்மை",
    contact_fisheries: "மீன்வளத்துறை உதவி எண்"
  },
  hi: {
    nav_dashboard: "डैशबोर्ड",
    nav_map: "तटीय नक्शा",
    nav_ai: "एआई जोखिम मॉडल",
    nav_alerts: "खतरा अलर्ट",
    nav_sos: "आपातकालीन एसओएस",
    status_online: "सिस्टम लाइव",
    welcome_title: "भारतीय तटरेखा संचालन",
    welcome_subtitle: "बंगाल की खाड़ी, अरब सागर और हिंद महासागर के लिए वास्तविक समय समुद्री चेतावनी।",
    select_beach_label: "निगरानी तट का चयन करें:",
    stat_wave_height: "लहर की ऊँचाई",
    stat_wind: "हवा की गति",
    stat_temp: "पानी का तापमान",
    stat_tide: "ज्वार की ऊँचाई",
    dashboard_map_title: "लाइव भारतीय तटीय मानचित्र",
    btn_fullscreen: "पूर्ण स्क्रीन करें",
    dashboard_ai_title: "एआई जोखिम मैट्रिक्स",
    risk_probability: "सुरक्षा सूचकांक",
    factor_rip: "रिप धाराएं",
    factor_waves: "लहर का आकार",
    factor_wind: "प्रतिपवन हवाएं",
    btn_full_analysis: "पूर्ण एआई सिमुलेशन चलाएं",
    dashboard_chart_title: "24 घंटे लहर और हवा का पूर्वानुमान",
    legend_wave: "लहर की ऊँचाई (m)",
    legend_wind: "हवा की गति (kts)",
    search_placeholder: "खोजें...",
    monitored_zones: "निगरानी क्षेत्र",
    map_legend: "मानचित्र विवरण",
    legend_low_risk: "कम जोखिम (सुरक्षित)",
    legend_med_risk: "मध्यम जोखिम (सावधानी)",
    legend_high_risk: "उच्च जोखिम (अत्यंत खतरनाक)",
    ai_inputs_title: "समुद्री पर्यावरणीय चर",
    ai_inputs_subtitle: "जोखिम स्तरों का अनुकरण करने और खतरों की भविष्यवाणी करने के लिए मापदंडों को समायोजित करें।",
    sim_swell_height: "लहर की ऊँचाई (मीटर)",
    sim_swell_period: "लहर की अवधि (सेकंड)",
    sim_wind_speed: "हवा की गति (नॉट)",
    sim_tide_stage: "ज्वार की वर्तमान स्थिति",
    sim_rip_probability: "रिप करंट की उपस्थिति",
    tide_slack: "कम ज्वार (भाटा)",
    tide_incoming: "आने वाला ज्वार (ज्वार)",
    tide_high: "उच्च ज्वार (पूर्ण)",
    tide_outgoing: "जाने वाला ज्वार (भाटा)",
    rip_none: "अपरिचित / कोई नहीं",
    rip_moderate: "मध्यम लक्षण",
    rip_active: "अत्यंत सक्रिय रिप चैनल",
    btn_recalculate: "जोखिम भविष्यवाणी अपडेट करें",
    ai_output_title: "एआई जोखिम पूर्वानुमान मूल्यांकन",
    simulated_model: "भविष्य कहनेवाला तंत्रिका मॉडल",
    risk_factors_analyzed: "संश्लेषित सुरक्षा कारक",
    risk_category_scores: "परिकलित खतरा सूचकांक",
    rip_current_danger: "रिप करंट का खतरा",
    drowning_hazard: "लहर का प्रभाव बल",
    navigation_difficulty: "नेविगेशन जटिलता",
    alerts_filter_title: "अलर्ट सेटिंग्स",
    filter_severity: "गंभीरता को फ़िल्टर करें",
    filter_all: "सभी अलर्ट",
    level_high: "उच्च गंभीरता",
    level_medium: "मध्यम चेतावनी",
    level_low: "सलाह",
    subscribe_notifications: "तत्काल अलर्ट सदस्यता",
    subscribe_text: "अचानक समुद्री खतरों के संबंध में स्वचालित एसएमएस अपडेट प्राप्त करने के लिए अपना नंबर दर्ज करें।",
    btn_subscribe: "एसएमएस के माध्यम से सदस्यता लें",
    active_warnings: "सक्रिय क्षेत्रीय समुद्री खतरे",
    sos_panel_title: "आपातकालीन बचाव प्रसारण",
    sos_panel_subtitle: "भारतीय तटरक्षक बल को अपना लाइव जीपीएस भेजने के लिए बटन को 3 सेकंड तक दबाकर रखें।",
    sos_hold: "सक्रिय करने के लिए दबाकर रखें",
    sos_active_pulse: "आपातकालीन बीकन प्रसारित किया जा रहा है",
    gps_latitude: "जीपीएस अक्षांश:",
    gps_longitude: "जीपीएस देशांतर:",
    gps_precision: "सटीकता त्रिज्या:",
    rescue_tracker_title: "बचाव दल ट्रैकर",
    rescue_inactive: "बीकन स्टैंडबाय",
    rescue_broadcasting: "आपातकालीन प्रसारण सक्रिय",
    step_1_title: "बीकन प्रसारण",
    step_1_desc: "आपातकालीन अनुरोध और सटीक स्थिति क्षेत्रीय बेस को भेजी गई।",
    step_2_title: "तटरक्षक बल द्वारा स्वीकृत",
    step_2_desc: "खोज और बचाव इकाई प्रेषण को अंतिम रूप दिया गया। समन्वयक नियुक्त।",
    step_3_title: "बचाव नौका रवाना",
    step_3_desc: "बचाव नौका या हेलीकॉप्टर को सीधे निर्देशांक पर भेजा गया।",
    step_4_title: "दृश्य संपर्क स्थापित",
    step_4_desc: "बचावकर्मियों द्वारा प्रभावित समुद्री क्षेत्र से लोगों को निकाला जा रहा है।",
    survival_guide_title: "जीवन रक्षक गाइड",
    guide_1_strong: "रिप करंट से बचना:",
    guide_1_text: "धारा के विरुद्ध सीधे न तैरें। तट के समानांतर तैरें जब तक आप मुक्त न हो जाएं, फिर किनारे की ओर कोण बनाकर तैरें। थक जाने पर तैरें नहीं, तैरते रहें।",
    guide_2_strong: "पानी में तैरें और ऊर्जा बचाएं:",
    guide_2_text: "सिर पानी से ऊपर रखें, हाथ-पैर धीरे-धीरे हिलाएं। लहरों से न लड़ें, वे आपको तैरने देंगी।",
    guide_3_strong: "हाइपोथर्मिया से बचाव:",
    guide_3_text: "दूसरों के साथ बहते समय, गर्मी साझा करने के लिए एक घेरे में इकट्ठे हों। अपने हाथों को बगल में रखें और घुटनों को मोड़ें।",
    // New localizations for India version
    imd_bulletin_title: "आईएमडी चक्रवात बुलेटिन",
    basin_monitored: "बेसिन क्षेत्र:",
    imd_warning_level: "अलर्ट का रंग:",
    pfz_title: "मत्स्य पालन सलाह (INCOIS)",
    pfz_chlorophyll: "क्लोरोफिल घनत्व:",
    pfz_status: "समुद्र की उपयुक्तता:",
    disaster_contacts_title: "तटीय आपदा प्रबंधन निर्देशिका",
    contact_icg: "भारतीय तटरक्षक बल (ICG)",
    contact_ndrf: "एनडीआरएफ नियंत्रण कक्ष",
    contact_sdma: "राज्य आपदा प्रबंधन",
    contact_fisheries: "मत्स्य पालन विभाग हेल्पलाइन"
  },
  te: {
    nav_dashboard: "డ్యాష్‌బోర్డ్",
    nav_map: "మ్యాప్",
    nav_ai: "AI రిస్క్ మోడల్",
    nav_alerts: "హెచ్చరికలు",
    nav_sos: "అత్యవసర SOS",
    status_online: "సిస్టమ్ లైవ్",
    welcome_title: "భారతీయ తీరప్రాంత పర్యవేక్షణ",
    welcome_subtitle: "బంగాళాఖాతము, అరేబియా సముద్రం మరియు హిందూ మహాసముద్ర తీరాల ప్రత్యక్ష హెచ్చరికలు.",
    select_beach_label: "తీర ప్రాంతాన్ని ఎంచుకోండి:",
    stat_wave_height: "అలల ఎత్తు",
    stat_wind: "గాలి వేగం",
    stat_temp: "నీటి ఉష్ణోగ్రत",
    stat_tide: "పోటు ఎత్తు",
    dashboard_map_title: "లైవ్ భారతీయ తీరప్రాంత పటం",
    btn_fullscreen: "పూర్తి స్క్రీన్",
    dashboard_ai_title: "AI రిస్క్ మ్యాట్రిక్స్",
    risk_probability: "భద్రతా సూచీ",
    factor_rip: "రిప్ ప్రవాహాలు",
    factor_waves: "అలల పరిమాణం",
    factor_wind: "అడ్డు గాలులు",
    btn_full_analysis: "పూర్తి AI అనుకరణ చేయండి",
    dashboard_chart_title: "24 గంటల అలల మరియు గాలి సూచన",
    legend_wave: "అలల ఎత్తు (మీ)",
    legend_wind: "గాలి వేగం (kts)",
    search_placeholder: "వెతకండి...",
    monitored_zones: "పర్యవేక్షణ ప్రాంతాలు",
    map_legend: "మ్యాప్ వివరాలు",
    legend_low_risk: "తక్కువ ప్రమాదం (సురక్షితం)",
    legend_med_risk: "మధ్యస్థ ప్రమాదం (జాగ్రత్త)",
    legend_high_risk: "ఎక్కువ ప్రమాదం (అత్యంత ప్రమాదకరం)",
    ai_inputs_title: "సముద్ర పర్యావరణ వేరియబుల్స్",
    ai_inputs_subtitle: "ప్రమాద స్థాయిలను అనుకరించటానికి పారామితులను సర్దుబాటు చేయండి.",
    sim_swell_height: "అలల ఎత్తు (మీటర్లు)",
    sim_swell_period: "అలల కాలపరిమితి (సెకన్లు)",
    sim_wind_speed: "గాలి వేగం (నాట్స్)",
    sim_tide_stage: "పోటు ప్రస్తుత స్థితి",
    sim_rip_probability: "రిప్ ప్రవాహం ఉండటం",
    tide_slack: "తక్కువ పోటు",
    tide_incoming: "పెరుగుతున్న పోటు",
    tide_high: "ఎక్కువ పోటు",
    tide_outgoing: "తగ్గుతున్న పోటు",
    rip_none: "గుర్తించబడలేదు / లేదు",
    rip_moderate: "మధ్యస్థ సంకేతాలు",
    rip_active: "అత్యంత క్రియాశీల రిప్ ప్రవాహాలు",
    btn_recalculate: "రిస్క్ ప్రిడిక్షన్ అప్‌డేట్ చేయండి",
    ai_output_title: "AI రిస్క్ ప్రిడిక్షన్ అసెస్‌మెంట్",
    simulated_model: "ప్రిడిక్టివ్ న్యూరల్ మోడల్",
    risk_factors_analyzed: "భద్రతా కారకాల విశ్లేషణ",
    risk_category_scores: "ముప్పు సూచికలు",
    rip_current_danger: "రిప్ కరెంట్ ప్రమాదం",
    drowning_hazard: "అలల తాకిడి బలం",
    navigation_difficulty: "నావిగేషన్ కఠినత",
    alerts_filter_title: "హెచ్చరిక సెట్టింగులు",
    filter_severity: "తీవ్రత ఆధారంగా వడపోత",
    filter_all: "అన్ని హెచ్చరికలు",
    level_high: "అత్యంత తీవ్రమైనది",
    level_medium: "మధ్యస్థ హెచ్చరిక",
    level_low: "సలహా",
    subscribe_notifications: "తక్షణ హెచ్చరికల సభ్యత్వం",
    subscribe_text: "సముద్ర పరిస్థితులలో మార్పుల గురించి ఎస్ఎమ్ఎస్ ద్వారా సమాచారం పొందటానికి మొబైల్ నంబర్ నమోదు చేయండి.",
    btn_subscribe: "ఎస్ఎమ్ఎస్ ద్వారా సబ్స్క్రైబ్ చేసుకోండి",
    active_warnings: "సముద్ర ప్రమాద హెచ్చరికలు",
    sos_panel_title: "అత్యవసర రెస్క్యూ బ్రాడ్‌కాస్ట్",
    sos_panel_subtitle: "ఇండియన్ కోస్ట్ గార్డ్‌కు మీ లైవ్ జీపీఎస్ పంపటానికి బటన్‌ను 3 సెకన్ల పాటు నొక్కి పట్టుకోండి.",
    sos_hold: "నొక్కి పట్టుకోండి",
    sos_active_pulse: "అత్యవసర సిగ్నల్ పంపబడుతోంది",
    gps_latitude: "జీపీఎస్ అక్షాంశం:",
    gps_longitude: "జీపీఎస్ రేఖాంశం:",
    gps_precision: "ఖచ్చితత్వ వ్యాసార్థం:",
    rescue_tracker_title: "రెస్క్యూ ట్రాకర్",
    rescue_inactive: "సిగ్నల్ సిద్ధంగా ఉంది",
    rescue_broadcasting: "అత్యవసర సిగ్నల్ యాక్టివ్",
    step_1_title: "సిగ్నల్ ప్రసారం",
    step_1_desc: "అత్యవసర అభ్యర్థన మరియు ఖచ్చితమైన స్థానం ప్రాంతీయ బేస్‌కు పంపబడింది.",
    step_2_title: "కోస్ట్ గార్డ్ ఆమోదం",
    step_2_desc: "శోధన మరియు రెస్క్యూ యూనిట్ పంపడం ఖరారైంది. సమన్వయకర్త కేటాయింపు.",
    step_3_title: "రెస్క్యూ బోట్ బయలుదేరింది",
    step_3_desc: "రెస్క్యూ బోట్ లేదా హెలికాప్టర్ నిర్దేశిత స్థానానికి బయలుదేరింది.",
    step_4_title: "దృశ్య పరిచయం ఏర్పడింది",
    step_4_desc: "రెస్క్యూ సిబ్బంది బాధితులను రక్షించే పనిలో ఉన్నారు.",
    survival_guide_title: "అత్యవసర కాల మార్గదర్శకాలు",
    guide_1_strong: "రిప్ కరెంట్ నుండి తప్పించుకోవడం:",
    guide_1_text: "ప్రవాహానికి వ్యతిరేకంగా నేరుగా ఈదకండి. ప్రవాహం నుండి బయటపడే వరకు ఒడ్డుకు సమాంతరంగా ఈదండి, ఆపై ఒడ్డుకు రండి. అలసిపోతే మిதంచండి.",
    guide_2_strong: "నీటిపై తేలడం & శక్తిని ఆదా చేయడం:",
    guide_2_text: "తల నీటి పైన ఉంచండి, చేతులు మరియు కాళ్లు నెమ్మదిగా కదిలించండి. అలలతో పోరాడకండి, అవి మిమ్మల్ని తేలనిస్తాయి.",
    guide_3_strong: "హైపోథెర్మియా నివారణ:",
    guide_3_text: "ఇతరులతో తేలియాడేటప్పుడు, వెచ్చదనాన్ని పంచుకోవడానికి ఒక వృత్తంలో కలిసి ఉండండి. చేతులను శరీరానికి దగ్గరగా ఉంచండి.",
    // New localizations for India version
    imd_bulletin_title: "IMD తుఫాను బులెటిన్",
    basin_monitored: "సముద్ర బేసిన్:",
    imd_warning_level: "అలర్ట్ రంగు:",
    pfz_title: "చేపల వేట సలహా (INCOIS)",
    pfz_chlorophyll: "క్లోరోఫిల్ సాంద్రత:",
    pfz_status: "సముద్ర అనుకూలత:",
    disaster_contacts_title: "తీరప్రాంత విపత్తు నిర్వహణ డైరెక్టరీ",
    contact_icg: "ఇండియన్ కోస్ట్ గార్డ్ (ICG)",
    contact_ndrf: "NDRF కంట్రోల్ రూమ్",
    contact_sdma: "రాష్ట్ర విపత్తు నిర్వహణ",
    contact_fisheries: "మత్స్య శాఖ హెల్ప్‌లైన్"
  },
  ml: {
    nav_dashboard: "ഡാഷ്ബോർഡ്",
    nav_map: "ഭൂപടം",
    nav_ai: "AI റിസ്ക് മോഡൽ",
    nav_alerts: "അപകടങ്ങൾ",
    nav_sos: "അടിയന്തിര SOS",
    status_online: "സിസ്റ്റം ലൈവ്",
    welcome_title: "ഇന്ത്യൻ തീരദേശ നിരീക്ഷണം",
    welcome_subtitle: "ബംഗാൾ ഉൾക്കടൽ, അറബിക്കടൽ, ഇന്ത്യൻ മഹാസമുദ്രം എന്നിവയ്ക്കായുള്ള തത്സമയ മുന്നറിയിപ്പുകൾ.",
    select_beach_label: "തീരം തിരഞ്ഞെടുക്കുക:",
    stat_wave_height: "തിരമാലയുടെ ഉയരം",
    stat_wind: "കാറ്റിന്റെ വേഗം",
    stat_temp: "ജല താപനില",
    stat_tide: "വേലിയേറ്റം",
    dashboard_map_title: "തത്സമയ ഇന്ത്യൻ തീരദേശ ഭൂപടം",
    btn_fullscreen: "പൂർണ്ണ സ്ക്രീൻ",
    dashboard_ai_title: "AI റിസ്ക് മാട്രിക്സ്",
    risk_probability: "സുരക്ഷാ സൂചിക",
    factor_rip: "ശക്തമായ ഒഴുക്ക്",
    factor_waves: "തിരമാലയുടെ വലിപ്പം",
    factor_wind: "കാറ്റ് വീശൽ",
    btn_full_analysis: "പൂർണ്ണ AI സിമുലേഷൻ ചെയ്യുക",
    dashboard_chart_title: "24 മണിക്കൂർ തിരമാല കാറ്റ് പ്രവചനം",
    legend_wave: "തിരമാല ഉയരം (m)",
    legend_wind: "കാറ്റിന്റെ വേഗം (kts)",
    search_placeholder: "തിരയുക...",
    monitored_zones: "നിരീക്ഷണ മേഖലകൾ",
    map_legend: "ഭൂപട സൂചിക",
    legend_low_risk: "കുറഞ്ഞ അപകടസാധ്യത (സുരക്ഷിതം)",
    legend_med_risk: "ഇടത്തരം അപകടസാധ്യത (ജാഗ്രത)",
    legend_high_risk: "ഉയർന്ന അപകടസാധ്യത (അതിശക്തമായ അപകടം)",
    ai_inputs_title: "സമുദ്ര പാരിസ്ഥിതിക ഘടകങ്ങൾ",
    ai_inputs_subtitle: "അപകടസാധ്യതകൾ പ്രവചിക്കുന്നതിന് ഘടകങ്ങൾ ക്രമീകരിക്കുക.",
    sim_swell_height: "തിരമാല ഉയരം (മീറ്റർ)",
    sim_swell_period: "തിരമാല ദൈർഘ്യം (സെക്കൻഡ്)",
    sim_wind_speed: "കാറ്റിന്റെ വേഗത (നോട്ട്)",
    sim_tide_stage: "വേലിയേറ്റ നിലവിലെ അവസ്ഥ",
    sim_rip_probability: "ശക്തമായ ഒഴുക്കിന്റെ സാന്നിധ്യം",
    tide_slack: "താഴ്ന്ന വേലിയേറ്റം",
    tide_incoming: "ഉയരുന്ന വേലിയേറ്റം",
    tide_high: "ഉയർന്ന വേലിയേറ്റം",
    tide_outgoing: "ഇറങ്ങുന്ന വേലിയേറ്റം",
    rip_none: "കണ്ടെത്തിയില്ല / ഇല്ല",
    rip_moderate: "മിതമായ സൂചനകൾ",
    rip_active: "അതിശക്തമായ ഒഴുക്കുള്ള ചാനലുകൾ",
    btn_recalculate: "അപകട പ്രവചനം പുതുക്കുക",
    ai_output_title: "AI അപകടസാധ്യത വിലയിരുത്തൽ",
    simulated_model: "പ്രവചന ന്യൂറൽ മോഡൽ",
    risk_factors_analyzed: "വിശകലനം ചെയ്ത സുരക്ഷാ ഘടകങ്ങൾ",
    risk_category_scores: "കണക്കാക്കിയ അപകട സൂചികകൾ",
    rip_current_danger: "ഒഴുക്കിന്റെ അപകടം",
    drowning_hazard: "തിരമാല ആഘാത ശക്തി",
    navigation_difficulty: "യാത്രാ ബുദ്ധിമുട്ട്",
    alerts_filter_title: "അലേർട്ട് ക്രമീകരണങ്ങൾ",
    filter_severity: "തീവ്രത തിരഞ്ഞെടുക്കുക",
    filter_all: "എല്ലാ അപകടങ്ങളും",
    level_high: "അതിശക്തമായ തീവ്രത",
    level_medium: "ഇടത്തരം ജാഗ്രത",
    level_low: "നിർദ്ദേശം",
    subscribe_notifications: "അലേർട്ട് വരിസംഖ്യ",
    subscribe_text: "കടൽ മാറ്റങ്ങളെക്കുറിച്ചുള്ള വിവരങ്ങൾ എസ്എംഎസ് വഴി ലഭിക്കാൻ നമ്പർ നൽകുക.",
    btn_subscribe: "എസ്എംഎസ് വഴി ചേരുക",
    active_warnings: "സജീവ കടൽ അപകടങ്ങൾ",
    sos_panel_title: "രക്ഷാപ്രവർത്തന സന്ദേശം",
    sos_panel_subtitle: "കോസ്റ്റ് ഗാർഡിന് നിങ്ങളുടെ തത്സമയ ജിപിഎസ് വിവരം അയയ്ക്കാൻ ബട്ടൺ 3 സെക്കൻഡ് അമർത്തിപ്പിടിക്കുക.",
    sos_hold: "അമർത്തിപ്പിടിക്കുക",
    sos_active_pulse: "അടിയന്തിര സിഗ്നൽ അയയ്ക്കുന്നു",
    gps_latitude: "ജിപിഎസ് ലാറ്റിറ്റ്യൂഡ്:",
    gps_longitude: "ജിപിഎസ് ലോംഗിറ്റ്യൂഡ്:",
    gps_precision: "കൃത്യത പരിധി:",
    rescue_tracker_title: "രക്ഷാദൗത്യ നിരീക്ഷണം",
    rescue_inactive: "ബീക്കൺ സ്റ്റാൻഡ്‌ബൈ",
    rescue_broadcasting: "സിഗ്നൽ അയയ്ക്കൽ സജീവം",
    step_1_title: "ബീക്കൺ സന്ദേശം",
    step_1_desc: "അടിയന്തിര സന്ദേശവും കൃത്യമായ സ്ഥാനവും കൺട്രോൾ റൂമിലേക്ക് അയച്ചു.",
    step_2_title: "കോസ്റ്റ് ഗാർഡ് അംഗീകാരം",
    step_2_desc: "രക്ഷാദൗത്യ സംഘത്തെ അയയ്ക്കുന്നത് ഉറപ്പാക്കി. കോർഡിനേറ്ററെ ചുമതലപ്പെടുത്തി.",
    step_3_title: "രക്ഷാബോട്ട് പുറപ്പെട്ടു",
    step_3_desc: "രക്ഷാബോട്ടോ ഹെലികോപ്റ്ററോ നിശ്ചിത സ്ഥാനത്തേക്ക് പുറപ്പെട്ടു.",
    step_4_title: "ദൃശ്യ സമ്പർക്കം സ്ഥാപിച്ചു",
    step_4_desc: "രക്ഷാസംഘം ആളുകളെ സുരക്ഷിത സ്ഥാനത്തേക്ക് മാറ്റുന്നു.",
    survival_guide_title: "ജീവൻരക്ഷാ മാർഗ്ഗനിർദ്ദേശങ്ങൾ",
    guide_1_strong: "ശക്തമായ ഒഴുക്കിൽ നിന്ന് രക്ഷപെടാൻ:",
    guide_1_text: "ഒഴുക്കിനെതിരെ നീന്തരുത്. തീരത്തിന് സമാന്തരമായി നീന്തി ഒഴുക്കിൽ നിന്ന് മാറിയ ശേഷം തീരത്തേക്ക് നീന്തുക. തളർന്നാൽ വെള്ളത്തിൽ കിടക്കുക.",
    guide_2_strong: "വെള്ളത്തിൽ കിടക്കുക & ഊർജ്ജം സംരക്ഷിക്കുക:",
    guide_2_text: "തല വെള്ളത്തിന് മുകളിൽ സൂക്ഷിക്കുക, കൈകാലുകൾ പതുക്കെ ചലിപ്പിക്കുക. തിരമാലകളോട് പോരാടരുത്, അവ നിങ്ങളെ ഒഴുകാൻ അനുവദിക്കും.",
    guide_3_strong: "ശരീര താപനില നിലനിർത്തുക:",
    guide_3_text: "മറ്റുള്ളവരുമായി ഒഴുകുകയാണെങ്കിൽ, ചൂട് നിലനിർത്താൻ വട്ടത്തിൽ ചേർന്നുനിൽക്കുക. കൈകൾ ശരീരത്തോട് ചേർത്തുപിടിക്കുക.",
    // New localizations for India version
    imd_bulletin_title: "ഐഎംഡി സൈക്ലോൺ മുന്നറിയിപ്പ്",
    basin_monitored: "സമുദ്ര മേഖല:",
    imd_warning_level: "അലേർട്ട് നിറം:",
    pfz_title: "ഫിഷിംഗ് അഡ്വൈസറി (INCOIS)",
    pfz_chlorophyll: "ക്ലോരോഫിൽ അളവ്:",
    pfz_status: "കടൽ അനുയോജ്യത:",
    disaster_contacts_title: "ദുരന്ത നിവാരണ ഡയറക്ടറി",
    contact_icg: "ഇന്ത്യൻ കോസ്റ്റ് ഗാർഡ് (ICG)",
    contact_ndrf: "എൻഡിആർഎഫ് കൺട്രോൾ റൂം",
    contact_sdma: "സംസ്ഥാന ദുരന്ത നിവാരണം",
    contact_fisheries: "ഫിഷറീസ് വകുപ്പ് ഹെൽപ്‌ലൈൻ"
  }
};

// Localized Indian Beach Dataset
const beaches = [
  {
    id: "chennai",
    name: "Chennai (Marina Beach)",
    country: "Tamil Nadu, India",
    coords: [13.0827, 80.2707],
    waveHeight: 1.4,
    waveDir: "120° ESE",
    windSpeed: 12,
    windDir: "SE",
    temp: 28.5,
    uvIndex: 9,
    tide: 0.8,
    tideStatus: "High Tide",
    risk: "medium", // low, medium, high
    ripDanger: 50,
    waveDanger: 30,
    navDanger: 20,
    seaBasin: "Bay of Bengal",
    imdColor: "Orange Alert",
    imdClass: "medium",
    imdAlert: "Depression in Bay of Bengal",
    imdBulletin: "Deep depression centered 300km East. Fishermen are advised not to venture into deep sea. Coastal wave heights up to 2.0m predicted.",
    pfzChloro: "Medium (Optimal)",
    pfzStatus: "Safe for Trawlers",
    pfzClass: "orange",
    fishermanAdvice: "Country boats and non-motorized crafts advised to exercise extreme caution within 5km from shore due to breakers.",
    summary: {
      en: "Marina beach experiences sudden sand slope changes and high shore break waves. Swimming is restricted by coastal police.",
      ta: "மெரினா கடற்கரையில் மணல் சரிவு திடீரென மாறும் மற்றும் அலைகளின் தாக்கம் அதிகமாக இருக்கும். நீந்துவது தடைசெய்யப்பட்டுள்ளது.",
      hi: "मरीना बीच पर अचानक रेत के ढलान में बदलाव और तेज लहरें आती हैं। पुलिस द्वारा तैरना प्रतिबंधित है।",
      te: "మెరీనా బీచ్‌లో అకస్మాత్తుగా ఇసుక వాలులు మారటం మరియు అలల తాకిడి ఎక్కువగా ఉంటుంది. ఈత కొట్టడం నిషేధించబడింది.",
      ml: "മറീന ബീച്ചിൽ മണൽ ചരിവുകൾ പെട്ടെന്ന് മാറാനും തിരമാലകളുടെ ആഘാതം കൂടാനും സാധ്യതയുണ്ട്. നീന്തുന്നത് നിരോധിച്ചിരിക്കുന്നു."
    }
  },
  {
    id: "nagapattinam",
    name: "Nagapattinam Coast",
    country: "Tamil Nadu, India",
    coords: [10.7672, 79.8449],
    waveHeight: 2.1,
    waveDir: "135° SE",
    windSpeed: 20,
    windDir: "E",
    temp: 27.8,
    uvIndex: 8,
    tide: 1.1,
    tideStatus: "Ebbing",
    risk: "high",
    ripDanger: 75,
    waveDanger: 65,
    navDanger: 60,
    seaBasin: "Bay of Bengal",
    imdColor: "Orange Alert",
    imdClass: "medium",
    imdAlert: "Gale Wind Warning",
    imdBulletin: "Rough to very rough sea conditions likely. Wind speed reaching 45-55 kmph. Avoid all marine shipping operations.",
    pfzChloro: "High (Excellent yield)",
    pfzStatus: "Trawlers Caution",
    pfzClass: "orange",
    fishermanAdvice: "Complete suspension of country craft operations. Trawlers must remain close to harboring ports.",
    summary: {
      en: "Active rip currents and high wave swells near the river mouths. Fishermen advised to secure vessels in ports.",
      ta: "ஆற்று முகத்துவாரத்திற்கு அருகில் கடுமையான எதிர்நீரோட்டம் மற்றும் அலை சீற்றம். படகுகளை பாதுகாப்பாக வைக்கவும்.",
      hi: "नदी के मुहाने के पास सक्रिय रिप धाराएं और ऊंची लहरें। मछुआरों को नावों को बंदरगाह में सुरक्षित रखने की सलाह दी जाती है।",
      te: "నది ముఖద్వారం వద్ద బలమైన ప్రవాహాలు మరియు అలల తీవ్రత. బోట్లను సురక్షిత ప్రాంతాలలో ఉంచండి.",
      ml: "പുഴമുഖങ്ങളിൽ ശക്തമായ ഒഴുക്കും തിരമാലകളും ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. വള്ളങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കുക."
    }
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari Beach",
    country: "Tamil Nadu, India",
    coords: [8.0883, 77.5385],
    waveHeight: 2.8,
    waveDir: "180° S",
    windSpeed: 24,
    windDir: "SSW",
    temp: 26.5,
    uvIndex: 7,
    tide: 1.4,
    tideStatus: "High Tide",
    risk: "high",
    ripDanger: 80,
    waveDanger: 85,
    navDanger: 70,
    seaBasin: "Indian Ocean / Intersection",
    imdColor: "Red Alert",
    imdClass: "high",
    imdAlert: "Swell Surge Advisory",
    imdBulletin: "INCOIS warning: High swell waves of 3.0m expected. Avoid rock tourist zones and visiting shoreline areas.",
    pfzChloro: "Low (Poor due to turbidity)",
    pfzStatus: "Strictly Suspended",
    pfzClass: "red",
    fishermanAdvice: "No fishing activities permitted. Total ban on small fishing crafts venturing into coastal sea.",
    summary: {
      en: "Violent wave intersection point of three seas. Extreme rock-breaker hazard. Swimming is strictly prohibited.",
      ta: "முக்கடலும் சங்கமிக்கும் பகுதி என்பதால் அலைகளின் மோதல் மிக அதிகமாக இருக்கும். பாறைகளில் ஏறுவது மற்றும் நீந்துவது தடைசெய்யப்பட்டுள்ளது.",
      hi: "तीन समुद्रों का हिंसक लहर मिलन बिंदु। चट्टानों से टकराने का अत्यधिक खतरा। तैरना सख्त वर्जित है।",
      te: "మూడు సముద్రాలు కలిసే చోటు కావటంతో అలల తీవ్రత చాలా ఎక్కువ. బండరాళ్లపైకి వెళ్లడం మరియు ఈత కొట్టడం పూర్తిగా నిషిద్ధం.",
      ml: "മുക്കടലുകൾ സംഗമിക്കുന്ന തീരമായതിനാൽ ശക്തമായ തിരമാലകൾ ഉണ്ടാകും. പാറക്കെട്ടുകളിൽ കയറുന്നതും നീന്തുന്നതും കർശനമായി നിരോധിച്ചിരിക്കുന്നു."
    }
  },
  {
    id: "thoothukudi",
    name: "Thoothukudi (V.O.C. Port)",
    country: "Tamil Nadu, India",
    coords: [8.7973, 78.1348],
    waveHeight: 0.7,
    waveDir: "90° E",
    windSpeed: 8,
    windDir: "ENE",
    temp: 29.2,
    uvIndex: 10,
    tide: 0.4,
    tideStatus: "Slack Tide",
    risk: "low",
    ripDanger: 10,
    waveDanger: 15,
    navDanger: 10,
    seaBasin: "Gulf of Mannar",
    imdColor: "Green (Safe)",
    imdClass: "low",
    imdAlert: "Sea State Normal",
    imdBulletin: "Smooth to slight sea state. Wind speed 10-15 kmph. Safe for all maritime and shipping operations.",
    pfzChloro: "High (Potential Fishing Zone)",
    pfzStatus: "Safe for All",
    pfzClass: "green",
    fishermanAdvice: "Excellent conditions for country crafts and trawlers. Maximum fish school density detected within 12km.",
    summary: {
      en: "Calm gulf waters protected by natural sand spit. Favorable for shipping and general fishing operations.",
      ta: "இயற்கை மணல் திட்டுக்களால் பாதுகாக்கப்பட்ட அமைதியான வளைகுடா பகுதி. மீன்பிடிக்க மிகவும் உகந்தது.",
      hi: "प्राकृतिक रेत थूक द्वारा संरक्षित शांत खाड़ी जल। नौपरिवहन और सामान्य मछली पकड़ने के लिए अनुकूल।",
      te: "సహజమైన ఇసుక తిన్నెలతో రక్షించబడిన ప్రశాంతమైన గల్ఫ్ జలాలు. చేపల వేటకు అనుకూలం.",
      ml: "ശാന്തമായ ഉൾക്കടൽ തീരം. മീൻപിടുത്തത്തിനും കപ്പൽ ഗതാഗതത്തിനും അനുയോജ്യമാണ്."
    }
  },
  {
    id: "visakhapatnam",
    name: "Visakhapatnam (Rishikonda)",
    country: "Andhra Pradesh, India",
    coords: [17.6868, 83.2185],
    waveHeight: 3.2,
    waveDir: "110° ESE",
    windSpeed: 32,
    windDir: "NE",
    temp: 27.2,
    uvIndex: 6,
    tide: 1.5,
    tideStatus: "Incoming",
    risk: "high",
    ripDanger: 90,
    waveDanger: 75,
    navDanger: 80,
    seaBasin: "Bay of Bengal",
    imdColor: "Red Alert",
    imdClass: "high",
    imdAlert: "Cyclone Warning Active",
    imdBulletin: "IMD Cyclone watch: Cyclonic storm approaching Andhra coast. High storm surge, heavy tides. Evacuate low lying shores.",
    pfzChloro: "Medium (Suspended particles)",
    pfzStatus: "Strictly Suspended",
    pfzClass: "red",
    fishermanAdvice: "Red Warning. All fishermen are advised to return to ports immediately. Do not venture into the sea.",
    summary: {
      en: "Highly prone to sudden structural rip channels and heavy cyclonic wave breakers. Swimming is closed.",
      ta: "திடீர் எதிர்நீரோட்டங்கள் மற்றும் கடுமையான சூறாவளி அலைகள் ஏற்படக்கூடிய பகுதி. சுற்றுலா பயணிகள் கடலில் இறங்க தடை.",
      hi: "अचानक उठने वाली रिप धाराओं और भारी चक्रवाती लहरों के प्रति अत्यधिक संवेदनशील। तैरना बंद है।",
      te: "అకస్మాత్తుగా వచ్చే ప్రవాహాలు మరియు తుఫాను అలల తీవ్రత చాలా ఎక్కువ. పర్యాటకులు సముద్రంలోకి వెళ్లడం నిషేధించబడింది.",
      ml: "പെട്ടെന്നുള്ള ശക്തമായ ഒഴുക്കിനും ചുഴലിക്കാറ്റ് തിരമാലകൾക്കും സാധ്യതയുണ്ട്. ബീച്ച് അടച്ചിരിക്കുന്നു."
    }
  },
  {
    id: "kochi",
    name: "Kochi (Fort Kochi)",
    country: "Kerala, India",
    coords: [9.9312, 76.2673],
    waveHeight: 1.9,
    waveDir: "240° WSW",
    windSpeed: 18,
    windDir: "WSW",
    temp: 28.0,
    uvIndex: 8,
    tide: 0.9,
    tideStatus: "High Tide",
    risk: "medium",
    ripDanger: 60,
    waveDanger: 50,
    navDanger: 40,
    seaBasin: "Arabian Sea",
    imdColor: "Orange Alert",
    imdClass: "medium",
    imdAlert: "Rough Sea Bulletin",
    imdBulletin: "High tide waves and swell waves likely along coastal lowlands (Kallakkadal). Low-lying coastal erosion threat.",
    pfzChloro: "High (Good yield)",
    pfzStatus: "Safe for Trawlers",
    pfzClass: "orange",
    fishermanAdvice: "Traditional non-motorized fishing boats advised not to enter open sea due to heavy swell breakers.",
    summary: {
      en: "Watch for shipping lane traffic and estuary currents near harbor mouth. Obey warning flags.",
      ta: "முகத்துவாரத்திற்கு அருகில் கப்பல் போக்குவரத்து மற்றும் நீரோட்டங்களைக் கவனிக்கவும். சிவப்பு கொடிகளை மதிக்கவும்.",
      hi: "बंदरगाह के मुहाने के पास जहाजों के आवागमन और ज्वारीय धाराओं पर नजर रखें। चेतावनी झंडों का पालन करें।",
      te: "నౌకాశ్రయం వద్ద ఓడల రాకపోకలు మరియు జల ప్రవాహాల పట్ల జాగ్రत्त వహించండి. హెచ్చరిక జెండాలను గమనించండి.",
      ml: "കപ്പൽ ചാലിലെ ഗതാഗതവും പുഴമുനമ്പിലെ ഒഴുക്കും ശ്രദ്ധിക്കുക. ജാഗ്രതാ നിർദ്ദേശങ്ങൾ പാലിക്കുക."
    }
  },
  {
    id: "mangalore",
    name: "Mangalore (Panambur)",
    country: "Karnataka, India",
    coords: [12.9141, 74.8560],
    waveHeight: 1.1,
    waveDir: "260° W",
    windSpeed: 10,
    windDir: "W",
    temp: 28.2,
    uvIndex: 9,
    tide: 0.7,
    tideStatus: "Low Tide",
    risk: "low",
    ripDanger: 25,
    waveDanger: 30,
    navDanger: 20,
    seaBasin: "Arabian Sea",
    imdColor: "Green (Safe)",
    imdClass: "low",
    imdAlert: "No Threat Warnings",
    imdBulletin: "Sea state remains smooth with wave heights under 1.2m. General coastal operations can continue.",
    pfzChloro: "High (INCOIS PFZ Map Active)",
    pfzStatus: "Safe for All",
    pfzClass: "green",
    fishermanAdvice: "Ideal weather. Fish mapping indicates active mackerel shoals 8km off the shore.",
    summary: {
      en: "Favorable conditions. Patrol guards on duty. Safe swimming zone within demarcated flags.",
      ta: "சாதகமான சூழல். பாதுகாப்பு காவலர்கள் பணியில் உள்ளனர். குறிப்பிட்ட எல்லைக்குள் பாதுகாப்பாக நீந்தலாம்.",
      hi: "अनुकूल परिस्थितियां। सुरक्षा गार्ड तैनात हैं। निर्धारित झंडों के भीतर तैरना सुरक्षित है।",
      te: "అనుకూల పరిస్థితులు. తీర రక్షక సిబ్బంది అందుబాటులో ఉన్నారు. నిర్ణీత సరిహద్దుల్లో ఈత కొట్టవచ్చు.",
      ml: "അനുകൂല കാലാവസ്ഥ. സുരക്ഷാ ജീവനക്കാർ ലഭ്യമാണ്. നിർദ്ദിഷ്ട അതിർത്തിക്കുള്ളിൽ നീന്താൻ അനുയോജ്യം."
    }
  },
  {
    id: "mumbai",
    name: "Mumbai (Girgaon Chowpatty)",
    country: "Maharashtra, India",
    coords: [19.0760, 72.8777],
    waveHeight: 1.8,
    waveDir: "230° SW",
    windSpeed: 21,
    windDir: "SW",
    temp: 27.5,
    uvIndex: 7,
    tide: 3.5, // High tidal ranges in Mumbai
    tideStatus: "Incoming",
    risk: "medium",
    ripDanger: 55,
    waveDanger: 45,
    navDanger: 50,
    seaBasin: "Arabian Sea",
    imdColor: "Orange Alert",
    imdClass: "medium",
    imdAlert: "Monsoon Swell & High Tide",
    imdBulletin: "High tide of 4.2m expected this afternoon. Water logging likely in low-lying coastal areas. Avoid visiting beaches.",
    pfzChloro: "Low (Monsoon runoff)",
    pfzStatus: "Trawlers Caution",
    pfzClass: "orange",
    fishermanAdvice: "Small fishing boats advised to keep off the sea due to tidal surges and strong monsoon winds.",
    summary: {
      en: "Extremely high tidal variation. Heavy monsoon wind currents. Tourists are restricted during high tide timings.",
      ta: "மிக அதிகமான அலை ஏற்ற இறக்கம். கடுமையான பருவமழை காற்று. அலைகள் அதிகமாக இருக்கும் நேரத்தில் கடலில் இறங்க வேண்டாம்.",
      hi: "अत्यधिक उच्च ज्वारीय उतार-चढ़ाव। भारी मानसूनी हवाएँ। उच्च ज्वार के समय पर्यटकों को प्रतिबंधित किया जाता है।",
      te: "ఎక్కువ పోటు పాటుల వ్యత్యాసం. బలమైన రుతుపవన గాలులు. పోటు సమయంలో సముద్రంలోకి వెళ్లడం నిషిద్ధం.",
      ml: "ശക്തമായ വേലിയേറ്റ വലിപ്പ വ്യത്യാസം. ശക്തമായ കാലവർഷ കാറ്റ്. വേലിയേറ്റ സമയങ്ങളിൽ സന്ദർശകർക്ക് നിയന്ത്രണം."
    }
  },
  {
    id: "goa",
    name: "Goa (Calangute Beach)",
    country: "Goa, India",
    coords: [15.2993, 74.1240],
    waveHeight: 1.2,
    waveDir: "250° WSW",
    windSpeed: 11,
    windDir: "W",
    temp: 29.0,
    uvIndex: 9,
    tide: 1.0,
    tideStatus: "High Tide",
    risk: "medium",
    ripDanger: 40,
    waveDanger: 30,
    navDanger: 20,
    seaBasin: "Arabian Sea",
    imdColor: "Green (Safe)",
    imdClass: "low",
    imdAlert: "Sea State Safe",
    imdBulletin: "Swell waves under 1.5m. Safe conditions for beach tourism. Observe flags set by Lifesavers.",
    pfzChloro: "Medium (Slight runoff)",
    pfzStatus: "Safe for All",
    pfzClass: "green",
    fishermanAdvice: "Safe for country boats. Normal fishing channels are open.",
    summary: {
      en: "Moderate breakers. Be aware of quicksand pockets and rip channels near the sandbars.",
      ta: "மிதமான அலைகள். மணல் சரிவுகள் மற்றும் மணல் திட்டுக்களுக்கு அருகில் உள்ள எதிர்நீரோட்டங்கள் குறித்து விழிப்புடன் இருக்கவும்.",
      hi: "मध्यम लहरें। सैंडबार के पास धंसने वाली रेत और रिप चैनलों के बारे में जागरूक रहें।",
      te: "మధ్యస్థ అలల తాకిడి. ఇసుక తిన్నెలు మరియు రిప్ ప్రవాహాల పట్ల అవగాహన కలిగి ఉండండి.",
      ml: "ഇടത്തരം തിരമാലകൾ. മണൽത്തിട്ടകൾക്ക് സമീപമുള്ള ശക്തമായ ഒഴുക്ക് ശ്രദ്ധിക്കുക."
    }
  },
  {
    id: "kolkata",
    name: "Sundarbans Outer Delta",
    country: "West Bengal, India",
    coords: [21.64, 88.08],
    waveHeight: 3.5,
    waveDir: "160° SSE",
    windSpeed: 38,
    windDir: "SE",
    temp: 26.0,
    uvIndex: 5,
    tide: 4.8, // Sundarbans has massive tidal fluctuations
    tideStatus: "Incoming",
    risk: "high",
    ripDanger: 85,
    waveDanger: 80,
    navDanger: 90,
    seaBasin: "Bay of Bengal",
    imdColor: "Red Alert",
    imdClass: "high",
    imdAlert: "Severe Cyclone Advisory",
    imdBulletin: "IMD Cyclone alert: Severe cyclonic storm crossing delta. Wind gusting up to 90 kmph. Extreme storm surge up to 2.5m.",
    pfzChloro: "Low (Heavy silt turbidity)",
    pfzStatus: "Strictly Suspended",
    pfzClass: "red",
    fishermanAdvice: "Red Danger Warning. All fishing vessels must suspend operations and take shelter in inland docks.",
    summary: {
      en: "Highly hazardous estuary channels with massive tidal bores and cyclonic storm impacts. Strictly closed.",
      ta: "மிகவும் ஆபத்தான ஆற்று முகத்துவாரங்கள் மற்றும் சூறாவளி தாக்கங்கள் நிறைந்த பகுதி. பேரிடர் எச்சரிக்கை அமலில் உள்ளது.",
      hi: "अत्यधिक खतरनाक मुहाना चैनल, भारी ज्वार-भाटा और चक्रवाती तूफान का प्रभाव। पूरी तरह से बंद।",
      te: "తుఫాను ప్రభావం వల్ల నదీ ముఖద్వారాల వద్ద అలల తీవ్రత చాలా ప్రమాదకరం. పర్యాటకులు వెళ్ళడం పూర్తిగా నిషిద్ధం.",
      ml: "ചുഴലിക്കാറ്റ് ഭീഷണിയുള്ള അപകട മേഖല. സന്ദർശകർക്ക് കർശന നിരോധനം."
    }
  }
];

// Active Indian Hazard Alerts Dataset
const hazards = [
  {
    id: "hz-1",
    level: "high", // low, medium, high
    title: {
      en: "Cyclone Warning: Bay of Bengal",
      ta: "புயல் எச்சரிக்கை: வங்காள விரிகுடா",
      hi: "चक्रवात चेतावनी: बंगाल की खाड़ी",
      te: "తుఫాను హెచ్చరిక: బంగాళాఖాతము",
      ml: "ചുഴലിക്കാറ്റ് മുന്നറിയിപ്പ്: ബംഗാൾ ഉൾക്കടൽ"
    },
    location: "Sundarbans & Visakhapatnam Coasts",
    timestamp: "10 mins ago",
    description: {
      en: "Cyclonic storm approaching Eastern Coast. Wind gusting up to 90 kmph. Storm surge of 2.0-2.5m likely to inundate low-lying shores.",
      ta: "கிழக்கு கடற்கரையை நோக்கி புயல் நகர்கிறது. காற்றின் வேகம் மணிக்கு 90 கிமீ வரை வீசக்கூடும். தாழ்வான கடற்கரைகளை கடல் நீர் சூழ வாய்ப்பு.",
      hi: "पूर्वी तट की ओर चक्रवाती तूफान बढ़ रहा है। 90 किमी/घंटा तक की हवाएं। निचले तटों के जलमग्न होने की संभावना।",
      te: "తూర్పు తీరం వైపు తుఫాను దూసుకువస్తోంది. గాలి వేగం గంటకు 90 కి.మీ వరకు వీయవచ్చు. తీర ప్రాంతాలు ముంపునకు గురయ్యే అవకాశం ఉంది.",
      ml: "കിഴക്കൻ തീരത്തേക്ക് ചുഴലിക്കാറ്റ് അടുക്കുന്നു. കാറ്റിന്റെ വേഗത മണിക്കൂറിൽ 90 കി.മീ വരെയാകാം. താഴ്ന്ന പ്രദേശങ്ങൾ വെള്ളത്തിനടിയിലാകാൻ സാധ്യത."
    },
    impact: {
      en: "Extreme danger of storm surge flooding",
      ta: "கடல் கொந்தளிப்பு மற்றும் வெள்ள அபாயம்",
      hi: "तूफान के कारण बाढ़ का अत्यधिक खतरा",
      te: "సముద్ర కల్లోలం మరియు వరద ముప్పు",
      ml: "കടൽക്ഷോഭവും വെള്ളപ്പൊക്ക ഭീഷണിയും"
    }
  },
  {
    id: "hz-2",
    level: "medium",
    title: {
      en: "Kallakkadal (Swell Surge) Advisory",
      ta: "கள்ளக்கடல் (அலை சீற்றம்) எச்சரிக்கை",
      hi: "कल्लाकडाल (लहर वृद्धि) सलाह",
      te: "కల్లాకడల్ (అలల ఉధృతి) హెచ్చరిక",
      ml: "കള്ളക്കടൽ (തിരമാല കയറ്റം) മുന്നറിയിപ്പ്"
    },
    location: "Kochi & Kanyakumari Shores",
    timestamp: "1 hour ago",
    description: {
      en: "Sudden swell wave surges likely to flood beach parking and low-lying coastal paths. Tourists advised to stay away from sea rocks.",
      ta: "திடீர் அலை சீற்றம் காரணமாக கடற்கரை மற்றும் தாழ்வான பகுதிகள் வெள்ளத்தில் மூழ்கலாம். பாறைகளின் மேல் மக்கள் செல்வதை தவிர்க்கவும்.",
      hi: "अचानक ऊंची लहरें उठने से समुद्र तट के रास्तों में पानी भर सकता है। पर्यटकों को चट्टानों से दूर रहने की सलाह दी जाती है।",
      te: "అకస్మాత్తుగా వచ్చే అలల వల్ల తీరప్రాంత మార్గాలు మునిగిపోవచ్చు. పర్యాటకులు సముద్రపు బండరాళ్లకు దూరంగా ఉండాలి.",
      ml: "പെട്ടെന്നുണ്ടാകുന്ന തിരമാല കയറ്റം കാരണം തീരദേശ റോഡുകൾ വെള്ളത്തിലായേക്കാം. പാറക്കെട്ടുകളിൽ പോകരുത്."
    },
    impact: {
      en: "Swell waves up to 2.5m near coast",
      ta: "கடலோர பகுதிகளில் 2.5 மீ அலை சீற்றம்",
      hi: "तट के पास 2.5 मीटर तक की लहरें",
      te: "తీరం వద్ద 2.5 మీటర్ల అలల ఉధృతి",
      ml: "തീരത്തു 2.5 മീറ്റർ വരെ ഉയരമുള്ള തിരമാലകൾ"
    }
  },
  {
    id: "hz-3",
    level: "low",
    title: {
      en: "High Heat & Sun Protection Notice",
      ta: "அதிக வெயில் மற்றும் பாதுகாப்பு அறிவுறுத்தல்",
      hi: "अत्यधिक गर्मी और धूप से बचाव सूचना",
      te: "ఎండ తీవ్రత మరియు రక్షణ సూచన",
      ml: "ഉയർന്ന ചൂടും വെയിൽ പ്രതിരോധ നിർദ്ദേശവും"
    },
    location: "Chennai (Marina) & Thoothukudi",
    timestamp: "4 hours ago",
    description: {
      en: "UV index exceeding 10. Direct exposure near beach front may cause dehydration. Apply sunscreen and keep hydrated.",
      ta: "யுவி குறியீடு 10 ஐ தாண்டியுள்ளது. கடற்கரையில் நேரடியாக வெயிலில் செல்வது நீர் இழப்பை ஏற்படுத்தும். அதிக நீர் அருந்தவும்.",
      hi: "यूवी सूचकांक 10 से अधिक। धूप में सीधे जाने से निर्जलीकरण हो सकता है। पानी पीते रहें।",
      te: "ఎండ తీవ్రత సూచిక 10 దాటింది. తీరంలో నేరుగా తిరగటం వల్ల డీహైడ్రేషన్ కావచ్చు. మంచి నీరు ఎక్కువగా తాగండి.",
      ml: "അൾട്രാവയലറ്റ് സൂചിക 10 കടന്നു. നേരിട്ടുള്ള വെയിൽ നിർജ്ജലീകരണത്തിന് കാരണമാകും. ധാരാളം വെള്ളം കുടിക്കുക."
    },
    impact: {
      en: "Severe solar dehydration warning",
      ta: "உடல் நீர் இழப்பு எச்சரிக்கை",
      hi: "निर्जलीकरण की चेतावनी",
      te: "డీహైడ్రేషన్ ముప్పు",
      ml: "നിർജ്ജലീകരണ ജാഗ്രതാ നിർദ്ദേശം"
    }
  }
];

// App State
let currentLang = "en";
let selectedBeach = beaches[0];
let miniMap = null;
let fullMap = null;
let currentForecastChart = null;
let sosPressTimer = null;
let sosCountdownInterval = null;
let sosActive = false;

// DOM Selectors
const langSelect = document.getElementById("lang-select");
const beachSelect = document.getElementById("beach-select");
const navButtons = document.querySelectorAll(".nav-btn");
const viewSections = document.querySelectorAll(".view-section");
const headerAlertCount = document.getElementById("header-alert-count");

// Dashboard DOM elements
const valWaveHeight = document.getElementById("val-wave-height");
const valWaveDir = document.getElementById("val-wave-dir");
const valWindSpeed = document.getElementById("val-wind-speed");
const valWindDir = document.getElementById("val-wind-dir");
const valTemp = document.getElementById("val-temp");
const valUvIndex = document.getElementById("val-uv-index");
const valTide = document.getElementById("val-tide");
const valTideStatus = document.getElementById("val-tide-status");
const dashRiskPercentage = document.getElementById("dash-risk-percentage");
const dashRiskBadge = document.getElementById("dash-risk-badge");
const gaugeRiskFill = document.getElementById("gauge-risk-fill");
const factorRipVal = document.getElementById("factor-rip-val");
const factorWaveVal = document.getElementById("factor-wave-val");
const factorWindVal = document.getElementById("factor-wind-val");

// New Indian Panels elements
const valSeaBasin = document.getElementById("val-sea-basin");
const valImdColor = document.getElementById("val-imd-color");
const valImdBulletin = document.getElementById("val-imd-bulletin");
const valPfzChloro = document.getElementById("val-pfz-chloro");
const valPfzStatus = document.getElementById("val-pfz-status");
const valFishermanAdvice = document.getElementById("val-fisherman-advice");
const imdAlertLevelBadge = document.getElementById("imd-alert-level");

// AI Predictor Form & report elements
const aiSimForm = document.getElementById("ai-sim-form");
const simSwell = document.getElementById("sim-swell");
const simSwellVal = document.getElementById("sim-swell-val");
const simPeriod = document.getElementById("sim-period");
const simPeriodVal = document.getElementById("sim-period-val");
const simWind = document.getElementById("sim-wind");
const simWindVal = document.getElementById("sim-wind-val");
const simTide = document.getElementById("sim-tide");
const simRip = document.getElementById("sim-rip");

const reportRiskPct = document.getElementById("report-risk-pct");
const reportRiskTag = document.getElementById("report-risk-tag");
const reportGaugeRing = document.getElementById("report-gauge-ring");
const reportSummaryP = document.getElementById("report-summary-p");
const pctRipDanger = document.getElementById("pct-rip-danger");
const fillRipDanger = document.getElementById("fill-rip-danger");
const pctWaveDanger = document.getElementById("pct-wave-danger");
const fillWaveDanger = document.getElementById("fill-wave-danger");
const pctNavDanger = document.getElementById("pct-nav-danger");
const fillNavDanger = document.getElementById("fill-nav-danger");
const safetyAdvisoryContainer = document.getElementById("safety-advisory-container");
const advisoryIcon = document.getElementById("advisory-icon");
const advisoryTitle = document.getElementById("advisory-title");
const advisoryBody = document.getElementById("advisory-body");

// Hazard stream elements
const hazardStreamList = document.getElementById("hazard-stream-list");
const activeHazardsCount = document.getElementById("active-hazards-count");
const alertsFilterButtons = document.querySelectorAll(".filter-btn");
const subscribeForm = document.getElementById("subscribe-form");

// SOS Panel elements
const sosTriggerBtn = document.getElementById("sos-trigger-btn");
const sosCountdownContainer = document.getElementById("sos-countdown-container");
const sosCountdownFill = document.getElementById("sos-countdown-fill");
const rescueTrackerCard = document.getElementById("rescue-tracker-card");
const rescueOverallStatus = document.getElementById("rescue-overall-status");
const gpsLat = document.getElementById("gps-lat");
const gpsLng = document.getElementById("gps-lng");

// Toast container
const toastContainer = document.getElementById("toast-container");

/* App Initializer */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Populate Beach Options with Indian Coastline Dataset
  beaches.forEach(beach => {
    const opt = document.createElement("option");
    opt.value = beach.id;
    opt.textContent = `${beach.name} (${beach.seaBasin})`;
    beachSelect.appendChild(opt);
  });

  // 2. Initialize Navigation tabs
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-target");
      switchView(targetView);
    });
  });

  // Action Buttons from dashboard
  document.querySelector('[data-action="go-to-map"]').addEventListener("click", () => {
    switchView("map-view");
  });
  document.querySelector('[data-action="go-to-ai"]').addEventListener("click", () => {
    switchView("ai-predictor-view");
  });

  // 3. Language Selection Switcher
  langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;
    updateLanguage();
    renderHazards("all");
    updateDashboardUI();
    updateMapPopups();
    updateZonesList();
  });

  // 4. Beach Select dropdown
  beachSelect.addEventListener("change", (e) => {
    const bId = e.target.value;
    selectedBeach = beaches.find(b => b.id === bId);
    updateDashboardUI();
    // Center maps on the selected beach
    if (miniMap) miniMap.setView(selectedBeach.coords, 13);
    if (fullMap) fullMap.setView(selectedBeach.coords, 11);
  });

  // 5. Initialize Map structures (Centered on India)
  initMaps();

  // 6. Set active variables from chosen beach
  updateDashboardUI();

  // 7. Initialize AI Simulator range slider events
  initAISimulatorEvents();

  // 8. Render Hazard Alerts feed
  renderHazards("all");

  // 9. Attach SOS Emergency event triggers
  initSOSEvents();

  // 10. Generate mock forecasts & charts
  renderChart();

  // 11. Initial i18n run
  updateLanguage();

  // 12. Create periodic notifications toasts
  startAlertToasts();

  // Render initial icons
  lucide.createIcons();
});

/* SPA Navigation Controller */
function switchView(viewId) {
  // Update view classes
  viewSections.forEach(sec => {
    if (sec.id === viewId) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  // Update navigation button active state
  navButtons.forEach(btn => {
    if (btn.getAttribute("data-target") === viewId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Trigger leaflet redraw if showing the full map view (Leaflet requires size validation)
  if (viewId === "map-view" && fullMap) {
    setTimeout(() => {
      fullMap.invalidateSize();
      fullMap.setView(selectedBeach.coords, 8); // peninsular view on search
    }, 100);
  }
}

/* Localized Multilingual translations helper */
function updateLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang] && i18n[currentLang][key]) {
      el.textContent = i18n[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang] && i18n[currentLang][key]) {
      el.placeholder = i18n[currentLang][key];
    }
  });

  // Recreate Lucide Icons to prevent dynamic layouts breaking elements inside links
  lucide.createIcons();
}

/* Dashboard UI Populator */
function updateDashboardUI() {
  valWaveHeight.textContent = selectedBeach.waveHeight.toFixed(1);
  valWaveDir.textContent = `Swell: ${selectedBeach.waveDir}`;
  valWindSpeed.textContent = selectedBeach.windSpeed;
  valWindDir.textContent = `Direction: ${selectedBeach.windDir}`;
  valTemp.textContent = selectedBeach.temp.toFixed(1);
  valUvIndex.textContent = `UV Index: ${selectedBeach.uvIndex}`;
  valTide.textContent = selectedBeach.tide.toFixed(1);
  valTideStatus.textContent = `Status: ${selectedBeach.tideStatus}`;

  // Localized Indian IMD & INCOIS values
  valSeaBasin.textContent = selectedBeach.seaBasin;
  valImdColor.textContent = selectedBeach.imdColor;
  
  // Set IMD Bulletin Alert class colors
  valImdColor.className = `badge ${selectedBeach.imdClass}`;
  imdAlertLevelBadge.className = `imd-badge ${selectedBeach.imdClass}`;
  imdAlertLevelBadge.textContent = selectedBeach.imdAlert;
  valImdBulletin.textContent = selectedBeach.imdBulletin;

  // Potential Fishing Zone values
  valPfzChloro.textContent = selectedBeach.pfzChloro;
  valPfzStatus.textContent = selectedBeach.pfzStatus;
  valPfzStatus.className = `badge ${selectedBeach.pfzClass}`;
  valFishermanAdvice.textContent = selectedBeach.fishermanAdvice;

  // Update AI safety matrix
  let riskPercent = selectedBeach.ripDanger * 0.4 + selectedBeach.waveDanger * 0.4 + selectedBeach.navDanger * 0.2;
  riskPercent = Math.round(riskPercent);
  dashRiskPercentage.textContent = `${riskPercent}%`;

  // Draw circular risk gauge using dashoffset
  const offset = 126 - (126 * (100 - riskPercent)) / 100;
  gaugeRiskFill.style.strokeDashoffset = offset;

  // Set color gradients according to Risk
  let fillGradient = "url(#cyan-grad)";
  let badgeClass = "low";
  let badgeLabel = "Low Risk";
  let factorClass = "green";
  
  if (selectedBeach.risk === "high") {
    fillGradient = "#ff3366";
    badgeClass = "high";
    badgeLabel = "High Risk";
    factorClass = "red";
    gaugeRiskFill.setAttribute("stroke", "#ff3366");
  } else if (selectedBeach.risk === "medium") {
    fillGradient = "#ff9f1c";
    badgeClass = "medium";
    badgeLabel = "Medium Risk";
    factorClass = "orange";
    gaugeRiskFill.setAttribute("stroke", "#ff9f1c");
  } else {
    gaugeRiskFill.setAttribute("stroke", "url(#cyan-grad)");
  }

  dashRiskBadge.className = `badge ${badgeClass}`;
  // Set badge label translating dynamically
  dashRiskBadge.textContent = currentLang === "ta" ? (selectedBeach.risk === "high" ? "அதி அபாயம்" : selectedBeach.risk === "medium" ? "நடுத்தர அபாயம்" : "குறைந்த அபாயம்") :
                           currentLang === "hi" ? (selectedBeach.risk === "high" ? "उच्च जोखिम" : selectedBeach.risk === "medium" ? "मध्यम जोखिम" : "कम जोखिम") :
                           currentLang === "te" ? (selectedBeach.risk === "high" ? "ఎక్కువ ప్రమాదం" : selectedBeach.risk === "medium" ? "మధ్యస్థ ప్రమాదం" : "తక్కువ ప్రమాదం") :
                           currentLang === "ml" ? (selectedBeach.risk === "high" ? "ഉയർന്ന അപകടം" : selectedBeach.risk === "medium" ? "ഇടത്തരം അപകടം" : "കുറഞ്ഞ അപകടം") :
                           badgeLabel;

  // Set individual factor alerts
  factorRipVal.className = `factor-status ${factorClass}`;
  factorRipVal.textContent = selectedBeach.ripDanger > 70 ? "Critical" : selectedBeach.ripDanger > 40 ? "Active" : "Safe";

  factorWaveVal.className = `factor-status ${factorClass}`;
  factorWaveVal.textContent = selectedBeach.waveDanger > 75 ? "Extreme" : selectedBeach.waveDanger > 35 ? "Heavy" : "Normal";

  factorWindVal.className = `factor-status ${factorClass}`;
  factorWindVal.textContent = selectedBeach.windSpeed > 20 ? "Gale Force" : selectedBeach.windSpeed > 10 ? "Moderate" : "Gentle";

  // Coordinates mapping on SOS
  gpsLat.textContent = selectedBeach.coords[0].toFixed(4);
  gpsLng.textContent = selectedBeach.coords[1].toFixed(4);

  // Regenerate forecast charts with realistic values based on selected ocean point
  renderChart();
}

/* Leaflet Map integration centered on Indian Peninsula */
function initMaps() {
  const defaultZoom = 5;
  const indiaCenter = [15.5, 79.5]; // Peninsular India center

  // 1. Dashboard Mini Map
  miniMap = L.map('mini-map', {
    zoomControl: false,
    attributionControl: false
  }).setView(selectedBeach.coords, 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 20
  }).addTo(miniMap);

  // Add a marker for current beach on mini map
  L.marker(selectedBeach.coords).addTo(miniMap);

  // 2. Full screen Interactive Map view
  fullMap = L.map('full-map').setView(indiaCenter, defaultZoom);

  const baseLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
  }).addTo(fullMap);

  // Map controls layer buttons
  document.getElementById("layer-satellite").addEventListener("click", (e) => {
    document.querySelectorAll(".map-control-btn").forEach(btn => btn.classList.remove("active"));
    e.currentTarget.classList.add("active");
    // Switch to tile satellite map
    fullMap.eachLayer(layer => fullMap.removeLayer(layer));
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri'
    }).addTo(fullMap);
    renderMapMarkers();
  });

  document.getElementById("layer-topo").addEventListener("click", (e) => {
    document.querySelectorAll(".map-control-btn").forEach(btn => btn.classList.remove("active"));
    e.currentTarget.classList.add("active");
    // Switch to dark vector topo map
    fullMap.eachLayer(layer => fullMap.removeLayer(layer));
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO'
    }).addTo(fullMap);
    renderMapMarkers();
  });

  // Render all pins
  renderMapMarkers();
  updateZonesList();

  // Search filter
  document.getElementById("map-search-input").addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    updateZonesList(val);
  });
}

// Draw Pins matching threat colors
let mapMarkers = [];
function renderMapMarkers() {
  // Clear old markers first
  mapMarkers.forEach(m => fullMap.removeLayer(m));
  mapMarkers = [];

  beaches.forEach(beach => {
    let pinColor = "#05d5a1"; // Green
    if (beach.risk === "high") pinColor = "#ff3366";
    else if (beach.risk === "medium") pinColor = "#ff9f1c";

    const customIcon = L.divIcon({
      html: `<div class="map-pulse-marker" style="background: ${pinColor}; border-color: ${pinColor}; box-shadow: 0 0 10px ${pinColor}"></div>`,
      className: 'custom-div-icon',
      iconSize: [12, 12]
    });

    const marker = L.marker(beach.coords, { icon: customIcon }).addTo(fullMap);
    
    // Bind dynamic text popup
    marker.bindPopup(`
      <div class="map-popup-container">
        <h3 style="font-family:'Outfit'; font-weight:700; color:#fff; font-size:1rem; margin-bottom:4px;">${beach.name}</h3>
        <p style="font-size:0.75rem; color:#90a4ae; margin-bottom:8px;">${beach.country} (${beach.seaBasin})</p>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px; font-size:0.75rem; margin-bottom:10px;">
          <div><strong style="color:#00f2fe;">Swell:</strong> ${beach.waveHeight}m</div>
          <div><strong style="color:#ff9f1c;">Wind:</strong> ${beach.windSpeed}kts</div>
        </div>
        <p style="font-size:0.75rem; color:#cfd8dc; line-height:1.4;">${beach.summary[currentLang]}</p>
        <button class="btn btn-cyan btn-sm btn-full-width" style="margin-top:10px; font-size:0.7rem; padding:4px 8px;" onclick="selectBeachFromMap('${beach.id}')">
          Select Coast
        </button>
      </div>
    `);

    mapMarkers.push(marker);
  });
}

// Global scope function called from popup DOM clicks
window.selectBeachFromMap = function(beachId) {
  const b = beaches.find(x => x.id === beachId);
  if (b) {
    selectedBeach = b;
    beachSelect.value = beachId;
    updateDashboardUI();
    switchView("dashboard-view");
  }
};

function updateMapPopups() {
  renderMapMarkers();
}

// Sidebar monitored beaches zones selector list
function updateZonesList(searchVal = "") {
  const wrapper = document.getElementById("zones-list-wrapper");
  wrapper.innerHTML = "";

  beaches
    .filter(b => b.name.toLowerCase().includes(searchVal) || b.country.toLowerCase().includes(searchVal) || b.seaBasin.toLowerCase().includes(searchVal))
    .forEach(beach => {
      const el = document.createElement("div");
      el.className = `zone-item ${beach.id === selectedBeach.id ? 'active' : ''}`;
      
      let dotColor = "green";
      if (beach.risk === "high") dotColor = "red";
      else if (beach.risk === "medium") dotColor = "orange";

      el.innerHTML = `
        <div class="zone-info">
          <span class="zone-name">${beach.name}</span>
          <span class="zone-meta">${beach.seaBasin}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="small-text">${beach.waveHeight}m</span>
          <span class="dot ${dotColor}"></span>
        </div>
      `;

      el.addEventListener("click", () => {
        selectedBeach = beach;
        beachSelect.value = beach.id;
        updateDashboardUI();
        document.querySelectorAll(".zone-item").forEach(z => z.classList.remove("active"));
        el.classList.add("active");
        fullMap.setView(beach.coords, 12);
      });

      wrapper.appendChild(el);
    });
}

/* Wave & Wind Chart (Chart.js implementation) */
function renderChart() {
  const ctx = document.getElementById('wave-forecast-chart').getContext('2d');
  
  // Forecast labels matching upcoming hours
  const hours = [];
  const baseHour = new Date().getHours();
  for (let i = 0; i < 8; i++) {
    const h = (baseHour + i * 3) % 24;
    hours.push(`${h.toString().padStart(2, '0')}:00`);
  }

  // Wave trends based on selected beach conditions
  const waveData = [];
  const windData = [];
  let baseWave = selectedBeach.waveHeight;
  let baseWind = selectedBeach.windSpeed;

  for (let i = 0; i < 8; i++) {
    // Introduce random swell oscillation waves
    waveData.push(parseFloat((baseWave + Math.sin(i * 0.8) * 0.3).toFixed(1)));
    windData.push(Math.round(baseWind + Math.cos(i * 0.9) * 3));
  }

  // Clear old canvas instance
  if (currentForecastChart) {
    currentForecastChart.destroy();
  }

  currentForecastChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: hours,
      datasets: [
        {
          label: 'Wave Height (m)',
          data: waveData,
          borderColor: '#00f2fe',
          backgroundColor: 'rgba(0, 242, 254, 0.05)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Wind Speed (kts)',
          data: windData,
          borderColor: '#8338ec',
          backgroundColor: 'rgba(131, 56, 236, 0.05)',
          borderWidth: 2,
          borderDash: [5, 5],
          fill: false,
          tension: 0.3,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.03)' },
          ticks: { color: '#90a4ae', font: { family: 'Inter' } }
        },
        y: {
          type: 'linear',
          position: 'left',
          grid: { color: 'rgba(255, 255, 255, 0.04)' },
          ticks: { color: '#00f2fe', font: { family: 'Inter' } },
          min: 0
        },
        y1: {
          type: 'linear',
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { color: '#8338ec', font: { family: 'Inter' } },
          min: 0
        }
      }
    }
  });
}

/* AI Predictor Simulator Logic */
function initAISimulatorEvents() {
  // Sync sliders to labels
  simSwell.addEventListener("input", (e) => {
    simSwellVal.textContent = `${e.target.value}m`;
  });
  simPeriod.addEventListener("input", (e) => {
    simPeriodVal.textContent = `${e.target.value}s`;
  });
  simWind.addEventListener("input", (e) => {
    simWindVal.textContent = `${e.target.value}kts`;
  });

  // Simulator Form calculations onSubmit
  aiSimForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const swell = parseFloat(simSwell.value);
    const period = parseInt(simPeriod.value);
    const wind = parseInt(simWind.value);
    const tideState = simTide.value;
    const ripPresence = simRip.value;

    // 1. Calculate Risk Indices
    let ripBase = 10;
    if (ripPresence === "moderate") ripBase = 45;
    else if (ripPresence === "active") ripBase = 80;
    if (tideState === "outgoing") ripBase += 15;
    else if (tideState === "incoming") ripBase += 8;
    ripBase = Math.min(ripBase, 100);

    let waveForce = swell * 10;
    if (period > 14) waveForce += (period - 14) * 4;
    waveForce = Math.min(Math.round(waveForce), 100);

    let navDiff = wind * 1.5;
    if (swell > 4) navDiff += 20;
    navDiff = Math.min(Math.round(navDiff), 100);

    const totalRisk = Math.round(ripBase * 0.45 + waveForce * 0.35 + navDiff * 0.2);

    // 2. Render calculations elements
    reportRiskPct.textContent = `${totalRisk}%`;
    pctRipDanger.textContent = `${ripBase}%`;
    fillRipDanger.style.width = `${ripBase}%`;
    pctWaveDanger.textContent = `${waveForce}%`;
    fillWaveDanger.style.width = `${waveForce}%`;
    pctNavDanger.textContent = `${navDiff}%`;
    fillNavDanger.style.width = `${navDiff}%`;

    // 3. Set visual states according to calculation thresholds
    reportGaugeRing.className = "gauge-display-ring";
    let riskStr = "Low Risk";
    let adviceClass = "cyan";
    let summaryText = "";
    let advTitle = "";
    let advBody = "";

    if (totalRisk >= 75) {
      reportGaugeRing.classList.add("high");
      riskStr = i18n[currentLang].level_high;
      adviceClass = "red";
      summaryText = currentLang === "ta" ? "தீவிர புயல் காரணிகள் கண்டறியப்பட்டுள்ளன. கடுமையான அலை சீற்றம் மற்றும் எதிர்நீரோட்டம் காரணமாக கடலில் இறங்க முற்றிலும் தடை விதிக்கப்படுகிறது." :
                    currentLang === "hi" ? "गंभीर चक्रवात चर पाए गए। भारी लहर प्रभाव और तीव्र रिप धाराएं। तट पर जाना प्रतिबंधित है।" :
                    currentLang === "te" ? "తీవ్రమైన తుఫాను హెచ్చరికలు. అలల తీవ్రత మరియు బలమైన ప్రవాహాలు ఉన్నందున సముద్రంలోనికి వెళ్లడం పూర్తిగా నిషేధించబడింది." :
                    currentLang === "ml" ? "അതിശക്തമായ ചുഴലിക്കാറ്റ് ഭീഷണി. കടൽക്ഷോഭത്തിനും ശക്തമായ ഒഴുക്കിനും സാധ്യതയുള്ളതിനാൽ കടലിൽ ഇറങ്ങുന്നത് പൂർണ്ണമായും നിരോധിച്ചിരിക്കുന്നു." :
                    "Severe cyclone parameters detected. Extreme wave impact and violent rip channels. Shore access strictly closed.";
      
      advTitle = currentLang === "ta" ? "சிகப்பு எச்சரிக்கை: வெளியேறவும்" : 
                 currentLang === "hi" ? "लाल चेतावनी: तुरंत बाहर निकलें" : 
                 currentLang === "te" ? "రెడ్ అలర్ట్: వెంటనే సురక్షిత ప్రాంతాలకు వెళ్ళండి" :
                 currentLang === "ml" ? "റെഡ് അലേർട്ട്: സുരക്ഷിത സ്ഥാനങ്ങളിലേക്ക് മാറുക" : 
                 "Red Warning: Evacuate Immediately";
      
      advBody = currentLang === "ta" ? "மீன்பிடித்தல் மற்றும் பொழுதுபோக்கு செயல்பாடுகளுக்கு முற்றிலும் தடை. பாதுகாப்பான இடங்களுக்கு செல்லவும்." : 
                currentLang === "hi" ? "सभी प्रकार की समुद्री गतिविधियों पर पूर्ण प्रतिबंध। सुरक्षित स्थानों पर शरण लें।" : 
                currentLang === "te" ? "చేపల వేట మరియు ఇతర పర్యాటక పనులను నిలిపివేయండి." :
                currentLang === "ml" ? "എല്ലാവിധ കടൽ വിനോദങ്ങളും മീൻപിടുത്തവും നിരോധിച്ചു." : 
                "Complete suspension of all marine operations. Relocate to disaster shelters.";
    } else if (totalRisk >= 35) {
      reportGaugeRing.classList.add("medium");
      riskStr = i18n[currentLang].level_medium;
      adviceClass = "orange";
      summaryText = currentLang === "ta" ? "மிதமான கடல் சீற்றம். நீச்சல் தெரியாதவர்கள் கடலில் இறங்குவதை தவிர்க்கவும். அலைகளின் தீவிரத்தை கண்காணிக்கவும்." :
                    currentLang === "hi" ? "मध्यम समुद्री अशांति। तैरने वालों को सावधानी बरतनी चाहिए। तट पर नजर रखें।" :
                    currentLang === "te" ? "మధ్యస్థ సముద్ర కల్లోలం. ఈత రాని వారు సముద్రంలోనికి వెళ్లవద్దు. అలల ఉధృతిని గమనించండి." :
                    currentLang === "ml" ? "ഇടത്തരം കടൽക്ഷോഭം. നീന്തൽ അറിയാത്തവർ കടലിൽ ഇറങ്ങരുത്. ജാഗ്രത പാലിക്കുക." :
                    "Elevated marine activity. Caution is advised. Watch for breaking waves and active channels.";
      
      advTitle = currentLang === "ta" ? "ஆரஞ்சு எச்சரிக்கை: ஜாக்கிரதை" : 
                 currentLang === "hi" ? "नारंगी चेतावनी: सावधानी बरतें" : 
                 currentLang === "te" ? "ఆరెంజ్ అలర్ట్: జాగ్రత్త వహించండి" :
                 currentLang === "ml" ? "ഓറഞ്ച് അലേർട്ട്: ജാഗ്രത പാലിക്കുക" : 
                 "Orange Warning: Exercise Caution";
      
      advBody = currentLang === "ta" ? "பாதுகாப்பு காவலர்கள் முன்னிலையில் மட்டுமே கடலில் இறங்கவும். ஆழமான பகுதிக்கு செல்ல வேண்டாம்." : 
                currentLang === "hi" ? "केवल लाइफगार्ड की उपस्थिति में ही पानी में उतरें। गहरे पानी से बचें।" : 
                currentLang === "te" ? "రక్షక సిబ్బంది సమక్షంలో మాత్రమే సముద్రంలోనికి వెళ్లండి." :
                currentLang === "ml" ? "ലൈഫ് ഗാർഡുകളുടെ നിർദ്ദേശങ്ങൾ മാത്രം പാലിച്ച് വെള്ളത്തിൽ ഇറങ്ങുക." : 
                "Only enter water within flagged lifeguard zones. Avoid isolated shores.";
    } else {
      reportGaugeRing.classList.add("low");
      riskStr = i18n[currentLang].level_low;
      adviceClass = "cyan";
      summaryText = currentLang === "ta" ? "சாதகமான சூழல். அலைகளின் வேகம் மற்றும் நீரோட்டங்கள் சாதாரணமாக உள்ளன." :
                    currentLang === "hi" ? "समुद्र शांत है। सामान्य पर्यटन और मछली पकड़ने की गतिविधियाँ जारी रखी जा सकती हैं।" :
                    currentLang === "te" ? "అనుకూల పరిస్థితులు. అలలు మరియు గాలి వేగం అదుపులోనే ఉన్నాయి." :
                    currentLang === "ml" ? "കടൽ ശാന്തമാണ്. വിനോദ സഞ്ചാരത്തിനും മീൻപിടുത്തത്തിനും അനുയോജ്യം." :
                    "Favorable conditions. Swell energies and currents indicate safe recreational marine operations.";
      
      advTitle = currentLang === "ta" ? "பாதுகாப்பான கடல் சூழல்" : 
                 currentLang === "hi" ? "सुरक्षित तटीय परिस्थितियां" : 
                 currentLang === "te" ? "సురక్షిత తీరప్రాంతం" :
                 currentLang === "ml" ? "സുരക്ഷിത കടൽ തീരം" : 
                 "Safe Coastline Operations";
      
      advBody = currentLang === "ta" ? "வழக்கமான பாதுகாப்பு விதிகளை பின்பற்றவும். ஆழமான பகுதிக்கு செல்வதை தவிர்க்கவும்." : 
                currentLang === "hi" ? "सामान्य सुरक्षा नियमों का पालन करें। गहराई में जाने से बचें।" : 
                currentLang === "te" ? "సాధారణ భద్రతా నియమాలను పాటించండి." :
                currentLang === "ml" ? "സാധാരണ സുരക്ഷാ മുൻകരുതലുകൾ എടുക്കുക." : 
                "Obey standard flags. Always swim within patrol boundaries.";
    }

    reportRiskTag.textContent = riskStr;
    reportSummaryP.textContent = summaryText;

    // Update safety advice card colors
    safetyAdvisoryContainer.className = `safety-advisory-card ${adviceClass}`;
    
    // Set icons
    if (adviceClass === "red") {
      advisoryIcon.setAttribute("data-lucide", "skull");
    } else if (adviceClass === "orange") {
      advisoryIcon.setAttribute("data-lucide", "alert-triangle");
    } else {
      advisoryIcon.setAttribute("data-lucide", "shield-check");
    }
    
    advisoryTitle.textContent = advTitle;
    advisoryBody.textContent = advBody;

    lucide.createIcons();
    
    showToast("AI Risk Prediction updated successfully.", "low");
  });
}

/* Hazard Alerts Stream */
function renderHazards(filterLevel = "all") {
  hazardStreamList.innerHTML = "";
  
  const filtered = hazards.filter(h => filterLevel === "all" || h.level === filterLevel);
  activeHazardsCount.textContent = `${filtered.length} Hazard Alerts`;

  if (filtered.length === 0) {
    hazardStreamList.innerHTML = `<div class="card" style="text-align:center; color:var(--text-secondary); padding:30px 0;">No active alerts found for this severity.</div>`;
    return;
  }

  filtered.forEach(h => {
    const el = document.createElement("div");
    el.className = `card alert-item-card ${h.level}`;
    
    let alertIcon = "info";
    if (h.level === "high") alertIcon = "shield-alert";
    else if (h.level === "medium") alertIcon = "alert-triangle";

    el.innerHTML = `
      <div class="alert-icon-box ${h.level}">
        <i data-lucide="${alertIcon}"></i>
      </div>
      <div class="alert-details">
        <div class="alert-headline-row">
          <h4>${h.title[currentLang]}</h4>
          <span class="alert-timestamp">${h.timestamp}</span>
        </div>
        <p class="alert-description">${h.description[currentLang]}</p>
        <div class="alert-item-footer">
          <div class="alert-location">
            <i data-lucide="map-pin"></i>
            <span>${h.location}</span>
          </div>
          <div class="alert-impact">
            <i data-lucide="alert-circle"></i>
            <span>${h.impact[currentLang]}</span>
          </div>
        </div>
      </div>
    `;

    hazardStreamList.appendChild(el);
  });

  lucide.createIcons();
}

// Hazard Stream Severity Tabs
alertsFilterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    alertsFilterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const level = btn.getAttribute("data-level");
    renderHazards(level);
  });
});

// SMS alerts subscriptions
subscribeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = e.target.querySelector("input").value;
  showToast(`Successfully subscribed ${phone} to real-time SOS push notifications!`, "low");
  e.target.reset();
});

/* SOS Emergency 3-sec Hold Event handlers */
function initSOSEvents() {
  sosTriggerBtn.addEventListener("contextmenu", (e) => e.preventDefault());

  sosTriggerBtn.addEventListener("mousedown", startSOSCountdown);
  sosTriggerBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startSOSCountdown();
  });

  window.addEventListener("mouseup", cancelSOSCountdown);
  window.addEventListener("touchend", cancelSOSCountdown);
}

function startSOSCountdown() {
  if (sosActive) return; // already triggered and active

  sosCountdownContainer.style.display = "block";
  let elapsed = 0;
  const total = 3000; // 3 seconds hold time
  const step = 50;

  sosCountdownFill.style.width = "0%";

  sosCountdownInterval = setInterval(() => {
    elapsed += step;
    const pct = (elapsed / total) * 100;
    sosCountdownFill.style.width = `${pct}%`;

    if (elapsed >= total) {
      clearInterval(sosCountdownInterval);
      triggerSOSActive();
    }
  }, step);
}

function cancelSOSCountdown() {
  if (sosActive) return;
  clearInterval(sosCountdownInterval);
  sosCountdownContainer.style.display = "none";
  sosCountdownFill.style.width = "0%";
}

function triggerSOSActive() {
  sosActive = true;
  sosCountdownContainer.style.display = "none";

  // Visual feedback: Make SOS button turn bright neon pulsing
  sosTriggerBtn.classList.add("active");
  const holdTextEl = sosTriggerBtn.querySelector(".sos-hold-text");
  holdTextEl.textContent = i18n[currentLang].sos_active_pulse;
  sosTriggerBtn.querySelector(".sos-text").textContent = "ALERT";

  // Activate Dispatch Tracker Stepper
  rescueTrackerCard.classList.remove("disabled");
  rescueOverallStatus.textContent = i18n[currentLang].rescue_broadcasting;

  // Sound simulated distress alert tone
  playEmergencySound();

  // Show GPS Coordinates updating simulation
  gpsLat.textContent = (selectedBeach.coords[0] + (Math.random() - 0.5) * 0.005).toFixed(4);
  gpsLng.textContent = (selectedBeach.coords[1] + (Math.random() - 0.5) * 0.005).toFixed(4);

  // Run Stepper dispatch timeline Simulation
  runRescueStepsTimeline();

  // Create Toast
  showToast("SOS Beacon Broadcast Initiated! Rescuers notified.", "high");
}

function runRescueStepsTimeline() {
  const steps = [
    { id: "step-1", delay: 1000 },
    { id: "step-2", delay: 4000 },
    { id: "step-3", delay: 9000 },
    { id: "step-4", delay: 15000 }
  ];

  steps.forEach(s => {
    const el = document.getElementById(s.id);
    el.classList.remove("active", "completed");
  });

  steps.forEach((s, index) => {
    setTimeout(() => {
      const currentEl = document.getElementById(s.id);
      currentEl.classList.add("active");
      
      if (s.id === "step-1") rescueOverallStatus.textContent = "Broadcasting Beacon";
      else if (s.id === "step-2") rescueOverallStatus.textContent = "ICG Authorized";
      else if (s.id === "step-3") rescueOverallStatus.textContent = "Rescue Boat Launched";
      else if (s.id === "step-4") rescueOverallStatus.textContent = "Rescuing survivors";

      if (index > 0) {
        const prevEl = document.getElementById(steps[index - 1].id);
        prevEl.classList.remove("active");
        prevEl.classList.add("completed");
      }

      if (s.id === "step-4") {
        setTimeout(() => {
          currentEl.classList.remove("active");
          currentEl.classList.add("completed");
          rescueOverallStatus.textContent = "Mission Completed";
          showToast("Rescue operation successfully terminated.", "low");
          
          setTimeout(resetSOSButton, 5000);
        }, 3000);
      }
    }, s.delay);
  });
}

function resetSOSButton() {
  sosActive = false;
  sosTriggerBtn.classList.remove("active");
  sosTriggerBtn.querySelector(".sos-hold-text").textContent = i18n[currentLang].sos_hold;
  sosTriggerBtn.querySelector(".sos-text").textContent = "SOS";
  
  rescueTrackerCard.classList.add("disabled");
  rescueOverallStatus.textContent = i18n[currentLang].rescue_inactive;

  ["step-1", "step-2", "step-3", "step-4"].forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove("active", "completed");
  });
}

// Play a short synth siren wave using Web Audio API
function playEmergencySound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc1 = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(660, audioCtx.currentTime);
    
    osc1.frequency.linearRampToValueAtTime(880, audioCtx.currentTime + 0.5);
    osc1.frequency.linearRampToValueAtTime(660, audioCtx.currentTime + 1.0);
    
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.5);
    
    osc1.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc1.start();
    osc1.stop(audioCtx.currentTime + 1.5);
  } catch (err) {
    console.log("Audio play blocked.");
  }
}

/* Toast Notifications System */
function showToast(message, severity = "low") {
  const toast = document.createElement("div");
  toast.className = `toast ${severity}`;

  let icon = "info";
  if (severity === "high") icon = "shield-alert";
  else if (severity === "medium") icon = "alert-triangle";

  toast.innerHTML = `
    <div class="toast-content">
      <i data-lucide="${icon}" class="toast-icon"></i>
      <span class="toast-text">${message}</span>
    </div>
    <button class="toast-close">
      <i data-lucide="x"></i>
    </button>
  `;

  toast.querySelector(".toast-close").addEventListener("click", () => {
    toast.classList.add("removing");
    toast.addEventListener("animationend", () => {
      toast.remove();
    });
  });

  toastContainer.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    if (toast.parentNode) {
      toast.classList.add("removing");
      toast.addEventListener("animationend", () => {
        toast.remove();
      });
    }
  }, 6000);
}

/* Simulated Notification Alerts loop */
function startAlertToasts() {
  const mockAlerts = [
    {
      severity: "medium",
      text: {
        en: "Notice: Shore swell wave heights are increasing at Kochi Beach.",
        ta: "அறிவிப்பு: கொச்சி கடற்கரையில் அலையின் உயரம் அதிகரித்து வருகிறது.",
        hi: "सूचना: कोच्चि समुद्र तट पर लहरों की ऊंचाई बढ़ रही है।",
        te: "సమాచారం: కొచ్చి బీచ్‌లో అలల ఎత్తు పెరుగుతోంది.",
        ml: "അറിയിപ്പ്: കൊച്ചി ബീച്ചിൽ തിരമാലകളുടെ ഉയരം കൂടുന്നു."
      }
    },
    {
      severity: "high",
      text: {
        en: "Alert: Cyclonic storm warning issued for Andhra Pradesh and Odisha coasts by IMD.",
        ta: "புயல் எச்சரிக்கை: ஆந்திரா மற்றும் ஒடிசா கடற்கரைகளுக்கு இந்திய வானிலை எச்சரிக்கை விடுத்துள்ளது.",
        hi: "अलर्ट: आईएमडी द्वारा आंध्र प्रदेश और ओडिशा तटों के लिए चक्रवाती तूफान की चेतावनी जारी।",
        te: "హెచ్చరిక: ఆంధ్రప్రదేశ్ మరియు ఒడిశా తీరాలకు తుఫాను ప్రమాద హెచ్చరిక జారీ చేయబడింది.",
        ml: "ജാഗ്രതാ നിർദ്ദേശം: ആന്ധ്രാപ്രദേശ്, ഒഡീഷ തീരങ്ങളിൽ ചുഴലിക്കാറ്റ് മുന്നറിയിപ്പ്."
      }
    },
    {
      severity: "low",
      text: {
        en: "Advisory: High tide cycle approaching peak heights at Sundarbans outer delta.",
        ta: "அறிவுறுத்தல்: சுந்தரவனப் பகுதியில் அலை ஏற்றம் உச்ச அளவை எட்டுகிறது.",
        hi: "सलाह: सुंदरवन डेल्टा में लहरें चरम पर पहुंच रही हैं।",
        te: "సలహా: సుందర్బన్స్ డెల్టా వద్ద అలల ఉధృతి పెరుగుతోంది.",
        ml: "നിർദ്ദേശം: സുന്ദർബൻ ഡെൽറ്റയിൽ വേലിയേറ്റം കൂടാൻ സാധ്യത."
      }
    }
  ];

  let index = 0;
  setTimeout(function triggerNext() {
    const alert = mockAlerts[index];
    showToast(alert.text[currentLang], alert.severity);
    
    if (alert.severity === "high" || alert.severity === "medium") {
      let count = parseInt(headerAlertCount.textContent) || 0;
      headerAlertCount.textContent = count + 1;
    }

    index = (index + 1) % mockAlerts.length;
    setTimeout(triggerNext, 25000);
  }, 12000);
}

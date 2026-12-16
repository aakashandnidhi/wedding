const venues = {
  "nagpur": {
    "name": "परंपरा लॉन, नागपूर",
    "query": "Parampara Lawn & Banquet, 63 Bhandara Road, Lakadganj, Nagpur 440008"
  },
  "pooja": {
    "name": "ॲक्मी बुलेवार्ड, जोगेश्वरी, मुंबई",
    "query": "ACME Boulevard, MHB Colony Road, Sarvodaya Nagar, Jogeshwari East, Mumbai 400060"
  },
  "reception": {
    "name": "लोटस स्काय लॉन, अंधेरी, मुंबई",
    "query": "Lotus Sky Lawns by Tunga International, Gyan Ashram Campus, Mahakali Caves Road, Andheri East, Mumbai 400093"
  }
};

const events = [
  {
    "key": "train",
    "name": "नागपूरकडे प्रस्थान",
    "date": "२४ जानेवारी",
    "time": "दुपारी २:५५",
    "short": "२४ जानेवारी · दुपारी २:५५",
    "sub": "सुखद सहवास, सुंदर सुरुवात.",
    "start": "20270124T145500",
    "end": "20270125T055600",
    "depart": "दुपारी २:५५",
    "arrive": "पहाटे ५:५६",
    "arriveDate": "२५ जानेवारी",
    "color": "#1b4965",
    "venue": "nagpur"
  },
  {
    "key": "engagement",
    "name": "साखरपुडा",
    "date": "२५ जानेवारी",
    "time": "सकाळी ११:००",
    "short": "२५ जानेवारी · सकाळी ११:००",
    "sub": "परंपरेच्या आशीर्वादाने एकमेकांना दिलेले वचन.",
    "start": "20270125T110000",
    "color": "#d4af37",
    "venue": "nagpur"
  },
  {
    "key": "haldi",
    "name": "हळद",
    "date": "२५ जानेवारी",
    "time": "संध्याकाळी ५:००",
    "short": "२५ जानेवारी · संध्याकाळी ५:००",
    "sub": "हळद आणि ॲक्वा स्प्लॅश",
    "start": "20270125T170000",
    "color": "#4fc3f7",
    "venue": "nagpur",
    "marathiSubtitle": "आकाशची आकाशी हळद",
    "theme": "ॲक्वा स्प्लॅश",
    "pastelColours": "गुलाबी, हिरवा आणि पिवळा"
  },
  {
    "key": "sangeet",
    "name": "संगीत सोहळा",
    "date": "२५ जानेवारी",
    "time": "संध्याकाळी ७:००",
    "short": "२५ जानेवारी · संध्याकाळी ७:००",
    "sub": "ही रात्र नृत्याच्या तालावर रंगू दे.",
    "dress": "गडद रंगांचा पाश्चात्त्य पोशाख",
    "start": "20270125T190000",
    "color": "#0b132b",
    "venue": "nagpur"
  },
  {
    "key": "wedding",
    "name": "विवाह सोहळा",
    "date": "२६ जानेवारी",
    "time": "सकाळी १०:३१",
    "short": "२६ जानेवारी · सकाळी १०:३१",
    "sub": "आयुष्यभराच्या सहप्रवासाची सुरुवात.",
    "dress": "पारंपरिक पोशाख",
    "start": "20270126T103100",
    "color": "#6a040f",
    "venue": "nagpur"
  },
  {
    "key": "return",
    "name": "मुंबईकडे परतीचा प्रवास",
    "date": "२६ जानेवारी",
    "time": "रात्री ९:१५",
    "short": "२६ जानेवारी · रात्री ९:१५",
    "sub": "पुन्हा एकत्र आनंद साजरा करेपर्यंत…",
    "start": "20270126T211500",
    "end": "20270127T000500",
    "depart": "रात्री ९:१५",
    "arrive": "मध्यरात्रीनंतर १२:०५",
    "arriveDate": "२७ जानेवारी",
    "color": "#1b4965",
    "venue": "nagpur"
  },
  {
    "key": "pooja",
    "name": "श्री सत्यनारायण पूजा",
    "time": "संध्याकाळी ६:०० पासून",
    "short": "२७ जानेवारी · संध्याकाळी ६:००",
    "color": "#671d31",
    "venue": "pooja",
    "date": "२७ जानेवारी",
    "start": "20270127T180000"
  },
  {
    "key": "reception",
    "name": "स्वागत समारंभ",
    "date": "३० जानेवारी",
    "time": "संध्याकाळी ६:०० पासून",
    "short": "३० जानेवारी · संध्याकाळी ६:००",
    "sub": "प्रेम, हास्य आणि सहवासाची एक संध्याकाळ.",
    "start": "20270130T180000",
    "color": "#956345",
    "venue": "reception"
  }
];

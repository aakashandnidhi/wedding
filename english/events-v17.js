const venues = {
  "nagpur": {
    "name": "Parampara Lawn, Nagpur",
    "query": "Parampara Lawn & Banquet, 63 Bhandara Road, Lakadganj, Nagpur 440008"
  },
  "pooja": {
    "name": "Acme Boulevard, Jogeshwari, Mumbai",
    "query": "ACME Boulevard, MHB Colony Road, Sarvodaya Nagar, Jogeshwari East, Mumbai 400060"
  },
  "reception": {
    "name": "Lotus Sky Lawn, Andheri, Mumbai",
    "query": "Lotus Sky Lawns by Tunga International, Gyan Ashram Campus, Mahakali Caves Road, Andheri East, Mumbai 400093"
  }
};

const events = [
  {
    "key": "train",
    "name": "Travel",
    "date": "24 January",
    "time": "2:55 PM",
    "short": "24 JAN · 2:55 PM",
    "sub": "Good company. Beautiful beginnings.",
    "start": "20270124T145500",
    "end": "20270125T055600",
    "depart": "2:55 PM",
    "arrive": "5:56 AM",
    "arriveDate": "25 January",
    "color": "#1b4965",
    "venue": "nagpur"
  },
  {
    "key": "engagement",
    "name": "Engagement",
    "date": "25 January",
    "time": "11:00 AM",
    "short": "25 JAN · 11:00 AM",
    "sub": "A promise, blessed by tradition.",
    "start": "20270125T110000",
    "color": "#d4af37",
    "venue": "nagpur"
  },
  {
    "key": "haldi",
    "name": "Haldi",
    "date": "25 January",
    "time": "5:00 PM",
    "short": "25 JAN · 5:00 PM",
    "sub": "Haldi & Aqua Splash",
    "start": "20270125T170000",
    "color": "#4fc3f7",
    "venue": "nagpur",
    "marathiSubtitle": "आकाशची आकाशी हळद",
    "theme": "Aqua Splash",
    "pastelColours": "Pink, Green and Yellow"
  },
  {
    "key": "sangeet",
    "name": "Sangeet",
    "date": "25 January",
    "time": "7:00 PM",
    "short": "25 JAN · 7:00 PM",
    "sub": "The night is ours to dance away.",
    "dress": "Western · Darker Colours",
    "start": "20270125T190000",
    "color": "#0b132b",
    "venue": "nagpur"
  },
  {
    "key": "wedding",
    "name": "Wedding",
    "date": "26 January",
    "time": "10:34 AM",
    "short": "26 JAN · 10:34 AM",
    "sub": "The beginning of forever.",
    "dress": "Traditional Wear",
    "start": "20270126T103400",
    "color": "#6a040f",
    "venue": "nagpur"
  },
  {
    "key": "return",
    "name": "Return Travel",
    "date": "26 January",
    "time": "9:15 PM",
    "short": "26 JAN · 9:15 PM",
    "sub": "Until we celebrate together again.",
    "start": "20270126T211500",
    "end": "20270127T000500",
    "depart": "9:15 PM",
    "arrive": "12:05 AM",
    "arriveDate": "27 January",
    "color": "#1b4965",
    "venue": "nagpur"
  },
  {
    "key": "pooja",
    "name": "Satyanarayan Pooja",
    "time": "6:00 PM onwards",
    "short": "27 JAN · 6:00 PM",
    "color": "#671d31",
    "venue": "pooja",
    "date": "27 January",
    "start": "20270127T180000"
  },
  {
    "key": "reception",
    "name": "Reception",
    "date": "30 January",
    "time": "6:00 PM onwards",
    "short": "30 JAN · 6:00 PM",
    "sub": "An evening of love, laughter & togetherness.",
    "start": "20270130T180000",
    "color": "#956345",
    "venue": "reception"
  }
];

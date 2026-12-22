export interface UsStateData {
  code: string;
  name: string;
  counties: Record<string, string[]>;
}

export const US_STATES: UsStateData[] = [
  {
    code: "AL",
    name: "Alabama",
    counties: {
      "Jefferson County": ["Birmingham", "Hoover", "Vestavia Hills", "Homewood"],
      "Madison County": ["Huntsville", "Madison", "Harvest"],
      "Mobile County": ["Mobile", "Daphne", "Saraland"],
      "Montgomery County": ["Montgomery", "Pike Road"],
    },
  },
  {
    code: "AK",
    name: "Alaska",
    counties: {
      "Anchorage Borough": ["Anchorage", "Eagle River", "Girdwood"],
      "Fairbanks North Star Borough": ["Fairbanks", "North Pole"],
      "Juneau Borough": ["Juneau"],
    },
  },
  {
    code: "AZ",
    name: "Arizona",
    counties: {
      "Maricopa County": ["Phoenix", "Scottsdale", "Tempe", "Mesa", "Chandler", "Gilbert"],
      "Pima County": ["Tucson", "Oro Valley", "Marana"],
      "Coconino County": ["Flagstaff", "Sedona"],
    },
  },
  {
    code: "AR",
    name: "Arkansas",
    counties: {
      "Pulaski County": ["Little Rock", "North Little Rock", "Sherwood"],
      "Benton County": ["Bentonville", "Rogers", "Bella Vista"],
      "Washington County": ["Fayetteville", "Springdale"],
    },
  },
  {
    code: "CA",
    name: "California",
    counties: {
      "Los Angeles County": ["Los Angeles", "Santa Monica", "Pasadena", "Beverly Hills", "Long Beach", "Burbank"],
      "San Francisco County": ["San Francisco"],
      "San Diego County": ["San Diego", "La Jolla", "Carlsbad", "Chula Vista"],
      "Santa Clara County": ["San Jose", "Palo Alto", "Mountain View", "Sunnyvale", "Cupertino"],
      "Orange County": ["Irvine", "Newport Beach", "Anaheim", "Huntington Beach"],
      "Alameda County": ["Oakland", "Berkeley", "Fremont", "Pleasanton"],
      "Sacramento County": ["Sacramento", "Elk Grove", "Folsom"],
    },
  },
  {
    code: "CO",
    name: "Colorado",
    counties: {
      "Denver County": ["Denver"],
      "Boulder County": ["Boulder", "Longmont", "Louisville"],
      "Arapahoe County": ["Aurora", "Centennial", "Littleton", "Greenwood Village"],
      "El Paso County": ["Colorado Springs", "Monument"],
      "Jefferson County": ["Golden", "Lakewood", "Arvada"],
    },
  },
  {
    code: "CT",
    name: "Connecticut",
    counties: {
      "Fairfield County": ["Stamford", "Greenwich", "Norwalk", "Bridgeport", "Westport"],
      "Hartford County": ["Hartford", "West Hartford", "Glastonbury"],
      "New Haven County": ["New Haven", "Milford", "Guilford"],
    },
  },
  {
    code: "DE",
    name: "Delaware",
    counties: {
      "New Castle County": ["Wilmington", "Newark", "Hockessin"],
      "Sussex County": ["Rehoboth Beach", "Lewes", "Bethany Beach"],
      "Kent County": ["Dover", "Smyrna"],
    },
  },
  {
    code: "DC",
    name: "District of Columbia",
    counties: {
      "District of Columbia": ["Washington, D.C.", "Georgetown", "Capitol Hill", "Dupont Circle"],
    },
  },
  {
    code: "FL",
    name: "Florida",
    counties: {
      "Miami-Dade County": ["Miami", "Miami Beach", "Coral Gables", "Brickell", "Doral"],
      "Broward County": ["Fort Lauderdale", "Hollywood", "Pembroke Pines", "Weston"],
      "Orange County": ["Orlando", "Winter Park", "Lake Nona"],
      "Hillsborough County": ["Tampa", "Brandon", "Westchase"],
      "Palm Beach County": ["West Palm Beach", "Boca Raton", "Delray Beach"],
      "Duval County": ["Jacksonville", "Jacksonville Beach"],
    },
  },
  {
    code: "GA",
    name: "Georgia",
    counties: {
      "Fulton County": ["Atlanta", "Alpharetta", "Sandy Springs", "Roswell"],
      "DeKalb County": ["Decatur", "Brookhaven", "Dunwoody"],
      "Gwinnett County": ["Duluth", "Suwanee", "Lawrenceville"],
      "Chatham County": ["Savannah", "Tybee Island"],
    },
  },
  {
    code: "HI",
    name: "Hawaii",
    counties: {
      "Honolulu County": ["Honolulu", "Waikiki", "Kailua", "Pearl City"],
      "Maui County": ["Kahului", "Kihei", "Lahaina"],
      "Hawaii County": ["Hilo", "Kailua-Kona"],
    },
  },
  {
    code: "ID",
    name: "Idaho",
    counties: {
      "Ada County": ["Boise", "Meridian", "Eagle"],
      "Canyon County": ["Nampa", "Caldwell"],
      "Kootenai County": ["Coeur d'Alene", "Post Falls"],
    },
  },
  {
    code: "IL",
    name: "Illinois",
    counties: {
      "Cook County": ["Chicago", "Evanston", "Oak Park", "Schaumburg"],
      "DuPage County": ["Naperville", "Downers Grove", "Wheaton", "Hinsdale"],
      "Lake County": ["Lake Forest", "Highland Park", "Libertyville"],
    },
  },
  {
    code: "IN",
    name: "Indiana",
    counties: {
      "Marion County": ["Indianapolis", "Broad Ripple"],
      "Hamilton County": ["Carmel", "Fishers", "Noblesville", "Westfield"],
      "Allen County": ["Fort Wayne"],
    },
  },
  {
    code: "IA",
    name: "Iowa",
    counties: {
      "Polk County": ["Des Moines", "West Des Moines", "Ankeny"],
      "Johnson County": ["Iowa City", "Coralville"],
      "Linn County": ["Cedar Rapids", "Marion"],
    },
  },
  {
    code: "KS",
    name: "Kansas",
    counties: {
      "Johnson County": ["Overland Park", "Olathe", "Leawood", "Lenexa"],
      "Sedgwick County": ["Wichita", "Derby"],
      "Douglas County": ["Lawrence"],
    },
  },
  {
    code: "KY",
    name: "Kentucky",
    counties: {
      "Jefferson County": ["Louisville", "St. Matthews"],
      "Fayette County": ["Lexington"],
      "Kenton County": ["Covington", "Erlanger"],
    },
  },
  {
    code: "LA",
    name: "Louisiana",
    counties: {
      "Orleans Parish": ["New Orleans"],
      "East Baton Rouge Parish": ["Baton Rouge"],
      "Jefferson Parish": ["Metairie", "Kenner"],
    },
  },
  {
    code: "ME",
    name: "Maine",
    counties: {
      "Cumberland County": ["Portland", "South Portland", "Brunswick"],
      "York County": ["Kennebunk", "Saco", "Biddeford"],
      "Penobscot County": ["Bangor"],
    },
  },
  {
    code: "MD",
    name: "Maryland",
    counties: {
      "Montgomery County": ["Bethesda", "Rockville", "Silver Spring", "Gaithersburg"],
      "Baltimore County": ["Baltimore", "Towson", "Owings Mills"],
      "Anne Arundel County": ["Annapolis", "Severna Park"],
    },
  },
  {
    code: "MA",
    name: "Massachusetts",
    counties: {
      "Suffolk County": ["Boston", "Chelsea", "Revere"],
      "Middlesex County": ["Cambridge", "Somerville", "Newton", "Lexington", "Waltham"],
      "Norfolk County": ["Brookline", "Quincy", "Wellesley"],
    },
  },
  {
    code: "MI",
    name: "Michigan",
    counties: {
      "Wayne County": ["Detroit", "Dearborn", "Northville"],
      "Oakland County": ["Troy", "Royal Oak", "Birmingham", "Novi"],
      "Washtenaw County": ["Ann Arbor", "Ypsilanti"],
      "Kent County": ["Grand Rapids", "East Grand Rapids"],
    },
  },
  {
    code: "MN",
    name: "Minnesota",
    counties: {
      "Hennepin County": ["Minneapolis", "Edina", "Minnetonka", "Bloomington"],
      "Ramsey County": ["St. Paul", "Roseville"],
      "Dakota County": ["Eagan", "Lakeville", "Burnsville"],
    },
  },
  {
    code: "MS",
    name: "Mississippi",
    counties: {
      "Hinds County": ["Jackson", "Clinton"],
      "DeSoto County": ["Southaven", "Olive Branch"],
      "Harrison County": ["Gulfport", "Biloxi"],
    },
  },
  {
    code: "MO",
    name: "Missouri",
    counties: {
      "St. Louis County": ["St. Louis", "Clayton", "Chesterfield", "Kirkwood"],
      "Jackson County": ["Kansas City", "Lee's Summit"],
      "Boone County": ["Columbia"],
    },
  },
  {
    code: "MT",
    name: "Montana",
    counties: {
      "Gallatin County": ["Bozeman", "Belgrade", "Big Sky"],
      "Yellowstone County": ["Billings"],
      "Missoula County": ["Missoula"],
    },
  },
  {
    code: "NE",
    name: "Nebraska",
    counties: {
      "Douglas County": ["Omaha", "Elkhorn"],
      "Lancaster County": ["Lincoln"],
      "Sarpy County": ["Papillion", "Bellevue"],
    },
  },
  {
    code: "NV",
    name: "Nevada",
    counties: {
      "Clark County": ["Las Vegas", "Henderson", "Summerlin", "North Las Vegas"],
      "Washoe County": ["Reno", "Sparks"],
    },
  },
  {
    code: "NH",
    name: "New Hampshire",
    counties: {
      "Hillsborough County": ["Manchester", "Nashua", "Bedford"],
      "Rockingham County": ["Portsmouth", "Exeter", "Salem"],
    },
  },
  {
    code: "NJ",
    name: "New Jersey",
    counties: {
      "Hudson County": ["Jersey City", "Hoboken", "Weehawken"],
      "Bergen County": ["Paramus", "Ridgewood", "Fort Lee", "Englewood"],
      "Essex County": ["Newark", "Montclair", "Short Hills"],
      "Mercer County": ["Princeton", "Trenton"],
    },
  },
  {
    code: "NM",
    name: "New Mexico",
    counties: {
      "Bernalillo County": ["Albuquerque", "Rio Rancho"],
      "Santa Fe County": ["Santa Fe"],
    },
  },
  {
    code: "NY",
    name: "New York",
    counties: {
      "New York County (Manhattan)": ["Manhattan", "Upper East Side", "SoHo", "Tribeca", "Midtown"],
      "Kings County (Brooklyn)": ["Brooklyn", "Williamsburg", "DUMBO", "Park Slope"],
      "Queens County": ["Astoria", "Long Island City", "Flushing"],
      "Westchester County": ["White Plains", "Scarsdale", "Yonkers", "Rye"],
      "Erie County": ["Buffalo", "Amherst"],
    },
  },
  {
    code: "NC",
    name: "North Carolina",
    counties: {
      "Mecklenburg County": ["Charlotte", "Huntersville", "Matthews", "Cornelius"],
      "Wake County": ["Raleigh", "Cary", "Apex", "Wake Forest"],
      "Durham County": ["Durham"],
      "Buncombe County": ["Asheville"],
    },
  },
  {
    code: "ND",
    name: "North Dakota",
    counties: {
      "Cass County": ["Fargo", "West Fargo"],
      "Burleigh County": ["Bismarck"],
    },
  },
  {
    code: "OH",
    name: "Ohio",
    counties: {
      "Franklin County": ["Columbus", "Dublin", "Upper Arlington", "New Albany"],
      "Cuyahoga County": ["Cleveland", "Shaker Heights", "Westlake"],
      "Hamilton County": ["Cincinnati", "Hyde Park", "Mason"],
    },
  },
  {
    code: "OK",
    name: "Oklahoma",
    counties: {
      "Oklahoma County": ["Oklahoma City", "Edmond"],
      "Tulsa County": ["Tulsa", "Broken Arrow"],
    },
  },
  {
    code: "OR",
    name: "Oregon",
    counties: {
      "Multnomah County": ["Portland", "Gresham"],
      "Washington County": ["Beaverton", "Hillsboro", "Lake Oswego"],
      "Deschutes County": ["Bend"],
    },
  },
  {
    code: "PA",
    name: "Pennsylvania",
    counties: {
      "Philadelphia County": ["Philadelphia", "Center City", "Fishtown"],
      "Allegheny County": ["Pittsburgh", "Mount Lebanon", "Sewickley"],
      "Montgomery County": ["King of Prussia", "Conshohocken", "Ardmore"],
    },
  },
  {
    code: "RI",
    name: "Rhode Island",
    counties: {
      "Providence County": ["Providence", "Cranston", "East Providence"],
      "Newport County": ["Newport", "Middletown"],
    },
  },
  {
    code: "SC",
    name: "South Carolina",
    counties: {
      "Charleston County": ["Charleston", "Mount Pleasant", "Summerville"],
      "Greenville County": ["Greenville", "Greer"],
      "Richland County": ["Columbia"],
    },
  },
  {
    code: "SD",
    name: "South Dakota",
    counties: {
      "Minnehaha County": ["Sioux Falls"],
      "Pennington County": ["Rapid City"],
    },
  },
  {
    code: "TN",
    name: "Tennessee",
    counties: {
      "Davidson County": ["Nashville", "Belle Meade"],
      "Williamson County": ["Franklin", "Brentwood"],
      "Shelby County": ["Memphis", "Germantown"],
      "Knox County": ["Knoxville"],
    },
  },
  {
    code: "TX",
    name: "Texas",
    counties: {
      "Travis County": ["Austin", "Lakeway", "West Lake Hills"],
      "Dallas County": ["Dallas", "Irving", "Richardson", "Highland Park"],
      "Collin County": ["Plano", "Frisco", "McKinney", "Allen"],
      "Harris County": ["Houston", "The Woodlands", "Katy", "Sugar Land"],
      "Bexar County": ["San Antonio", "Alamo Heights"],
    },
  },
  {
    code: "UT",
    name: "Utah",
    counties: {
      "Salt Lake County": ["Salt Lake City", "Sandy", "Draper", "South Jordan"],
      "Utah County": ["Provo", "Lehi", "Orem"],
      "Summit County": ["Park City"],
    },
  },
  {
    code: "VT",
    name: "Vermont",
    counties: {
      "Chittenden County": ["Burlington", "South Burlington", "Shelburne"],
      "Washington County": ["Montpelier"],
    },
  },
  {
    code: "VA",
    name: "Virginia",
    counties: {
      "Fairfax County": ["Tysons", "Reston", "McLean", "Fairfax", "Vienna"],
      "Arlington County": ["Arlington", "Rosslyn", "Clarendon"],
      "Loudoun County": ["Ashburn", "Leesburg", "Sterling"],
      "Richmond City": ["Richmond"],
    },
  },
  {
    code: "WA",
    name: "Washington",
    counties: {
      "King County": ["Seattle", "Bellevue", "Redmond", "Kirkland", "Issaquah"],
      "Pierce County": ["Tacoma", "Puyallup"],
      "Clark County": ["Vancouver"],
    },
  },
  {
    code: "WV",
    name: "West Virginia",
    counties: {
      "Kanawha County": ["Charleston"],
      "Monongalia County": ["Morgantown"],
    },
  },
  {
    code: "WI",
    name: "Wisconsin",
    counties: {
      "Dane County": ["Madison", "Middleton", "Verona"],
      "Milwaukee County": ["Milwaukee", "Wauwatosa", "Whitefish Bay"],
    },
  },
  {
    code: "WY",
    name: "Wyoming",
    counties: {
      "Teton County": ["Jackson", "Wilson"],
      "Laramie County": ["Cheyenne"],
    },
  },
];

export function matchUsLocationFromText(input: string): string | null {
  const lower = input.toLowerCase();

  for (const state of US_STATES) {
    for (const [county, cities] of Object.entries(state.counties)) {
      for (const city of cities) {
        if (lower.includes(city.toLowerCase())) {
          return `${city}, ${county}, ${state.code}`;
        }
      }
      if (lower.includes(county.toLowerCase())) {
        return `${county}, ${state.code}`;
      }
    }
    if (
      lower.includes(state.name.toLowerCase()) ||
      new RegExp(`\\b${state.code.toLowerCase()}\\b`).test(lower)
    ) {
      return state.name;
    }
  }

  return null;
}

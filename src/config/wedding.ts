/**
 * CENTRAL WEDDING CONFIGURATION
 * Every editable detail of the invitation lives here.
 * Sample wedding details for Ishita & Aarav (a fictional couple,
 * a royal lakeside wedding in Udaipur, Rajasthan).
 * Replace the values below with the real wedding details.
 */

export type WeddingEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  icon: "crescent" | "rings" | "lantern" | "dinner";
};

export const wedding = {
  bride: {
    firstName: "Ishita",
    fullName: "Ishita Sharma",
    parents: "Daughter of Mr. Vikram Sharma & Mrs. Anita Sharma",
  },

  groom: {
    firstName: "Aarav",
    fullName: "Aarav Mehta",
    parents: "Son of Mr. Rajesh Mehta & Mrs. Neha Mehta",
  },

  initials: "I & A",

  /** Human readable date + time */
  date: "Saturday, 20 February 2027",

  dayName: "Saturday",
  dayNumber: "20",
  monthName: "February",
  year: "2027",

  time: "11:00 AM onwards",

  /** Used by countdown + calendar */
  dateISO: "2027-02-20T11:00:00",
  endISO: "2027-02-20T23:30:00",

  welcomeLine: "With the blessings of our families",

  welcomeTitle: "Wedding Celebration",

  welcomeJoin: "between",

  venue: {
    name: "Rang Mahal Palace",
    address: "Lake Pichola Road, Udaipur, Rajasthan 313001",
    mapsQuery: "Lake Pichola, Udaipur, Rajasthan",
  },

  events: [
    {
      id: "welcome",
      title: "Mehendi & Haldi",
      date: "Friday, 19 February 2027",
      time: "4:00 PM",
      venue: "Rang Mahal Palace, Garden Courtyard",
      icon: "lantern",
    },

    {
      id: "ceremony",
      title: "Sangeet Night",
      date: "Friday, 19 February 2027",
      time: "7:30 PM",
      venue: "Rang Mahal Palace, Lakeview Terrace",
      icon: "crescent",
    },

    {
      id: "reception",
      title: "Wedding Ceremony",
      date: "Saturday, 20 February 2027",
      time: "11:00 AM",
      venue: "Rang Mahal Palace, Royal Mandap",
      icon: "rings",
    },

    {
      id: "brunch",
      title: "Evening Reception",
      date: "Saturday, 20 February 2027",
      time: "7:30 PM",
      venue: "Rang Mahal Palace, Grand Ballroom",
      icon: "dinner",
    },
  ] satisfies WeddingEvent[],

  dressCode: {
    description:
      "Join us in elegant Indian festive attire. Sarees, lehengas, anarkalis, sherwanis and kurtas in ivory, emerald, rose gold and soft lavender are warmly encouraged. Please keep bright reds and whites for the bride and groom.",

    colors: [
      {
        name: "Ivory",
        hex: "#F6EFE3",
      },
      {
        name: "Emerald",
        hex: "#1F6B57",
      },
      {
        name: "Rose Gold",
        hex: "#C98F78",
      },
      {
        name: "Wisteria Lavender",
        hex: "#B9A3D9",
      },
      {
        name: "Blush Pink",
        hex: "#F2C9CF",
      },
      {
        name: "Sapphire Blue",
        hex: "#3B6FD4",
      },
      {
        name: "Champagne",
        hex: "#EBD9B8",
      },
    ],
  },

  invitationMessage:
    "With the grace of the Almighty and the blessings of our elders, we joyfully invite you to celebrate the wedding of Ishita and Aarav beside the shimmering lakes of Udaipur. Join us as two families come together in love, laughter, and tradition. Your presence and good wishes will make our celebration truly complete.",

  quote: "“Two hearts, one beautiful beginning.”",

  guestInformation: [
    {
      title: "Arrival",
      body: "Please arrive 20–30 minutes before the ceremony so you can settle in and be present for the rituals from the beginning.",
    },

    {
      title: "Dress Code",
      body: "Elegant Indian festive attire in ivory, emerald, rose gold and soft pastels is encouraged. Evenings by the lake can be cool, so a light shawl or jacket is a good idea.",
    },

    {
      title: "Family",
      body: "Our celebration is all about togetherness. Families, elders, and children are warmly welcome at every event.",
    },

    {
      title: "Parking",
      body: "Valet parking is available at the palace entrance. Our team will guide you on arrival. Airport and railway station transfers can be arranged on request.",
    },

    {
      title: "Photography",
      body: "Please feel free to capture the joyful moments. During the wedding ceremony, we kindly request that guests avoid flash photography and keep the aisle clear for the rituals.",
    },

    {
      title: "Gifts",
      body: "Your love, blessings, and presence are the greatest gifts we could ask for.",
    },
  ],

  /** Optional background music */
  musicSrc: "",

  footer: {
    signOff: "With Love, Ishita & Aarav",
    thanks:
      "Thank you for being part of our story. We look forward to celebrating this beautiful new beginning with you and receiving your blessings.",
  },
} as const;

export type Wedding = typeof wedding;
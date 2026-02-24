// Navigation data structure
export const navigationData = {
  "Unit Search": "open_floor plan",
  "Elevation": ["Elevation/0_1_M.mp4", "vid_obj_1"],
  "Units": ["Slice/0_1.mp4", "units"],
  "Walkthrough": ["Parking/0_1.mp4", "Parking_start"],
};

// Video object configurations
export const videoObjects = {
  "Home_obj": {
    "initial_video_transition": "Intro_Video/first_video.mp4",
    "idle_video_transition": "Intro_Video/first_video_Static.mp4",
    "bottom_nav": true
  },
  "vid_obj_1": {
    "idle_video_transition": "Elevation/0_1_S.mp4",
    "button_show_second": "30",
    "bottom_nav": false,
    "buttonConfig": {
      "H_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
      "prev_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-left",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/0_1_R.mp4",
        "to_object": "Home_obj"
      },
      "next_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-right",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/1_2_M.mp4",
        "to_object": "vid_obj_2"
      },
    }
  },
  "vid_obj_2": {
    "idle_video_transition": "Elevation/1_2_S.mp4",
    "bottom_nav": false,
    "buttonConfig": {
      "H_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
      "prev_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-left",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/1_2_R.mp4",
        "to_object": "vid_obj_1"
      },
      "next_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-right",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/2_3_M.mp4",
        "to_object": "vid_obj_3"
      },
    },
  },
  "vid_obj_3": {
    "idle_video_transition": "Elevation/2_3_S.mp4",
    "bottom_nav": false,
    "buttonConfig": {
      "H_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
      "prev_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-left",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/2_3_R.mp4",
        "to_object": "vid_obj_2"
      },
      "next_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-right",
        "style": "color: #f2f2f2;",
        "video_transistion": "Elevation/3_4_M.mp4",
        "to_object": "Home_obj"
      }
    }
  },
  "Parking_start": {
    "idle_video_transition": "Parking/1_2_S.mp4",
    "bottom_nav": false,
    "buttonConfig": {
      "Home_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
      "prev_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-down",
        "style": "color: #f2f2f2;",
        "video_transistion": "Parking/Reverse/0_1_R.mp4",
        "to_object": "Home_obj"
      },
      "next_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-up",
        "style": "color: #f2f2f2;",
        "video_transistion": "Parking/2_3_M.mp4",
        "to_object": "Parking_1"
      },
    },
  },
  "Parking_1": {
    "idle_video_transition": "Parking/2_3_S.mp4",
    "bottom_nav": false,
    "buttonConfig": {
      "Home_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
      "prev_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-arrow-down",
        "style": "color: #f2f2f2;",
        "video_transistion": "Parking/Reverse/2_3_R.mp4",
        "to_object": "Parking_start"
      },
    },
  },
  "units": {
    "idle_video_transition": "Slice/0_1_S.mp4",
    "bottom_nav": false,
    "buttonConfig": {
      "Home_button": {
        "type": "icon",
        "iconClass": "fa-solid fa-h",
        "style": "color: #f2f2f2;",
        "video_transistion": "black_fadeout",
        "to_object": "Home_obj"
      },
    },
  },
};

// Apartment data
export const apartmentData = [
  {
    floor: "First Floor",
    apartments: [
      { unit: "A1", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "A2", type: "3 BHK", sqft: "1341 Sqft", available: true },
      { unit: "A3", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "A4 & B4", type: "3 BHK", sqft: "1350 Sqft", available: false },
    ]
  },
  {
    floor: "Second Floor",
    apartments: [
      { unit: "B1", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "B2", type: "3 BHK", sqft: "1341 Sqft", available: true },
      { unit: "B3", type: "3 BHK", sqft: "1636 Sqft", available: true },
    ]
  },
  {
    floor: "Third Floor",
    apartments: [
      { unit: "C1", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "C2", type: "3 BHK", sqft: "1341 Sqft", available: true },
      { unit: "C3", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "C4 & D4", type: "3 BHK", sqft: "1350 Sqft", available: false },
    ]
  },
  {
    floor: "Fourth Floor",
    apartments: [
      { unit: "D1", type: "3 BHK", sqft: "1636 Sqft", available: false },
      { unit: "D2", type: "3 BHK", sqft: "1341 Sqft", available: true },
      { unit: "D3", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "C4 & D4", type: "3 BHK", sqft: "1350 Sqft", available: true },
    ]
  },
  {
    floor: "Fifth Floor",
    apartments: [
      { unit: "E1", type: "3 BHK", sqft: "1636 Sqft", available: true },
      { unit: "E2", type: "3 BHK", sqft: "1341 Sqft", available: true },
      { unit: "E3", type: "3 BHK", sqft: "2313 Sqft", available: true },
    ]
  },
];

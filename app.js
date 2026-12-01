(() => {
  "use strict";

  const OUTCOMES = [
    {
      "id": "culture",
      "label": "Cultural connection - Improved connection to culture, te ao Māori and whakapapa",
      "description": "Stronger links to te ao Māori, whakapapa and belonging."
    },
    {
      "id": "education",
      "label": "Education and employment - Improved confidence regarding education or employment",
      "description": "Confidence and support to study, train or find work."
    },
    {
      "id": "financial",
      "label": "Financial security - Improved access to financial resources and services",
      "description": "Better access to income, money advice and support services."
    },
    {
      "id": "confidence",
      "label": "Leadership and empowerment - Increased confidence and self-worth",
      "description": "Growing self-worth, voice and confidence."
    },
    {
      "id": "motivation",
      "label": "Leadership and empowerment - Increased motivation and focus on the future",
      "description": "More motivation, direction and focus on the future."
    },
    {
      "id": "mental",
      "label": "Mental health - Improved mental wellbeing, less distress and anxiety",
      "description": "Steadier mental wellbeing, with less distress and anxiety."
    },
    {
      "id": "social",
      "label": "Social determinants of health - Improved living conditions and ability to meet basic needs",
      "description": "Warmer, safer living conditions and the basics covered."
    },
    {
      "id": "substance",
      "label": "Substance use and substance-related harm - Improved ability to manage mild to moderate addictions",
      "description": "Practical support to reduce harm and manage addiction."
    },
    {
      "id": "wairua",
      "label": "Wairua - holistic and spiritual health - Improved hauora (or spiritual, cultural, physical and social wellbeing)",
      "description": "Stronger hauora across spirit, culture, body and social life."
    },
    {
      "id": "whanau",
      "label": "Whānau relationships and support - Better relationships with whānau",
      "description": "Stronger, safer relationships and support within whānau."
    }
  ];

  const PEOPLE = [
    {
      "id": "amaia",
      "name": "Amaia Apple",
      "initials": "AA",
      "programme": "Oranga plan",
      "week": 6,
      "activities": [
        {
          "id": "am-morning-checkin",
          "title": "Morning karakia and quiet",
          "description": "A short karakia or quiet breath before the day starts. No phone until it is done.",
          "outcomes": [
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-walk-awa",
          "title": "Walk by the awa",
          "description": "Twenty-five minutes along the river before breakfast. The first ten without headphones.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-winddown",
          "title": "Phone-free wind-down",
          "description": "Screens off at nine thirty. A book, a stretch, lights out by ten.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-breakfast-reo",
          "title": "Kai and te reo at breakfast",
          "description": "Name the kai in te reo while breakfast is made; a small reo moment before the day.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "am-whanau-hui",
          "title": "Sunday whānau hui",
          "description": "Fifteen minutes with whānau mapping the week and sharing the load.",
          "outcomes": [
            "culture",
            "motivation",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "am-korero",
          "title": "Kōrero with a friend",
          "description": "One honest message after the day’s main task, even if it is just ‘that was hard’.",
          "outcomes": [
            "culture",
            "motivation",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "am-journal",
          "title": "Whānau and work note",
          "description": "One line before and after work: what helped, what drained, what whānau needs.",
          "outcomes": [
            "education",
            "whanau"
          ]
        },
        {
          "id": "am-desk",
          "title": "Desk reset",
          "description": "Stand, roll the shoulders, and take four slow breaths every fifty minutes.",
          "outcomes": [
            "education",
            "mental"
          ]
        },
        {
          "id": "am-marae",
          "title": "Marae working bee",
          "description": "Time at the marae with whānau; a job to do and a cup of tea after.",
          "outcomes": [
            "culture",
            "whanau"
          ]
        },
        {
          "id": "am-aroha",
          "title": "Aroha practice",
          "description": "Every fourth week, the plan drops by half. Rest is scheduled, not earned.",
          "outcomes": [
            "confidence",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "am-breath",
          "title": "Two-minute breath reset",
          "description": "Box breathing before meetings, or whenever the chest gets tight.",
          "outcomes": [
            "education",
            "confidence",
            "mental"
          ]
        },
        {
          "id": "am-mealprep",
          "title": "Sunday kai prep",
          "description": "Kai for the week, labelled in te reo; something warm for the busy days.",
          "outcomes": [
            "culture",
            "education",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "am-reo",
          "title": "Te reo with tamariki",
          "description": "A short reo game or waiata with the tamariki; ten minutes, no perfection.",
          "outcomes": [
            "culture",
            "whanau"
          ]
        },
        {
          "id": "am-counselling",
          "title": "Kaupapa Māori counselling",
          "description": "Fortnightly session with the kaupapa Māori counsellor; the whānau plan reviewed together.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-budget",
          "title": "Budget kōrero",
          "description": "A monthly budget with the whānau ora navigator: rent, kai, power and the small things.",
          "outcomes": [
            "financial",
            "social",
            "whanau"
          ]
        },
        {
          "id": "am-food-budget",
          "title": "Kai budget",
          "description": "Plan the week’s kai to a budget; the freezer and the whānau share the load.",
          "outcomes": [
            "financial",
            "social",
            "whanau"
          ]
        },
        {
          "id": "am-home-check",
          "title": "Warm, dry home check",
          "description": "A home check with the whānau ora navigator: heating, bedding, dampness and bills.",
          "outcomes": [
            "social",
            "wairua"
          ]
        },
        {
          "id": "am-aod",
          "title": "AOD kōrero",
          "description": "A confidential kōrero with the AOD kaiāwhina about alcohol and what Amaia wants to change.",
          "outcomes": [
            "substance",
            "mental"
          ]
        }
      ],
      "goals": [
        {
          "id": "am-selftalk",
          "title": "Use the breath reset before every meeting",
          "description": "Three breaths, feet on the floor, before the first slide.",
          "outcomes": [
            "confidence",
            "mental"
          ]
        },
        {
          "id": "am-twice",
          "title": "Keep a morning karakia for six weeks",
          "description": "Two minutes, no perfect words. Missing a day is data, not failure.",
          "outcomes": [
            "confidence",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "am-sleep",
          "title": "Seven hours on work nights",
          "description": "Lights out by ten thirty, five nights out of seven.",
          "outcomes": [
            "education",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-office",
          "title": "Return to three office days",
          "description": "Start with two half-days. Build to three full days by April.",
          "outcomes": [
            "culture",
            "education",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "am-whanau-help",
          "title": "Ask whānau for one thing a week",
          "description": "A meal, a lift, a kōrero. Asking is manaakitanga, not failure.",
          "outcomes": [
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "am-protein",
          "title": "Name one kai in te reo each day",
          "description": "At breakfast or dinner; the reo grows through the everyday.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "am-steps",
          "title": "Walk outside most days",
          "description": "Five days out of seven. Fifteen minutes by the awa counts.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "am-class",
          "title": "Rejoin the Thursday rōpū",
          "description": "At least twice a month. Arrive early, leave when the energy runs out.",
          "outcomes": [
            "culture",
            "confidence",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "am-update",
          "title": "One honest update a week",
          "description": "A voice note to the kaiāwhina. Not just the things that went well.",
          "outcomes": [
            "culture",
            "education",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "am-stairs",
          "title": "Take the stairs without negotiating",
          "description": "Four flights to the office, no pause at the top, by the end of the block.",
          "outcomes": [
            "culture",
            "confidence"
          ]
        },
        {
          "id": "am-whanau-plan",
          "title": "Hold one whānau hui a month",
          "description": "A shared kai, a short agenda, and a plan for the hard weeks.",
          "outcomes": [
            "education",
            "whanau"
          ]
        },
        {
          "id": "am-pepeha",
          "title": "Learn my pepeha",
          "description": "Say it at the marae or in the mirror. The places and people that made me.",
          "outcomes": [
            "culture",
            "wairua"
          ]
        },
        {
          "id": "am-breathgoal",
          "title": "Close the laptop before karakia",
          "description": "The work day ends before the evening karakia; the laptop stays closed.",
          "outcomes": [
            "education",
            "wairua"
          ]
        },
        {
          "id": "am-buffer",
          "title": "A food and power buffer",
          "description": "$20 a week aside for kai and power; the whānau knows the plan.",
          "outcomes": [
            "financial",
            "social"
          ]
        },
        {
          "id": "am-supports",
          "title": "Know the local supports",
          "description": "A list of food, housing and power support on the fridge.",
          "outcomes": [
            "social",
            "financial"
          ]
        },
        {
          "id": "am-aod-goal",
          "title": "Two alcohol-free nights a week",
          "description": "Planned with the whānau, not improvised.",
          "outcomes": [
            "substance",
            "mental",
            "whanau"
          ]
        }
      ]
    },
    {
      "id": "tama",
      "name": "Tama Reweti",
      "initials": "TR",
      "programme": "Whānau ora plan",
      "week": 11,
      "activities": [
        {
          "id": "tm-karakia",
          "title": "Karakia before the day",
          "description": "A short karakia or quiet breath before the first task. It sets the pace.",
          "outcomes": [
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-hikoi",
          "title": "Hīkoi to the station",
          "description": "Walk or bike the twenty minutes instead of the bus. Fresh air before the shift.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-whanau-kai",
          "title": "Whānau kai on Sunday",
          "description": "A shared meal with whānau; no phones at the table.",
          "outcomes": [
            "culture",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "tm-winddown",
          "title": "Wind-down alarm",
          "description": "A nine o’clock alarm that means screens down and lights low.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-kai-reo",
          "title": "Kai and reo at lunch",
          "description": "Name the kai in te reo; sit down away from the desk.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "tm-checkin",
          "title": "Fortnightly whānau ora check-in",
          "description": "Measure the week honestly: sleep, mood, pain, and what whānau needs.",
          "outcomes": [
            "education",
            "whanau"
          ]
        },
        {
          "id": "tm-journal",
          "title": "Whānau and mood note",
          "description": "A ten-second note after work: what helped, what drained, how the whānau is.",
          "outcomes": [
            "mental",
            "whanau"
          ]
        },
        {
          "id": "tm-marae",
          "title": "Saturday marae day",
          "description": "Time at the marae with whānau; a job, a kai, and time outside.",
          "outcomes": [
            "culture",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "tm-breath",
          "title": "Breath before the shift",
          "description": "Four slow breaths before a hard task, to stop bracing.",
          "outcomes": [
            "confidence",
            "mental"
          ]
        },
        {
          "id": "tm-team",
          "title": "Friday coffee with the team",
          "description": "Show up for the half hour, even if the week has been rough.",
          "outcomes": [
            "culture",
            "education",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "tm-batch",
          "title": "Batch cook Sunday",
          "description": "Two trays: one for lunches, one for the freezer. Label them in te reo.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "tm-sitewalk",
          "title": "Walk the site before the shift",
          "description": "Ten minutes on your feet, checking the body and the plan for the day.",
          "outcomes": [
            "education",
            "whanau"
          ]
        },
        {
          "id": "tm-eveningwalk",
          "title": "Evening hīkoi with the dog",
          "description": "Fifteen minutes after dinner. No phone, no pace target.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-plan",
          "title": "GP and mental health plan",
          "description": "A regular GP check and a mental health plan the whānau can see.",
          "outcomes": [
            "mental",
            "wairua",
            "whanau"
          ]
        }
      ],
      "goals": [
        {
          "id": "tm-mana",
          "title": "Speak to myself with the patience I use at work",
          "description": "Catch the harsh voice once a day and answer it plainly.",
          "outcomes": [
            "culture",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "tm-whanau-plan",
          "title": "Plan one whānau thing to look forward to",
          "description": "A hīkoi, a kai, a movie. Put it in the calendar.",
          "outcomes": [
            "culture",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "tm-sleep",
          "title": "Sleep seven and a half hours",
          "description": "Five nights out of seven, with the phone outside the room.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-mahi",
          "title": "Return to site four days",
          "description": "Start with two full days, then add the morning shift.",
          "outcomes": [
            "education",
            "confidence"
          ]
        },
        {
          "id": "tm-pain",
          "title": "Body pain under two out of ten",
          "description": "During work and the morning after, for three weeks straight.",
          "outcomes": [
            "confidence",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-kai-reo-goal",
          "title": "Eat well on busy days",
          "description": "Breakfast, lunch and dinner, with a snack in the bag. Name one in te reo.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "tm-whenua",
          "title": "Get outside on rest days",
          "description": "The bike path, not the couch, on the days between.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-social",
          "title": "Show up to tea with the team monthly",
          "description": "Even in the weeks when the body is grumpy. Watch if needed.",
          "outcomes": [
            "culture",
            "education",
            "whanau"
          ]
        },
        {
          "id": "tm-breathgoal",
          "title": "Use the breath reset before hard tasks",
          "description": "Four breaths, every time, until it becomes a habit.",
          "outcomes": [
            "motivation",
            "mental"
          ]
        },
        {
          "id": "tm-share",
          "title": "Share the journal weekly",
          "description": "Send the week’s notes to the kaiāwhina on Fridays.",
          "outcomes": [
            "education",
            "mental",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "tm-consistency",
          "title": "Keep the morning karakia for six weeks",
          "description": "Six weeks, no make-up days. Missing one is data, not failure.",
          "outcomes": [
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-phone",
          "title": "Keep the phone out of the bedroom",
          "description": "Charged in the kitchen, alarm on the watch.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "tm-meeting-food",
          "title": "Eat something before the first meeting",
          "description": "A palm of protein and a coffee; name it in te reo if you can.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "tm-longway",
          "title": "Walk the long way with someone",
          "description": "The river loop on Sundays, not the short block.",
          "outcomes": [
            "culture",
            "whanau"
          ]
        }
      ]
    },
    {
      "id": "sofia",
      "name": "Sofia Chen",
      "initials": "SC",
      "programme": "Māmā and pēpi oranga",
      "week": 3,
      "activities": [
        {
          "id": "sf-karakia",
          "title": "Karakia with pēpi",
          "description": "A short karakia or quiet breath with pēpi after the morning feed.",
          "outcomes": [
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-pramwalk",
          "title": "Pram hīkoi",
          "description": "Thirty minutes after the morning feed, whatever the weather.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-breath",
          "title": "Five-minute breathing",
          "description": "A slow exhale count while the kettle boils. No app, no streak.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-kai-reo",
          "title": "Kai and reo at the table",
          "description": "Name the kai in te reo; sit down for one meal.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "sf-mealprep",
          "title": "Sunday freezer batch",
          "description": "Three dinners and a pot of soup, labelled in te reo.",
          "outcomes": [
            "culture",
            "education",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "sf-nap",
          "title": "Nap when pēpi naps",
          "description": "Twice a week, no tidying, no scrolling. Just the nap.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-whanau-walk",
          "title": "Saturday whānau hīkoi",
          "description": "The short loop with pēpi and whānau. Coffee after.",
          "outcomes": [
            "culture",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "sf-phone",
          "title": "Phone-free night feed",
          "description": "No screens during the night feeds; a dim lamp and the same chair.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-partner-checkin",
          "title": "Weekly partner check-in",
          "description": "Twenty minutes on Sunday to split the week and ask for help.",
          "outcomes": [
            "culture",
            "education",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "sf-log",
          "title": "One-line journal",
          "description": "One line after the day: what helped, what was hard, one thing I did well.",
          "outcomes": [
            "confidence",
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-desk",
          "title": "Micro-break at the desk",
          "description": "Stand and roll the shoulders every hour of laptop work.",
          "outcomes": [
            "education",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-ask-help",
          "title": "Ask for one piece of help a day",
          "description": "A meal, a hold, a walk. Asking is manaakitanga, not failure.",
          "outcomes": [
            "confidence",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "sf-maternal",
          "title": "Maternal mental health check",
          "description": "A check with the GP or maternal mental health service; the whānau plan updated.",
          "outcomes": [
            "mental",
            "wairua",
            "whanau"
          ]
        }
      ],
      "goals": [
        {
          "id": "sf-aroha",
          "title": "Say one kind thing to myself when the day goes sideways",
          "description": "Out loud or in the notes app. It counts.",
          "outcomes": [
            "confidence",
            "wairua"
          ]
        },
        {
          "id": "sf-leave-house",
          "title": "Leave the house every day",
          "description": "Even just to the corner. The pram is not a prerequisite.",
          "outcomes": [
            "culture",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "sf-sleep",
          "title": "Six hours in one block",
          "description": "One longer stretch at night, with whānau taking the first feed.",
          "outcomes": [
            "mental",
            "wairua",
            "whanau"
          ]
        },
        {
          "id": "sf-mahi",
          "title": "Return to work two days a week",
          "description": "Start with a Thursday and a Friday. Hold the boundary.",
          "outcomes": [
            "education",
            "confidence"
          ]
        },
        {
          "id": "sf-kai",
          "title": "Eat three meals a day",
          "description": "Three meals, each with something that keeps me going. Name one in te reo.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        },
        {
          "id": "sf-friend",
          "title": "See one friend a week",
          "description": "A hīkoi counts. So does a coffee. The point is the company.",
          "outcomes": [
            "culture",
            "mental",
            "whanau"
          ]
        },
        {
          "id": "sf-routine",
          "title": "Keep one small routine for twelve weeks",
          "description": "The one-line journal or the karakia. Rest when sleep falls apart.",
          "outcomes": [
            "motivation",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-worry",
          "title": "Name the worry before it names the day",
          "description": "One sentence in the notes app, then the next small thing.",
          "outcomes": [
            "confidence",
            "mental"
          ]
        },
        {
          "id": "sf-walk",
          "title": "Walk every day, even short",
          "description": "Fifteen minutes minimum. The pram is not a prerequisite.",
          "outcomes": [
            "culture",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-reach",
          "title": "Reach overhead without flinching",
          "description": "Full range on the top shelf, no shoulder hitch.",
          "outcomes": [
            "confidence",
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-laptop",
          "title": "Leave the laptop closed on days off",
          "description": "Two days a week, no ‘just one email’.",
          "outcomes": [
            "education",
            "mental"
          ]
        },
        {
          "id": "sf-lunch",
          "title": "Host one Sunday lunch",
          "description": "Something simple, something frozen, something bought. All three count.",
          "outcomes": [
            "culture",
            "confidence",
            "whanau"
          ]
        },
        {
          "id": "sf-night",
          "title": "Get through a full night without the shoulder ache",
          "description": "Lie on either side, no pillow rearrangement, by the end of the block.",
          "outcomes": [
            "mental",
            "wairua"
          ]
        },
        {
          "id": "sf-breakfast",
          "title": "Eat breakfast every day",
          "description": "Even the days that start at five. Name it in te reo.",
          "outcomes": [
            "culture",
            "motivation",
            "mental"
          ]
        }
      ]
    }
  ];

  const QUARTERS = [
    {
      id: "q1",
      label: "Q1 2026",
      range: "30 Jul – 30 Sep",
      start: "2026-07-30",
      end: "2026-09-30"
    },
    {
      id: "q2",
      label: "Q2 2026",
      range: "1 Oct – 31 Dec",
      start: "2026-10-01",
      end: "2026-12-31"
    },
    {
      id: "q3",
      label: "Q3 2027",
      range: "1 Jan – 31 Mar",
      start: "2027-01-01",
      end: "2027-03-31"
    },
    {
      id: "q4",
      label: "Q4 2027",
      range: "1 Apr – 29 Jul",
      start: "2027-04-01",
      end: "2027-07-29"
    }
  ];

  const Q1_DATES = [
    "2026-08-03", "2026-08-06", "2026-08-10", "2026-08-13",
    "2026-08-17", "2026-08-20", "2026-08-24", "2026-08-27",
    "2026-09-01", "2026-09-04", "2026-09-08", "2026-09-11",
    "2026-09-15", "2026-09-18", "2026-09-22", "2026-09-25"
  ];

  const Q2_DATES = [
    "2026-10-06", "2026-10-20", "2026-11-03",
    "2026-11-17", "2026-12-01", "2026-12-15"
  ];

  const Q2_ACTIVITY_IDS = {
    amaia: new Set(["am-morning-checkin", "am-breath"]),
    tama: new Set(["tm-sitewalk"]),
    sofia: new Set(["sf-desk"])
  };

  const Q2_GOAL_IDS = {
    amaia: new Set(["am-selftalk", "am-update", "am-breathgoal"]),
    tama: new Set(["tm-social", "tm-share"]),
    sofia: new Set(["sf-worry"])
  };

  PEOPLE.forEach((person, personIndex) => {
    person.activities.forEach((item, index) => {
      const q1 = Q1_DATES[(index + personIndex * 3) % Q1_DATES.length];
      item.dates = [q1];
      if (Q2_ACTIVITY_IDS[person.id] && Q2_ACTIVITY_IDS[person.id].has(item.id)) {
        item.dates.push(Q2_DATES[(index + personIndex * 2) % Q2_DATES.length]);
      }
    });

    person.goals.forEach((item, index) => {
      const q1 = Q1_DATES[(index + 5 + personIndex * 2) % Q1_DATES.length];
      item.progressDates = [q1];
      if (Q2_GOAL_IDS[person.id] && Q2_GOAL_IDS[person.id].has(item.id)) {
        item.progressDates.push(Q2_DATES[(index + personIndex) % Q2_DATES.length]);
      }
    });
  });

  const state = {
    personId: "amaia",
    outcomeId: "culture",
    quarterId: "q1",
    activitySearchTerm: "",
    goalSearchTerm: ""
  };

  const ADMIN_TARGET = 75;
  const ADMIN_QUARTERS = [
    { key: "Q1", label: "Q1 2026" },
    { key: "Q2", label: "Q2 2026" },
    { key: "Q3", label: "Q3 2027" },
    { key: "Q4", label: "Q4 2027" }
  ];
  const ADMIN_SCORES = {
    culture: [54, 61, 68, 74],
    education: [48, 57, 63, 71],
    financial: [42, 50, 58, 66],
    confidence: [58, 64, 72, 79],
    motivation: [51, 59, 67, 73],
    mental: [62, 68, 74, 81],
    social: [39, 47, 55, 64],
    substance: [45, 52, 61, 69],
    wairua: [60, 66, 73, 80],
    whanau: [56, 63, 70, 76]
  };

  const evidence = new Map();
  for (const person of PEOPLE) {
    for (const outcome of OUTCOMES) {
      evidence.set(`${person.id}:${outcome.id}`, {
        activity: new Set(
          person.activities
            .filter((item) => item.outcomes.includes(outcome.id))
            .map((item) => item.id)
        ),
        goal: new Set(
          person.goals
            .filter((item) => item.outcomes.includes(outcome.id))
            .map((item) => item.id)
        )
      });
    }
  }

  const el = {
    personMenu: document.getElementById("person-menu"),
    personTrigger: document.getElementById("person-trigger"),
    personAvatar: document.getElementById("person-avatar"),
    personName: document.getElementById("person-name"),
    outcomeMenu: document.getElementById("outcome-menu"),
    outcomeTrigger: document.getElementById("outcome-trigger"),
    outcomeLabel: document.getElementById("outcome-label"),
    outcomeNote: document.getElementById("outcome-note"),
    portfolioTitle: document.getElementById("portfolio-title"),
    quarterMenu: document.getElementById("quarter-menu"),
    quarterTrigger: document.getElementById("quarter-trigger"),
    quarterValue: document.getElementById("quarter-value"),
    quarterInfoButton: document.getElementById("quarter-info-button"),
    quarterInfo: document.getElementById("quarter-info"),
    quarterInfoClose: document.getElementById("quarter-info-close"),
    quarterInfoWrap: document.querySelector(".quarter-info-wrap"),
    activitiesSearchInput: document.getElementById("activities-search"),
    activitiesSearchClear: document.getElementById("activities-search-clear"),
    goalsSearchInput: document.getElementById("goals-search"),
    goalsSearchClear: document.getElementById("goals-search-clear"),
    librarySearchInput: document.getElementById("library-search"),
    librarySearchClear: document.getElementById("library-search-clear"),
    completion: document.getElementById("completion"),
    outcomeComplete: document.getElementById("outcome-complete"),
    completionLabel: document.getElementById("outcome-complete-label"),
    completionNotes: document.getElementById("completion-notes"),
    completionState: document.getElementById("outcome-complete-state"),
    completionReason: document.getElementById("outcome-complete-reason"),
    completeDialog: document.getElementById("complete-dialog"),
    completeTitle: document.getElementById("complete-title"),
    completeSubtitle: document.getElementById("complete-subtitle"),
    completeDesc: document.getElementById("complete-desc"),
    completeReasonField: document.getElementById("complete-reason"),
    completeConfirm: document.getElementById("complete-confirm"),
    completeCancel: document.getElementById("complete-cancel"),
    completeClose: document.getElementById("complete-close"),
    activitiesList: document.getElementById("activities-list"),
    goalsList: document.getElementById("goals-list"),
    activitiesCount: document.getElementById("activities-count"),
    goalsCount: document.getElementById("goals-count"),
    liveRegion: document.getElementById("live-region"),
    addButtons: document.querySelectorAll(".add-evidence"),
    dialog: document.getElementById("library-dialog"),
    dialogTitle: document.getElementById("library-title"),
    dialogSubtitle: document.getElementById("library-subtitle"),
    dialogClose: document.getElementById("library-close"),
    dialogDone: document.getElementById("library-done"),
    dialogBody: document.getElementById("library-body"),
    libraryHint: document.getElementById("library-hint"),
    libraryGroupTitle: document.getElementById("library-group-title"),
    libraryGroupCount: document.getElementById("library-group-count"),
    libraryList: document.getElementById("library-list"),
    libraryCount: document.getElementById("library-count"),
    userView: document.getElementById("view-user"),
    adminView: document.getElementById("view-admin"),
    adminTableToggle: document.getElementById("admin-table-toggle"),
    adminTableToggleLabel: document.getElementById("admin-table-toggle-label"),
    adminChart: document.getElementById("admin-chart"),
    adminTableWrap: document.getElementById("admin-table-wrap"),
    chartScroll: document.getElementById("chart-scroll"),
    chartTooltip: document.getElementById("chart-tooltip")
  };

  const checkMark =
    '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.25 8.5 3 3 6.5-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const currentPerson = () => PEOPLE.find((person) => person.id === state.personId);
  const currentOutcome = () => OUTCOMES.find((outcome) => outcome.id === state.outcomeId);
  const currentQuarter = () => QUARTERS.find((quarter) => quarter.id === state.quarterId);
  const currentEvidence = () => evidence.get(`${state.personId}:${state.outcomeId}`);
  const firstName = (person) => person.name.split(" ")[0];
  const portfolioHeading = (person) => `${firstName(person)}’s Outcome Portfolio`;
  const plural = (count, singular, pluralForm) =>
    `${count} ${count === 1 ? singular : pluralForm}`;
  const quarterDisplay = (quarter) => `${quarter.label} · ${quarter.range}`;
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const completion = new Map();
  const completionKey = () => `${state.personId}:${state.outcomeId}`;

  function matchesSearch(item, query) {
    if (!query) return true;
    return `${item.title} ${item.description}`
      .toLowerCase()
      .includes(query.toLowerCase());
  }

  function itemDates(item, kind) {
    return kind === "activity" ? item.dates : item.progressDates;
  }

  function datesInQuarter(item, kind, quarter) {
    return itemDates(item, kind)
      .filter((date) => date >= quarter.start && date <= quarter.end)
      .sort();
  }

  function itemInQuarter(item, kind, quarter) {
    return datesInQuarter(item, kind, quarter).length > 0;
  }

  function latestDateInQuarter(item, kind, quarter) {
    const dates = datesInQuarter(item, kind, quarter);
    return dates[dates.length - 1];
  }

  function formatDate(iso) {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const [year, month, day] = iso.split("-").map(Number);
    return `${day} ${months[month - 1]} ${year}`;
  }

  function sortedByLatestDate(items, kind, quarter) {
    return items
      .slice()
      .sort((a, b) =>
        latestDateInQuarter(b, kind, quarter).localeCompare(
          latestDateInQuarter(a, kind, quarter)
        )
      );
  }

  const pickers = new Map();
  const outcomeMetaEls = new Map();
  let lastDialogTrigger = null;
  let infoOpen = false;
  let infoCloseTimer = null;
  let dialogKind = "activity";
  let librarySearchTerm = "";
  let adminRendered = false;
  let adminTableOpen = false;

  function buildMenus() {
    const personFragment = document.createDocumentFragment();
    PEOPLE.forEach((person) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "menu-option person-option";
      option.setAttribute("role", "option");
      option.tabIndex = -1;
      option.dataset.id = person.id;

      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = person.initials;

      const text = document.createElement("span");
      text.className = "person-option__text";

      const name = document.createElement("span");
      name.className = "menu-option__label";
      name.textContent = person.name;

      text.append(name);

      const check = document.createElement("span");
      check.className = "menu-check";
      check.setAttribute("aria-hidden", "true");
      check.innerHTML = checkMark;

      option.append(avatar, text, check);
      option.addEventListener("click", () => selectPerson(person.id));
      personFragment.append(option);
    });
    el.personMenu.replaceChildren(personFragment);

    const outcomeFragment = document.createDocumentFragment();
    OUTCOMES.forEach((outcome, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "menu-option outcome-option";
      option.setAttribute("role", "option");
      option.tabIndex = -1;
      option.dataset.id = outcome.id;

      const indexEl = document.createElement("span");
      indexEl.className = "menu-option__index";
      indexEl.textContent = String(index + 1).padStart(2, "0");

      const body = document.createElement("span");
      body.className = "outcome-option__body";

      const label = document.createElement("span");
      label.className = "menu-option__label";
      label.textContent = outcome.label;

      const meta = document.createElement("span");
      meta.className = "outcome-option__meta";

      const evidence = document.createElement("span");
      evidence.className = "outcome-option__evidence";

      const completed = document.createElement("span");
      completed.className = "outcome-option__completed";
      completed.hidden = true;

      meta.append(evidence, completed);
      body.append(label, meta);

      const check = document.createElement("span");
      check.className = "menu-check";
      check.setAttribute("aria-hidden", "true");
      check.innerHTML = checkMark;

      option.append(indexEl, body, check);
      option.addEventListener("click", () => selectOutcome(outcome.id));
      outcomeMetaEls.set(outcome.id, meta);
      outcomeFragment.append(option);
    });
    el.outcomeMenu.replaceChildren(outcomeFragment);

    const quarterFragment = document.createDocumentFragment();
    QUARTERS.forEach((quarter) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "menu-option quarter-option";
      option.setAttribute("role", "option");
      option.tabIndex = -1;
      option.dataset.id = quarter.id;

      const text = document.createElement("span");
      text.className = "quarter-option__text";

      const label = document.createElement("span");
      label.className = "menu-option__label";
      label.textContent = quarter.label;

      const meta = document.createElement("span");
      meta.className = "menu-option__meta";
      meta.textContent = quarter.range;

      text.append(label, meta);

      const check = document.createElement("span");
      check.className = "menu-check";
      check.setAttribute("aria-hidden", "true");
      check.innerHTML = checkMark;

      option.append(text, check);
      option.addEventListener("click", () => selectQuarter(quarter.id));
      quarterFragment.append(option);
    });
    el.quarterMenu.replaceChildren(quarterFragment);
  }

  function updateSelected(kind, id) {
    const menu =
      kind === "person"
        ? el.personMenu
        : kind === "outcome"
          ? el.outcomeMenu
          : el.quarterMenu;
    menu.querySelectorAll('[role="option"]').forEach((option) => {
      option.setAttribute("aria-selected", option.dataset.id === id ? "true" : "false");
    });
  }

  function setupPicker(id, root, trigger, menu) {
    const picker = {
      id,
      root,
      trigger,
      menu,
      open: false,
      closeTimer: null
    };
    pickers.set(id, picker);

    trigger.addEventListener("click", () => {
      if (picker.open) closePicker(id);
      else openPicker(id);
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!picker.open) {
          openPicker(id, event.key === "ArrowDown" ? "first" : "last");
        } else {
          const options = Array.from(menu.querySelectorAll('[role="option"]'));
          const index = options.indexOf(document.activeElement);
          focusOption(
            id,
            index === -1
              ? 0
              : index + (event.key === "ArrowDown" ? 1 : -1)
          );
        }
      }
    });

    menu.addEventListener("keydown", (event) => {
      const options = Array.from(menu.querySelectorAll('[role="option"]'));
      const index = options.indexOf(document.activeElement);

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          focusOption(id, index === -1 ? 0 : index + 1);
          break;
        case "ArrowUp":
          event.preventDefault();
          focusOption(id, index === -1 ? options.length - 1 : index - 1);
          break;
        case "Home":
          event.preventDefault();
          if (options[0]) options[0].focus();
          break;
        case "End":
          event.preventDefault();
          if (options[options.length - 1]) options[options.length - 1].focus();
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          if (document.activeElement.matches('[role="option"]')) {
            document.activeElement.click();
          }
          break;
        case "Escape":
          event.preventDefault();
          closePicker(id);
          break;
        case "Tab":
          closePicker(id, { returnFocus: true, immediate: true });
          break;
        default:
          break;
      }
    });
  }

  function openPicker(id, focusTarget = "selected") {
    const picker = pickers.get(id);
    if (!picker) return;

    closeQuarterInfo();

    pickers.forEach((other) => {
      if (other !== picker && other.open) {
        closePicker(other.id, { returnFocus: false, immediate: true });
      }
    });

    picker.open = true;
    window.clearTimeout(picker.closeTimer);
    picker.menu.hidden = false;
    void picker.menu.offsetWidth;
    picker.menu.classList.add("is-open");
    picker.trigger.setAttribute("aria-expanded", "true");

    const options = Array.from(picker.menu.querySelectorAll('[role="option"]'));
    let target;
    if (focusTarget === "first") target = options[0];
    else if (focusTarget === "last") target = options[options.length - 1];
    else {
      target =
        options.find(
          (option) => option.getAttribute("aria-selected") === "true"
        ) || options[0];
    }

    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "nearest" });
    }
  }

  function closePicker(id, { returnFocus = true, immediate = false } = {}) {
    const picker = pickers.get(id);
    if (!picker || !picker.open) return;

    picker.open = false;
    picker.trigger.setAttribute("aria-expanded", "false");
    picker.menu.classList.remove("is-open");
    window.clearTimeout(picker.closeTimer);

    if (immediate) {
      picker.menu.hidden = true;
    } else {
      picker.closeTimer = window.setTimeout(() => {
        if (!picker.open) picker.menu.hidden = true;
      }, varHideDelay());
    }

    if (returnFocus) picker.trigger.focus();
  }

  function varHideDelay() {
    return prefersReducedMotion() ? 0 : 180;
  }

  function focusOption(id, index) {
    const picker = pickers.get(id);
    if (!picker) return;
    const options = Array.from(picker.menu.querySelectorAll('[role="option"]'));
    if (!options.length) return;
    const next = ((index % options.length) + options.length) % options.length;
    options[next].focus();
  }

  document.addEventListener(
    "pointerdown",
    (event) => {
      pickers.forEach((picker) => {
        if (picker.open && !picker.root.contains(event.target)) {
          closePicker(picker.id, { returnFocus: false });
        }
      });
    },
    true
  );

  function updatePersonChrome() {
    const person = currentPerson();
    el.personAvatar.textContent = person.initials;
    el.personName.textContent = person.name;
  }

  function updatePortfolioTitle() {
    el.portfolioTitle.textContent = portfolioHeading(currentPerson());
  }

  function updateOutcomeCopy() {
    const outcome = currentOutcome();
    el.outcomeLabel.textContent = outcome.label;
    el.outcomeNote.textContent = outcome.description;
  }

  function updateQuarterChrome() {
    el.quarterValue.textContent = quarterDisplay(currentQuarter());
  }

  function updateCompletionControl() {
    const record = completion.get(completionKey());
    const doneQuarter = record
      ? QUARTERS.find((quarter) => quarter.id === record.quarterId)
      : null;
    const isComplete = Boolean(doneQuarter);

    el.outcomeComplete.disabled = isComplete;
    el.outcomeComplete.classList.toggle("is-complete", isComplete);
    el.completionLabel.textContent = isComplete ? "Completed" : "Complete";
    el.completionNotes.hidden = !isComplete;

    if (!doneQuarter) {
      el.completionState.textContent = "";
      el.completionReason.hidden = true;
      el.completionReason.textContent = "";
      return;
    }

    el.completionReason.hidden = !record.reason;
    el.completionReason.textContent = record.reason
      ? `“${record.reason}”`
      : "";

    const currentIndex = QUARTERS.findIndex(
      (quarter) => quarter.id === state.quarterId
    );
    const doneIndex = QUARTERS.findIndex(
      (quarter) => quarter.id === doneQuarter.id
    );

    if (doneIndex === currentIndex) {
      el.completionState.textContent = `Achieved in ${doneQuarter.label}.`;
    } else if (doneIndex < currentIndex) {
      el.completionState.textContent = `Already achieved in ${doneQuarter.label}.`;
    } else {
      el.completionState.textContent = `Achieved in ${doneQuarter.label}. This quarter predates it.`;
    }
  }

  function openCompleteDialog() {
    if (el.outcomeComplete.disabled) return;

    const outcome = currentOutcome();
    const quarter = currentQuarter();

    el.completeSubtitle.textContent = `${outcome.label} · ${quarter.label}`;
    el.completeDesc.textContent = `This records “${outcome.label}” as completed in this quarter for this financial year.`;
    el.completeReasonField.value = "";
    el.completeConfirm.disabled = true;
    el.completeDialog.classList.remove("is-closing");
    el.completeDialog.showModal();
    document.body.classList.add("dialog-open");
    el.completeReasonField.focus();
  }

  function closeCompleteDialog({ focusState = false } = {}) {
    if (!el.completeDialog.open || el.completeDialog.classList.contains("is-closing")) return;

    const finish = () => {
      el.completeDialog.classList.remove("is-closing");
      el.completeDialog.close();
      if (!el.dialog.open) document.body.classList.remove("dialog-open");
      if (focusState) el.completionState.focus();
      else if (!el.outcomeComplete.disabled) el.outcomeComplete.focus();
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      el.completeDialog.removeEventListener("animationend", onEnd);
      finish();
    };
    const onEnd = (event) => {
      if (event.target === el.completeDialog) done();
    };

    el.completeDialog.classList.add("is-closing");
    el.completeDialog.addEventListener("animationend", onEnd);
    window.setTimeout(done, 260);
  }

  function confirmCompletion() {
    const reason = el.completeReasonField.value.trim();
    if (!reason) return;

    completion.set(completionKey(), {
      quarterId: state.quarterId,
      reason
    });
    updateCompletionControl();
    updateOutcomeMenuMeta();
    closeCompleteDialog({ focusState: true });
  }

  function updateOutcomeMenuMeta() {
    const person = currentPerson();
    const quarter = currentQuarter();

    OUTCOMES.forEach((outcome) => {
      const meta = outcomeMetaEls.get(outcome.id);
      if (!meta) return;

      const membership = evidence.get(`${person.id}:${outcome.id}`);
      const activityCount = person.activities.filter(
        (item) =>
          membership.activity.has(item.id) &&
          itemInQuarter(item, "activity", quarter)
      ).length;
      const goalCount = person.goals.filter(
        (item) =>
          membership.goal.has(item.id) && itemInQuarter(item, "goal", quarter)
      ).length;
      const evidenceEl = meta.querySelector(".outcome-option__evidence");
      const completedEl = meta.querySelector(".outcome-option__completed");
      const total = activityCount + goalCount;

      evidenceEl.textContent =
        total > 0
          ? `${plural(activityCount, "activity", "activities")} · ${plural(
              goalCount,
              "goal",
              "goals"
            )}`
          : "No evidence";
      evidenceEl.classList.toggle("is-none", total === 0);

      const record = completion.get(`${person.id}:${outcome.id}`);
      if (record) {
        const doneQuarter = QUARTERS.find(
          (entry) => entry.id === record.quarterId
        );
        completedEl.textContent = doneQuarter
          ? `Completed ${doneQuarter.label}`
          : "Completed";
        completedEl.hidden = false;
      } else {
        completedEl.hidden = true;
      }
    });
  }

  function pulse(node) {
    if (!node) return;
    node.classList.remove("is-swapping");
    void node.offsetWidth;
    node.classList.add("is-swapping");
  }

  function selectPerson(id) {
    if (state.personId === id) {
      closePicker("person");
      return;
    }

    state.personId = id;
    closePicker("person");
    updateSelected("person", id);
    updatePersonChrome();
    updatePortfolioTitle();
    updateOutcomeCopy();
    updateCompletionControl();
    updateOutcomeMenuMeta();
    renderEvidence({ animate: true, announce: true });
    pulse(el.personName);
    pulse(el.portfolioTitle);
    document.title = `${portfolioHeading(currentPerson())} — Mahitahi Outcomes Tool`;
  }

  function selectOutcome(id) {
    if (state.outcomeId === id) {
      closePicker("outcome");
      return;
    }

    state.outcomeId = id;
    closePicker("outcome");
    updateSelected("outcome", id);
    updateOutcomeCopy();
    updateCompletionControl();
    renderEvidence({ animate: true, announce: true });
    pulse(el.outcomeLabel);
    pulse(el.outcomeNote);
  }

  function selectQuarter(id) {
    if (state.quarterId === id) {
      closePicker("quarter");
      return;
    }

    state.quarterId = id;
    closePicker("quarter");
    updateSelected("quarter", id);
    updateQuarterChrome();
    updateCompletionControl();
    updateOutcomeMenuMeta();
    renderEvidence({ animate: true, announce: true });
    pulse(el.quarterValue);
  }

  function openQuarterInfo() {
    if (infoOpen) return;

    pickers.forEach((picker) => {
      if (picker.open) {
        closePicker(picker.id, { returnFocus: false, immediate: true });
      }
    });

    infoOpen = true;
    window.clearTimeout(infoCloseTimer);
    el.quarterInfo.hidden = false;
    void el.quarterInfo.offsetWidth;
    el.quarterInfo.classList.add("is-open");
    el.quarterInfoButton.setAttribute("aria-expanded", "true");
    el.quarterInfoClose.focus({ preventScroll: true });
  }

  function closeQuarterInfo({ returnFocus = false } = {}) {
    if (!infoOpen) return;

    infoOpen = false;
    el.quarterInfoButton.setAttribute("aria-expanded", "false");
    el.quarterInfo.classList.remove("is-open");
    window.clearTimeout(infoCloseTimer);
    infoCloseTimer = window.setTimeout(
      () => {
        if (!infoOpen) el.quarterInfo.hidden = true;
      },
      prefersReducedMotion() ? 0 : 180
    );

    if (returnFocus) el.quarterInfoButton.focus();
  }

  function toggleQuarterInfo() {
    if (infoOpen) closeQuarterInfo({ returnFocus: true });
    else openQuarterInfo();
  }

  function renderEvidence({ animate = false, announce = false } = {}) {
    const person = currentPerson();
    const outcome = currentOutcome();
    const quarter = currentQuarter();
    const membership = currentEvidence();

    const activities = sortedByLatestDate(
      person.activities.filter(
        (item) =>
          membership.activity.has(item.id) &&
          itemInQuarter(item, "activity", quarter) &&
          matchesSearch(item, state.activitySearchTerm)
      ),
      "activity",
      quarter
    );
    const goals = sortedByLatestDate(
      person.goals.filter(
        (item) =>
          membership.goal.has(item.id) &&
          itemInQuarter(item, "goal", quarter) &&
          matchesSearch(item, state.goalSearchTerm)
      ),
      "goal",
      quarter
    );

    renderCards(
      el.activitiesList,
      activities,
      "activity",
      animate,
      quarter,
      state.activitySearchTerm
    );
    renderCards(el.goalsList, goals, "goal", animate, quarter, state.goalSearchTerm);

    el.activitiesCount.textContent = String(activities.length);
    el.goalsCount.textContent = String(goals.length);
    if (announce) {
      el.liveRegion.textContent = `${person.name}, ${
        outcome.label
      }, ${quarter.label}. ${plural(
        activities.length,
        "activity",
        "activities"
      )} and ${plural(goals.length, "goal", "goals")}.`;
    }
  }

  function renderCards(list, items, kind, animate, quarter, query) {
    list.replaceChildren();
    list.classList.toggle("is-refreshing", animate && items.length > 0);

    if (!items.length) {
      const empty = document.createElement("li");
      empty.className = "evidence-empty";
      const plural = kind === "activity" ? "activities" : "goals";
      empty.textContent = query
        ? `No ${plural} match “${query}” in ${quarter.label}.`
        : `No ${plural} for this outcome in ${quarter.label}.`;
      list.append(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item, index) => {
      const card = document.createElement("li");
      card.className = "evidence-card";
      card.style.setProperty("--row-index", String(Math.min(index, 5)));

      const meta = document.createElement("div");
      meta.className = "evidence-card__meta";

      const date = document.createElement("time");
      const latest = latestDateInQuarter(item, kind, quarter);
      date.dateTime = latest;
      date.textContent = formatDate(latest);

      meta.append(date);

      const title = document.createElement("h4");
      title.className = "evidence-card__title";
      title.textContent = item.title;

      const description = document.createElement("p");
      description.className = "evidence-card__desc";
      description.textContent = item.description;

      card.append(meta, title, description);
      fragment.append(card);
    });

    list.append(fragment);
  }

  function renderLibrary() {
    const person = currentPerson();
    const quarter = currentQuarter();
    const membership = currentEvidence();
    const kind = dialogKind;
    const source = kind === "activity" ? person.activities : person.goals;

    const items = sortedByLatestDate(
      source.filter(
        (item) =>
          itemInQuarter(item, kind, quarter) &&
          matchesSearch(item, librarySearchTerm)
      ),
      kind,
      quarter
    );

    const matching = librarySearchTerm
      ? ` matching “${librarySearchTerm}”`
      : "";

    el.dialogTitle.textContent = kind === "activity" ? "Add activity" : "Add goal";
    el.dialogSubtitle.textContent = `${person.name} · ${currentOutcome().label}`;
    el.libraryHint.textContent =
      kind === "activity"
        ? `Showing activities from ${quarter.label} (${quarter.range})${matching}.`
        : `Showing goals with progress in ${quarter.label} (${quarter.range})${matching}.`;
    el.libraryGroupTitle.textContent =
      kind === "activity" ? "Activities" : "Goals";
    el.libraryGroupCount.textContent = String(items.length);

    renderLibraryRows(el.libraryList, items, kind, membership, quarter);
    updateLibraryCount();
  }

  function renderLibraryRows(list, items, kind, membership, quarter) {
    if (!items.length) {
      const empty = document.createElement("li");
      empty.className = "library-empty";
      const plural = kind === "activity" ? "activities" : "goals";
      empty.textContent = librarySearchTerm
        ? `No ${plural} match “${librarySearchTerm}” in ${quarter.label}.`
        : kind === "activity"
          ? `No activities in ${quarter.label}.`
          : `No goals with progress in ${quarter.label}.`;
      list.replaceChildren(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const checked = membership[kind].has(item.id);

      const listItem = document.createElement("li");
      listItem.className = "library-item";

      const label = document.createElement("label");
      label.className = `library-row${checked ? " is-checked" : ""}`;

      const input = document.createElement("input");
      input.type = "checkbox";
      input.className = "task-check";
      input.checked = checked;
      input.dataset.id = item.id;
      input.dataset.kind = kind;

      const text = document.createElement("span");
      text.className = "library-row__text";

      const meta = document.createElement("span");
      meta.className = "library-row__meta";

      if (kind === "goal") {
        const metaLabel = document.createElement("span");
        metaLabel.textContent = "Progressed";
        meta.append(metaLabel);
      }

      const date = document.createElement("time");
      const latest = latestDateInQuarter(item, kind, quarter);
      date.dateTime = latest;
      date.textContent = formatDate(latest);

      meta.append(date);

      const title = document.createElement("span");
      title.className = "library-row__title";
      title.textContent = item.title;

      const description = document.createElement("span");
      description.className = "library-row__desc";
      description.textContent = item.description;

      text.append(meta, title, description);

      const rowState = document.createElement("span");
      rowState.className = "library-row__state";
      rowState.textContent = "Added";
      rowState.setAttribute("aria-hidden", "true");

      label.append(input, text, rowState);
      listItem.append(label);
      fragment.append(listItem);
    });

    list.replaceChildren(fragment);
  }

  function updateLibraryCount() {
    const count = el.dialog.querySelectorAll(".task-check:checked").length;
    el.libraryCount.textContent = `${count} in evidence`;
  }

  function openLibrary(kind) {
    dialogKind = kind;
    librarySearchTerm = "";
    el.librarySearchInput.value = "";
    el.librarySearchClear.hidden = true;
    el.librarySearchInput.placeholder =
      kind === "activity" ? "Search activities" : "Search goals";
    lastDialogTrigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    renderLibrary();
    el.dialog.classList.remove("is-closing");
    el.dialog.showModal();
    document.body.classList.add("dialog-open");

    window.requestAnimationFrame(() => {
      el.dialogBody.scrollTop = 0;
      el.librarySearchInput.focus({ preventScroll: true });
    });
  }

  function requestCloseDialog() {
    if (!el.dialog.open || el.dialog.classList.contains("is-closing")) return;

    const finish = () => {
      el.dialog.classList.remove("is-closing");
      el.dialog.close();
      document.body.classList.remove("dialog-open");
      if (lastDialogTrigger && document.contains(lastDialogTrigger)) {
        lastDialogTrigger.focus();
      }
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      el.dialog.removeEventListener("animationend", onAnimationEnd);
      finish();
    };
    const onAnimationEnd = (event) => {
      if (event.target === el.dialog) done();
    };

    el.dialog.classList.add("is-closing");
    el.dialog.addEventListener("animationend", onAnimationEnd);
    window.setTimeout(done, 260);
  }

  el.dialogBody.addEventListener("change", (event) => {
    const input = event.target.closest("input.task-check");
    if (!input) return;

    const membership = currentEvidence();
    const kind = input.dataset.kind;
    const id = input.dataset.id;

    if (input.checked) membership[kind].add(id);
    else membership[kind].delete(id);

    const row = input.closest(".library-row");
    if (row) row.classList.toggle("is-checked", input.checked);

    input.classList.remove("is-just-checked");
    void input.offsetWidth;
    input.classList.add("is-just-checked");

    updateLibraryCount();
    updateOutcomeMenuMeta();
    renderEvidence({ animate: false, announce: false });
  });

  el.dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    requestCloseDialog();
  });

  el.dialog.addEventListener("click", (event) => {
    if (event.target === el.dialog) requestCloseDialog();
  });

  el.dialog.addEventListener("close", () => {
    el.dialog.classList.remove("is-closing");
    document.body.classList.remove("dialog-open");
  });

  el.dialogClose.addEventListener("click", requestCloseDialog);
  el.dialogDone.addEventListener("click", requestCloseDialog);

  el.addButtons.forEach((button) => {
    button.addEventListener("click", () => openLibrary(button.dataset.kind));
  });

  el.outcomeComplete.addEventListener("click", openCompleteDialog);
  el.completeReasonField.addEventListener("input", () => {
    el.completeConfirm.disabled = !el.completeReasonField.value.trim();
  });
  el.completeConfirm.addEventListener("click", confirmCompletion);
  el.completeCancel.addEventListener("click", () => closeCompleteDialog());
  el.completeClose.addEventListener("click", () => closeCompleteDialog());
  el.completeDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeCompleteDialog();
  });
  el.completeDialog.addEventListener("click", (event) => {
    if (event.target === el.completeDialog) closeCompleteDialog();
  });
  el.completeDialog.addEventListener("close", () => {
    el.completeDialog.classList.remove("is-closing");
    if (!el.dialog.open) document.body.classList.remove("dialog-open");
  });

  el.activitiesSearchInput.addEventListener("input", () => {
    state.activitySearchTerm = el.activitiesSearchInput.value.trim();
    el.activitiesSearchClear.hidden = state.activitySearchTerm.length === 0;
    renderEvidence({ animate: false, announce: false });
  });
  el.activitiesSearchClear.addEventListener("click", () => {
    el.activitiesSearchInput.value = "";
    state.activitySearchTerm = "";
    el.activitiesSearchClear.hidden = true;
    renderEvidence({ animate: false, announce: false });
    el.activitiesSearchInput.focus();
  });

  el.goalsSearchInput.addEventListener("input", () => {
    state.goalSearchTerm = el.goalsSearchInput.value.trim();
    el.goalsSearchClear.hidden = state.goalSearchTerm.length === 0;
    renderEvidence({ animate: false, announce: false });
  });
  el.goalsSearchClear.addEventListener("click", () => {
    el.goalsSearchInput.value = "";
    state.goalSearchTerm = "";
    el.goalsSearchClear.hidden = true;
    renderEvidence({ animate: false, announce: false });
    el.goalsSearchInput.focus();
  });

  el.librarySearchInput.addEventListener("input", () => {
    librarySearchTerm = el.librarySearchInput.value.trim();
    el.librarySearchClear.hidden = librarySearchTerm.length === 0;
    renderLibrary();
  });
  el.librarySearchClear.addEventListener("click", () => {
    el.librarySearchInput.value = "";
    librarySearchTerm = "";
    el.librarySearchClear.hidden = true;
    renderLibrary();
    el.librarySearchInput.focus();
  });

  el.quarterInfoButton.addEventListener("click", toggleQuarterInfo);
  el.quarterInfoClose.addEventListener("click", () =>
    closeQuarterInfo({ returnFocus: true })
  );
  el.quarterInfo.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeQuarterInfo({ returnFocus: true });
    }
  });

  document.addEventListener(
    "pointerdown",
    (event) => {
      if (infoOpen && !el.quarterInfoWrap.contains(event.target)) {
        closeQuarterInfo();
      }
    },
    true
  );

  function setupTabs() {
    const tabs = Array.from(document.querySelectorAll(".app-tab"));
    const tablist = document.querySelector(".app-tabs");

    const activate = (view, { focusTab = false } = {}) => {
      tabs.forEach((tab) => {
        const isActive = tab.id === `tab-${view}`;
        tab.setAttribute("aria-selected", String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      el.userView.hidden = view !== "user";
      el.adminView.hidden = view !== "admin";

      if (view === "admin") {
        renderAdmin();
        document.title = "Outcomes against target — Mahitahi Outcomes Tool";
      } else {
        document.title = `${portfolioHeading(currentPerson())} — Mahitahi Outcomes Tool`;
      }

      window.scrollTo(0, 0);
      if (focusTab) {
        const activeTab = tabs.find((tab) => tab.id === `tab-${view}`);
        if (activeTab) activeTab.focus();
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activate(tab.id.replace("tab-", "")));
    });

    tablist.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(document.activeElement);
      if (index === -1) return;

      let next = -1;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = tabs.length - 1;
      }

      if (next !== -1) {
        event.preventDefault();
        const tab = tabs[next];
        activate(tab.id.replace("tab-", ""), { focusTab: true });
      }
    });
  }

  function renderAdmin() {
    if (adminRendered) return;
    adminRendered = true;

    const chart = el.adminChart;
    chart.replaceChildren();

    const head = document.createElement("div");
    head.className = "chart-head";
    ["Outcome", "Score (%)", "Q4"].forEach((text, index) => {
      const span = document.createElement("span");
      span.textContent = text;
      if (index === 2) span.className = "chart-head__latest";
      head.append(span);
    });

    const main = document.createElement("div");
    main.className = "chart-main";
    const labels = document.createElement("div");
    labels.className = "chart-labels";
    const plotColumn = document.createElement("div");
    plotColumn.className = "chart-plot-column";
    const latest = document.createElement("div");
    latest.className = "chart-latest-col";

    const gridlines = document.createElement("div");
    gridlines.className = "chart-gridlines";
    [0, 25, 50, 100].forEach((value) => {
      const line = document.createElement("span");
      line.className = "chart-gridline";
      line.style.left = `${value}%`;
      gridlines.append(line);
    });

    const target = document.createElement("div");
    target.className = "chart-target";
    target.style.left = `${ADMIN_TARGET}%`;

    const plotRows = document.createElement("div");
    plotRows.className = "chart-plot-rows";

    OUTCOMES.forEach((outcome, outcomeIndex) => {
      const values = ADMIN_SCORES[outcome.id];
      if (!values) return;

      const labelRow = document.createElement("div");
      labelRow.className = "chart-label-row";
      labelRow.textContent = `${outcomeIndex + 1}. ${outcome.label}`;

      const plotRow = document.createElement("div");
      plotRow.className = "chart-plot-row";

      const connector = document.createElement("span");
      connector.className = "chart-connector";
      connector.style.left = `${values[0]}%`;
      connector.style.width = `${values[3] - values[0]}%`;
      plotRow.append(connector);

      values.forEach((value, index) => {
        const point = document.createElement("span");
        point.className = `chart-point chart-point--q${index + 1}`;
        point.style.left = `${value}%`;
        point.tabIndex = 0;
        point.setAttribute("role", "img");
        point.setAttribute(
          "aria-label",
          `${outcome.label}, ${ADMIN_QUARTERS[index].label}: ${value} percent, target ${ADMIN_TARGET} percent`
        );
        point.dataset.outcome = outcome.label;
        point.dataset.quarter = ADMIN_QUARTERS[index].label;
        point.dataset.value = `${value}%`;
        point.dataset.target = `${ADMIN_TARGET}%`;

        point.textContent = ADMIN_QUARTERS[index].key;
        plotRow.append(point);
      });

      const latestRow = document.createElement("div");
      latestRow.className = "chart-latest-row";
      latestRow.textContent = `${values[3]}% · ${values[3]} / ${ADMIN_TARGET}`;

      labels.append(labelRow);
      plotRows.append(plotRow);
      latest.append(latestRow);
    });

    plotColumn.append(gridlines, target, plotRows);
    main.append(labels, plotColumn, latest);

    const axis = document.createElement("div");
    axis.className = "chart-axis";
    const axisLabel = document.createElement("span");
    const axisPlot = document.createElement("div");
    axisPlot.className = "chart-axis__plot";
    [0, 25, 50, 75, 100].forEach((value) => {
      const tick = document.createElement("span");
      tick.textContent = String(value);
      axisPlot.append(tick);
    });
    const axisLatest = document.createElement("span");
    axis.append(axisLabel, axisPlot, axisLatest);

    chart.append(head, main, axis);
    renderAdminTable();
  }

  function renderAdminTable() {
    const wrap = el.adminTableWrap;
    const table = document.createElement("table");
    table.className = "admin-table";

    const caption = document.createElement("caption");
    caption.textContent = "Illustrative quarterly score; target 75.";
    table.append(caption);

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["Outcome", "Q1", "Q2", "Q3", "Q4", "Target"].forEach((text) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = text;
      headRow.append(th);
    });
    thead.append(headRow);

    const tbody = document.createElement("tbody");
    OUTCOMES.forEach((outcome, outcomeIndex) => {
      const values = ADMIN_SCORES[outcome.id];
      if (!values) return;
      const row = document.createElement("tr");
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = `${outcomeIndex + 1}. ${outcome.label}`;
      row.append(th);
      values.forEach((value) => {
        const td = document.createElement("td");
        td.textContent = String(value);
        row.append(td);
      });
      const target = document.createElement("td");
      target.textContent = String(ADMIN_TARGET);
      row.append(target);
      tbody.append(row);
    });

    table.append(thead, tbody);
    wrap.replaceChildren(table);
  }

  function showChartTooltip(point) {
    const tooltip = el.chartTooltip;
    const title = document.createElement("strong");
    title.textContent = point.dataset.outcome;
    const line = document.createElement("span");
    line.textContent = `${point.dataset.quarter} · ${point.dataset.value} · ${point.dataset.value.replace("%", "")} / ${String(ADMIN_TARGET)} target`;
    tooltip.replaceChildren(title, line);
    tooltip.hidden = false;

    const rect = point.getBoundingClientRect();
    const half = tooltip.offsetWidth / 2;
    const left = Math.min(
      Math.max(rect.left + rect.width / 2, half + 8),
      window.innerWidth - half - 8
    );
    tooltip.style.left = `${left}px`;

    if (rect.top < 100) {
      tooltip.style.top = `${rect.bottom + 8}px`;
      tooltip.style.transform = "translate(-50%, 0)";
    } else {
      tooltip.style.top = `${rect.top - 8}px`;
      tooltip.style.transform = "translate(-50%, -100%)";
    }
  }

  function hideChartTooltip() {
    el.chartTooltip.hidden = true;
  }

  function setupAdminControls() {
    el.adminTableToggle.addEventListener("click", () => {
      adminTableOpen = !adminTableOpen;
      el.chartScroll.hidden = adminTableOpen;
      el.adminTableWrap.hidden = !adminTableOpen;
      el.adminTableToggle.setAttribute("aria-pressed", String(adminTableOpen));
      el.adminTableToggleLabel.textContent = adminTableOpen
        ? "View chart"
        : "View table";
      hideChartTooltip();
    });

    el.adminChart.addEventListener("pointerover", (event) => {
      const point = event.target.closest(".chart-point");
      if (point) showChartTooltip(point);
    });
    el.adminChart.addEventListener("pointerout", (event) => {
      if (event.target.closest(".chart-point")) hideChartTooltip();
    });
    el.adminChart.addEventListener("focusin", (event) => {
      const point = event.target.closest(".chart-point");
      if (point) showChartTooltip(point);
    });
    el.adminChart.addEventListener("focusout", (event) => {
      if (event.target.closest(".chart-point")) hideChartTooltip();
    });
    window.addEventListener("scroll", hideChartTooltip, true);
  }

  function init() {
    buildMenus();
    setupPicker(
      "person",
      document.querySelector('[data-picker="person"]'),
      el.personTrigger,
      el.personMenu
    );
    setupPicker(
      "outcome",
      document.querySelector('[data-picker="outcome"]'),
      el.outcomeTrigger,
      el.outcomeMenu
    );
    setupPicker(
      "quarter",
      document.querySelector('[data-picker="quarter"]'),
      el.quarterTrigger,
      el.quarterMenu
    );

    updateSelected("person", state.personId);
    updateSelected("outcome", state.outcomeId);
    updateSelected("quarter", state.quarterId);
    updatePersonChrome();
    updatePortfolioTitle();
    updateOutcomeCopy();
    updateQuarterChrome();
    updateCompletionControl();
    updateOutcomeMenuMeta();
    renderEvidence();
    setupTabs();
    setupAdminControls();
    document.title = `${portfolioHeading(currentPerson())} — Mahitahi Outcomes Tool`;
  }

  init();
})();

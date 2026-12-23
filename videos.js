/*
  Every video on the page is listed here. This is the only file to change.

  To add a video: copy one line, paste it at the top of its event, and change the parts.
    id       the YouTube letters after youtu.be/ or watch?v=
    drive    only for a finished video that isn't on YouTube yet: the letters after /file/d/ in
             its Google Drive link. The file must be shared as "Anyone with the link".
    thumb    only with drive: a short name for the picture, like "maurice" for thumbs/maurice.jpg
    name     what shows under the picture
    line     the tagline on the thumbnail (leave "" if there is none)
    about    the blurb from YouTube (leave "" if there is none, never make one up)
    secs     how long it is, in seconds
    topics   any of: loss, hard, cared, group, sharing
    pick     optional: true puts ** before the name, for the ones Mark says are good for leaders to use
    note     optional: a heads up shown in bold under the blurb, like for sensitive content
    button   optional: "top-right" moves the play button if it covers words
    month    only with drive: when it goes on YouTube, like "July 2027". Leave it out if you don't know.
  Then save the thumbnail as thumbs/<id>.jpg, or thumbs/<thumb>.jpg (960 x 540).

  WHEN A DRIVE VIDEO GOES ON YOUTUBE: change  drive: "..."  to  id: "<YouTube letters>".
  That one change swaps the player and brings back the "Copy YouTube link" button (until then it says "Will be posted on YouTube in July 2027", or "soon" with no month).
  Leave thumb alone, and save the real thumbnail over thumbs/<thumb>.jpg.
  Then run  python3 publish.py --check  to see that every video opens.

  SHORTS go inside their own story's line, in  shorts: [ ... ]  and show as tiny pictures under its video.
    file     a Short that isn't on YouTube yet: a small copy saved in page/shorts/ (720 x 1280)
    thumb    its picture, thumbs/<thumb>.jpg (360 x 640)
  When a Short goes on YouTube, change  file: "..."  to  id: "<YouTube letters>"  and delete the file.
*/
window.TESTIMONIES = {
  topics: {
    loss: "Losing someone",
    hard: "Hard times",
    cared: "Someone who cared",
    group: "Starting a group at school",
    sharing: "Sharing their faith"
  },

  /* Extra words the search understands for a topic. */
  alsoFind: { loss: "grief grieving loss death died" },

  /* The big one at the top of the page. Use the name of any video below. */
  newest: "Alexis's Story",

  events: [
    { title: "Orlando 2026", videos: [
      { id: "V4xBQLrBckg", name: "Alexis's Story", line: "compassion led her home", secs: 221, topics: ["loss", "cared"],
        about: "Alexis first showed up to Cru for the free pizza, but it was a teacher crying with her after her mom died that showed her who Jesus really is.",
        shorts: [
          { file: "shorts/alexis-1.mp4", thumb: "alexis-short-1", name: "Free pizza", secs: 26 },
          { file: "shorts/alexis-2.mp4", thumb: "alexis-short-2", name: "The hospital room", secs: 50 },
          { file: "shorts/alexis-3.mp4", thumb: "alexis-short-3", name: "A teacher's compassion", secs: 36 },
          { file: "shorts/alexis-4.mp4", thumb: "alexis-short-4", name: "If Jesus gave you that", secs: 21 },
          { file: "shorts/alexis-5.mp4", thumb: "alexis-short-5", name: "Right in front of me", secs: 31 }
        ] },
      { drive: "1tuXDBxKpczitduSM63UZY_MgsDI72zJO", thumb: "brendan", name: "Brendan's Story", line: "", secs: 248, topics: ["hard"],
        about: "" }
    ]},
    { title: "More from 2026", videos: [
      { drive: "1HIZjfJB0QO3Qe99-FrCws1kDcGp_8V1h", thumb: "milena", name: "Milena's Story", line: "", secs: 293, topics: ["hard"],
        about: "" }
    ]},
    { title: "Texas Fastbreak 2026", videos: [
      { id: "O-a2JbIFmAQ", name: "Nathan's Story", pick: true, line: "from people pleaser to purpose", secs: 161, topics: ["cared"],
        about: "Nathan grew up in church his whole life and still felt completely empty, until a persistent friend dragged him to Cru and everything changed." },
      { id: "J69qBAiHUGk", name: "Jordan's Story", line: "a life filled differently", secs: 176, topics: ["hard"],
        about: "Jordan felt like nothing mattered, and then one summer camp moment changed how she saw everything." },
      { id: "xWmrh8HqAI4", name: "Isaac's Story", line: "from striving to surrender", secs: 179, topics: [],
        about: "" },
      { id: "gdGw9gyxi88", name: "Peyton's Story", pick: true, line: "finding hope in Jesus", secs: 238, topics: ["loss", "hard", "cared"],
        about: "Peyton grew up in a broken home, lost her grandmother, and hit her lowest point, then a fellow student in science class said four words that changed everything." },
      { id: "LOZ7hBum5bA", name: "Angel's Story", pick: true, line: "welcomed when he needed it most", secs: 176, topics: ["hard", "cared"],
        about: "Angel was lonely, depressed, and ready to give up the day a student at the Cru lunch table handed him a little paper invitation." },
      { drive: "14fnK_PNikQmFYNQ7Ng8esoOkRceGWaii", thumb: "maurice", month: "July 2027", name: "Maurice Sanders' Story", line: "", secs: 171, topics: [],
        about: "" }
    ]},
    { title: "Getaway 2025", videos: [
      { id: "w8HxGnmiCuc", name: "Caroline and Daniel's Story", line: "faith in action", secs: 198, topics: ["group"],
        about: "Caroline and Daniel share how stepping out to start a Cru group at their school led to deep friendships, new faith, and a stronger walk with Jesus." },
      { id: "0_sbQaiQQpY", name: "Sawyer's Story", pick: true, line: "one step changed everything", secs: 182, topics: ["group", "sharing"],
        about: "A Chick-fil-A lunch on the bleachers turned into six Bible studies and dozens of students following Jesus, all because one freshman said yes to God's call." },
      { id: "Ox86bXdAjvo", name: "Carson's Story", pick: true, line: "walking toward purpose", secs: 170, topics: ["loss", "cared"],
        about: "When Carson lost his mom, he felt like life had no purpose. But through Cru, a caring mentor, and a trip to Getaway, he discovered that God was still pursuing him." },
      { id: "bwiOQ-kCR9g", name: "Canaan's Story", pick: true, line: "courage through Christ", secs: 215, topics: ["sharing"],
        about: "A student who once feared speaking because of a stutter discovers how God uses their voice to share His love and lead others through Cru." },
      { id: "Q5Vl-493UBQ", name: "Jane's Story", line: "strengthened through hardship", secs: 195, topics: ["hard"],
        about: "Her story is a reminder that even in the darkest seasons, God builds something beautiful: faith, friendship, and the kind of strength that only comes from Him." },
      { id: "itioex-4ygs", name: "Abby's Story", line: "a heart for missions", secs: 118, topics: ["sharing"],
        about: "Abby, a high school sophomore, overcomes fear and fundraising doubts to join a life-changing mission trip to Zimbabwe that deepens her passion for sharing the gospel." },
      { id: "lZ9CeGl45Bk", name: "Jarethzy's Story", line: "grief that led to purpose", secs: 235, topics: ["hard"],
        about: "Jarethzy shares how Jesus healed her identity, gave her community through Cru, and turned her story into hope for others.",
        note: "This one has some sensitive content, so please be careful if you share it." }
    ]},
    { title: "Florida Fastbreak 2025", videos: [
      { id: "KlFeWxbX1Ec", name: "Sophia and Tammy's Story", pick: true, line: "building something bigger", secs: 162, topics: ["group"],
        about: "Sophia and Tammy wanted to make a difference in their high school. Cru helped them do that." },
      { id: "hU2hcGNT-oM", name: "Jan's Story", pick: true, line: "", secs: 173, topics: ["group"],
        about: "Jan prayed for someone to reach her students, then realized God was calling her to start a Cru club that's now changing lives." },
      { id: "Xhhhm_XKqnY", name: "Jasmine's Story", line: "bringing hope onto campus", secs: 147, topics: ["sharing"],
        about: "Jasmine joined a Cru outreach at a public high school and discovered the power of meeting students where they are, with pizza, conversation, and the hope of Jesus." }
    ]},
    { title: "Getaway 2024", videos: [
      { id: "PR99N1yPt2k", name: "Joseph's Story", pick: true, line: "finding hope in the dark", secs: 250, topics: ["hard", "cared"],
        about: "Joseph's life was touched deeply by the love of Jesus and people in his life who cared enough to invest in Him." },
      { id: "s0w64bX-CBI", name: "Finney's Story", line: "finding what truly matters", secs: 209, topics: ["sharing"],
        about: "Finney found faith and purpose through Cru, transforming from a success-driven student to a leader focused on sharing God's love and living for His glory." },
      { id: "VxZIFXJReg4", name: "Chance's Story", line: "growing deeper roots", secs: 125, topics: ["sharing"],
        about: "Chance's sister's miraculous recovery deepened his faith, and through Cru he was inspired to share the gospel confidently." },
      { id: "6cLtiG1X8m0", name: "Daniel's Story", line: "turning conviction into action", secs: 149, topics: ["hard"],
        about: "Daniel was caught in a rocky party culture until a powerful verse and a bold decision led him to turn his life around, and inspire others to do the same." },
      { id: "HERRcc1uV1A", name: "Matthew's Story", pick: true, line: "rebuilding what was broken", secs: 370, topics: ["hard", "cared"],
        about: "Matthew was lost in anger and addiction until a friend's encouragement changed everything." },
      { id: "5qZUKd0_syw", name: "Jaclyn's Story", line: "peace where anxiety lived", secs: 364, topics: ["hard"],
        about: "Jaclyn struggled with anxiety until a Bible study with Cru led her to find the peace she'd been missing through God." },
      { id: "_uZW0u5DSm0", name: "Sydney's Story", line: "grief that led to purpose", secs: 436, topics: ["loss", "group"],
        about: "After losing her father, Sydney found strength in faith and founded a Cru chapter at her school to bring others hope and purpose in God." },
      { id: "FLohrdoyQ3k", name: "Lauren's Story", line: "carrying hope through loss", secs: 416, topics: ["loss", "group"],
        about: "Lauren's journey of loss and faith led her to start Cru at her high school, where she now helps others find comfort and hope in God." },
      { id: "9uEENYlten4", name: "Lucas's Story", line: "learning to trust again", secs: 208, topics: ["loss", "sharing"],
        about: "Lucas found hope and purpose through Cru after a period of loss and spiritual stagnation, leading him to share his faith and inspire others in high school." }
    ]},
    { title: "Older testimony videos", videos: [
      { id: "LXtJ3AGqFL4", name: "Alondra's Story", line: "pouring life into others", secs: 270, topics: ["hard"],
        about: "At her lowest point, Alondra met God at a Cru Fastbreak event and discovered a new identity grounded in His love instead of her performance." },
      { id: "1avwOSUbRaM", name: "Christina's Story", line: "", secs: 227, topics: ["hard", "sharing"],
        about: "After growing up in foster care, Christina found belonging through Cru, discovered her purpose on a mission trip to Hungary, and now leads a Bible study for her cross-country team." }
    ]},
    { title: "More from Cru High School", videos: [
      { id: "mt_Qt7eCalY", name: "They Will Remember Jesus", line: "the Holberg story", button: "top-right", secs: 314, topics: ["loss"],
        about: "After losing their dad, three siblings discovered that the same community that shaped their faith could become the place where God turned their grief into purpose." },
      { id: "H6Ge_0hpYfA", name: "Getaway Promo Video", line: "", secs: 116, topics: [],
        about: "Cru is here to help teenagers grow in their relationship with God and with others. Come join us and make a difference!" },
      { id: "LHpqQx-7WzM", name: "Become a Cru Apprentice", line: "", secs: 188, topics: [],
        about: "" }
    ]}
  ]
};

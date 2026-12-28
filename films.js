// one line per film. add a line and it hangs on the wall: the card prints itself. toy = its toy in a/packs; leave it out and the pack gets the standard one.
// page = its own page under /films/, the id if left out (tools/content.mjs has the words of it). page:false = no page yet, it only plays here
// line = the small words at the bottom right, "Launch film" if left out. use, odd = the two lines on the shelf label under the pack: who it helps, and what no other film has
// the last hook always holds an empty pack for the next client, and a yellow sign takes the hooks beside it that are still free: both by themselves
window.FILMS=[
  {id:"koido",title:"Koido",kind:"To-do app",color:"#ffffff",ink:"#d3220b",toy:"koido",use:"to-do and productivity apps",odd:"64 tasks swim up as koi. You only catch one."},
  {id:"faceup",title:"Faceup",kind:"Task board",color:"#101218",ink:"#ffffff",toy:"faceup",use:"project and team tools",odd:"84 cards build every shape in it, from ? to done."},
  {id:"fanal",title:"Fanal",kind:"File search",color:"#d8ff2a",ink:"#101f6e",toy:"fanal",use:"search and AI tools",odd:"Files are paper butterflies. Search is a light."},
  {id:"bloomday",title:"Bloomday",kind:"Week planner",color:"#ff8fb0",ink:"#3b0420",toy:"bloomday",use:"calendars and planners",odd:"One drag turns a full Monday into tulip fields."},
  {id:"clew",title:"Clew",kind:"Analytics",color:"#f7e7cf",ink:"#b5140a",toy:"clew",use:"analytics and developer tools",odd:"One red thread leads from the bad number to the cause."},
  {id:"placket",title:"Placket",kind:"Meeting notes",color:"#b9a4ff",ink:"#170b33",toy:"placket",use:"meeting and note-taking tools",odd:"The whole product is one zip, closed in one pull."},
  {id:"mild",title:"Mild",kind:"Inbox",color:"#ffc39a",ink:"#1a2a55",toy:"mild",use:"inbox and assistant apps",odd:"Messages fall as snow. You set how warm it is."},
  {id:"slotted",title:"Slotted",kind:"Scheduling",color:"#35d998",ink:"#14103a",toy:"slotted",use:"scheduling and booking apps",odd:"Six calendars, one gap, one pink block that fits."},
  {id:"softwear",title:"Softwear",kind:"Qualitide",line:"Brand film",color:"#ffd21c",ink:"#1b35c9",toy:"softwear",use:"brands that sell something invisible",odd:"Software gets dressed in the sea and the sky."},
  {id:"pingless",title:"Pingless",kind:"Notifications",color:"#2f74f2",ink:"#ffffff",toy:"pingless",use:"focus and notification apps",odd:"A bell under glass. You hear the quiet."},
  {id:"coinvale",title:"Coinvale",kind:"Payouts",color:"#ff8a1f",ink:"#2b0f5c",toy:"coinvale",use:"payments and finance apps",odd:"One coin plays the money, the sunrise and the key."},
  {id:"space",title:"Space",kind:"Headspace, unofficial",line:"Concept film",color:"#b7cdfb",ink:"#a80f6b",toy:"space",use:"wellness brands with a character",odd:"A small worry learns what the space bar is for."},
  {id:"replynobody",page:"reply-nobody",title:"Reply Nobody",kind:"Gmail, unofficial",line:"Concept film",color:"#e0202b",ink:"#ffffff",toy:"nobody",use:"brands with a sense of humour",odd:"The word nobody, taken seriously."},
  {id:"allone",page:"all-one",title:"All One",kind:"Discord, unofficial",line:"Concept film",color:"#4b22e8",ink:"#ff9a2e",toy:"allone",use:"communities and chat apps",odd:"An orange turns alone into all one."}
];
// the month in the blister, one line per reel. the first eight are in the pack, and the monthly page shows all of them. put a new one on top
// about = one sentence under it on the monthly page. use, odd = who it is for, and what no other reel has. color, ink = the room around it while it plays
window.REELS=[
  {id:"goldfish",title:"Goldfish",about:"They say a goldfish forgets you in three seconds. This one got hired for its memory.",use:"AI assistants and anything that remembers",odd:"A goldfish makes the pitch. What you tell him grows on him as a scale.",color:"#d42f1c",ink:"#ffffff"},
  {id:"umbrella",title:"Umbrella",about:"“Hat on a stick, for rain.” An app finds the word for it.",use:"language, writing and search apps",odd:"It plays on the tip of her tongue, where the lost word is waiting.",color:"#ff7a1a",ink:"#0b0b0b"},
  {id:"pillow-talk",title:"Pillow talk",about:"The shop and the warehouse have shared a bed for nine years. An app gets them talking.",use:"online shops and the tools behind them",odd:"The shop and the warehouse are a married couple with computers for heads.",color:"#2a1560",ink:"#ffb3f2"},
  {id:"yep",title:"Yep.",about:"He says yes to everything. An app reads the terms before he nods.",use:"privacy, legal and AI reading tools",odd:"The man who says yes to everything is a nodding dashboard figure.",color:"#ff3d8b",ink:"#0b0b0b"},
  {id:"kevin",title:"Kevin",about:"A punching bag works in customer support. An app takes the shouting out.",use:"customer support and help desks",odd:"The support agent is a punching bag with a headset and a name tag.",color:"#ffc42e",ink:"#0b0b0b"},
  {id:"leaving-since-1979",title:"Leaving since 1979",about:"The man on the exit sign has been leaving for 47 years. At six, a whole office goes with him.",use:"calendar, focus and work-life apps",odd:"The hero is the man on the exit sign.",color:"#19d160",ink:"#0b0b0b"},
  {id:"almost",title:"Almost",about:"Half a room, painted four years ago. An app gives her the next ten minutes of it.",use:"habit and hobby apps",odd:"Whatever is unfinished is half photo, half pen drawing.",color:"#2a3fc4",ink:"#ffffff"},
  {id:"remind-me-tomorrow",title:"Remind me tomorrow",about:"One small click, every day for three years. It turns into a cathedral.",use:"software updates, and brands that can laugh about them",odd:"Every click on “Remind me tomorrow” is a brick. It takes 1,096.",color:"#4aa8ff",ink:"#0b0b0b"}
];
// the whole film with its music, a few silent seconds that play by themselves, and the cover
for(const r of window.REELS) Object.assign(r,{src:`reels/${r.id}.mp4`,loop:`reels/${r.id}-loop.mp4`,poster:`reels/${r.id}.webp`});

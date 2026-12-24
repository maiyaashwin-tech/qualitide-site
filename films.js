// one line per film. add a line and it hangs on the wall: the card prints itself. toy = its toy in a/packs; leave it out and the pack gets the standard one.
// line = the small words at the bottom right, "Launch film" if left out. the last hook always holds an empty pack for the next client, and a yellow sign takes the hooks beside it that are still free: both by themselves
window.FILMS=[
  {id:"softwear",title:"Softwear",kind:"Qualitide",line:"Brand film",color:"#ffd21c",ink:"#1b35c9",toy:"softwear"},
  {id:"space",title:"Space",kind:"Headspace, unofficial",line:"Concept film",color:"#b7cdfb",ink:"#a80f6b",toy:"space"},
  {id:"replynobody",title:"Reply Nobody",kind:"Gmail, unofficial",line:"Concept film",color:"#e0202b",ink:"#ffffff",toy:"nobody"},
  {id:"allone",title:"All One",kind:"Discord, unofficial",line:"Concept film",color:"#4b22e8",ink:"#ff9a2e",toy:"allone"},
  {id:"slotted",title:"Slotted",kind:"Scheduling",color:"#35d998",ink:"#14103a",toy:"slotted"},
  {id:"coinvale",title:"Coinvale",kind:"Payouts",color:"#ff8a1f",ink:"#2b0f5c",toy:"coinvale"},
  {id:"pingless",title:"Pingless",kind:"Notifications",color:"#2f74f2",ink:"#ffffff",toy:"pingless"},
  {id:"deepdive",title:"Deepdive",kind:"Analytics",color:"#eef12c",ink:"#16186a",toy:"deepdive"},
  {id:"huddleroom",title:"Huddle Room",kind:"Remote teams",color:"#15130f",ink:"#f3c983",toy:"huddleroom"},
  {id:"bloomday",title:"Bloomday",kind:"Planning",color:"#cfa8fa",ink:"#0b0b0b",toy:"bloomday"},
  {id:"morrow",title:"Morrow",kind:"Skincare",color:"#ffb38a",ink:"#0f4a40",toy:"morrow"},
  {id:"alderrise",title:"Alder Rise",kind:"Property",color:"#1c5a2c",ink:"#f4efdf",toy:"alderrise"}
];
// the month in the blister: one line per reel. until there are eight, a reel can be shown twice, starting at another moment (at, in seconds)
window.REELS=[
  {src:"reels/pebble_w1.mp4",poster:"reels/pebble_w1.jpg"},
  {src:"reels/pebble_w2.mp4",poster:"reels/pebble_w2.jpg"},
  {src:"reels/pebble_w3.mp4",poster:"reels/pebble_w3.jpg"},
  {src:"reels/pebble_w4.mp4",poster:"reels/pebble_w4.jpg"},
  {src:"reels/pebble_w1.mp4",poster:"reels/pebble_w1b.jpg",at:9.5},
  {src:"reels/pebble_w2.mp4",poster:"reels/pebble_w2b.jpg",at:7.4},
  {src:"reels/pebble_w3.mp4",poster:"reels/pebble_w3b.jpg",at:9.6},
  {src:"reels/pebble_w4.mp4",poster:"reels/pebble_w4b.jpg",at:5.2}
];

// Coordinates in the SVG viewBox. Illustrative Figure 6 positions, not surveyed.
const site = {
  planId: 'C-2-E',
  api: null, // e.g. 'http://localhost:8000/api/v1'
  modules: [
    {id:'S1',room:'C207',x:196,y:72},{id:'S2',room:'C207',x:400,y:183},
    {id:'S3',room:'C208',x:471,y:72},{id:'S4',room:'C208',x:675,y:183},
    {id:'S5',room:'E1',x:183,y:337},{id:'S7',room:'E2',x:325,y:337},
    {id:'S6',room:'E3',x:660,y:288},{id:'S8',room:'COR',x:270,y:246}
  ],
  // id, title, zone, demo capacity, initial people, x, y, width, height
  rooms:[
    ['C207','CTIS-LAB2','Computer labs',26,21,160,45,275,166],
    ['C208','CTIS-LAB1','Computer labs',26,11,435,45,275,166],
    ['E1','Open study','Open study areas',6,5,161,281,133,79],
    ['E2','Open study','Open study areas',6,3,303,281,133,79],
    ['E3','Open study','Open study areas',6,1,536,274,137,79],
    ['COR','Corridor','Circulation',20,4,22,211,688,63]
  ].map(([id,name,zone,capacity,people,x,y,w,h])=>({id,name,zone,capacity,people,x,y,w,h}))
}

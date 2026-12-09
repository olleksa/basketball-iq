/* Basketball IQ — game data (language-independent).
   Texts for every id live in js/i18n/<lang>.js.

   Court: viewBox 0 0 500 400, the basket is at the top (250,40).
   u = our team (blue), t = opponents (red): [x, y, number, flags]
   flags: "y" = you, "b" = has the ball
   a = arrows [x1, y1, x2, y2, "m" run | "p" pass]
   s = "a" we attack | "d" we defend
   d = difficulty 1–3 (2 opens at level 3, 3 opens at level 6)
   src = idea source: dv (DeVenzio), kb (Kobe Bryant), cr (Kwame Alexander)
*/
window.BBIQ = window.BBIQ || {};

BBIQ.SCENARIOS = [
  {id:'look', sk:'vis', s:'a', d:1, src:'dv', card:'c1', c:1,
   u:[[400,200,'1','yb'],[235,75,'4'],[100,190,'2'],[250,300,'3']], t:[[385,165],[300,150],[120,165],[250,255]]},
  {id:'bounce', sk:'pass', s:'a', d:1, src:'dv', card:'c2', c:1,
   u:[[250,290,'1','yb'],[110,230,'2'],[400,230,'3'],[200,90,'5']], t:[[250,245],[130,190],[380,190],[215,115]]},
  {id:'backdoor', sk:'atk', s:'a', d:1, src:'dv', card:'c3', c:1,
   u:[[250,290,'1','b'],[95,215,'2','y'],[400,230,'3']], t:[[250,250],[135,240],[380,195]]},
  {id:'twoone', sk:'pass', s:'a', d:2, src:'dv', card:'c4', c:1,
   u:[[180,330,'1','yb'],[340,320,'2']], t:[[245,190]]},
  {id:'onetwo', sk:'def', s:'d', d:2, src:'dv', card:'c4', c:1,
   t:[[180,330,'','b'],[340,320]], u:[[250,175,'','y']]},
  {id:'trap', sk:'vis', s:'a', d:3, src:'dv', card:'c14', c:1,
   u:[[250,375,'1','yb'],[60,110,'2'],[440,110,'3'],[250,60,'5']], t:[[185,330],[315,330],[90,150],[410,150],[250,100]]},
  {id:'wide', sk:'atk', s:'a', d:2, src:'dv', card:'c13', c:1,
   u:[[420,170,'1','yb'],[100,200,'2'],[250,300,'3'],[160,70,'5']], t:[[395,200],[120,170],[250,255],[185,95]]},
  {id:'now', sk:'atk', s:'a', d:1, src:'dv', card:'c5', c:1,
   u:[[100,195,'2','yb'],[250,300,'1'],[400,220,'3']], t:[[215,125],[250,255],[380,190]], a:[[215,125,140,178,'m']]},
  {id:'ahead', sk:'def', s:'d', d:3, src:'dv', card:'c12', c:1,
   t:[[250,240,'','b'],[90,200],[410,200]], u:[[250,195,'','y'],[115,175],[385,175]]},
  {id:'behind', sk:'def', s:'d', d:3, src:'dv', card:'c12b', c:1,
   t:[[250,290,'','b'],[110,215],[400,215]], u:[[250,250],[135,195,'','y'],[380,190]]},
  {id:'across', sk:'def', s:'d', d:3, src:'dv', card:'c7', c:1,
   t:[[250,180,'','b'],[400,170]], u:[[250,225],[372,160,'','y']], a:[[250,285,250,195,'m'],[400,170,355,65,'m']]},
  {id:'bub', sk:'def', s:'d', d:2, src:'dv', card:'c6', c:1,
   t:[[250,230,'','b'],[400,340]], u:[[375,350,'','y'],[150,370]], a:[[250,230,250,90,'m']]},
  {id:'lane', sk:'def', s:'d', d:2, src:'dv', card:'c6', c:1,
   t:[[80,360,'','b'],[110,210],[300,380]], u:[[210,300,'','y'],[330,360]], a:[[110,210,195,75,'m']]},
  {id:'shooter', sk:'def', s:'d', d:1, src:'dv', card:'c11', c:1,
   t:[[320,130,'','b'],[100,200]], u:[[300,105,'','y'],[120,175]]},
  {id:'onedrib', sk:'atk', s:'a', d:2, src:'dv', card:'c5b', c:0,
   u:[[410,215,'2','yb'],[250,300,'1'],[90,200,'3']], t:[[340,160],[250,255],[110,170]], a:[[340,160,392,200,'m']]},
  {id:'vcut', sk:'atk', s:'a', d:2, src:'dv', card:'c9', c:1,
   u:[[205,282,'1','b'],[95,215,'2','y'],[400,220,'3']], t:[[195,248],[120,215],[380,190]], a:[[262,296,215,285,'m']]},
  {id:'time', sk:'head', s:'a', d:1, src:'dv', card:'c10', c:1,
   u:[[250,280,'1','yb'],[100,200,'2'],[400,200,'3']], t:[[250,240],[120,175],[380,175]]},
  {id:'hustle', sk:'head', s:'d', d:1, src:'dv', card:'c8', c:2,
   t:[[250,250,'','b'],[400,300]], u:[[250,200,'','y'],[120,190],[380,190]], a:[[250,250,250,385,'m']]},
  {id:'sofo', sk:'atk', s:'a', d:2, src:'dv', card:'c9b', c:1,
   u:[[250,300,'1'],[300,110,'4','y']], t:[[285,85],[250,255]], a:[[250,300,250,48,'p']]},
  {id:'engage', sk:'pass', s:'a', d:3, src:'dv', card:'c15', c:1,
   u:[[250,265,'1','yb'],[85,225,'2'],[415,225,'3'],[150,60,'4'],[350,60,'5']], t:[[215,240],[285,240],[140,110],[250,95],[360,110]]},
  {id:'momentum', sk:'head', s:'a', d:2, src:'dv', card:'c16', c:1,
   u:[[250,300,'1','yb'],[100,210],[400,210]], t:[[250,255],[120,185],[380,185]]},
  {id:'charge', sk:'def', s:'d', d:3, src:'dv', card:'c11b', c:1,
   t:[[250,215,'','b']], u:[[250,140,'','y']], a:[[250,305,250,225,'m']]},
  {id:'kobe', sk:'head', s:'a', d:1, src:'kb', card:'k1', c:1,
   u:[[250,250,'','yb']], t:[]},
  {id:'mygame', sk:'head', s:'a', d:1, src:'cr', card:'r1', c:1,
   u:[[250,290,'1','yb'],[100,210],[400,210]], t:[[250,250],[120,185],[380,185]]},
  {id:'ft', sk:'head', s:'a', d:1, src:'cr', card:'r2', c:1,
   u:[[250,192,'','yb']], t:[]},
  {id:'thanks', sk:'head', s:'a', d:1, src:'dv', card:'c17', c:1,
   u:[[250,72,'4','y'],[100,220,'1']], t:[[130,190],[275,95]], a:[[100,220,243,80,'p']]},
  {id:'talk', sk:'def', s:'d', d:2, src:'dv', card:'c18', c:1,
   t:[[250,295,'','b'],[185,240]], u:[[250,255],[160,205,'','y']], a:[[185,240,226,262,'m']]},
  {id:'meet', sk:'pass', s:'a', d:2, src:'dv', card:'c19', c:1,
   u:[[250,340,'1','b'],[110,250,'2','y']], t:[[250,300],[120,220]], a:[[250,340,125,262,'p']]},
  {id:'threetwo', sk:'pass', s:'a', d:3, src:'dv', card:'c20', c:1,
   u:[[250,300,'1','yb'],[90,260,'2'],[410,260,'3']], t:[[250,200],[250,90]]},
  {id:'lastshot', sk:'head', s:'a', d:3, src:'dv', card:'c21', c:1,
   u:[[250,300,'1','yb'],[100,210],[400,210],[170,80],[330,80]], t:[[250,255],[120,185],[380,185],[190,105],[310,105]]},
  {id:'reach', sk:'def', s:'d', d:1, src:'dv', card:'c22', c:1,
   t:[[250,230,'','b']], u:[[255,195,'','y']], a:[[250,230,305,140,'m']]}
];

/* "Where do you stand?" — tap target x,y with radius r */
BBIQ.SPOTS = [
  {id:'p1', sk:'def', s:'d', d:2, x:195, y:150, r:50, t:[[410,200,'','b'],[90,200]], u:[[390,175]]},
  {id:'p2', sk:'atk', s:'a', d:2, x:385, y:85, r:58, u:[[90,180,'2','b']], t:[], a:[[90,180,248,45,'p']]},
  {id:'p3', sk:'vis', s:'a', d:2, x:420, y:300, r:58, u:[[250,330,'1','b'],[80,300,'2']], t:[[250,170]]},
  {id:'p4', sk:'vis', s:'a', d:3, x:448, y:62, r:62, u:[[250,175,'1','b']], t:[[305,160],[250,120]], a:[[250,290,250,190,'m']]},
  {id:'p5', sk:'def', s:'d', d:1, x:250, y:256, r:36, t:[[250,300,'','b']], u:[]},
  {id:'p6', sk:'pass', s:'a', d:3, x:95, y:195, r:58, u:[[175,85,'5'],[250,300,'1','b']], t:[[200,110],[250,258]]},
  {id:'p7', sk:'def', s:'d', d:1, x:283, y:92, r:36, t:[[400,200,'','b'],[305,125,'4']], u:[], a:[[400,200,255,48,'p']]}
];

/* Cards: [id, source, unlock] — unlock {sc:id} (solve it) or {lvl:n} */
BBIQ.CARDS = [
  ['c1','dv',{sc:'look'}],['c2','dv',{sc:'bounce'}],['c3','dv',{sc:'backdoor'}],['c4','dv',{sc:'twoone'}],
  ['c5','dv',{sc:'now'}],['c5b','dv',{sc:'onedrib'}],['c6','dv',{sc:'bub'}],['c7','dv',{sc:'across'}],
  ['c8','dv',{sc:'hustle'}],['c9','dv',{sc:'vcut'}],['c9b','dv',{sc:'sofo'}],['c10','dv',{sc:'time'}],
  ['c11','dv',{sc:'shooter'}],['c11b','dv',{sc:'charge'}],['c12','dv',{sc:'ahead'}],['c12b','dv',{sc:'behind'}],
  ['c13','dv',{sc:'wide'}],['c14','dv',{sc:'trap'}],['c15','dv',{sc:'engage'}],['c16','dv',{sc:'momentum'}],
  ['c17','dv',{sc:'thanks'}],['c18','dv',{sc:'talk'}],['c19','dv',{sc:'meet'}],['c20','dv',{sc:'threetwo'}],
  ['c21','dv',{sc:'lastshot'}],['c22','dv',{sc:'reach'}],
  ['k1','kb',{sc:'kobe'}],['r1','cr',{sc:'mygame'}],['r2','cr',{sc:'ft'}],
  ['k2','kb',{lvl:3}],['r3','cr',{lvl:5}],['k3','kb',{lvl:7}],
  ['t1','coach',{lvl:9}],['t2','coach',{lvl:11}],['t3','coach',{lvl:13}],
  ['t4','coach',{lvl:15}],['t5','coach',{lvl:17}],['t6','coach',{lvl:19}]
];

BBIQ.BADGES = ['first','combo5','fast','day3','day7','perfect','boss','spot','all','lvl10','lvl20'];

/* 20 levels. XP needed for level n (1-based): 40(n-1) + 8(n-1)^2 */
BBIQ.LEVELS = Array.from({length:20}, (_, i) => 40*i + 8*i*i);

/* Jersey colours: [colour, level needed] */
BBIQ.COLORS = [['#1f5bd6',1],['#0f8a6a',2],['#7a2fd0',4],['#2b2b2b',6],['#e0782c',8],
  ['#0a8fb0',10],['#c2337a',12],['#6f7d8c',14],['#7d1d2c',16],['#0b2a6b',18],['#d9a400',20]];

BBIQ.UNLOCK = {diff2:3, diff3:6, boss:4};
/* Spaced repetition (Leitner boxes): days until a solved situation comes back */
BBIQ.BOX_DAYS = [0,1,3,7,14];
BBIQ.LANGS = ['ru','fi','en'];

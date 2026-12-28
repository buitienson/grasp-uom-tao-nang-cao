// Cảnh giấy cắt nhiều lớp. Mọi số đo bằng cm: [món, x giữa, y từ sàn, z ra sau, rộng, cao (bỏ trống thì theo ảnh)]
const TL={hcthung:0.84,hcrau:0.927,hcban:0.776,hcco:0.572,hccong:0.99,hcgian:0.878,rkcan:0.764,rkdo:0.301,rkluong:0.344,rkchoi:0.792,rkchuoi:0.717,rktre:0.867,ttthung:0.824,ttro:0.851,ttgia:0.902,ttnoi:0.847,dlluong:0.329,dlxe:0.703,dlrom:0.993,dltuong:0.377,dlcong:0.84,dlcau:1.193,dlchuoi:1.135,dlnha:0.685,ttcay:1.13,ttkhay:0.799,ttlich:1.276,tthanh:1.624,chobao:0.953,choxe:0.671,chothung:1.065,choganh:0.72,chocot:1.479,choqua:0.952,chorau:0.973,chokhoai:0.955,hlday:0.536,hlcay:1.551,hlcot:3.071,hllan:0.221,hltu:1.393,hltin:0.918,hlso:0.921,hlcua:1.398,diakhoai:.691,bpbep:0.907,bptu:1.8,bpsay:1.156,bpban:0.599,bpchan:1.112,bpke:0.947,tnban:0.668,tncan:1.286,tntu:1.158,tnbon:0.881,tnsay:0.829,tnghe:1.35,vunha:0.881,vuke:1.014,vubao:1.077,vubinh:0.819,vuchau:0.492,vuxe:0.716,chke:1.191,chquay:0.653,chgio:0.833,chtu:0.78,chcan:1.319,chhien:0.405,ctban:.564,ctbang:.722,ctcay:1.200,ctchong:.661,ctcot:1.958,ctden:1.111,ctdua:.650,ctke:1.116,ctkhay:.594,ctkinh:.497,ctmat:1.308,ctnuoc:2.354,ctquay:.443,ctthung:.584,cttu:.716,gdban:.431,gdbang:.546,gdbuc:1.251,gdchieu:.817,gdcua:.669,gddong:1.017,gdghim:.706,gdman:.798,gdsach:.517,quay:.421,tukinh:.562,tumat:2.138,bep:.75,ke:1.58,cuaso:.704,bandai:.4,banvuong:.89,gdo:1.34,gvang:1.34,gxanh:1.34,ghebang:.288,gao:1.05,thungrac:1.27,caycanh:1.21,treomuoi:.676,treochao:.753,noicom:.941,noicanh:.834,chao:1.34,bat:.97,dia:.71,ongdua:1.63,chai:.91,khaycom:.72,thot:.81,ro:.83,bangden:.787,den:1.535,dongho:1.03,quat:.983,tranh:.957,kegiavi:.709,maibat:.182,xedap:.657,cay:1.32,ghexoay:1.326,bangtrang:1.207,bangghim:.653,kesach:1.513,tuthap:.514,laptop:.68,sachbut:.57,cuaso2:.55};
const CB=(x,z,g,w=150)=>[[g[0],x-48,0,z+34,34],[g[1],x+44,0,z+38,34],['bandai',x,0,z,w,74],['ongdua',x-22,74,z-2,9],['chai',x+10,74,z-2,20],[g[2],x-62,0,z-30,34],[g[3],x+60,0,z-34,34]];
const PH={
 quan:{r:760,s:430,h:300,m:'quan',v:[
  ['cuaso',-262,112,428,150],['bangden',-112,176,428,92],['treomuoi',22,176,426,96],['treochao',140,166,426,104],['kegiavi',262,150,424,104],['dongho',352,214,428,36],['quat',345,120,424,44],
  ['tumat',-330,0,398,70],['gao',-258,0,392,48],['bep',40,0,396,124,86],['noicanh',12,84,388,40],['chao',74,84,388,30],['ke',188,0,398,108],['caycanh',338,0,392,70],
  ['quay',-6,0,290,300,96],['tukinh',-76,95,286,112],['noicom',34,95,286,42],['bat',74,95,284,24],['dia',104,95,284,28],['ro',134,95,280,30],
  ['den',-170,226,250,46],['den',10,226,250,46],['den',190,226,250,46],
  ...CB(-205,175,['gdo','gvang','gxanh','gdo']),...CB(215,190,['gvang','gxanh','gdo','gvang']),['thungrac',345,0,300,40],['tranh',-352,176,428,52],['caycanh',-352,0,230,66]]},
 cantin:{r:900,s:470,h:310,m:'cantin',v:[
  ['ctkinh',-262,96,468,300],['ctbang',10,186,466,100],['ctbang',262,186,466,100],['dongho',-60,222,466,34],
  ['ctmat',385,0,430,84],['ctke',-398,0,420,96],['ctquay',150,0,340,290,94],['cttu',136,93,334,130],['ctchong',222,93,330,34],['ctdua',264,93,330,34],
  ['ctden',-230,226,240,46],['ctden',20,226,240,46],['ctden',235,226,240,46],
  ['ctban',-250,0,250,150],['ctban',-20,0,225,150],['ctkhay',-268,82,240,28],['ctkhay',0,82,215,28],['ctthung',300,0,250,96],['ctnuoc',-120,0,430,42],['ctcay',-410,0,240,66]]},
 lop:{r:860,s:450,h:310,m:'lop',v:[
  ['gdbang',-30,96,448,330],['gddong',190,218,448,36],['gdghim',300,112,448,140],['gdcua',-335,70,448,130],['gdbuc',150,0,372,84],['kesach',350,0,420,110],['ctcay',-300,0,400,58],
  ['gdchieu',0,238,200,54],['gdban',-190,0,236,250],['gdban',150,0,220,250],['gdsach',-150,72,226,44],['gdsach',200,72,210,44],['ctcay',385,0,250,70]]},
 phong:{r:760,s:430,h:300,m:'phong',v:[
  ['cuaso2',-215,104,428,210],['bangghim',18,122,428,150],['dongho',118,212,428,34],['kesach',214,0,398,126],['tuthap',-222,0,392,140],['sachbut',-250,72,386,44],['caycanh',-182,72,386,34],['caycanh',326,0,380,84],['bangtrang',-352,0,330,130],
  ['den',-110,222,240,48],['den',110,222,240,48],
  ['ghexoay',-86,0,232,58],['ghexoay',4,0,236,58],['ghexoay',94,0,232,58],['bandai',4,0,190,270,75],['laptop',-70,75,184,34],['sachbut',10,75,184,38],['laptop',88,75,184,34],['ghexoay',-176,0,190,58],['ghexoay',186,0,190,58]]}};
Object.assign(PH,{
 bep:{r:760,s:430,h:290,m:'bep',v:[['cuaso',-30,112,428,150],['bpke',178,150,424,120],['ttnoi',-128,186,426,86],['ttlich',92,112,427,50],['tthanh',256,176,424,34],['dongho',84,206,428,32],
  ['bptu',-318,0,398,82],['bpchan',318,0,398,112],['bpbep',-160,0,396,170],['bpsay',56,78,388,66],['bpban',56,0,392,150,78],['ro',58,78,246,40],['caycanh',212,0,392,56],
  ['den',-90,216,250,46],['den',110,216,250,46],['bpban',0,0,250,210,78],['diakhoai',-62,78,246,46],['diakhoai',0,78,242,46],['diakhoai',62,78,246,46],['ttro',-196,0,250,62],['ttkhay',176,0,262,50],['ghebang',0,0,214,150]]},
 thn:{r:800,s:440,h:300,m:'thn',v:[['cuaso2',-40,120,438,220],['dongho',140,220,438,34],['tntu',-318,0,404,118],['tntu',318,0,404,118],['ttgia',206,136,436,104],['ttlich',-196,128,437,52],['tnbon',214,0,404,104],['tnsay',-206,0,404,84],
  ['tnban',0,0,300,280],['tncan',-70,86,292,44],['tncan',60,86,292,44],['tnghe',-150,0,240,38],['tnghe',150,0,240,38],['caycanh',-372,0,250,70]]},
 vuon:{r:860,s:470,h:320,m:'vuon',v:[['vunha',0,0,466,700],['vuke',-250,0,380,170],['vuke',250,0,380,170],['vuchau',0,0,350,210],['vubao',-120,0,300,74],['vuxe',150,0,290,130],['vubinh',-20,0,262,52],['ttcay',-66,0,268,56],['ttro',300,0,250,60]]},
 hang:{r:760,s:430,h:290,m:'hang',v:[['chhien',0,206,426,420],['chke',-262,0,408,170],['chke',262,0,408,170],['chtu',-90,0,400,130],['chtu',84,0,400,130],['chquay',0,0,290,260,92],['chcan',-70,92,282,40],['chgio',64,92,282,62],['chgio',-330,0,270,66],['chgio',330,0,270,66],['ttthung',-190,0,280,84],['ttlich',150,140,427,48],['den',-120,214,250,42],['den',120,214,250,42]]}});
// góc máy: dời ngang x, tiến vào z; tr: món đặt trước mặt nhân vật
const GM={
 bep:{p:'bep',x:0,z:0,tr:[['caycanh',-274,0,-80,66],['chgio',270,0,-62,58]]},
 thn:{p:'thn',x:0,z:0,tr:[['tnghe',-268,0,-66,40],['caycanh',272,0,-80,70]]},
 vuon:{p:'vuon',x:0,z:20,tr:[['vuchau',-262,0,-70,110],['vubinh',264,0,-64,60]]},
 cuahang:{p:'hang',x:0,z:0,tr:[['chgio',-266,0,-64,70],['caycanh',274,0,-80,66]]},
 ban:{p:'quan',x:0,z:-10,tr:[['bandai',-250,0,-70,150,74],['ongdua',-222,74,-72,9],['gdo',262,0,-60,34]]},
 nhom:{p:'quan',x:150,z:30,tr:[['bandai',262,0,-74,150,74],['chai',232,74,-76,20],['gvang',-262,0,-60,34]]},
 goc:{p:'quan',x:-150,z:40,tr:[['caycanh',-262,0,-80,74]]},
 quay:{p:'quan',x:10,z:216,tr:[]},
 phong:{p:'phong',x:0,z:20,tr:[['ghexoay',-268,0,-66,58],['caycanh',270,0,-80,74]]},
 cantin:{p:'cantin',x:0,z:-10,tr:[['ctcay',-268,0,-78,70],['gdo',266,0,-60,34]]},
 cantin2:{p:'cantin',x:140,z:50,tr:[['gvang',-264,0,-60,34],['ctcay',274,0,-80,70]]},
 lop:{p:'lop',x:0,z:10,tr:[['ghexoay',-270,0,-66,58]]},
 vao:{p:'quan',x:0,z:-150,ngoai:'Cơm trưa cô Hạnh'},'vao-binh':{p:'quan',x:0,z:-150,ngoai:'Cơm trưa chú Bình'}};
const MONCHU={ctbang:'<div class="phan"><b>Cơm trưa</b><span>Thịt kho</span><span>Đậu sốt cà</span></div>',bangden:'<div class="phan"><b>Cơm hôm nay</b><span>Thịt kho</span><span>Đậu sốt cà</span><span>Rau muống xào</span></div>'};
const mon=([n,x,y,z,w,h],gx,gz)=>{const zz=z-gz;return`<i class="mon${y>0?'':' san1'}" style="--tre:${Math.round(Math.max(0,430-zz)*1.1+Math.abs(x)*.5)}ms;--x:${(x-gx).toFixed(1)};--y:${y};--z:${zz};--w:${w};--h:${h||+(w*TL[n]).toFixed(1)}"><img src="cg/${n}.webp" alt="">${MONCHU[n]||''}</i>`};
// ba bạn sinh viên nói chuyện với nhau thì ngồi quanh bàn
const NGOI=(c,A)=>A.length==3&&(c=='ban'||c=='cantin'||c=='phong')&&A.every(a=>['lan','huy','minh','ban'].includes(a));
const BANN={cantin:[['bandai',0,0,42,168,72],['ctkhay',-50,72,46,34],['ctkhay',48,72,40,34],['ctdua',2,72,50,24]],ban:[['bandai',0,0,42,168,72],['ongdua',-52,72,44,9],['bat',44,72,40,17],['chai',66,72,44,20]],phong:[['bandai',0,0,42,168,72],['sachbut',-54,72,46,32],['laptop',46,72,40,34]]};
function CANH(c,ng){if(DAIL[c])return[DAI(c),DAIG(c),''];const g=GM[c]||GM.ban,p=PH[g.p],D=p.s-g.z,V=p.v.filter(v=>v[3]-g.z>(g.ngoai?0:ng&&c=='phong'?230:24)).sort((a,b)=>b[3]-a[3]);
 const vo=`<b class="tuong" style="--w:${p.r};--h:${p.h};--x:${-g.x};--z:${D}"></b><b class="ben tr" style="--w:${D+260};--h:${p.h};--x:${-p.r/2-g.x};--z:${D}"></b><b class="ben ph" style="--w:${D+260};--h:${p.h};--x:${p.r/2-g.x};--z:${D}"></b><b class="nen2" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D}"></b><b class="tranN" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D};--t:${p.h}"></b>`;
 const nh=g.ngoai?`<b class="cot" style="--x:-262;--w:62;--h:330"></b><b class="cot" style="--x:262;--w:62;--h:330"></b><b class="xa" style="--w:640"></b><div class="bien">${g.ngoai}</div>${[['maibat',-113,172,-34,244],['maibat',113,172,-36,244],['caycanh',-222,0,-30,62],['xedap',206,0,-40,150],['gdo',-150,0,-20,34]].map(v=>mon(v,0,0)).join('')}`:'';
 const boc=(k,x)=>`<div class="cg ${k} m-${p.m}${ng?' gan':''}"><div class="tgi">${x}</div></div>`;
 return[boc('sau',vo+V.map(v=>mon(v,g.x,g.z)).join('')+nh)+'<div class="sang"></div>',g.tr?.length?boc('truoc',g.tr.map(v=>mon(v,0,0)).join('')):'',ng?BANN[c].map(v=>mon(v,0,0)).join(''):'']}
// cảnh dài trôi ngang khi nhân vật đi: ba lớp xa, giữa, gần chạy nhanh chậm khác nhau. Món: [ảnh, x, rộng, cao hơn sàn]
const DAIL={
 ruongkhoai:{w:4800,xa:[['rktre',60,420,190],['rkchuoi',620,560,190],['rktre',1300,420,190],['dlrom',1850,300,190]],hong:null,
  giua:[['rkluong',80,820,20],['rkchoi',960,440,30],['rkdo',1440,820,10],['rkcan',2320,440,0],['rktre',2800,460,60],['rkluong',3060,820,10],['rkdo',3940,820,0],['rkluong',4500,300,30]],
  gan:[['rkluong',700,1000,-130],['rkdo',2900,1000,-140],['rkluong',4100,900,-140]]},
 hoicho:{w:4800,xa:[['dlnha',100,620,190],['hcco',760,620,520],['dlchuoi',1300,380,190],['hcco',1700,620,520]],hong:null,
  giua:[['hccong',100,520,0],['hcgian',720,520,0],['hcban',1310,520,0],['hcrau',1920,480,0],['hcco',1880,760,560],['hcthung',2470,320,0],['hcgian',2860,520,0],['chokhoai',3450,560,0],['hcban',4080,520,0],['hcco',3300,760,560],['hcthung',4560,240,0]],
  gan:[['hcthung',1000,420,-150],['chobao',2900,420,-120],['hcthung',4300,400,-150]]},
 hanhlang:{w:4800,xa:[['hlday',150,1000,60],['hlday',1350,1000,60]],hong:[[1500,2300],[3900,4700]],
  giua:[['hlcua',330,330,0],['hlso',860,430,120],['hlcay',1290,120,0],['hllan',1500,800,0],['hlcot',1420,150,0],['hlcot',2240,150,0],['hltin',2460,430,150],['hltu',2960,270,0],['hlcua',3330,330,0],['hlcay',3730,120,0],['hllan',3900,800,0],['hlcot',3850,150,0],['hlcot',4640,150,0]],
  gan:[['hlcay',1500,250,-150],['hlcay',4000,270,-150]]},
 duonglang:{w:4800,xa:[['dlcau',100,420,200],['dlchuoi',700,420,190],['dlcau',1250,420,200],['dlrom',1800,360,190]],hong:null,
  giua:[['dlnha',150,820,0],['dltuong',980,760,0],['dlchuoi',1720,360,0],['dlcong',2080,520,0],['dltuong',2620,760,0],['dlrom',3420,360,0],['dlluong',3780,860,-10],['dlcau',4560,240,0]],
  gan:[['dlluong',500,900,-120],['dlxe',2350,460,-70],['dlchuoi',4000,420,-120]]},
 cho:{w:4800,xa:[['dlcau',200,420,200],['dlnha',800,700,190],['dlchuoi',1750,420,190]],hong:null,
  giua:[['chokhoai',120,680,0],['choganh',850,330,0],['chorau',1230,680,0],['chocot',1930,170,0],['choqua',2130,680,0],['chothung',2850,260,0],['chokhoai',3150,680,0],['chobao',3870,330,0],['chocot',4220,170,0],['chorau',4400,380,0]],
  gan:[['chothung',900,360,-110],['choxe',2600,480,-80],['chobao',4150,420,-110]]}};
const DAIH={};
const TOCDO=300,DAI=(c,di)=>{const g=DAIL[c],m=([n,x,w,y],W)=>w?[0,W].map(k=>`<img src="cg/${n}.webp" alt="" style="left:${x+k}px;width:${w}px;bottom:${y}px">`).join(''):'';
 const lop=(k,W,v,x)=>`<div class="lp ${k}" style="--L:${W}px;--T:${(W/(TOCDO*v)).toFixed(1)}s">${x}</div>`;
 const tg=g.hong?(()=>{let a=0,r='';for(const[p,q]of[...g.hong,[g.w,0]]){for(const k of[0,g.w])r+=`<b style="left:${a+k}px;width:${p-a}px"></b>`;a=q}return r})():'';
 return`<div class="dl0 ${c}">${lop('xa',2400,.3,g.xa.map(v=>m(v,2400)).join(''))}${lop('giua',g.w,1,tg+'<s></s>'+g.giua.map(v=>m(v,g.w)).join(''))}</div><div class="sang"></div>`};
const DAIG=c=>{const g=DAIL[c];return`<div class="dl0 truocD"><div class="lp gan" style="--L:${g.w}px;--T:${(g.w/(TOCDO*1.35)).toFixed(1)}s">${g.gan.map(([n,x,w,y])=>[0,g.w].map(k=>`<img src="cg/${n}.webp" alt="" style="left:${x+k}px;width:${w}px;bottom:${y}px">`).join('')).join('')}</div></div>`};
// tỷ lệ một khung bước đi (rộng chia cao); người chưa có tờ bước thì nhún từng nhịp
const BUOC={vy: 0.53, dat: 0.525, nhi: 0.52, khanh: 0.555, hien: 0.572, bangoai: 0.492, ti: 0.499, ha: 0.592};

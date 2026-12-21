export interface MineralDeposit315 {
    id: number;
    nombre: string;
    latitud: number;
    longitud: number;
    tipo: string;
    probabilidad: string;
    profundidad: string;
}

const rawCSV = `ID,Nombre,Latitud,Longitud,Tipo,Probabilidad,Profundidad
1,Solstis Sill #1,26.70780991,45.30377836,virgenes,87.40%,421 metros bajo el suelo
2,Apex Sync Node #2,48.69823036,-86.37617883,virgenes,91.40%,142 metros bajo el suelo
3,Magma Resonator #3,62.08710244,119.3810347,virgenes,90.90%,466 metros bajo el suelo
4,Vesta Chasm #4,64.50955518,-141.2356888,virgenes,93.50%,364 metros bajo el suelo
5,Cosmo Rift #5,55.53771177,149.8989141,virgenes,85.00%,412 metros bajo el suelo
6,Solstis Resonator #6,36.7562652,-144.5615643,virgenes,87.90%,431 metros bajo el suelo
7,Apex Resonator #7,11.48257464,125.7221484,virgenes,81.10%,472 metros bajo el suelo
8,Apex Chasm #8,-15.81927834,-95.14027015,virgenes,85.90%,261 metros bajo el suelo
9,Echo Crystalline Ridge #9,-40.3269787,55.67228017,virgenes,87.20%,353 metros bajo el suelo
10,Aura Nexus #10,-57.71174143,-11.00449309,virgenes,84.30%,235 metros bajo el suelo
11,Magma Crystalline Ridge #11,-64.90290304,-34.69111485,virgenes,87.70%,358 metros bajo el suelo
12,Magma Strata #12,-60.63029161,77.14656885,virgenes,94.60%,238 metros bajo el suelo
13,Zenith Crystalline Ridge #13,-45.64857676,-112.3965248,virgenes,86.20%,440 metros bajo el suelo
14,Cosmo Chasm #14,-22.60397259,137.148633,virgenes,92.50%,178 metros bajo el suelo
15,Vesta Deposit #15,4.433161951,-149.0910438,virgenes,91.40%,281 metros bajo el suelo
16,Krypton Vein #16,30.68726892,147.1083348,virgenes,91.90%,119 metros bajo el suelo
17,Apex Sill #17,51.52109622,-131.385691,virgenes,85.90%,143 metros bajo el suelo
18,Helios Nexus #18,63.25477351,103.3916093,virgenes,91.90%,446 metros bajo el suelo
19,Zephyr Chasm #19,63.81578621,-65.74073993,virgenes,85.80%,322 metros bajo el suelo
20,BioPulse Vortex #20,53.10504288,21.9496782,virgenes,90.90%,334 metros bajo el suelo
21,Vesta Rift #21,33.0143777,23.89148589,virgenes,85.70%,216 metros bajo el suelo
22,Beryl Sync Node #22,7.092396579,-67.50118257,virgenes,86.00%,367 metros bajo el suelo
23,Apex Core Matrix #23,-20.08231163,104.8062614,virgenes,88.80%,336 metros bajo el suelo
24,Aether Deposit #24,-43.7098894,-132.3224238,virgenes,84.10%,300 metros bajo el suelo
25,Solstis Nexus #25,-59.61700741,147.4796574,virgenes,88.80%,212 metros bajo el suelo
26,Krypton Resonator #26,-64.99399796,-148.8622747,virgenes,91.00%,192 metros bajo el suelo
27,Echo Core Matrix #27,-58.89112542,136.3411392,virgenes,90.80%,282 metros bajo el suelo
28,Zephyr Core Matrix #28,-42.38633765,-111.0857263,virgenes,82.10%,258 metros bajo el suelo
29,Pyrite Core Matrix #29,-18.39486852,75.45489435,virgenes,93.10%,485 metros bajo el suelo
30,Echo Geode Field #30,8.845678659,-32.77656698,virgenes,89.00%,174 metros bajo el suelo
31,BioPulse Sync Node #31,34.52381726,-12.96309536,virgenes,89.00%,182 metros bajo el suelo
32,Cosmo Rift #32,54.10402824,57.49200316,virgenes,91.80%,408 metros bajo el suelo
33,Pyrite Deposit #33,64.12786699,-96.65115154,virgenes,84.50%,430 metros bajo el suelo
34,Beryl Rift #34,62.82482701,126.7830717,virgenes,86.80%,447 metros bajo el suelo
35,Giga Vein #35,50.42506372,-145.0734391,virgenes,83.00%,477 metros bajo el suelo
36,Aura Rift #36,29.11874218,149.8139313,virgenes,83.00%,259 metros bajo el suelo
37,Pyrite Core Matrix #37,2.66918921,-140.5617859,virgenes,90.00%,488 metros bajo el suelo
38,Beryl Chasm #38,-24.25182155,118.1811541,virgenes,84.90%,433 metros bajo el suelo
39,Onyx Rift #39,-46.88924306,-84.76238964,virgenes,86.90%,446 metros bajo el suelo
40,Cosmo Strata #40,-61.24463688,43.42680863,virgenes,83.50%,193 metros bajo el suelo
41,Nova Core Matrix #41,-64.78241572,1.964841084,virgenes,91.60%,300 metros bajo el suelo
42,Onyx Vortex #42,-56.87770315,-47.17297442,virgenes,87.90%,363 metros bajo el suelo
43,Helios Core Matrix #43,-38.92670529,87.97514677,virgenes,81.80%,465 metros bajo el suelo
44,Pyrite Vortex #44,-14.10009952,-120.5604307,virgenes,83.40%,450 metros bajo el suelo
45,Helios Sill #45,13.21700103,141.8853572,virgenes,92.10%,419 metros bajo el suelo
46,Tellurium Vortex #46,38.19958812,-149.9581757,virgenes,94.80%,210 metros bajo el suelo
47,Krypton Sill #47,56.43499771,144.0248841,virgenes,85.30%,210 metros bajo el suelo
48,Helios Rift #48,64.70231689,-124.6396525,virgenes,84.40%,123 metros bajo el suelo
49,Apex Sill #49,61.54129249,93.61306368,virgenes,93.70%,147 metros bajo el suelo
50,Helios Geode Field #50,47.51025494,-53.84300439,virgenes,86.80%,485 metros bajo el suelo
51,Aether Chasm #51,25.08750063,9.044002569,virgenes,81.70%,440 metros bajo el suelo
52,Helios Vortex #52,-1.766448578,36.59971009,virgenes,93.00%,385 metros bajo el suelo
53,Cosmo Sill #53,-28.3083907,-78.8250058,virgenes,84.80%,414 metros bajo el suelo
54,Pyrite Sync Node #54,-49.85023344,113.6880373,virgenes,88.30%,178 metros bajo el suelo
55,Onyx Strata #55,-62.58704997,-137.9325936,virgenes,86.80%,342 metros bajo el suelo
56,Beryl Vein #56,-64.26914165,149.2942305,virgenes,86.70%,496 metros bajo el suelo
57,Echo Resonator #57,-54.59940131,-146.7117699,virgenes,87.90%,142 metros bajo el suelo
58,Solstis Sync Node #58,-35.2857912,130.4264138,virgenes,93.60%,326 metros bajo el suelo
59,Cosmo Sill #59,-9.739666329,-101.9592163,virgenes,88.30%,240 metros bajo el suelo
60,Giga Vortex #60,17.5267718,63.96901686,virgenes,81.70%,156 metros bajo el suelo
61,BioPulse Crystalline Ridge #61,41.69746344,-20.00410417,virgenes,90.80%,215 metros bajo el suelo
62,Zenith Chasm #62,58.50314929,-25.82919405,virgenes,85.70%,371 metros bajo el suelo
63,Krypton Deposit #63,64.97544797,69.2500427,virgenes,92.30%,277 metros bajo el suelo
64,Beryl Sill #64,59.97116005,-106.2029298,virgenes,83.90%,325 metros bajo el suelo
65,Apex Vortex #65,44.37419082,133.2364515,virgenes,84.30%,299 metros bajo el suelo
66,Zephyr Vortex #66,20.93942655,-147.825674,virgenes,90.40%,498 metros bajo el suelo
67,Nova Acclivity #67,-6.193860011,148.6079623,virgenes,86.70%,442 metros bajo el suelo
68,Aether Crystalline Ridge #68,-32.23312763,-135.5102506,virgenes,91.60%,236 metros bajo el suelo
69,Onyx Chasm #69,-52.5790711893109=,109.7558666,virgenes,94.70%,239 metros bajo el suelo
70,Verid Sync Node #70,-63.63799506,-73.75027258,virgenes,85.40%,244 metros bajo el suelo
71,Aura Strata #71,-63.45656608,30.85639499,virgenes,86.90%,437 metros bajo el suelo
72,Magma Vein #72,-52.06682996,14.91947329,virgenes,90.20%,299 metros bajo el suelo
73,Lumina Nexus #73,-31.48055112,-59.30186112,virgenes,94.50%,199 metros bajo el suelo
74,Tellurium Strata #74,-5.333875496,98.1454486,virgenes,82.40%,393 metros bajo el suelo
75,Helios Resonator #75,21.75492036,-127.8222404,virgenes,91.00%,214 metros bajo el suelo
76,Krypton Chasm #76,45.00115359,145.5604209,virgenes,85.40%,326 metros bajo el suelo
77,Echo Chasm #77,60.2988516,-149.703242,virgenes,81.70%,281 metros bajo el suelo
78,Magma Sill #78,64.94598829,139.8637639,virgenes,85.50%,429 metros bajo el suelo
79,Zephyr Strata #79,58.12174181,-116.9609949,virgenes,82.30%,442 metros bajo el suelo
80,Solstis Sill #80,41.03147602,83.13405611,virgenes,92.50%,102 metros bajo el suelo
81,Solstis Acclivity #81,16.69383752,-41.54238732,virgenes,86.60%,295 metros bajo el suelo
82,Magma Resonator #82,-10.59242663,-3.929345021,virgenes,92.70%,413 metros bajo el suelo
83,Echo Rift #83,-36.00775482,49.0340761,virgenes,92.80%,204 metros bajo el suelo
84,Verid Geode Field #84,-55.06304811,-89.55901908,virgenes,89.90%,161 metros bajo el suelo
85,Apex Core Matrix #85,-64.39257789,121.7191398,virgenes,83.20%,448 metros bajo el suelo
86,Chronos Resonator #86,-62.34847316,-142.5106795,virgenes,80.20%,112 metros bajo el suelo
87,Krypton Vortex #87,-49.2917833,149.9917061,virgenes,91.00%,357 metros bajo el suelo
88,Giga Chasm #88,-27.52870605,-143.4634908,virgenes,92.60%,434 metros bajo el suelo
89,Zephyr Resonator #89,-0.9032447958,123.5357697,virgenes,91.40%,292 metros bajo el suelo
90,Vesta Resonator #90,25.88175622,-92.06979418,virgenes,85.50%,418 metros bajo el suelo
91,Zephyr Acclivity #91,48.09527329,52.00448971,virgenes,84.10%,264 metros bajo el suelo
92,Helios Rift #92,61.81374205,-7.08196019,virgenes,81.20%,283 metros bajo el suelo
93,Echo Rift #93,64.61407502,-38.50202519,virgenes,85.40%,129 metros bajo el suelo
94,Echo Rift #94,56.00165052,80.48991719,virgenes,91.60%,174 metros bajo el suelo
95,Helios Strata #95,37.49767756,-114.9600421,virgenes,83.10%,358 metros bajo el suelo
96,Zephyr Vein #96,12.37050526,138.6928864,virgenes,84.90%,123 metros bajo el suelo
97,Krypton Sync Node #97,-14.94166429,-149.4717999,virgenes,80.30%,340 metros bajo el suelo
98,Solstis Geode Field #98,-39.61469384,146.2900308,virgenes,81.30%,281 metros bajo el suelo
99,Apex Geode Field #99,-57.29059632,-129.4447568,virgenes,82.50%,416 metros bajo el suelo
100,Aura Resonator #100,-64.84728438,100.5093282,virgenes,94.80%,337 metros bajo el suelo
101,Zephyr Geode Field #101,-60.9500233,-62.18631738,virgenes,84.00%,164 metros bajo el suelo
102,Aura Sill #102,-46.28718471,18.05509765,virgenes,80.70%,323 metros bajo el suelo
103,Magma Nexus #103,-23.44865976,27.76247019,virgenes,80.60%,499 metros bajo el suelo
104,Krypton Acclivity #104,3.531592317,-70.98702025,virgenes,93.00%,366 metros bajo el suelo
105,Zenith Nexus #105,29.88806069,107.5813748,virgenes,86.10%,416 metros bajo el suelo
106,Zephyr Resonator #106,50.96541322,-134.1276172,virgenes,93.20%,187 metros bajo el suelo
107,Vesta Sill #107,63.0407658,148.1463253,virgenes,82.50%,161 metros bajo el suelo
108,Tellurium Geode Field #108,63.98125388,-148.3281504,virgenes,80.50%,394 metros bajo el suelo
109,Verid Sync Node #109,53.62075945,134.6561099,virgenes,85.70%,405 metros bajo el suelo
110,Zephyr Geode Field #110,33.78925235,-108.4071739,virgenes,90.40%,381 metros bajo el suelo
111,Chronos Chasm #111,7.989563532,72.03299602,proactivo,84.10%,336 metros bajo el suelo
112,Krypton Acclivity #112,-19.2213186,-28.93092836,proactivo,82.60%,287 metros bajo el suelo
113,Vesta Deposit #113,-43.03714715,-16.8732912,proactivo,81.80%,498 metros bajo el suelo
114,Krypton Vein #114,-59.25134212,61.1015435,proactivo,80.60%,321 metros bajo el suelo
115,Krypton Vortex #115,-64.99999694,-99.62290492,proactivo,80.20%,355 metros bajo el suelo
116,Krypton Rift #116,-59.26772907,128.8394761,proactivo,83.50%,256 metros bajo el suelo
117,BioPulse Crystalline Ridge #117,-43.06702663,-146.022426,proactivo,87.60%,164 metros bajo el suelo
118,Krypton Nexus #118,-19.25941301,149.5668653,proactivo,94.50%,499 metros bajo el suelo
119,Aether Chasm #119,7.949982799,-139.1417429,proactivo,88.70%,409 metros bajo el suelo
120,Chronos Vein #120,33.75517642,115.7207664,proactivo,89.10%,383 metros bajo el suelo
121,Verid Acclivity #121,53.59820713,-81.49145764,proactivo,84.60%,291 metros bajo el suelo
122,Tellurium Resonator #122,63.97420859,39.65083776,proactivo,94.50%,497 metros bajo el suelo
123,Vesta Acclivity #123,63.05047194,5.893174724,proactivo,90.70%,240 metros bajo el suelo
124,Zephyr Nexus #124,50.9901564,-50.88676404,proactivo,80.00%,368 metros bajo el suelo
125,Zenith Vortex #125,29.92347053,91.127524,proactivo,91.60%,404 metros bajo el suelo
126,Verid Crystalline Ridge #126,3.571414395,-122.8569632,proactivo,83.30%,153 metros bajo el suelo
127,Aura Sync Node #127,-23.4114592,143.1115485,proactivo,83.00%,174 metros bajo el suelo
128,Aura Vortex #128,-46.2591764,-149.9994995,proactivo,88.00%,493 metros bajo el suelo
129,Chronos Vein #129,-60.93615432,142.8774807,proactivo,94.40%,408 metros bajo el suelo
130,Aura Chasm #130,-64.8500044,-122.4106895,proactivo,83.30%,377 metros bajo el suelo
131,Vesta Vein #131,-57.30942492,90.51072646,proactivo,92.50%,403 metros bajo el suelo
132,Tellurium Resonator #132,-39.64630532,-50.15705161,proactivo,81.90%,124 metros bajo el suelo
133,Krypton Vortex #133,-14.98047514,5.11870262,proactivo,82.40%,116 metros bajo el suelo
134,Zephyr Nexus #134,12.3313502,40.39773376,proactivo,83.70%,447 metros bajo el suelo
135,Echo Sync Node #135,37.46509423,-82.14101736,proactivo,83.70%,457 metros bajo el suelo
136,BioPulse Rift #136,55.98139409,116.2123209,proactivo,91.90%,454 metros bajo el suelo
137,Echo Vortex #137,64.60972338,-139.4293809,proactivo,81.30%,474 metros bajo el suelo
138,Helios Nexus #138,61.82606384,149.6237214,proactivo,83.20%,191 metros bajo el suelo
139,Zephyr Vortex #139,48.1220921,-145.8431899,proactivo,84.60%,477 metros bajo el suelo
140,BioPulse Sync Node #140,25.91833506,128.4408884,proactivo,85.90%,310 metros bajo el suelo
141,Chronos Sync Node #141,-0.863366826,-99.04219375,proactivo,94.10%,424 metros bajo el suelo
142,Helios Acclivity #142,-27.49257259,60.39294737,proactivo,85.60%,294 metros bajo el suelo
143,Krypton Geode Field #143,-49.26577657,-16.10299306,proactivo,82.30%,254 metros bajo el suelo
144,Chronos Sync Node #144,-62.33718674,-29.69098258,proactivo,91.90%,497 metros bajo el suelo
145,Apex Geode Field #145,-64.39800528,72.71181717,proactivo,93.80%,211 metros bajo el suelo
146,Verid Resonator #146,-55.08423068,-108.94136,proactivo,83.70%,290 metros bajo el suelo
147,Echo Chasm #147,-36.0409511,134.9957679,proactivo,90.30%,273 metros bajo el suelo
148,Krypton Strata #148,-10.63177317,-148.4415562,proactivo,87.00%,208 metros bajo el suelo
149,Zephyr Crystalline Ridge #149,16.65529047,148.0228869,proactivo,84.40%,265 metros bajo el suelo
150,Solstis Strata #150,41.00053702,-133.7788636,proactivo,93.40%,320 metros bajo el suelo
151,Zephyr Deposit #151,58.1038756,107.0398797,proactivo,92.40%,229 metros bajo el suelo
152,Magma Crystalline Ridge #152,64.94435057,-70.30335936,proactivo,82.30%,144 metros bajo el suelo
153,Echo Resonator #153,60.31373164,27.00049749,proactivo,88.60%,385 metros bajo el suelo
154,Verid Core Matrix #154,45.02992314,18.82421382,proactivo,89.80%,320 metros bajo el suelo
155,Helios Core Matrix #155,21.79249786,-62.89074149,proactivo,88.30%,299 metros bajo el suelo
156,Solstis Sync Node #156,-5.294127346,101.083267,proactivo,93.30%,224 metros bajo el suelo
157,Lumina Resonator #157,-31.44565302,-129.8346042,proactivo,92.00%,224 metros bajo el suelo
158,Magma Strata #158,-52.04294594,146.4593752,proactivo,91.20%,366 metros bajo el suelo
159,Aura Sync Node #159,-63.44791477,-149.4048244,proactivo,92.20%,308 metros bajo el suelo
160,Verid Core Matrix #160,-63.64610454,138.3958465,proactivo,81.60%,378 metros bajo el suelo
161,Onyx Crystalline Ridge #161,-52.60250908,-114.4606814,proactivo,87.50%,374 metros bajo el suelo
162,Aether Deposit #162,-32.2677541,79.83487607,proactivo,88.60%,263 metros bajo el suelo
163,Aura Deposit #163,-6.233559016,-37.75248453,proactivo,82.30%,140 metros bajo el suelo
164,Zephyr Strata #164,20.90166703,-7.855993219,proactivo,80.60%,190 metros bajo el suelo
165,Lumina Sync Node #165,44.34504025,52.73072034,proactivo,94.30%,310 metros bajo el suelo
166,Zenith Sync Node #166,59.95576726,-92.68039238,proactivo,87.90%,335 metros bajo el suelo
167,Krypton Deposit #167,64.9765318,123.9737056,proactivo,92.10%,219 metros bajo el suelo
168,Zenith Vortex #168,58.52051829,-143.6878611,proactivo,82.60%,408 metros bajo el suelo
169,Echo Vortex #169,41.72804974,149.9815545,proactivo,94.00%,260 metros bajo el suelo
170,Giga Strata #170,17.56517295,-142.2669543,proactivo,82.50%,243 metros bajo el suelo
171,Onyx Strata #171,-9.700233105,121.2646049,proactivo,89.50%,272 metros bajo el suelo
172,Zephyr Rift #172,-35.25229098,-88.93612804,proactivo,89.50%,453 metros bajo el suelo
173,Echo Deposit #173,-54.57775122,48.30100707,proactivo,84.80%,262 metros bajo el suelo
174,Beryl Crystalline Ridge #174,-64.26316574,-3.154566734,proactivo,86.00%,170 metros bajo el suelo
175,Onyx Sync Node #175,-62.59780377,-42.28651048,proactivo,92.80%,154 metros bajo el suelo
176,Pyrite Core Matrix #176,-49.8758175,83.77802298,proactivo,91.30%,467 metros bajo el suelo
177,Cosmo Core Matrix #177,-28.34428612,-117.4446589,proactivo,93.60%,415 metros bajo el suelo
178,Giga Strata #178,-1.806315166,140.1419508,proactivo,94.70%,186 metros bajo el suelo
179,Verid Chasm #179,25.0507045,-149.7499691,proactivo,85.20%,498 metros bajo el suelo
180,Helios Nexus #180,47.48302854,145.3713237,proactivo,91.60%,103 metros bajo el suelo
181,Apex Geode Field #181,61.52844481,-127.4149808,proactivo,88.80%,412 metros bajo el suelo
182,Helios Vortex #182,64.70611722,97.55806467,proactivo,89.70%,222 metros bajo el suelo
183,Verid Core Matrix #183,56.45477479,-58.58921456,proactivo,93.40%,386 metros bajo el suelo
184,Tellurium Strata #184,38.23184874,14.14812536,proactivo,92.90%,316 metros bajo el suelo
185,Giga Vein #185,13.256047,31.6144003,proactivo,90.20%,277 metros bajo el suelo
186,Cosmo Vortex #186,-14.06116486,-74.42413749,proactivo,89.70%,127 metros bajo el suelo
187,Echo Crystalline Ridge #187,-38.89475897,110.2826521,proactivo,81.60%,227 metros bajo el suelo
188,Onyx Strata #188,-56.85838782,-135.8407548,proactivo,87.60%,291 metros bajo el suelo
189,Nova Acclivity #189,-64.77914304,148.7113161,proactivo,90.90%,345 metros bajo el suelo
190,Cosmo Rift #190,-61.25798492,-147.6922241,proactivo,91.50%,390 metros bajo el suelo
191,Cosmo Chasm #191,-46.91685415,132.8786622,proactivo,94.90%,483 metros bajo el suelo
192,Lumina Chasm #192,-24.28881875,-105.6542186,proactivo,85.70%,324 metros bajo el suelo
193,Cosmo Geode Field #193,2.629340697,68.56165937,proactivo,84.40%,389 metros bajo el suelo
194,Nova Core Matrix #194,29.08308078,-25.06543361,proactivo,94.70%,145 metros bajo el suelo
195,Helios Resonator #195,50.39988828,-20.77190641,proactivo,93.00%,246 metros bajo el suelo
196,Zenith Acclivity #196,62.81458428,64.66914808,proactivo,88.70%,126 metros bajo el suelo
197,Pyrite Resonator #197,64.13436612,-102.5262842,proactivo,86.10%,181 metros bajo el suelo
198,Pyrite Chasm #198,54.1261213,130.8074541,proactivo,90.00%,393 metros bajo el suelo
199,Echo Core Matrix #199,34.55760196,-146.8711934,proactivo,89.80%,340 metros bajo el suelo
200,Helios Vein #200,8.88518762,149.2171471,proactivo,94.50%,429 metros bajo el suelo
201,Cosmo Sill #201,-18.35661375,-137.6262029,proactivo,93.90%,468 metros bajo el suelo
202,Zephyr Core Matrix #202,-42.35609399,113.1809562,proactivo,81.30%,402 metros bajo el suelo
203,Echo Nexus #203,-58.8742348,-78.16459568,proactivo,86.60%,250 metros bajo el suelo
204,Krypton Vein #204,-64.99344376,35.84765337,proactivo,82.80%,112 metros bajo el suelo
205,Solstis Geode Field #205,-59.63288752,9.817463708,proactivo,85.70%,490 metros bajo el suelo
206,Chronos Deposit #206,-43.73939892,-54.56562859,ancestral,89.40%,221 metros bajo el suelo
207,Vesta Resonator #207,-20.12023831,94.21735777,ancestral,89.70%,334 metros bajo el suelo
208,Beryl Sill #208,7.052751716,-125.0691754,ancestral,86.00%,193 metros bajo el suelo
209,Apex Strata #209,32.98001711,144.2395182,ancestral,80.40%,250 metros bajo el suelo
210,BioPulse Vortex #210,53.08203566,-149.9378742,ancestral,83.20%,194 metros bajo el suelo
211,Zephyr Vortex #211,63.80819612,141.6320163,ancestral,93.70%,184 metros bajo el suelo
212,Helios Nexus #212,63.26394118,-120.0977125,ancestral,85.00%,173 metros bajo el suelo
213,Apex Sill #213,51.54540236,87.34626911,ancestral,86.30%,182 metros bajo el suelo
214,Verid Sync Node #214,30.72242036,-46.43667459,ancestral,83.50%,397 metros bajo el suelo
215,BioPulse Sill #215,4.472949903,1.189889558,ancestral,88.35%,367 metros bajo el suelo
216,Onyx Deposit #216,-22.56657585,44.16803129,ancestral,84.10%,119 metros bajo el suelo
217,Zenith Geode Field #217,-45.62017661,-85.40065316,ancestral,82.70%,411 metros bajo el suelo
218,Magma Crystalline Ridge #218,-60.61590436,118.6568446,ancestral,82.20%,446 metros bajo el suelo
219,Magma Vein #219,-64.9050699,-140.8304738,ancestral,88.30%,243 metros bajo el suelo
220,Aura Rift #220,-57.73007966,149.8505212,ancestral,92.80%,403 metros bajo el suelo
221,Helios Deposit #221,-40.35824924,-144.8745134,ancestral,90.90%,236 metros bajo el suelo
222,Vesta Sync Node #222,-15.85795788,126.3672102,ancestral,81.60%,243 metros bajo el suelo
223,Lumina Strata #223,11.44331806,-96.05719563,ancestral,89.40%,397 metros bajo el suelo
224,Solstis Vein #224,36.72336543,56.77542844,ancestral,84.10%,381 metros bajo el suelo
225,Cosmo Acclivity #225,55.5169799,-12.19082999,ancestral,90.20%,109 metros bajo el suelo
226,Vesta Deposit #226,64.50465307,-33.53239332,ancestral,88.80%,165 metros bajo el suelo
227,Magma Nexus #227,62.09889594,76.12368741,ancestral,92.50%,434 metros bajo el suelo
228,Vesta Sync Node #228,48.7246364,-111.6050207,ancestral,80.20%,148 metros bajo el suelo
229,Solstis Vein #229,26.7441644,136.6624328,ancestral,86.30%,181 metros bajo el suelo
230,Apex Core Matrix #230,0.03988165057,-148.9555587,ancestral,84.40%,285 metros bajo el suelo
231,Zephyr Sync Node #231,-26.67144537,147.336219,ancestral,92.30%,307 metros bajo el suelo
232,Apex Resonator #232,-48.67180599,-131.9556602,ancestral,84.50%,229 metros bajo el suelo
233,Magma Geode Field #233,-62.07528556,104.2504283,ancestral,93.30%,113 metros bajo el suelo
234,BioPulse Acclivity #234,-64.514433,-66.80819491,ancestral,92.40%,152 metros bajo el suelo
235,Pyrite Deposit #235,-55.55842272,23.12606876,ancestral,80.40%,431 metros bajo el suelo
236,Tellurium Acclivity #236,-36.78915112,22.71603475,ancestral,93.10%,304 metros bajo el suelo
237,Apex Geode Field #237,-11.52182691,-66.43645812,ancestral,83.50%,445 metros bajo el suelo
238,Apex Crystalline Ridge #238,15.78059285,103.951709,ancestral,83.30%,423 metros bajo el suelo
239,Echo Strata #239,40.29569299,-131.7578588,ancestral,86.90%,491 metros bajo el suelo
240,Aura Sync Node #240,57.69338147,147.2578101,ancestral,82.30%,180 metros bajo el suelo
241,Aura Core Matrix #241,64.90071175,-149.0038658,ancestral,86.90%,439 metros bajo el suelo
242,Magma Sync Node #242,60.64465604,136.832944,ancestral,91.20%,495 metros bajo el suelo
243,Beryl Chasm #243,45.67695972,-111.8818102,ancestral,86.70%,189 metros bajo el suelo
244,Cosmo Vortex #244,22.64136081,76.48090305,ancestral,84.00%,482 metros bajo el suelo
245,Vesta Sync Node #245,-4.393372331,-33.93667112,ancestral,82.70%,329 metros bajo el suelo
246,Krypton Geode Field #246,-30.65210593,-11.77724962,ancestral,86.60%,489 metros bajo el suelo
247,Lumina Resonator #247,-51.49677068,56.39117396,ancestral,92.80%,265 metros bajo el suelo
248,Helios Sill #248,-63.24558203,-95.73815644,ancestral,94.60%,280 metros bajo el suelo
249,Zephyr Vein #249,-63.82335228,126.1431846,ancestral,92.40%,272 metros bajo el suelo
250,BioPulse Core Matrix #250,-53.12803011,-144.7664254,ancestral,83.80%,408 metros bajo el suelo
251,Vesta Rift #251,-33.04872586,149.8684662,ancestral,83.00%,138 metros bajo el suelo
252,Lumina Sync Node #252,-7.132038771,-140.9727758,ancestral,89.60%,248 metros bajo el suelo
253,Lumina Geode Field #253,20.04437739,118.9102126,ancestral,86.20%,177 metros bajo el suelo
254,Aether Resonator #254,43.68036342,-85.74142246,ancestral,83.80%,348 metros bajo el suelo
255,Solstis Nexus #255,59.60110486,44.56437405,ancestral,87.20%,462 metros bajo el suelo
256,Krypton Rift #256,64.99452769,0.7749917917,ancestral,83.40%,391 metros bajo el suelo
257,Echo Core Matrix #257,58.90799387,-46.04197332,ancestral,89.00%,225 metros bajo el suelo
258,Solstis Vortex #258,42.41656535,87.00862947,ancestral,85.50%,389 metros bajo el suelo
259,Zenith Vein #259,18.43311637,-119.8486701,ancestral,87.90%,458 metros bajo el suelo
260,BioPulse Rift #260,-8.806166369,141.4948317,ancestral,94.90%,402 metros bajo el suelo
261,BioPulse Vortex #261,-34.49001957,-149.9253605,ancestral,89.50%,374 metros bajo el suelo
262,Cosmo Strata #262,-54.08191481,144.3528441,ancestral,82.80%,379 metros bajo el suelo
263,Cosmo Geode Field #263,-64.12134372,-125.2977563,ancestral,88.70%,401 metros bajo el suelo
264,Beryl Deposit #264,-62.8350461,94.53984418,ancestral,85.80%,171 metros bajo el suelo
265,Giga Sync Node #265,-50.45022016,-54.95190026,ancestral,83.90%,445 metros bajo el suelo
266,Magma Resonator #266,-29.15439262,10.23144281,ancestral,85.90%,445 metros bajo el suelo
267,Zenith Resonator #267,-2.709036718,35.44463253,ancestral,94.00%,498 metros bajo el suelo
268,Beryl Vein #268,24.21481523,-77.81017529,ancestral,84.30%,306 metros bajo el suelo
269,Onyx Acclivity #269,46.86161433,112.9082391,ancestral,86.30%,384 metros bajo el suelo
270,Cosmo Vortex #270,61.23126579,-137.460661,ancestral,93.70%,130 metros bajo el suelo
271,Nova Deposit #271,64.785664,149.174242,ancestral,92.20%,150 metros bajo el suelo
272,Onyx Deposit #272,56.89699706,-146.9549325,ancestral,80.90%,237 metros bajo el suelo
273,Helios Rift #273,38.95863697,131.010016,ancestral,87.30%,404 metros bajo el suelo
274,Zenith Deposit #274,14.13902887,-102.8287497,ancestral,82.50%,262 metros bajo el suelo
275,Helios Deposit #275,-13.17795008,65.04326685,ancestral,88.80%,434 metros bajo el suelo
276,Solstis Vein #276,-38.16731312,-21.18273572,global,87.10%,331 metros bajo el suelo
277,Krypton Strata #277,-56.41519938,-24.65626526,global,90.80%,319 metros bajo el suelo
278,Helios Crystalline Ridge #278,-64.6984922,68.19236835,global,86.60%,397 metros bajo el suelo
279,Apex Sync Node #279,-61.55411699,-105.3592967,global,92.30%,157 metros bajo el suelo
280,Helios Nexus #280,-47.53746345,132.6856552,global,89.20%,410 metros bajo el suelo
281,Chronos Chasm #281,-25.12428733,-147.6191589,global,84.20%,317 metros bajo el suelo
282,Helios Resonator #282,1.726581324,148.765017,global,91.00%,169 metros bajo el suelo
283,Onyx Acclivity #283,28.27248463,-136.0162061,global,90.80%,213 metros bajo el suelo
284,Pyrite Geode Field #284,49.82463061,110.5634665,global,85.60%,251 metros bajo el suelo
285,Onyx Geode Field #285,62.57627262,-74.7840871,global,84.40%,150 metros bajo el suelo
286,Beryl Nexus #286,64.27509336,32.0198657,global,81.50%,166 metros bajo el suelo
287,Echo Sill #287,54.62103084,13.73501468,global,93.70%,326 metros bajo el suelo
288,Solstis Strata #288,35.31927814,-58.20704318,global,86.20%,105 metros bajo el suelo
289,Cosmo Chasm #289,9.779095887,97.24252744,global,81.00%,165 metros bajo el suelo
290,Helios Sill #290,-17.48836404,-127.1955489,global,93.20%,290 metros bajo el suelo
291,BioPulse Sync Node #291,-41.66686144,145.2684922,global,89.20%,417 metros bajo el suelo
292,Zenith Chasm #292,-58.48575826,-149.7733423,global,93.50%,448 metros bajo el suelo
293,Krypton Acclivity #293,-64.97433968,140.2893458,global,94.50%,226 metros bajo el suelo
294,Beryl Vein #294,-59.98653026,-117.7023089,global,83.70%,133 metros bajo el suelo
295,Apex Vein #295,-44.40332469,84.12186348,global,91.40%,401 metros bajo el suelo
296,Solstis Rift #296,-20.97717818,-42.68442673,global,82.90%,397 metros bajo el suelo
297,Nova Chasm #297,6.154158674,-2.73974016,global,82.30%,261 metros bajo el suelo
298,Verid Acclivity #298,32.19848902,47.90801502,global,81.30%,374 metros bajo el suelo
299,Onyx Nexus #299,52.55561351,-88.60167601,global,92.20%,259 metros bajo el suelo
300,Verid Geode Field #300,63.62986163,121.0199307,global,91.60%,488 metros bajo el suelo
301,Aura Strata #301,63.4651935,-142.1349106,global,88.70%,440 metros bajo el suelo
302,Magma Vortex #302,52.09069438,149.9744742,global,82.10%,187 metros bajo el suelo
303,Apex Crystalline Ridge #303,31.51543737,-143.8064054,global,86.10%,372 metros bajo el suelo
304,Onyx Sync Node #304,5.373621639,124.2068026,global,89.40%,406 metros bajo el suelo
305,Echo Chasm #305,-21.71733467,-93.00627068,global,87.60%,421 metros bajo el suelo
306,Krypton Chasm #306,-44.9723671,53.1189429,global,85.10%,117 metros bajo el suelo
307,BioPulse Core Matrix #307,-60.28394886,-8.270300008,global,93.20%,362 metros bajo el suelo
308,Magma Acclivity #308,-64.94760156,-37.35078981,global,89.40%,107 metros bajo el suelo
309,Zephyr Resonator #309,-58.13958614,79.48331175,global,82.80%,434 metros bajo el suelo
310,Tellurium Rift #310,-41.06239957,-114.1920836,global,92.40%,130 metros bajo el suelo
311,Solstis Resonator #311,-16.73237828,138.2353024,global,80.40%,414 metros bajo el suelo
312,Aura Sync Node #312,10.5530761,-149.3673286,global,91.30%,333 metros bajo el suelo
313,BioPulse Acclivity #313,35.97454499,146.54843,global,90.20%,282 metros bajo el suelo
314,Verid Core Matrix #314,55.04184482,-130.0418919,global,89.70%,311 metros bajo el suelo
315,Apex Chasm #315,64.38712626,101.3894268,global,80.40%,217 metros bajo el suelo`;

export const getDeposits315 = (): MineralDeposit315[] => {
    const lines = rawCSV.trim().split('\n');
    const headers = lines[0].split(',');
    
    return lines.slice(1).map(line => {
        const parts = line.split(',');
        // Correcting any trailing characters that could arise (e.g., Onyx Chasm coordinate containing equal sign in CSV raw row)
        // Item 69: 69,Onyx Chasm #69,-52.5790711893109=,109.7558666,virgenes,94.70%,239 metros bajo el suelo
        let latStr = parts[2];
        if (latStr.endsWith('=')) {
            latStr = latStr.slice(0, -1);
        }
        
        return {
            id: parseInt(parts[0], 10),
            nombre: parts[1],
            latitud: parseFloat(latStr),
            longitud: parseFloat(parts[3]),
            tipo: parts[4],
            probabilidad: parts[5],
            profundidad: parts[6]
        };
    });
};

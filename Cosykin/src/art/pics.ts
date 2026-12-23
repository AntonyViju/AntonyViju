// Drawings from the design canvas. {name} is a theme colour, filled in when drawn.
export const PICS = {
 "wall": {
  "box": [-80, -40, 550, 470],
  "xml": "<defs><linearGradient id=\"rm-w\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{w1}\"/><stop offset=\"1\" stop-color=\"{w2}\"/></linearGradient></defs><rect x=\"-80\" y=\"-40\" width=\"550\" height=\"470\" fill=\"url(#rm-w)\"/>"
 },
 "floor": {
  "box": [-81, 429, 552, 502],
  "xml": "<defs><linearGradient id=\"rm-f\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{f1}\"/><stop offset=\"1\" stop-color=\"{f2}\"/></linearGradient></defs><rect x=\"-80\" y=\"430\" width=\"550\" height=\"500\" fill=\"url(#rm-f)\"/><g stroke=\"#000\" stroke-opacity=\".12\" stroke-width=\"2\"><path d=\"M-80 468H470M-80 520H470M80 430L50 620M210 430V620M330 430L360 620\"/></g>"
 },
 "skirt": {
  "box": [-80, 418, 550, 17],
  "xml": "<rect x=\"-80\" y=\"418\" width=\"550\" height=\"16\" fill=\"#FFF8EC\"/><rect x=\"-80\" y=\"431\" width=\"550\" height=\"4\" fill=\"#000\" opacity=\".14\"/>"
 },
 "stripe": {
  "box": [-78, -40, 550, 470],
  "xml": "<rect x=\"-78\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"-34\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"10\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"54\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"98\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"142\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"186\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"230\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"274\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"318\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"362\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"406\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/><rect x=\"450\" y=\"-40\" width=\"22\" height=\"470\" fill=\"{wst}\" opacity=\".45\"/>"
 },
 "light": {
  "box": [-35, 140, 460, 380],
  "xml": "<defs><radialGradient id=\"rm-l\"><stop offset=\"0\" stop-color=\"#FFF1C4\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFF1C4\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"195\" cy=\"330\" rx=\"230\" ry=\"190\" fill=\"url(#rm-l)\"/>"
 },
 "window": {
  "box": [7, 235, 126, 140],
  "xml": "<defs><linearGradient id=\"rm-s\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{s1}\"/><stop offset=\"1\" stop-color=\"{s2}\"/></linearGradient></defs><rect x=\"14\" y=\"236\" width=\"112\" height=\"126\" rx=\"12\" fill=\"{fr}\"/><rect x=\"24\" y=\"246\" width=\"92\" height=\"106\" rx=\"5\" fill=\"url(#rm-s)\"/>{view}<path d=\"M70 246V352M24 298H116\" stroke=\"{fr}\" stroke-width=\"6\"/><rect x=\"8\" y=\"358\" width=\"124\" height=\"11\" rx=\"5\" fill=\"{fr}\"/><rect x=\"12\" y=\"369\" width=\"116\" height=\"5\" fill=\"#000\" opacity=\".12\"/>"
 },
 "view_capling": {
  "box": [24, 287, 92, 65],
  "xml": "<circle cx=\"80\" cy=\"306\" r=\"19\" fill=\"#FFF3C9\"/><path d=\"M24 352V326C42 306 56 330 70 322C88 310 98 328 116 314V352Z\" fill=\"#7FA35A\"/>"
 },
 "view_dozzo": {
  "box": [38, 248, 61, 72],
  "xml": "<circle cx=\"40\" cy=\"262\" r=\"2\" fill=\"#FFF3B8\"/><circle cx=\"62\" cy=\"250\" r=\"1.5\" fill=\"#FFF3B8\"/><circle cx=\"96\" cy=\"268\" r=\"2.2\" fill=\"#FFF3B8\"/><circle cx=\"84\" cy=\"300\" r=\"1.5\" fill=\"#FFF3B8\"/><circle cx=\"46\" cy=\"318\" r=\"1.8\" fill=\"#FFF3B8\"/><path d=\"M96 284A16 16 0 1 1 78 262A13 13 0 0 0 96 284Z\" fill=\"#FFE07A\"/>"
 },
 "view_woolby": {
  "box": [24, 257, 92, 95],
  "xml": "<g fill=\"#fff\"><ellipse cx=\"54\" cy=\"272\" rx=\"17\" ry=\"8\"/><ellipse cx=\"66\" cy=\"266\" rx=\"12\" ry=\"9\"/><ellipse cx=\"94\" cy=\"300\" rx=\"15\" ry=\"7\"/></g><path d=\"M24 352V334C48 318 90 340 116 326V352Z\" fill=\"#8CC587\"/>"
 },
 "shelf": {
  "box": [276, 280, 104, 72],
  "xml": "<defs><linearGradient id=\"rm-b\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{b1}\"/><stop offset=\"1\" stop-color=\"{b2}\"/></linearGradient></defs><rect x=\"276\" y=\"336\" width=\"104\" height=\"11\" rx=\"4\" fill=\"{d1}\"/><rect x=\"280\" y=\"347\" width=\"96\" height=\"5\" fill=\"#000\" opacity=\".14\"/><rect x=\"284\" y=\"282\" width=\"13\" height=\"54\" rx=\"3\" fill=\"{n2}\"/><rect x=\"298\" y=\"290\" width=\"11\" height=\"46\" rx=\"3\" fill=\"{p2}\"/><g transform=\"translate(314 278)\"><rect x=\"2\" y=\"2\" width=\"36\" height=\"56\" rx=\"4\" fill=\"url(#rm-b)\"/><rect x=\"2\" y=\"2\" width=\"8\" height=\"56\" rx=\"4\" fill=\"#000\" opacity=\".2\"/><path d=\"M24 40C12 32 16 22 24 27C32 22 36 32 24 40Z\" fill=\"#FFF8EC\"/></g>"
 },
 "plant": {
  "box": [357, 286, 24, 50],
  "xml": "<path d=\"M360 336l-3-20h18l-3 20z\" fill=\"#FFF8EC\"/><path d=\"M366 318C354 306 356 292 362 286C368 296 368 306 366 318ZM367 318C366 304 374 296 380 294C382 306 376 314 367 318Z\" fill=\"#5E9A5A\"/>"
 },
 "rug": {
  "box": [16, 502, 358, 87],
  "xml": "<ellipse cx=\"195\" cy=\"548\" rx=\"178\" ry=\"40\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"195\" cy=\"542\" rx=\"176\" ry=\"39\" fill=\"{r1}\"/><ellipse cx=\"195\" cy=\"541\" rx=\"150\" ry=\"31\" fill=\"none\" stroke=\"{r2}\" stroke-width=\"7\"/>"
 },
 "desk": {
  "box": [-81, 623, 552, 306],
  "xml": "<defs><linearGradient id=\"rm-d\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{d1}\"/><stop offset=\"1\" stop-color=\"{d2}\"/></linearGradient></defs><rect x=\"-80\" y=\"628\" width=\"550\" height=\"300\" fill=\"url(#rm-d)\"/><rect x=\"-80\" y=\"624\" width=\"550\" height=\"9\" fill=\"#fff\" opacity=\".22\"/><g stroke=\"#000\" stroke-opacity=\".09\" stroke-width=\"3\" fill=\"none\"><path d=\"M0 660C120 652 220 672 390 660M0 704C160 712 260 696 390 706M0 742C120 736 270 750 390 740\"/></g>"
 },
 "st_n1": {
  "box": [-13, -13, 26, 25],
  "xml": "<path d=\"M0 -13L4 -4L13 -4L6 2L9 12L0 6L-9 12L-6 2L-13 -4L-4 -4Z\" fill=\"#F2AE2E\"/>"
 },
 "st_n2": {
  "box": [-12, -11, 24, 22],
  "xml": "<path d=\"M0 11C-20 -2 -10 -17 0 -7C10 -17 20 -2 0 11Z\" fill=\"#DB4F78\"/>"
 },
 "st_n3": {
  "box": [-14, -14, 29, 25],
  "xml": "<path d=\"M-12 8C-14 -8 0 -14 13 -12C14 2 4 13 -12 8Z\" fill=\"#2A9196\"/><path d=\"M-10 6L6 -6\" stroke=\"#fff\" stroke-width=\"2\"/>"
 },
 "st_n4": {
  "box": [-12, -12, 24, 24],
  "xml": "<circle r=\"12\" fill=\"#5561BE\"/><path d=\"M5 5A8 8 0 1 1 -2 -8A6.500 6.500 0 0 0 5 5Z\" fill=\"#FFE07A\"/>"
 },
 "nb": {
  "box": [0, 0, 140, 118],
  "xml": "<defs><linearGradient id=\"rm-n\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{n1}\"/><stop offset=\"1\" stop-color=\"{n2}\"/></linearGradient></defs><ellipse cx=\"70\" cy=\"108\" rx=\"62\" ry=\"8\" fill=\"#000\" opacity=\".22\"/><path d=\"M10 40C30 30 54 32 70 42C86 32 110 30 130 40V104C110 96 86 98 70 107C54 98 30 96 10 104Z\" fill=\"url(#rm-n)\"/><path d=\"M16 34C34 26 56 28 70 38C84 28 106 26 124 34V96C106 90 84 92 70 101C56 92 34 90 16 96Z\" fill=\"#FFFDF5\"/><path d=\"M70 38V101\" stroke=\"#D8CDB8\" stroke-width=\"3\"/><g stroke=\"#B9C6E4\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M26 48C38 44 50 45 60 50M26 61C38 57 50 58 60 63M26 74C38 70 48 71 54 73M80 50C90 45 102 44 114 48\"/></g><g transform=\"translate(88 82) rotate(-52)\"><rect x=\"0\" y=\"-6\" width=\"58\" height=\"12\" rx=\"2\" fill=\"#FFB52E\"/><rect x=\"0\" y=\"-6\" width=\"58\" height=\"4\" fill=\"#FFD67F\"/><rect x=\"56\" y=\"-6\" width=\"11\" height=\"12\" rx=\"4\" fill=\"#F27C93\"/><path d=\"M0 -6L-15 0L0 6Z\" fill=\"#F6D9B0\"/><path d=\"M-9 -2.4L-15 0L-9 2.4Z\" fill=\"#3A2320\"/></g>"
 },
 "jar": {
  "box": [0, 0, 90, 118],
  "xml": "<ellipse cx=\"45\" cy=\"110\" rx=\"36\" ry=\"6\" fill=\"#000\" opacity=\".22\"/><path d=\"M16 34C8 40 7 48 7 58V94C7 106 14 110 24 110H66C76 110 83 106 83 94V58C83 48 82 40 74 34Z\" fill=\"#EAF7F8\" opacity=\".9\"/><g transform=\"translate(24 98) rotate(8)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{p1}\"/></g><g transform=\"translate(46 100) rotate(-6)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{n1}\"/></g><g transform=\"translate(67 97) rotate(12)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{b1}\"/></g><g transform=\"translate(32 83) rotate(-18)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{b1}\"/></g><g transform=\"translate(56 84) rotate(14)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{p1}\"/></g><g transform=\"translate(44 69) rotate(-8)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{n1}\"/></g><path d=\"M16 48V90\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".9\"/><rect x=\"13\" y=\"14\" width=\"64\" height=\"20\" rx=\"7\" fill=\"{b2}\"/><rect x=\"17\" y=\"17\" width=\"56\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".4\"/>"
 },
 "bigjar": {
  "box": [0, 0, 90, 118],
  "xml": "<ellipse cx=\"45\" cy=\"110\" rx=\"36\" ry=\"6\" fill=\"#000\" opacity=\".22\"/><path d=\"M16 34C8 40 7 48 7 58V94C7 106 14 110 24 110H66C76 110 83 106 83 94V58C83 48 82 40 74 34Z\" fill=\"#EAF7F8\" opacity=\".9\"/><g transform=\"translate(24 98) rotate(8)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{p1}\"/></g><g transform=\"translate(46 100) rotate(-6)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{n1}\"/></g><g transform=\"translate(67 97) rotate(12)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{b1}\"/></g><g transform=\"translate(32 83) rotate(-18)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{b1}\"/></g><g transform=\"translate(56 84) rotate(14)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{p1}\"/></g><g transform=\"translate(44 69) rotate(-8)\"><rect x=\"-10\" y=\"-7\" width=\"20\" height=\"14\" rx=\"3\" fill=\"{n1}\"/></g><path d=\"M16 48V90\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".9\"/>"
 },
 "lid": {
  "box": [0, 0, 64, 20],
  "xml": "<rect width=\"64\" height=\"20\" rx=\"7\" fill=\"{b2}\"/><rect x=\"4\" y=\"3\" width=\"56\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".4\"/>"
 },
 "house": {
  "box": [0, 0, 390, 844],
  "xml": "<rect width=\"390\" height=\"844\" fill=\"#1F5E63\"/><path d=\"M0 28H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 66H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 104H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 142H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 180H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 218H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 256H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 294H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 332H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 370H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 408H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 446H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 484H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 522H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 560H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 598H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 636H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 674H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 712H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 750H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 788H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 826H390\" stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\"3\"/><path d=\"M0 0H390V20H0Z\" fill=\"#12444A\"/>"
 },
 "word": {
  "box": [-1, -140, 558, 176],
  "xml": "<path d=\"M71 -78.3Q70.2 -78.3 69.2 -79.2Q68.2 -80 64.5 -81.1Q60.7 -82.1 58.1 -82.1Q48.9 -82.1 43.3 -75.6Q37.6 -69.1 37.6 -55.8Q37.6 -42.4 43.4 -35.9Q49.2 -29.4 58.1 -29.4Q61.7 -29.4 66.2 -30.5Q70.7 -31.5 72.6 -33.4Q72.9 -33.7 73.9 -33.7Q74.8 -33.7 77.4 -30.1Q80 -26.6 82.3 -20.8Q84.5 -15 84.5 -11.9Q84.5 -5.7 75 -2.1Q65.5 1.6 52.5 1.6Q31.6 1.6 18.2 -13.1Q4.7 -27.8 4.7 -54.7Q4.7 -81.5 18.6 -96.8Q32.4 -112.2 53.2 -112.2Q64.7 -112.2 73.5 -108.9Q82.3 -105.7 82.3 -100.1Q82.3 -94.6 78.1 -86.5Q73.9 -78.3 71 -78.3Z\" fill=\"#17474C\"/><path d=\"M105.7 -9.3Q95.9 -20.2 95.9 -39.5Q95.9 -58.8 105.7 -69.8Q115.6 -80.7 132.4 -80.7Q149.2 -80.7 159 -69.8Q168.8 -58.8 168.8 -39.5Q168.8 -20.2 159 -9.3Q149.2 1.6 132.4 1.6Q115.6 1.6 105.7 -9.3ZM132.5 -54.3Q123.5 -54.3 123.5 -39.7Q123.5 -25.2 132.5 -25.2Q141.4 -25.2 141.4 -39.7Q141.4 -54.3 132.5 -54.3Z\" fill=\"#17474C\"/><path d=\"M186.3 -28.5Q199.2 -20.7 206.6 -20.7Q211.3 -20.7 211.3 -24Q211.3 -26.4 203.1 -30.2Q183.3 -38.3 183.3 -56.6Q183.3 -68.3 191.9 -74.5Q200.4 -80.7 212.4 -80.7Q224.3 -80.7 232.6 -78.1Q240.9 -75.6 240.9 -71.5Q240.9 -68 237.5 -62.3Q234.1 -56.6 232.8 -56.2Q226 -60 218.1 -60Q213.9 -60 213.9 -56.9Q213.9 -55.1 215.5 -53.7Q217.2 -52.4 221.6 -50.4Q226 -48.4 229 -46.8Q231.9 -45.2 235.5 -42.4Q243.1 -36.4 243.1 -26.7Q243.1 -14.1 234.7 -6.2Q226.4 1.6 209.4 1.6Q198.2 1.6 189 -2.2Q179.9 -6 179.9 -12.7Q179.9 -17.1 182 -22Q184.1 -26.9 186.3 -28.5Z\" fill=\"#17474C\"/><path d=\"M251.7 -78.3Q251.7 -80 266.1 -80Q280.6 -80 281.1 -78.5L292.5 -41.1L303.4 -78.8Q304 -80 313.2 -80Q334.2 -80 333.3 -78L296.1 27.8Q296 28.8 287.5 28.8Q279 28.8 271.8 28.2Q264.5 27.7 264.8 26.9L278.6 -6.3Z\" fill=\"#17474C\"/><path d=\"M345.2 -109.5Q345.2 -112 359.5 -112Q373 -111.5 373 -109.9V-49.2L388.7 -78.1Q389.8 -80.5 402.1 -80.5Q414.4 -80.5 417.9 -78.9L397.4 -45.4L421.1 -0.9Q421.4 -0.3 415.2 0.1Q408.9 0.5 404.8 0.5Q389.6 0.5 388.5 -0.9L372.8 -36.1V-1.1Q372.8 0.9 359 0.9Q345.2 0.9 345.2 -0.9Z\" fill=\"#17474C\"/><path d=\"M459 -0.9Q459 0.3 445 0.3Q431 0.3 431 -0.8V-75.9Q431 -76.9 445 -76.9Q459 -76.9 459 -76.1Z\" fill=\"#17474C\"/><path d=\"M507.6 -0.9Q507.6 0.2 496.2 0.2Q480.4 -0.3 480.4 -1.6V-52.8H476.3Q472.2 -52.8 470.9 -59.8Q470.6 -61.9 470.6 -63.9Q470.6 -68.8 472.5 -73.7Q475.3 -80.7 481.3 -80.7Q487.4 -80.7 492.1 -77.8Q496.8 -75 498.4 -72.1Q508.4 -80.7 522.2 -80.7Q535.9 -80.7 542.1 -73.2Q548.3 -65.8 548.3 -48.9V-1.4Q548.3 0.5 534.7 0.5Q521.2 0.5 521.2 -1.4V-47.1Q521.2 -55.1 515.7 -55.1Q514.1 -55.1 511.2 -53.7Q508.4 -52.4 507.6 -51.7Z\" fill=\"#17474C\"/><g transform=\"translate(132.3 -71.7) rotate(-7) scale(0.396)\"><defs><radialGradient id=\"ckwh\" cx=\"0.34\" cy=\"0.2\" r=\"0.95\"><stop offset=\"0\" stop-color=\"#FF9DB8\"/><stop offset=\".5\" stop-color=\"#E4557F\"/><stop offset=\"1\" stop-color=\"#A92E57\"/></radialGradient><radialGradient id=\"ckwp\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#F6EEDC\"/><stop offset=\"1\" stop-color=\"#CDBC95\"/></radialGradient></defs><path d=\"M-92 -8C-92 -78 -48 -118 0 -118C48 -118 92 -78 92 -8Z\" fill=\"url(#ckwh)\"/><path d=\"M-66 -52C-56 -78 -38 -94 -20 -101\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\" stroke-linecap=\"round\" opacity=\".4\"/><circle cy=\"-126\" r=\"29\" fill=\"url(#ckwp)\"/><rect x=\"-104\" y=\"-22\" width=\"208\" height=\"44\" rx=\"22\" fill=\"#CDBC95\"/><rect x=\"-104\" y=\"-24\" width=\"208\" height=\"40\" rx=\"20\" fill=\"#FFF9EA\"/></g><circle cx=\"445.0\" cy=\"-97.9\" r=\"15\" fill=\"#E4557F\"/>"
 },
 "logo_capling": {
  "box": [1, -126, 767, 164],
  "xml": "<path d=\"M63.3 3.1Q35.7 3.1 19.7 -11Q3.7 -25 3.7 -50.6Q3.7 -66.2 8.8 -78Q13.9 -89.8 23.3 -96.8Q41.8 -110.8 72.2 -110.8Q91.8 -110.8 111.4 -105.4Q118.9 -103 118.9 -93.3Q118.9 -80.1 110.6 -80.1Q109.2 -80.1 101.6 -81.4Q93.9 -82.6 90.9 -82.6Q80 -82.6 74.1 -75Q68.2 -67.4 68.2 -56.9Q68.2 -46.4 73.7 -38.5Q79.2 -30.5 88.7 -30.2Q95.1 -29.9 111.5 -29.9Q119.5 -29.9 120.3 -22.4Q120.7 -19.6 120.7 -16.8Q120.7 -13.9 120.3 -11Q119.4 -5.5 111.7 -3Q104 -0.5 89.6 1.3Q75.2 3.1 63.3 3.1Z\" fill=\"#3A1F1A\"/><path d=\"M190.1 -80.4Q240 -80.4 240.5 -48Q240.8 -34.2 240.8 -22.7Q240.8 -11.2 240.6 -7.2Q240.5 -3.2 238.6 -1.5Q236.6 0.3 231.1 0.3H198.6Q193.7 0.3 191.9 -1.5Q190.1 -3.2 189.9 -6.7Q189.9 -6.9 189.8 -7.3Q189.8 -7.7 189.8 -8Q179.6 2.5 162.2 2.5Q150.1 2.5 141.6 -3.6Q133.1 -9.7 133.1 -20.3Q133.1 -30.9 139.1 -37.3Q145.2 -43.7 153.5 -46Q161.9 -48.3 171.5 -48.3Q181 -48.3 190.2 -46.4V-47Q190.2 -54.7 187.2 -58.1Q184.2 -61.4 177.6 -61.4Q170.9 -61.4 166.5 -60.3Q162 -59.1 159.7 -57.9Q153.4 -54.2 151 -54.2Q148.5 -54.2 146.6 -56.5Q144.7 -58.8 144.7 -63.7Q144.7 -68.5 146.5 -70.3Q148.2 -72.2 152.1 -74Q165.4 -80.4 190.1 -80.4ZM182.9 -17.8Q189.6 -17.8 189.8 -20.4Q190.1 -25.4 190.1 -33.7Q190.1 -36.9 185.2 -36.9Q180.3 -36.9 177.2 -34.5Q174.1 -32.2 174.1 -27.6Q174.1 -23 176.7 -20.4Q179.2 -17.8 182.9 -17.8Z\" fill=\"#3A1F1A\"/><path d=\"M318.2 -23.3Q327.3 -23.3 327.3 -38.2Q327.3 -53.2 318.2 -53.2Q314.7 -53.2 311.9 -50.8Q309 -48.4 309 -44.1V-32.3Q309 -28 311.9 -25.7Q314.7 -23.3 318.2 -23.3ZM269.2 -78 297.4 -77.8Q301.1 -77.8 303.8 -75.6Q306.6 -73.4 306.7 -69.3Q312.7 -74.6 321.2 -77.4Q329.7 -80.1 338 -80.1Q352.4 -80.1 361.6 -69.9Q370.8 -59.8 370.8 -39.1Q370.8 -27.3 367.6 -18.9Q364.4 -10.6 358.8 -6.1Q348.3 2 333.6 2Q319 2 310.7 -7.5Q309.7 -8.6 309.1 -8.1Q308.6 -7.7 308.6 -6.7Q308.6 4.1 307.7 17Q307.4 22.1 305.7 24.3Q304 26.5 298.8 26.5H269.4Q264.3 26.5 262.5 24.1Q260.8 21.6 260.6 16.5Q260.3 2 260.3 -20.7L260.6 -70.8Q260.6 -73.8 263.5 -75.9Q266.3 -78 269.2 -78Z\" fill=\"#3A1F1A\"/><path d=\"M395.5 -112H425Q430 -112 431.7 -109.6Q433.4 -107.3 433.8 -102Q434.8 -83.7 434.8 -51.3Q434.8 -18.8 433.5 -6.6Q433.2 -4.1 431.1 -2.1Q428.9 -0.2 423.5 0.2Q418.1 0.6 410.7 0.6Q403.4 0.6 397.5 0.3Q387.6 -0.5 387.1 -6.6Q385.6 -19.9 385.6 -53.9Q385.6 -87.8 386.8 -102Q387.3 -107.3 388.9 -109.6Q390.5 -112 395.5 -112Z\" fill=\"#3A1F1A\"/><path d=\"M464 -77.5H493.8Q499 -77.5 500.8 -75.2Q502.6 -72.9 503.1 -65Q503.6 -57.1 503.6 -36.2Q503.6 -15.3 502.7 -6.7Q502.3 -4.1 500.1 -2.1Q498 -0.2 492.5 0.2Q487.1 0.6 479.6 0.6Q472.1 0.6 465.9 0.2Q459.8 -0.2 457.7 -2.1Q455.5 -4.1 455.2 -6.7Q454.1 -16.7 454.1 -37.3Q454.1 -57.9 454.8 -65.4Q455.4 -72.9 457.1 -75.2Q458.7 -77.5 464 -77.5Z\" fill=\"#3A1F1A\"/><path d=\"M589.5 -6.6 589.7 -44Q589.7 -48.6 587.4 -50.9Q585.1 -53.2 581.6 -53.2Q578.2 -53.2 575.3 -50.8Q572.5 -48.4 572.5 -44.1V-34.8Q572.5 -14.6 571.6 -7.2Q571.1 -4.6 569 -2.6Q566.8 -0.6 561.4 -0.2Q556 0.2 550.6 0.2Q545.2 0.2 532.4 -0.5Q528.7 -0.6 526.5 -2.6Q524.4 -4.6 524.1 -7.2Q523 -17.2 523 -37.7Q523 -58.2 523.6 -65.8Q524.2 -73.4 525.9 -75.7Q527.6 -78 532.8 -78H562.7Q567.9 -78 569.7 -75.7Q571.4 -73.4 571.9 -67.9V-67.7Q583.7 -80 600.6 -80Q617.6 -80 627.2 -71.7Q636.9 -63.4 637.1 -48.9Q637.3 -34.3 637.3 -22.8Q637.3 -11.3 637.2 -7.4Q637 -3.4 635.1 -1.6Q633.2 0.2 627.7 0.2L598.2 0.5Q593.3 0.5 591.4 -1.3Q589.5 -3.1 589.5 -6.6Z\" fill=\"#3A1F1A\"/><path d=\"M705.4 -54.5Q696.4 -54.5 696.4 -41.3Q696.4 -28 705.1 -28Q708.9 -28 711.8 -30.1Q714.6 -32.2 714.6 -36V-46.6Q714.6 -50.3 711.8 -52.4Q708.9 -54.5 705.4 -54.5ZM763 -70.6 763.3 -23.6Q763.3 -8.3 763.2 -0.3Q763 7.7 758.6 14.1Q754.1 20.5 746.5 24.2Q731.5 31.1 706.5 31.1Q681.5 31.1 665.6 24.4Q661.8 22.7 660 20.8Q658.2 18.8 658.2 14Q658.2 9.2 660.2 6.9Q662.1 4.6 664.7 4.6Q667.3 4.6 671.1 6.4Q682.9 12.3 694.7 12.3Q700.1 12.3 704.4 11.1Q708.6 10 711.9 6.4Q715.2 2.9 715.2 -2.6L715.1 -10.7Q715.1 -12.3 714.2 -12.3Q713.7 -12.3 713.2 -11.8Q701 0 686.3 0Q671.6 0 661.7 -9.3Q651.8 -18.7 651.8 -38.9Q651.8 -59.1 663.4 -69.5Q675.1 -79.8 691.9 -79.8Q708.8 -79.8 716.9 -69.3Q717.1 -73.2 719.8 -75.4Q722.6 -77.5 726 -77.8Q729.3 -78.1 738.2 -78.1L754.5 -77.8Q757.4 -77.8 760.2 -75.8Q763 -73.7 763 -70.6Z\" fill=\"#3A1F1A\"/><g transform=\"translate(478.9 -80.5)\"><path d=\"M-31 -2C-33 -26 -17 -40 0 -40C17 -40 33 -26 31 -2C24 4 -24 4 -31 -2Z\" fill=\"#1C868C\"/><circle cx=\"-11\" cy=\"-22\" r=\"6\" fill=\"#FFFFFF\"/><circle cx=\"10\" cy=\"-28\" r=\"4.5\" fill=\"#FFFFFF\"/><circle cx=\"15\" cy=\"-11\" r=\"4.5\" fill=\"#FFFFFF\"/></g>"
 },
 "logo_dozzo": {
  "box": [1, -122, 444, 131],
  "xml": "<path d=\"M18.3 1.2Q11.7 1.2 8.7 -0.8Q5.8 -2.8 5.1 -6Q4.3 -9.2 4.3 -12.9V-92.2Q4.3 -95.6 4.9 -98.8Q5.5 -102 8.4 -104.1Q11.4 -106.2 18.4 -106H44.8Q55.7 -106 65.4 -101.9Q75 -97.7 82.5 -90.4Q89.9 -83.2 94.1 -73.5Q98.3 -63.8 98.3 -52.9Q98.3 -41.7 94.1 -31.9Q89.9 -22.1 82.5 -14.7Q75 -7.2 65.3 -3Q55.5 1.2 44.3 1.2ZM32.4 -26.8H44.8Q51.7 -26.8 57.5 -30.3Q63.4 -33.8 66.8 -39.5Q70.3 -45.3 70.3 -52.3Q70.3 -59.4 66.8 -65.2Q63.4 -71 57.5 -74.5Q51.7 -77.9 44.6 -77.9H32.4Z\" fill=\"#FFFFFF\"/><circle cx=\"144.3\" cy=\"-37.8\" r=\"40.6\" fill=\"#FFE07A\"/><path d=\"M127.3 -40.8q7 8 14 0M148.3 -40.8q7 8 14 0M137.3 -24.8q7 7 14 0\" fill=\"none\" stroke=\"#2C3680\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M204.1 1.4Q198.4 1.4 194.3 -2.8Q190.3 -6.9 190.3 -12.6Q190.3 -15.3 191.2 -17.9Q192.2 -20.4 194.4 -22.4L223.9 -48.8H207.4Q204.1 -48.8 200.8 -49.4Q197.6 -50 195.5 -52.9Q193.3 -55.8 193.3 -62.8Q193.3 -69.7 195.5 -72.5Q197.6 -75.3 200.8 -75.9Q204.1 -76.6 207.4 -76.6H253.9Q259.6 -76.6 263.7 -72.6Q267.7 -68.6 267.7 -62.9Q267.7 -60 266.7 -57.3Q265.6 -54.6 263.7 -52.9L235.1 -26.5H255.8Q259.3 -26.5 262.4 -25.9Q265.6 -25.3 267.6 -22.3Q269.6 -19.3 269.6 -12.4Q269.6 -5.5 267.5 -2.6Q265.4 0.3 262.3 0.8Q259.1 1.4 255.6 1.4Z\" fill=\"#FFFFFF\"/><path d=\"M288.7 1.4Q283 1.4 278.9 -2.8Q274.9 -6.9 274.9 -12.6Q274.9 -15.3 275.9 -17.9Q276.9 -20.4 279 -22.4L308.5 -48.8H292.1Q288.7 -48.8 285.5 -49.4Q282.2 -50 280.1 -52.9Q277.9 -55.8 277.9 -62.8Q277.9 -69.7 280.1 -72.5Q282.2 -75.3 285.5 -75.9Q288.7 -76.6 292.1 -76.6H338.5Q344.2 -76.6 348.3 -72.6Q352.3 -68.6 352.3 -62.9Q352.3 -60 351.3 -57.3Q350.2 -54.6 348.4 -52.9L319.7 -26.5H340.4Q343.9 -26.5 347.1 -25.9Q350.2 -25.3 352.2 -22.3Q354.2 -19.3 354.2 -12.4Q354.2 -5.5 352.1 -2.6Q350 0.3 346.9 0.8Q343.8 1.4 340.2 1.4Z\" fill=\"#FFFFFF\"/><path d=\"M400.3 2.8Q393.2 2.8 386 -0.1Q378.8 -2.9 372.8 -8.2Q366.7 -13.5 363.1 -20.9Q359.5 -28.4 359.5 -37.6Q359.5 -46 362.7 -53.4Q365.9 -60.8 371.5 -66.4Q377.1 -72 384.4 -75.2Q391.7 -78.4 400 -78.4Q411.3 -78.4 420.5 -73Q429.8 -67.5 435.3 -58.3Q440.8 -49.1 440.8 -37.7Q440.8 -28.1 437.1 -20.6Q433.4 -13 427.5 -7.8Q421.5 -2.6 414.3 0.1Q407.2 2.8 400.3 2.8ZM400 -25.3Q402.3 -25.3 405.3 -26.5Q408.3 -27.6 410.5 -30.4Q412.7 -33.1 412.7 -37.9Q412.7 -41.7 411.1 -44.5Q409.5 -47.3 406.6 -48.8Q403.7 -50.3 399.8 -50.3Q396.5 -50.3 393.7 -48.7Q390.9 -47.1 389.2 -44.3Q387.6 -41.4 387.6 -37.7Q387.6 -33.1 389.7 -30.4Q391.9 -27.6 394.8 -26.5Q397.7 -25.3 400 -25.3Z\" fill=\"#FFFFFF\"/><path transform=\"translate(400.1 -37.8)\" d=\"M0 -14C3 -6 6 -3 14 0C6 3 3 6 0 14C-3 6 -6 3 -14 0C-6 -3 -3 -6 0 -14Z\" fill=\"#FFE07A\"/>"
 },
 "logo_woolby": {
  "box": [-1, -122, 521, 169],
  "xml": "<path d=\"M243.7 -1.7C263.7 26 313.7 8 343.7 20\" fill=\"none\" stroke=\"#DB4F78\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M59.9 1.2Q58.7 -2.5 57.5 -6.5Q56.3 -10.5 55.1 -14.5Q54 -18.5 53.1 -22.4Q52.2 -26.3 51.5 -29.9Q50.7 -33.4 50.3 -36.4L54.2 -37Q53.9 -35.7 53.2 -33.4Q52.6 -31 51.7 -27.8Q50.8 -24.7 49.7 -21.1Q48.6 -17.5 47.3 -13.8Q46 -10.1 44.7 -6.6Q43.4 -3.1 42.1 -0.2L7.1 -1.6Q6.6 -5.2 5.9 -12.9Q5.2 -20.5 4.4 -31.1Q3.7 -41.7 3 -54.1Q2.4 -66.5 2 -79.7Q1.6 -93 1.6 -105.8L35.6 -104.6Q35.6 -99.1 35.4 -91.3Q35.1 -83.5 34.8 -74.9Q34.5 -66.3 34.1 -58.3Q33.8 -50.3 33.5 -44.4Q33.2 -38.4 33 -35.9L31.3 -33.7Q32.2 -35.8 33.2 -39.5Q34.2 -43.2 35.3 -47.8Q36.4 -52.4 37.4 -57.5Q38.5 -62.6 39.4 -67.6Q40.3 -72.7 40.9 -77.1Q41.5 -81.6 41.7 -84.8L63.8 -85.5Q63.8 -83.5 64.3 -79.1Q64.7 -74.6 65.4 -68.7Q66.1 -62.8 67 -56.5Q67.8 -50.2 68.7 -44.3Q69.6 -38.5 70.6 -34.1Q71.5 -29.7 72.3 -27.8L68 -27.6Q69.4 -35.4 70.4 -45.9Q71.5 -56.4 72.2 -67.6Q72.9 -78.8 73.2 -88.7Q73.5 -98.7 73.5 -105.4L103.8 -108.6Q103.8 -95.5 102.6 -81.6Q101.5 -67.8 99.6 -54.8Q97.8 -41.7 95.9 -30.7Q94 -19.7 92.4 -12.2Q90.8 -4.6 90.2 -1.9Z\" fill=\"#4A1430\"/><g transform=\"translate(151.4 -40.6)\"><circle r=\"41.9\" fill=\"#DB4F78\"/><path d=\"M20 -36.9Q4.0 0 20 36.9\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(-32)\"/><path d=\"M6 -41.5Q1.2 0 6 41.5\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(-32)\"/><path d=\"M-8 -41.2Q-1.6 0 -8 41.2\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(-32)\"/><path d=\"M-22 -35.7Q-4.4 0 -22 35.7\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(-32)\"/></g><g transform=\"translate(243.7 -40.6)\"><circle r=\"41.9\" fill=\"#DB4F78\"/><path d=\"M20 -36.9Q4.0 0 20 36.9\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(62)\"/><path d=\"M6 -41.5Q1.2 0 6 41.5\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(62)\"/><path d=\"M-8 -41.2Q-1.6 0 -8 41.2\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(62)\"/><path d=\"M-22 -35.7Q-4.4 0 -22 35.7\" fill=\"none\" stroke=\"#FFC3D3\" stroke-width=\"4\" stroke-linecap=\"round\" transform=\"rotate(62)\"/></g><path d=\"M342.4 -2.7Q339.9 -0.6 333.1 1.4Q326.2 3.4 318.3 3.4Q308.3 3.4 303 -0.9Q297.7 -5.2 295.8 -13.2Q293.8 -21.2 293.8 -32.2Q293.8 -41.8 294 -50.7Q294.1 -59.6 294.4 -67.9Q294.7 -76.2 295 -83.8Q295.4 -91.4 295.8 -98.3Q296.2 -105.3 296.5 -111.5Q303.5 -112 309.3 -112Q312.9 -112 316.6 -111.8Q320.2 -111.7 324.7 -111.3Q324.2 -103.6 323.7 -95.1Q323.2 -86.5 322.7 -78Q322.2 -69.5 321.8 -61.8Q321.4 -54.2 321.2 -48.4Q321 -42.5 321 -39.5Q321 -35 321.3 -31.5Q321.7 -27.9 322.9 -25.8Q324.1 -23.6 326.5 -23.6Q328.9 -23.6 330.5 -24.6Q332.1 -25.5 333.1 -27.1Q333.7 -25.9 335.1 -22.4Q336.4 -18.9 338 -14.7Q339.6 -10.5 340.9 -7.1Q342.1 -3.7 342.4 -2.7Z\" fill=\"#4A1430\"/><path d=\"M349.1 0.2Q348.8 -2.6 348.6 -8.9Q348.4 -15.3 348 -24Q347.7 -32.6 347.4 -42.6Q347.1 -52.5 346.9 -62.6Q346.6 -72.7 346.4 -81.7Q346.2 -90.7 346 -97.6Q345.9 -104.6 345.9 -108.1Q347 -108.3 354.9 -109.8Q362.8 -111.3 374.8 -113.2Q374.8 -108.7 374.9 -100.4Q375 -92.2 375.2 -82Q375.5 -71.7 376.1 -61.3Q378.2 -63.5 380.9 -65.4Q383.6 -67.3 386.8 -68.7Q389.9 -70.1 393.3 -70.9Q396.7 -71.6 400.3 -71.6Q409.1 -71.6 416 -67.7Q422.9 -63.8 426.8 -55.7Q430.8 -47.6 430.8 -34.9Q430.8 -18.9 422.3 -9.4Q413.8 0 399.9 0Q394.6 0 390.2 -1.6Q385.9 -3.1 383 -5.2Q380 -7.3 378.9 -8.9Q379 -7.4 379.1 -5.1Q379.3 -2.7 379.4 -0.8Q379.6 1.1 379.6 1.5Q370.9 1.6 363 1.2Q355.1 0.9 349.1 0.2ZM378.1 -29.5Q379.3 -28.9 381.4 -28.2Q383.5 -27.6 385.9 -27.1Q388.3 -26.7 390.6 -26.7Q397.3 -26.7 400.3 -29.3Q403.2 -31.9 403.2 -37.4Q403.2 -40 402.3 -42.2Q401.4 -44.4 399.4 -45.7Q397.4 -47.1 394.1 -47.1Q389.5 -47.1 386.2 -45.7Q382.9 -44.3 380.8 -42.5Q378.7 -40.6 377.6 -39.1Q377.6 -38.6 377.7 -37.6Q377.7 -36.7 377.7 -35.5Q377.8 -34.3 377.9 -33.1Q377.9 -31.9 378 -31Q378 -30 378.1 -29.5Z\" fill=\"#4A1430\"/><path d=\"M472.5 41.1Q459.9 41.1 449.8 37.3Q439.7 33.6 432.8 29.1Q434 25.9 436.4 20.9Q438.8 15.9 441.4 11.2Q443.9 6.6 445.5 4.4Q448.6 6.3 453.2 8.5Q457.8 10.8 463 12.4Q468.3 14 473.4 14Q478.2 14 481.4 11.5Q484.7 9 486.7 4.9Q488.7 0.9 489.7 -3.9Q490.7 -8.6 490.9 -13Q488.8 -10.1 485.7 -7.8Q482.6 -5.5 479 -4.1Q475.3 -2.8 471.7 -2.8Q459.2 -2.8 452.1 -9.4Q445.1 -15.9 442.3 -27Q439.5 -38 439.5 -51.6Q439.5 -56.9 439.7 -62.8Q440 -68.6 440.3 -75Q441.8 -75.4 445 -75.6Q448.2 -75.7 451.9 -75.7Q457.4 -75.7 462.6 -75.4Q467.9 -75.1 469.8 -74.7Q469.5 -73.2 469 -69.7Q468.5 -66.1 468.1 -61.4Q467.7 -56.7 467.7 -51.7Q467.7 -47.7 468.1 -43.9Q468.5 -40.1 469.4 -37.1Q470.3 -34.1 472 -32.3Q473.7 -30.5 476.2 -30.5Q481.3 -30.5 484 -34.8Q486.8 -39 487.9 -46.4Q489 -53.7 489 -62.9Q489 -65.3 488.9 -67.2Q488.9 -69.1 488.8 -70.5Q488.7 -72 488.6 -73Q488.5 -74 488.4 -74.7Q490.7 -74.8 492.8 -75Q495 -75.1 497.1 -75.1Q505.9 -75.1 515 -73.1Q515.4 -62.8 515.4 -50Q515.4 -43 515.3 -35.5Q515.2 -27.9 514.9 -20.1Q514.7 -12.3 514.2 -4.4Q513.5 9.1 508.8 19.4Q504 29.6 495 35.3Q486 41.1 472.5 41.1Z\" fill=\"#4A1430\"/>"
 },
 "bunting": {
  "box": [0, 0, 324, 60],
  "xml": "<path d=\"M14 4C90 40 234 40 310 4\" fill=\"none\" stroke=\"#8A4E30\" stroke-width=\"3\"/><path transform=\"translate(52 18) rotate(17)\" d=\"M-15 0H15L0 27Z\" fill=\"#2A9196\"/><path transform=\"translate(94 28) rotate(10)\" d=\"M-15 0H15L0 27Z\" fill=\"#DB4F78\"/><path transform=\"translate(139 32) rotate(3)\" d=\"M-15 0H15L0 27Z\" fill=\"#FFFDF5\"/><path transform=\"translate(185 32) rotate(-3)\" d=\"M-15 0H15L0 27Z\" fill=\"#5561BE\"/><path transform=\"translate(230 28) rotate(-10)\" d=\"M-15 0H15L0 27Z\" fill=\"#DB4F78\"/><path transform=\"translate(272 18) rotate(-17)\" d=\"M-15 0H15L0 27Z\" fill=\"#2A9196\"/>"
 },
 "flowers": {
  "box": [-4, -6, 348, 64],
  "xml": "<g transform=\"translate(22 12)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#F0638A\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(52 6)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#FFD36B\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(86 14)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#A9B4FF\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(120 5)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#F0638A\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(156 13)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#FFFDF5\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(190 6)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#FFB08A\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(226 13)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#A9B4FF\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(258 5)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#FFD36B\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(292 12)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#F0638A\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><g transform=\"translate(318 7)\"><path d=\"M0 26C-3 12 2 6 0 0\" stroke=\"#5E9A5A\" stroke-width=\"4\" fill=\"none\"/><circle r=\"9\" fill=\"#FFFDF5\"/><circle r=\"3.500\" fill=\"#FFF3B8\"/></g><path d=\"M0 26H340L330 56H10Z\" fill=\"#8A4E30\"/><path d=\"M0 26H340V33H0Z\" fill=\"#B0714B\"/>"
 },
 "back": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 5l-7 7 7 7\"/></g>"
 },
 "close": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></g>"
 },
 "mic": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/></g>"
 },
 "go": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 5l7 7-7 7\"/></g>"
 },
 "send": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5M6 11l6-6 6 6\"/></g>"
 },
 "call": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.127 .960 .361 1.903 .700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.907 .339 1.850 .573 2.810 .700A2 2 0 0 1 22 16.920Z\" fill=\"{c}\" stroke=\"none\"/></g>"
 },
 "hang": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(135 12 12)\"><path d=\"M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.127 .960 .361 1.903 .700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.907 .339 1.850 .573 2.810 .700A2 2 0 0 1 22 16.920Z\" fill=\"{c}\" stroke=\"none\"/></g></g>"
 },
 "tick": {
  "box": [0, 0, 24, 24],
  "xml": "<g fill=\"none\" stroke=\"{c}\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 13l5 5 9-11\"/></g>"
 },
 "tail": {
  "box": [0, 0, 34, 20],
  "xml": "<path d=\"M0 0H34C28 6 22 14 19 20C14 14 6 6 0 0Z\" fill=\"#FFFDF7\"/>"
 },
 "phone": {
  "box": [0, 0, 140, 118],
  "xml": "<defs><linearGradient id=\"rm-p\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{p1}\"/><stop offset=\"1\" stop-color=\"{p2}\"/></linearGradient></defs><ellipse cx=\"70\" cy=\"110\" rx=\"60\" ry=\"7\" fill=\"#000\" opacity=\".22\"/><path d=\"M34 54C36 44 104 44 106 54L122 98C124 110 16 110 18 98Z\" fill=\"url(#rm-p)\"/><rect x=\"46\" y=\"34\" width=\"10\" height=\"16\" rx=\"4\" fill=\"{p2}\"/><rect x=\"84\" y=\"34\" width=\"10\" height=\"16\" rx=\"4\" fill=\"{p2}\"/><g><path d=\"M10 34C10 12 38 6 70 6C102 6 130 12 130 34C130 46 100 46 98 36C96 26 44 26 42 36C40 46 10 46 10 34Z\" fill=\"url(#rm-p)\"/><path d=\"M24 24C36 14 60 12 84 13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".5\"/></g><circle cx=\"70\" cy=\"77\" r=\"23\" fill=\"#FFF8EC\"/><circle cx=\"85.0\" cy=\"77.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"80.6\" cy=\"87.6\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70.0\" cy=\"92.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"59.4\" cy=\"87.6\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"55.0\" cy=\"77.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"59.4\" cy=\"66.4\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70.0\" cy=\"62.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"80.6\" cy=\"66.4\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70\" cy=\"77\" r=\"6\" fill=\"{p1}\"/>"
 },
 "phoneBody": {
  "box": [0, 0, 140, 118],
  "xml": "<defs><linearGradient id=\"rm-p\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{p1}\"/><stop offset=\"1\" stop-color=\"{p2}\"/></linearGradient></defs><ellipse cx=\"70\" cy=\"110\" rx=\"60\" ry=\"7\" fill=\"#000\" opacity=\".22\"/><path d=\"M34 54C36 44 104 44 106 54L122 98C124 110 16 110 18 98Z\" fill=\"url(#rm-p)\"/><rect x=\"46\" y=\"34\" width=\"10\" height=\"16\" rx=\"4\" fill=\"{p2}\"/><rect x=\"84\" y=\"34\" width=\"10\" height=\"16\" rx=\"4\" fill=\"{p2}\"/><circle cx=\"70\" cy=\"77\" r=\"23\" fill=\"#FFF8EC\"/><circle cx=\"85.0\" cy=\"77.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"80.6\" cy=\"87.6\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70.0\" cy=\"92.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"59.4\" cy=\"87.6\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"55.0\" cy=\"77.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"59.4\" cy=\"66.4\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70.0\" cy=\"62.0\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"80.6\" cy=\"66.4\" r=\"3.6\" fill=\"{p2}\"/><circle cx=\"70\" cy=\"77\" r=\"6\" fill=\"{p1}\"/>"
 },
 "handset": {
  "box": [0, 0, 140, 118],
  "xml": "<defs><linearGradient id=\"rm-p\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{p1}\"/><stop offset=\"1\" stop-color=\"{p2}\"/></linearGradient></defs><g><path d=\"M10 34C10 12 38 6 70 6C102 6 130 12 130 34C130 46 100 46 98 36C96 26 44 26 42 36C40 46 10 46 10 34Z\" fill=\"url(#rm-p)\"/><path d=\"M24 24C36 14 60 12 84 13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".5\"/></g>"
 },
 "a1a": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M10 8H24V26C30 28 42 28 43 38H10Z\" fill=\"#2A9196\"/><path d=\"M8 38H44V44H8Z\" fill=\"#3A1F1A\"/><path d=\"M24 14H18M24 20H18\" stroke=\"#fff\" stroke-width=\"3\"/>"
 },
 "a1b": {
  "box": [0, 0, 48, 48],
  "xml": "<rect x=\"5\" y=\"9\" width=\"38\" height=\"25\" rx=\"5\" fill=\"#5561BE\"/><rect x=\"9\" y=\"13\" width=\"30\" height=\"17\" rx=\"3\" fill=\"#FFE1A0\"/><path d=\"M21 17L29 21.500L21 26Z\" fill=\"#5561BE\"/><path d=\"M4 36C14 30 34 30 44 36V44H4Z\" fill=\"#DB4F78\"/>"
 },
 "a1c": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M5 16H23V32C23 38 5 38 5 32Z\" fill=\"#F2AE2E\"/><path d=\"M25 20H43V36C43 42 25 42 25 36Z\" fill=\"#2A9196\"/><path d=\"M10 11C8 8 12 7 10 4M17 11C15 8 19 7 17 4M31 15C29 12 33 11 31 8M38 15C36 12 40 11 38 8\" stroke=\"#B79E7C\" stroke-width=\"2.500\" fill=\"none\" stroke-linecap=\"round\"/>"
 },
 "a1d": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M24 6C38 6 45 15 43 25C42 31 34 28 32 32C31 36 34 42 25 42C12 42 5 34 5 24C5 14 13 6 24 6Z\" fill=\"#E9C08C\"/><circle cx=\"16\" cy=\"18\" r=\"4\" fill=\"#DB4F78\"/><circle cx=\"27\" cy=\"14\" r=\"4\" fill=\"#2A9196\"/><circle cx=\"36\" cy=\"21\" r=\"3.500\" fill=\"#5561BE\"/><circle cx=\"14\" cy=\"29\" r=\"4\" fill=\"#F2AE2E\"/>"
 },
 "a2a": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M6 8H34C40 8 40 28 34 28H18L9 35V28H6C1 28 1 8 6 8Z\" fill=\"#2A9196\"/><path d=\"M10 15H30M10 21H24\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M24 32H40C45 32 45 42 40 42V46L34 42H24C19 42 19 32 24 32Z\" fill=\"#F2AE2E\"/>"
 },
 "a2b": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M24 4C31 13 30 19 24 19C18 19 17 13 24 4Z\" fill=\"#F2AE2E\"/><rect x=\"16\" y=\"20\" width=\"16\" height=\"20\" rx=\"3\" fill=\"#FFF3D6\" stroke=\"#D9C4A3\" stroke-width=\"2\"/><path d=\"M8 38H40C40 46 8 46 8 38Z\" fill=\"#5561BE\"/>"
 },
 "a2c": {
  "box": [0, 0, 48, 48],
  "xml": "<circle cx=\"24\" cy=\"24\" r=\"19\" fill=\"#F2AE2E\"/><path d=\"M13 20Q17 14 21 20M27 20Q31 14 35 20\" stroke=\"#3A1F1A\" stroke-width=\"3.500\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M13 27H35C34 39 14 39 13 27Z\" fill=\"#7A2028\"/>"
 },
 "a2d": {
  "box": [0, 0, 48, 48],
  "xml": "<rect x=\"8\" y=\"7\" width=\"32\" height=\"37\" rx=\"5\" fill=\"#DB4F78\"/><rect x=\"12\" y=\"13\" width=\"24\" height=\"27\" rx=\"2\" fill=\"#FFFDF5\"/><rect x=\"17\" y=\"4\" width=\"14\" height=\"8\" rx=\"3\" fill=\"#3A1F1A\"/><path d=\"M15 21L18 24L22 18M15 32L18 35L22 29\" stroke=\"#2A9196\" stroke-width=\"3\" fill=\"none\"/><path d=\"M26 22H33M26 33H33\" stroke=\"#B79E7C\" stroke-width=\"3\"/>"
 },
 "a3a": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M38 32A18 18 0 1 1 22 6A14 14 0 0 0 38 32Z\" fill=\"#5561BE\"/><circle cx=\"36\" cy=\"12\" r=\"3\" fill=\"#F2AE2E\"/><circle cx=\"42\" cy=\"21\" r=\"2\" fill=\"#F2AE2E\"/>"
 },
 "a3b": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M27 3L9 27H22L19 45L39 19H26Z\" fill=\"#F2AE2E\"/><path d=\"M25 9L15 23\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".6\"/>"
 },
 "a3c": {
  "box": [0, 0, 48, 48],
  "xml": "<circle cx=\"24\" cy=\"24\" r=\"18\" fill=\"#DB4F78\"/><path d=\"M8 19C20 10 32 12 41 20M7 29C18 20 32 22 41 31M15 38C22 32 30 33 34 37\" stroke=\"#FFC3D3\" stroke-width=\"3\" fill=\"none\"/><path d=\"M38 37C44 40 40 45 46 45\" stroke=\"#DB4F78\" stroke-width=\"3\" fill=\"none\"/>"
 },
 "a3d": {
  "box": [0, 0, 48, 48],
  "xml": "<path d=\"M24 42C2 26 10 6 24 16C38 6 46 26 24 42Z\" fill=\"#DB4F78\"/><path d=\"M13 20C13 16 16 14 19 15\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" opacity=\".7\"/>"
 },
 "hBody": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><defs><linearGradient id=\"ldb\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFDF5\"/><stop offset=\"1\" stop-color=\"#F1DDBB\"/></linearGradient></defs><ellipse cx=\"512\" cy=\"884\" rx=\"330\" ry=\"36\" fill=\"#0F3B40\" opacity=\".35\"/><path d=\"M232 470H792V800Q792 880 712 880H312Q232 880 232 800Z\" fill=\"url(#ldb)\"/><path d=\"M742 470H792V800Q792 880 712 880H640Q742 860 742 780Z\" fill=\"#D9B98C\" opacity=\".45\"/><path d=\"M232 470H792V520C700 548 324 548 232 520Z\" fill=\"#B98A5A\" opacity=\".35\"/><g transform=\"translate(406 646)\"><g transform=\"translate(0 0)\"><path d=\"M-46 62V-14C-46 -46 -26 -64 0 -64C26 -64 46 -46 46 -14V62Q46 70 38 70H-38Q-46 70 -46 62Z\" fill=\"#3A2320\"/></g><g transform=\"translate(212 0)\"><path d=\"M-46 62V-14C-46 -46 -26 -64 0 -64C26 -64 46 -46 46 -14V62Q46 70 38 70H-38Q-46 70 -46 62Z\" fill=\"#3A2320\"/></g></g><g transform=\"translate(512 470) scale(3.16 2.92)\"></g></g>"
 },
 "hHat": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(512 470) scale(3.16 2.92)\"><g><defs><radialGradient id=\"ldh\" cx=\"0.34\" cy=\"0.2\" r=\"0.95\"><stop offset=\"0\" stop-color=\"#FF9DB8\"/><stop offset=\".5\" stop-color=\"#E4557F\"/><stop offset=\"1\" stop-color=\"#A92E57\"/></radialGradient><radialGradient id=\"ldp\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#F6EEDC\"/><stop offset=\"1\" stop-color=\"#CDBC95\"/></radialGradient></defs><path d=\"M-92 -8C-92 -78 -48 -118 0 -118C48 -118 92 -78 92 -8Z\" fill=\"url(#ldh)\"/><path d=\"M-66 -18C-65 -60 -41 -92 -13 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M-40 -18C-39 -60 -25 -92 -8 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M-14 -18C-14 -60 -9 -92 -3 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M14 -18C14 -60 9 -92 3 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M40 -18C39 -60 25 -92 8 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M66 -18C65 -60 41 -92 13 -112\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"5\" opacity=\".55\"/><path d=\"M-66 -52C-56 -78 -38 -94 -20 -101\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\" stroke-linecap=\"round\" opacity=\".4\"/><circle cy=\"-126\" r=\"29\" fill=\"url(#ldp)\"/><rect x=\"-104\" y=\"-22\" width=\"208\" height=\"44\" rx=\"22\" fill=\"#CDBC95\"/><rect x=\"-104\" y=\"-24\" width=\"208\" height=\"40\" rx=\"20\" fill=\"#FFF9EA\"/><path d=\"M-84 14L-86 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-63 14L-64 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-42 14L-43 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-21 14L-21 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M0 14L0 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M21 14L21 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M42 14L43 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M63 14L64 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M84 14L86 -14\" stroke=\"#C9B994\" stroke-width=\"5\" stroke-linecap=\"round\"/></g></g></g>"
 },
 "hSmile": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g><ellipse cx=\"318\" cy=\"752\" rx=\"42\" ry=\"28\" fill=\"#F08A6B\" opacity=\".5\"/><ellipse cx=\"706\" cy=\"752\" rx=\"42\" ry=\"28\" fill=\"#F08A6B\" opacity=\".5\"/></g><path d=\"M462 752Q512 806 562 752\" fill=\"none\" stroke=\"#3A2320\" stroke-width=\"26\" stroke-linecap=\"round\"/></g>"
 },
 "hLight1": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(406 646)\"><path d=\"M-34 58V26C-20 12 20 12 34 26V58Z\" fill=\"#F2A33A\"/></g></g>"
 },
 "hShine1": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(406 646)\"><circle cx=\"14\" cy=\"-26\" r=\"17\" fill=\"#fff\"/></g></g>"
 },
 "hLight2": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(618 646)\"><path d=\"M-34 58V26C-20 12 20 12 34 26V58Z\" fill=\"#F2A33A\"/></g></g>"
 },
 "hShine2": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(618 646)\"><circle cx=\"14\" cy=\"-26\" r=\"17\" fill=\"#fff\"/></g></g>"
 },
 "hDark": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><path d=\"M232 470H792V800Q792 880 712 880H312Q232 880 232 800Z\" fill=\"#0E1A22\"/><path d=\"M742 470H792V800Q792 880 712 880H640Q742 860 742 780Z\" fill=\"#0E1A22\"/><path d=\"M232 470H792V520C700 548 324 548 232 520Z\" fill=\"#0E1A22\"/><g transform=\"translate(406 646)\"><g transform=\"translate(0 0)\"><path d=\"M-46 62V-14C-46 -46 -26 -64 0 -64C26 -64 46 -46 46 -14V62Q46 70 38 70H-38Q-46 70 -46 62Z\" fill=\"#0E1A22\"/></g><g transform=\"translate(212 0)\"><path d=\"M-46 62V-14C-46 -46 -26 -64 0 -64C26 -64 46 -46 46 -14V62Q46 70 38 70H-38Q-46 70 -46 62Z\" fill=\"#0E1A22\"/></g></g><g transform=\"translate(512 470) scale(3.16 2.92)\"></g></g>"
 },
 "hHatDark": {
  "box": [140, 30, 744, 1030],
  "xml": "<g transform=\"translate(512 604) scale(1.1) translate(-512 -512)\"><g transform=\"translate(512 470) scale(3.16 2.92)\"><g><path d=\"M-92 -8C-92 -78 -48 -118 0 -118C48 -118 92 -78 92 -8Z\" fill=\"#0E1A22\"/><path d=\"M-66 -18C-65 -60 -41 -92 -13 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M-40 -18C-39 -60 -25 -92 -8 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M-14 -18C-14 -60 -9 -92 -3 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M14 -18C14 -60 9 -92 3 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M40 -18C39 -60 25 -92 8 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M66 -18C65 -60 41 -92 13 -112\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"5\"/><path d=\"M-66 -52C-56 -78 -38 -94 -20 -101\" fill=\"none\" stroke=\"#0E1A22\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cy=\"-126\" r=\"29\" fill=\"#0E1A22\"/><rect x=\"-104\" y=\"-22\" width=\"208\" height=\"44\" rx=\"22\" fill=\"#0E1A22\"/><rect x=\"-104\" y=\"-24\" width=\"208\" height=\"40\" rx=\"20\" fill=\"#0E1A22\"/><path d=\"M-84 14L-86 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-63 14L-64 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-42 14L-43 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-21 14L-21 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M0 14L0 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M21 14L21 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M42 14L43 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M63 14L64 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M84 14L86 -14\" stroke=\"#0E1A22\" stroke-width=\"5\" stroke-linecap=\"round\"/></g></g></g>"
 }
} as const satisfies Record<string, { box: readonly number[]; xml: string }>;
export type PicName = keyof typeof PICS;

// The three friends, split into the parts that move. Made from the design canvas; shapes and colours are unchanged.
export type Stroke = { c: string; w: number; o: number; x: number; y: number };
export type Node =
  | { t: 'art'; box: number[]; xml: string }
  | { t: 'part'; n: string; x: number; y: number; r?: number; kids: Node[] }
  | { t: 'shift'; x: number; y: number; kids: Node[] }
  | { t: 'limb'; n: string; strokes: Stroke[] }
  | { t: 'eye'; n: string; x: number; y: number; lid: string; rim: string; ink: string; w: number; xml: string }
  | { t: 'mouth'; x: number; y: number; fill: string; ink: string; w: number; tongue: string };

export const ART: Record<'capling' | 'dozzo' | 'woolby', Node[]> = {
 "capling": [
  {
   "t": "part",
   "n": "cushion",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "art",
     "box": [
      73,
      313,
      254,
      64
     ],
     "xml": "<defs><radialGradient id=\"capling-cush\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFE9DC\"/><stop offset=\".5\" stop-color=\"#F7A98C\"/><stop offset=\"1\" stop-color=\"#CB6D50\"/></radialGradient></defs><path d=\"M78 338C70 318 110 316 200 316C290 316 330 318 322 338C332 366 300 374 200 374C100 374 68 366 78 338Z\" fill=\"url(#capling-cush)\"/><path d=\"M86 346C120 356 280 356 314 346\" fill=\"none\" stroke=\"#CB6D50\" stroke-width=\"4\" opacity=\".5\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "shadow",
   "x": 200,
   "y": 354,
   "kids": [
    {
     "t": "art",
     "box": [
      -87,
      -13,
      174,
      26
     ],
     "xml": "<ellipse rx=\"86\" ry=\"12\" fill=\"#000000\" opacity=\".22\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "root",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "part",
     "n": "legs",
     "x": 0,
     "y": 0,
     "kids": [
      {
       "t": "limb",
       "n": "legL",
       "strokes": [
        {
         "c": "#276268",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#4E9FA0",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#8FD0CC",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "limb",
       "n": "legR",
       "strokes": [
        {
         "c": "#276268",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#4E9FA0",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#8FD0CC",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeL",
       "x": 173,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"capling-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#9A5B3C\"/><stop offset=\".5\" stop-color=\"#6F3A25\"/><stop offset=\"1\" stop-color=\"#43200F\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#capling-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeR",
       "x": 227,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"capling-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#9A5B3C\"/><stop offset=\".5\" stop-color=\"#6F3A25\"/><stop offset=\"1\" stop-color=\"#43200F\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#capling-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleL",
       "x": 138,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"capling-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#9A5B3C\"/><stop offset=\".5\" stop-color=\"#6F3A25\"/><stop offset=\"1\" stop-color=\"#43200F\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#capling-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#9A5B3C\" opacity=\".55\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleR",
       "x": 262,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"capling-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#9A5B3C\"/><stop offset=\".5\" stop-color=\"#6F3A25\"/><stop offset=\"1\" stop-color=\"#43200F\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#capling-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#9A5B3C\" opacity=\".55\"/>"
        }
       ]
      }
     ]
    },
    {
     "t": "part",
     "n": "torso",
     "x": 200,
     "y": 318,
     "kids": [
      {
       "t": "art",
       "box": [
        -63,
        -103,
        126,
        117
       ],
       "xml": "<defs><radialGradient id=\"capling-top\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFD36B\"/><stop offset=\".5\" stop-color=\"#F2AE2E\"/><stop offset=\"1\" stop-color=\"#B9720E\"/></radialGradient><radialGradient id=\"capling-leg\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#8FD0CC\"/><stop offset=\".5\" stop-color=\"#4E9FA0\"/><stop offset=\"1\" stop-color=\"#276268\"/></radialGradient></defs><path d=\"M0 -98C36 -98 50 -74 57 -38C62 -4 44 8 0 8C-44 8 -62 -4 -57 -38C-50 -74 -36 -98 0 -98Z\" fill=\"url(#capling-top)\"/><path d=\"M-52 -8C-30 8 30 8 52 -8C50 6 32 9 0 9C-32 9 -50 6 -52 -8Z\" fill=\"url(#capling-leg)\"/><path d=\"M-55 -52C-28 -37 28 -37 55 -52\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" opacity=\".6\"/><path d=\"M-55 -30C-28 -15 28 -15 55 -30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" opacity=\".6\"/><path d=\"M-46 -80C-20 -62 20 -62 46 -80C30 -100 -30 -100 -46 -80Z\" fill=\"#B9720E\" opacity=\"0.45\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "head",
     "x": 200,
     "y": 238,
     "kids": [
      {
       "t": "shift",
       "x": 0,
       "y": -72,
       "kids": [
        {
         "t": "art",
         "box": [
          -83,
          -67,
          166,
          146
         ],
         "xml": "<defs><radialGradient id=\"capling-skin\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF6E6\"/><stop offset=\".5\" stop-color=\"#FBE0BF\"/><stop offset=\"1\" stop-color=\"#DDAA7E\"/></radialGradient></defs><ellipse cy=\"6\" rx=\"82\" ry=\"72\" fill=\"url(#capling-skin)\"/><path d=\"M-80 -8C-60 14 -34 2 0 1C34 2 60 14 80 -8L70 -40L-70 -40Z\" fill=\"#B97D52\" opacity=\".32\"/>"
        },
        {
         "t": "part",
         "n": "face",
         "x": 0,
         "y": 0,
         "kids": [
          {
           "t": "art",
           "box": [
            -75,
            27,
            150,
            26
           ],
           "xml": "<defs><radialGradient id=\"capling-blush\"><stop offset=\"0\" stop-color=\"#F08A6B\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#F08A6B\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"-57\" cy=\"40\" rx=\"17\" ry=\"12\" fill=\"url(#capling-blush)\"/><ellipse cx=\"57\" cy=\"40\" rx=\"17\" ry=\"12\" fill=\"url(#capling-blush)\"/>"
          },
          {
           "t": "eye",
           "n": "eyeL",
           "x": -33,
           "y": 20,
           "lid": "#FAE2C4",
           "rim": "#DDAA7E",
           "ink": "#3A2320",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"capling-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#capling-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#3A2320\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#B5703C\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "eye",
           "n": "eyeR",
           "x": 33,
           "y": 20,
           "lid": "#FAE2C4",
           "rim": "#DDAA7E",
           "ink": "#3A2320",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"capling-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#capling-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#3A2320\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#B5703C\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "part",
           "n": "browL",
           "x": -34,
           "y": -9,
           "r": -4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#3A2320\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "part",
           "n": "browR",
           "x": 34,
           "y": -9,
           "r": 4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#3A2320\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "mouth",
           "x": 0,
           "y": 47,
           "fill": "#6B1F2A",
           "ink": "#3A2320",
           "w": 5,
           "tongue": "#FF8C8C"
          }
         ]
        },
        {
         "t": "part",
         "n": "cap",
         "x": 0,
         "y": 0,
         "kids": [
          {
           "t": "art",
           "box": [
            -129,
            -143,
            258,
            155
           ],
           "xml": "<defs><radialGradient id=\"capling-cap\" cx=\"0.34\" cy=\"0.2\" r=\"0.95\"><stop offset=\"0\" stop-color=\"#6FD0CC\"/><stop offset=\".5\" stop-color=\"#23949A\"/><stop offset=\"1\" stop-color=\"#0F525B\"/></radialGradient><radialGradient id=\"capling-spot\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#EAF7EE\"/><stop offset=\"1\" stop-color=\"#9FD3CD\"/></radialGradient></defs><path d=\"M-122 -14C-128 -88 -66 -136 0 -136C66 -136 128 -88 122 -14C120 10 88 8 62 -2C30 -13 -30 -13 -62 -2C-88 8 -120 10 -122 -14Z\" fill=\"url(#capling-cap)\"/><ellipse cx=\"-34\" cy=\"-92\" rx=\"20\" ry=\"16\" fill=\"url(#capling-spot)\" transform=\"rotate(-14 -34 -92)\"/><ellipse cx=\"26\" cy=\"-104\" rx=\"15\" ry=\"10\" fill=\"url(#capling-spot)\" transform=\"rotate(8 26 -104)\"/><ellipse cx=\"66\" cy=\"-62\" rx=\"18\" ry=\"17\" fill=\"url(#capling-spot)\" transform=\"rotate(24 66 -62)\"/><ellipse cx=\"-86\" cy=\"-48\" rx=\"11\" ry=\"17\" fill=\"url(#capling-spot)\" transform=\"rotate(22 -86 -48)\"/><ellipse cx=\"8\" cy=\"-58\" rx=\"14\" ry=\"11\" fill=\"url(#capling-spot)\" transform=\"rotate(0 8 -58)\"/><path d=\"M-116 -8C-90 0 -60 -16 0 -18C60 -16 90 0 116 -8C112 8 86 6 62 -2C30 -13 -30 -13 -62 -2C-86 6 -112 8 -116 -8Z\" fill=\"#175A61\" opacity=\".55\"/><path d=\"M-88 -58C-78 -94 -46 -116 -14 -121\" fill=\"none\" stroke=\"#fff\" stroke-width=\"11\" stroke-linecap=\"round\" opacity=\".38\"/>"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "t": "limb",
     "n": "armL",
     "strokes": [
      {
       "c": "#C27C14",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#F2AE2E",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#FFD36B",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "limb",
     "n": "armR",
     "strokes": [
      {
       "c": "#C27C14",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#F2AE2E",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#FFD36B",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "part",
     "n": "mug",
     "x": 200,
     "y": 298,
     "kids": [
      {
       "t": "art",
       "box": [
        -30,
        -35,
        74,
        65
       ],
       "xml": "<defs><radialGradient id=\"capling-mug\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#E7F0EF\"/><stop offset=\"1\" stop-color=\"#A9C3C2\"/></radialGradient></defs><path d=\"M22 -14C44 -18 44 16 20 14\" fill=\"none\" stroke=\"#A9C3C2\" stroke-width=\"8\"/><path d=\"M-25 -22L-22 18C-21 27 21 27 22 18L25 -22Z\" fill=\"url(#capling-mug)\"/><ellipse cy=\"-22\" rx=\"25\" ry=\"7.5\" fill=\"#FFFFFF\"/><ellipse cy=\"-21\" rx=\"20\" ry=\"5\" fill=\"#6B3A22\"/><rect x=\"-20\" y=\"-3\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#1F7F86\" opacity=\".85\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "book",
     "x": 200,
     "y": 304,
     "kids": [
      {
       "t": "art",
       "box": [
        -65,
        -40,
        130,
        77
       ],
       "xml": "<path d=\"M-54 -28C-36 -38 -14 -36 0 -26C14 -36 36 -38 54 -28L54 24L-54 24Z\" fill=\"#fff\"/><path d=\"M0 -26L0 22\" stroke=\"#C9C2B8\" stroke-width=\"3\"/><path d=\"M-60 -22C-40 -30 -16 -28 0 -18L0 32C-16 22 -40 20 -60 28Z\" fill=\"#1F7F86\"/><path d=\"M60 -22C40 -30 16 -28 0 -18L0 32C16 22 40 20 60 28Z\" fill=\"#1F7F86\"/><path d=\"M0 -18L0 32\" stroke=\"#000\" stroke-width=\"7\" opacity=\".22\"/><rect x=\"20\" y=\"-10\" width=\"24\" height=\"18\" rx=\"5\" fill=\"#fff\" opacity=\".85\" transform=\"rotate(-6 32 0)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handL",
     "x": 134,
     "y": 300,
     "kids": [
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"capling-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF6E6\"/><stop offset=\".5\" stop-color=\"#FBE0BF\"/><stop offset=\"1\" stop-color=\"#FBE0BF\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#C27C14\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#FFD36B\"/><g fill=\"url(#capling-hand)\" stroke=\"#DDAA7E\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#capling-hand)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handR",
     "x": 266,
     "y": 300,
     "kids": [
      {
       "t": "part",
       "n": "pen",
       "x": 0,
       "y": 0,
       "kids": [
        {
         "t": "art",
         "box": [
          -23,
          -6,
          34,
          52
         ],
         "xml": "<path d=\"M-3 34L-3 -2L8 -4L9 32Z\" fill=\"#FFB52E\" transform=\"rotate(24)\"/><path d=\"M-3 34L3 45L9 32Z\" fill=\"#5B3A29\" transform=\"rotate(24)\"/>"
        }
       ]
      },
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"capling-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF6E6\"/><stop offset=\".5\" stop-color=\"#FBE0BF\"/><stop offset=\"1\" stop-color=\"#FBE0BF\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#C27C14\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#FFD36B\"/><g fill=\"url(#capling-hand)\" stroke=\"#DDAA7E\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#capling-hand)\"/>"
      }
     ]
    }
   ]
  }
 ],
 "dozzo": [
  {
   "t": "part",
   "n": "cushion",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "art",
     "box": [
      73,
      313,
      254,
      64
     ],
     "xml": "<defs><radialGradient id=\"dozzo-cush\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#7F8BE8\"/><stop offset=\".5\" stop-color=\"#4A57BF\"/><stop offset=\"1\" stop-color=\"#262F80\"/></radialGradient></defs><path d=\"M78 338C70 318 110 316 200 316C290 316 330 318 322 338C332 366 300 374 200 374C100 374 68 366 78 338Z\" fill=\"url(#dozzo-cush)\"/><path d=\"M86 346C120 356 280 356 314 346\" fill=\"none\" stroke=\"#262F80\" stroke-width=\"4\" opacity=\".5\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "shadow",
   "x": 200,
   "y": 354,
   "kids": [
    {
     "t": "art",
     "box": [
      -87,
      -13,
      174,
      26
     ],
     "xml": "<ellipse rx=\"86\" ry=\"12\" fill=\"#000000\" opacity=\".22\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "root",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "part",
     "n": "legs",
     "x": 0,
     "y": 0,
     "kids": [
      {
       "t": "limb",
       "n": "legL",
       "strokes": [
        {
         "c": "#3F4BAE",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#6B7AE6",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#A9B4FF",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "limb",
       "n": "legR",
       "strokes": [
        {
         "c": "#3F4BAE",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#6B7AE6",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#A9B4FF",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeL",
       "x": 173,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"dozzo-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#E4E6FF\"/><stop offset=\"1\" stop-color=\"#A4A9E0\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#dozzo-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeR",
       "x": 227,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"dozzo-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#E4E6FF\"/><stop offset=\"1\" stop-color=\"#A4A9E0\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#dozzo-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleL",
       "x": 138,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"dozzo-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#E4E6FF\"/><stop offset=\"1\" stop-color=\"#A4A9E0\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#dozzo-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#FFFFFF\" opacity=\".55\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleR",
       "x": 262,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"dozzo-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#E4E6FF\"/><stop offset=\"1\" stop-color=\"#A4A9E0\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#dozzo-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#FFFFFF\" opacity=\".55\"/>"
        }
       ]
      }
     ]
    },
    {
     "t": "part",
     "n": "torso",
     "x": 200,
     "y": 318,
     "kids": [
      {
       "t": "art",
       "box": [
        -61,
        -101,
        122,
        112
       ],
       "xml": "<defs><radialGradient id=\"dozzo-top\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#A9B4FF\"/><stop offset=\".5\" stop-color=\"#7382EC\"/><stop offset=\"1\" stop-color=\"#3F4BAE\"/></radialGradient></defs><path d=\"M0 -98C36 -98 50 -74 57 -38C62 -4 44 8 0 8C-44 8 -62 -4 -57 -38C-50 -74 -36 -98 0 -98Z\" fill=\"url(#dozzo-top)\"/><path d=\"M0 -88L0 6\" stroke=\"#3F4BAE\" stroke-width=\"3\" opacity=\".6\"/><circle cx=\"9\" cy=\"-58\" r=\"5.5\" fill=\"#FFF3B8\" stroke=\"#3F4BAE\" stroke-width=\"1.5\"/><circle cx=\"9\" cy=\"-36\" r=\"5.5\" fill=\"#FFF3B8\" stroke=\"#3F4BAE\" stroke-width=\"1.5\"/><circle cx=\"9\" cy=\"-14\" r=\"5.5\" fill=\"#FFF3B8\" stroke=\"#3F4BAE\" stroke-width=\"1.5\"/><path d=\"M-46 -80C-20 -62 20 -62 46 -80C30 -100 -30 -100 -46 -80Z\" fill=\"#3F4BAE\" opacity=\"0.45\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "head",
     "x": 200,
     "y": 238,
     "kids": [
      {
       "t": "shift",
       "x": 0,
       "y": -72,
       "kids": [
        {
         "t": "art",
         "box": [
          -87,
          -87,
          174,
          174
         ],
         "xml": "<defs><radialGradient id=\"dozzo-skin\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF7CF\"/><stop offset=\".5\" stop-color=\"#FFE07A\"/><stop offset=\"1\" stop-color=\"#DBA02C\"/></radialGradient></defs><circle r=\"86\" fill=\"url(#dozzo-skin)\"/><ellipse cx=\"-68\" cy=\"8\" rx=\"9\" ry=\"13\" fill=\"#E3A93A\" opacity=\".5\"/><ellipse cx=\"-66.5\" cy=\"10\" rx=\"6.5\" ry=\"10.5\" fill=\"#FFE99A\" opacity=\".75\"/><ellipse cx=\"66\" cy=\"34\" rx=\"8\" ry=\"11\" fill=\"#E3A93A\" opacity=\".5\"/><ellipse cx=\"67.5\" cy=\"36\" rx=\"5.5\" ry=\"8.5\" fill=\"#FFE99A\" opacity=\".75\"/><ellipse cx=\"-34\" cy=\"68\" rx=\"12\" ry=\"8\" fill=\"#E3A93A\" opacity=\".5\"/><ellipse cx=\"-32.5\" cy=\"70\" rx=\"9.5\" ry=\"5.5\" fill=\"#FFE99A\" opacity=\".75\"/><ellipse cx=\"30\" cy=\"73\" rx=\"7\" ry=\"5\" fill=\"#E3A93A\" opacity=\".5\"/><ellipse cx=\"31.5\" cy=\"75\" rx=\"4.5\" ry=\"2.5\" fill=\"#FFE99A\" opacity=\".75\"/>"
        },
        {
         "t": "part",
         "n": "face",
         "x": 0,
         "y": 0,
         "kids": [
          {
           "t": "art",
           "box": [
            -76,
            21,
            152,
            26
           ],
           "xml": "<defs><radialGradient id=\"dozzo-blush\"><stop offset=\"0\" stop-color=\"#FF9E57\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#FF9E57\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"-58\" cy=\"34\" rx=\"17\" ry=\"12\" fill=\"url(#dozzo-blush)\"/><ellipse cx=\"58\" cy=\"34\" rx=\"17\" ry=\"12\" fill=\"url(#dozzo-blush)\"/>"
          },
          {
           "t": "eye",
           "n": "eyeL",
           "x": -34,
           "y": 12,
           "lid": "#FFE48C",
           "rim": "#DBA02C",
           "ink": "#2A1F3D",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"dozzo-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#dozzo-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#2A1F3D\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#7A63D8\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "eye",
           "n": "eyeR",
           "x": 34,
           "y": 12,
           "lid": "#FFE48C",
           "rim": "#DBA02C",
           "ink": "#2A1F3D",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"dozzo-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#dozzo-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#2A1F3D\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#7A63D8\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "part",
           "n": "browL",
           "x": -35,
           "y": -17,
           "r": -4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#2A1F3D\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "part",
           "n": "browR",
           "x": 35,
           "y": -17,
           "r": 4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#2A1F3D\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "mouth",
           "x": 0,
           "y": 41,
           "fill": "#6B1F2A",
           "ink": "#2A1F3D",
           "w": 5,
           "tongue": "#FF8C8C"
          }
         ]
        },
        {
         "t": "part",
         "n": "acc1",
         "x": 40,
         "y": -104,
         "r": -62,
         "kids": [
          {
           "t": "art",
           "box": [
            -31,
            -22,
            58,
            78
           ],
           "xml": "<defs><radialGradient id=\"dozzo-cap\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#A9B4FF\"/><stop offset=\".5\" stop-color=\"#7382EC\"/><stop offset=\"1\" stop-color=\"#3F4BAE\"/></radialGradient></defs><path d=\"M-30 -8C-20 -26 22 -24 26 -2L18 44C16 58 -14 58 -18 44Z\" fill=\"url(#dozzo-cap)\"/>"
          },
          {
           "t": "part",
           "n": "acc2",
           "x": 0,
           "y": 38,
           "r": 16,
           "kids": [
            {
             "t": "art",
             "box": [
              -18,
              -12,
              36,
              58
             ],
             "xml": "<defs><radialGradient id=\"dozzo-cap\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#A9B4FF\"/><stop offset=\".5\" stop-color=\"#7382EC\"/><stop offset=\"1\" stop-color=\"#3F4BAE\"/></radialGradient></defs><path d=\"M-17 0C-16 -14 17 -14 17 2L10 36C6 48 -8 48 -11 36Z\" fill=\"url(#dozzo-cap)\"/>"
            },
            {
             "t": "part",
             "n": "acc3",
             "x": 0,
             "y": 40,
             "r": 14,
             "kids": [
              {
               "t": "art",
               "box": [
                -19,
                -9,
                38,
                38
               ],
               "xml": "<defs><radialGradient id=\"dozzo-pom\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#EDEEFF\"/><stop offset=\"1\" stop-color=\"#A4A9E0\"/></radialGradient></defs><circle cy=\"10\" r=\"18\" fill=\"url(#dozzo-pom)\"/>"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "t": "art",
         "box": [
          -96,
          -137,
          192,
          117
         ],
         "xml": "<defs><radialGradient id=\"dozzo-cap\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#A9B4FF\"/><stop offset=\".5\" stop-color=\"#7382EC\"/><stop offset=\"1\" stop-color=\"#3F4BAE\"/></radialGradient></defs><path d=\"M-82 -34C-72 -104 -20 -128 24 -122C62 -116 80 -76 82 -34C40 -54 -40 -54 -82 -34Z\" fill=\"url(#dozzo-cap)\"/><path transform=\"translate(-34 -80) scale(1)\" d=\"M0 -10C2 -4 4 -2 10 0C4 2 2 4 0 10C-2 4 -4 2 -10 0C-4 -2 -2 -4 0 -10Z\" fill=\"#FFF3B8\"/><path transform=\"translate(18 -94) scale(0.7)\" d=\"M0 -10C2 -4 4 -2 10 0C4 2 2 4 0 10C-2 4 -4 2 -10 0C-4 -2 -2 -4 0 -10Z\" fill=\"#FFF3B8\"/><path transform=\"translate(46 -64) scale(0.9)\" d=\"M0 -10C2 -4 4 -2 10 0C4 2 2 4 0 10C-2 4 -4 2 -10 0C-4 -2 -2 -4 0 -10Z\" fill=\"#FFF3B8\"/><path d=\"M-80 -36C-40 -58 40 -58 80 -36\" fill=\"none\" stroke=\"#A4A9E0\" stroke-width=\"25\" stroke-linecap=\"round\"/><path d=\"M-80 -38C-40 -60 40 -60 80 -38\" fill=\"none\" stroke=\"#fff\" stroke-width=\"19\" stroke-linecap=\"round\"/>"
        }
       ]
      }
     ]
    },
    {
     "t": "limb",
     "n": "armL",
     "strokes": [
      {
       "c": "#4753B8",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#7382EC",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#A9B4FF",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "limb",
     "n": "armR",
     "strokes": [
      {
       "c": "#4753B8",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#7382EC",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#A9B4FF",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "part",
     "n": "mug",
     "x": 200,
     "y": 298,
     "kids": [
      {
       "t": "art",
       "box": [
        -30,
        -35,
        74,
        65
       ],
       "xml": "<defs><radialGradient id=\"dozzo-mug\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".5\" stop-color=\"#FFE3EA\"/><stop offset=\"1\" stop-color=\"#D99AAE\"/></radialGradient></defs><path d=\"M22 -14C44 -18 44 16 20 14\" fill=\"none\" stroke=\"#D99AAE\" stroke-width=\"8\"/><path d=\"M-25 -22L-22 18C-21 27 21 27 22 18L25 -22Z\" fill=\"url(#dozzo-mug)\"/><ellipse cy=\"-22\" rx=\"25\" ry=\"7.5\" fill=\"#FFFFFF\"/><ellipse cy=\"-21\" rx=\"20\" ry=\"5\" fill=\"#6B3A22\"/><rect x=\"-20\" y=\"-3\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#E8618C\" opacity=\".85\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "book",
     "x": 200,
     "y": 304,
     "kids": [
      {
       "t": "art",
       "box": [
        -65,
        -40,
        130,
        77
       ],
       "xml": "<path d=\"M-54 -28C-36 -38 -14 -36 0 -26C14 -36 36 -38 54 -28L54 24L-54 24Z\" fill=\"#fff\"/><path d=\"M0 -26L0 22\" stroke=\"#C9C2B8\" stroke-width=\"3\"/><path d=\"M-60 -22C-40 -30 -16 -28 0 -18L0 32C-16 22 -40 20 -60 28Z\" fill=\"#E8618C\"/><path d=\"M60 -22C40 -30 16 -28 0 -18L0 32C16 22 40 20 60 28Z\" fill=\"#E8618C\"/><path d=\"M0 -18L0 32\" stroke=\"#000\" stroke-width=\"7\" opacity=\".22\"/><rect x=\"20\" y=\"-10\" width=\"24\" height=\"18\" rx=\"5\" fill=\"#fff\" opacity=\".85\" transform=\"rotate(-6 32 0)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handL",
     "x": 134,
     "y": 300,
     "kids": [
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"dozzo-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF7CF\"/><stop offset=\".5\" stop-color=\"#FFE07A\"/><stop offset=\"1\" stop-color=\"#FFE07A\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#4753B8\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#A9B4FF\"/><g fill=\"url(#dozzo-hand)\" stroke=\"#DBA02C\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#dozzo-hand)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handR",
     "x": 266,
     "y": 300,
     "kids": [
      {
       "t": "part",
       "n": "pen",
       "x": 0,
       "y": 0,
       "kids": [
        {
         "t": "art",
         "box": [
          -23,
          -6,
          34,
          52
         ],
         "xml": "<path d=\"M-3 34L-3 -2L8 -4L9 32Z\" fill=\"#FFB52E\" transform=\"rotate(24)\"/><path d=\"M-3 34L3 45L9 32Z\" fill=\"#5B3A29\" transform=\"rotate(24)\"/>"
        }
       ]
      },
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"dozzo-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF7CF\"/><stop offset=\".5\" stop-color=\"#FFE07A\"/><stop offset=\"1\" stop-color=\"#FFE07A\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#4753B8\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#A9B4FF\"/><g fill=\"url(#dozzo-hand)\" stroke=\"#DBA02C\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#dozzo-hand)\"/>"
      }
     ]
    }
   ]
  }
 ],
 "woolby": [
  {
   "t": "part",
   "n": "cushion",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "art",
     "box": [
      73,
      313,
      254,
      64
     ],
     "xml": "<defs><radialGradient id=\"woolby-cush\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF6DC\"/><stop offset=\".5\" stop-color=\"#FFD87A\"/><stop offset=\"1\" stop-color=\"#D9A02F\"/></radialGradient></defs><path d=\"M78 338C70 318 110 316 200 316C290 316 330 318 322 338C332 366 300 374 200 374C100 374 68 366 78 338Z\" fill=\"url(#woolby-cush)\"/><path d=\"M86 346C120 356 280 356 314 346\" fill=\"none\" stroke=\"#D9A02F\" stroke-width=\"4\" opacity=\".5\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "shadow",
   "x": 200,
   "y": 354,
   "kids": [
    {
     "t": "art",
     "box": [
      -87,
      -13,
      174,
      26
     ],
     "xml": "<ellipse rx=\"86\" ry=\"12\" fill=\"#000000\" opacity=\".22\"/>"
    }
   ]
  },
  {
   "t": "part",
   "n": "root",
   "x": 0,
   "y": 0,
   "kids": [
    {
     "t": "part",
     "n": "legs",
     "x": 0,
     "y": 0,
     "kids": [
      {
       "t": "limb",
       "n": "legL",
       "strokes": [
        {
         "c": "#96284C",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#DB4F78",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#F58CA8",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "limb",
       "n": "legR",
       "strokes": [
        {
         "c": "#96284C",
         "w": 42,
         "o": 1,
         "x": 0,
         "y": 0
        },
        {
         "c": "#DB4F78",
         "w": 35,
         "o": 1,
         "x": -2,
         "y": -1.5
        },
        {
         "c": "#F58CA8",
         "w": 13,
         "o": 0.7,
         "x": -7,
         "y": -4
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeL",
       "x": 173,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"woolby-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#6FC9BD\"/><stop offset=\".5\" stop-color=\"#2F9C8F\"/><stop offset=\"1\" stop-color=\"#12625A\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#woolby-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "shoeR",
       "x": 227,
       "y": 342,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -27,
          63,
          45
         ],
         "xml": "<defs><radialGradient id=\"woolby-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#6FC9BD\"/><stop offset=\".5\" stop-color=\"#2F9C8F\"/><stop offset=\"1\" stop-color=\"#12625A\"/></radialGradient></defs><path d=\"M-21 -8C-22 -26 16 -28 22 -12C34 -8 36 14 20 14L-16 14C-24 14 -24 2 -21 -8Z\" fill=\"url(#woolby-shoe)\"/><path d=\"M-12 -14C-6 -19 4 -19 8 -16\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleL",
       "x": 138,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"woolby-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#6FC9BD\"/><stop offset=\".5\" stop-color=\"#2F9C8F\"/><stop offset=\"1\" stop-color=\"#12625A\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#woolby-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#6FC9BD\" opacity=\".55\"/>"
        }
       ]
      },
      {
       "t": "part",
       "n": "soleR",
       "x": 262,
       "y": 334,
       "kids": [
        {
         "t": "art",
         "box": [
          -27,
          -30,
          54,
          60
         ],
         "xml": "<defs><radialGradient id=\"woolby-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#6FC9BD\"/><stop offset=\".5\" stop-color=\"#2F9C8F\"/><stop offset=\"1\" stop-color=\"#12625A\"/></radialGradient></defs><ellipse rx=\"26\" ry=\"29\" fill=\"url(#woolby-shoe)\"/><ellipse cx=\"1\" cy=\"3\" rx=\"16\" ry=\"18\" fill=\"#6FC9BD\" opacity=\".55\"/>"
        }
       ]
      }
     ]
    },
    {
     "t": "part",
     "n": "torso",
     "x": 200,
     "y": 318,
     "kids": [
      {
       "t": "art",
       "box": [
        -61,
        -101,
        122,
        114
       ],
       "xml": "<defs><radialGradient id=\"woolby-top\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFDF5\"/><stop offset=\".5\" stop-color=\"#F3E9D2\"/><stop offset=\"1\" stop-color=\"#BFAE8A\"/></radialGradient></defs><path d=\"M0 -98C36 -98 50 -74 57 -38C62 -4 44 8 0 8C-44 8 -62 -4 -57 -38C-50 -74 -36 -98 0 -98Z\" fill=\"url(#woolby-top)\"/><path d=\"M-34 -92C-51.0 -60 -51.0 -20 -39.099999999999994 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M-20 -92C-30.0 -60 -30.0 -20 -23.0 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M-7 -92C-10.5 -60 -10.5 -20 -8.049999999999999 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M7 -92C10.5 -60 10.5 -20 8.049999999999999 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M20 -92C30.0 -60 30.0 -20 23.0 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M34 -92C51.0 -60 51.0 -20 39.099999999999994 6\" fill=\"none\" stroke=\"#C9B994\" stroke-width=\"3.5\" opacity=\".75\"/><path d=\"M-54 -4C-30 10 30 10 54 -4C52 7 32 10 0 10C-32 10 -52 7 -54 -4Z\" fill=\"#CDBC95\"/>"
      },
      {
       "t": "part",
       "n": "acc2",
       "x": 20,
       "y": -78,
       "r": -8,
       "kids": [
        {
         "t": "art",
         "box": [
          -19,
          -4,
          38,
          60
         ],
         "xml": "<defs><radialGradient id=\"woolby-shoe\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#6FC9BD\"/><stop offset=\".5\" stop-color=\"#2F9C8F\"/><stop offset=\"1\" stop-color=\"#12625A\"/></radialGradient></defs><path d=\"M-13 0L-15 44C-14 54 14 54 15 44L13 0Z\" fill=\"url(#woolby-shoe)\"/><path d=\"M-14 30L14 30\" stroke=\"#BDF0E6\" stroke-width=\"6\"/>"
        }
       ]
      },
      {
       "t": "art",
       "box": [
        -60,
        -109,
        120,
        56
       ],
       "xml": "<path d=\"M-40 -86C-20 -66 20 -66 40 -86\" fill=\"none\" stroke=\"#12625A\" stroke-width=\"25\" stroke-linecap=\"round\"/><path d=\"M-40 -88C-20 -69 20 -69 40 -88\" fill=\"none\" stroke=\"#3BB0A2\" stroke-width=\"18\" stroke-linecap=\"round\"/><path d=\"M-46 -80C-20 -62 20 -62 46 -80C30 -100 -30 -100 -46 -80Z\" fill=\"#BFAE8A\" opacity=\"0\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "head",
     "x": 200,
     "y": 238,
     "kids": [
      {
       "t": "shift",
       "x": 0,
       "y": -72,
       "kids": [
        {
         "t": "part",
         "n": "acc1",
         "x": -6,
         "y": -84,
         "kids": [
          {
           "t": "art",
           "box": [
            -15,
            -51,
            68,
            70
           ],
           "xml": "<path d=\"M0 8C-6 -18 6 -40 28 -38C48 -34 46 -8 28 -10\" fill=\"none\" stroke=\"#96284C\" stroke-width=\"19\" stroke-linecap=\"round\"/><path d=\"M-1 7C-7 -18 5 -41 27 -39C46 -35 45 -11 28 -12\" fill=\"none\" stroke=\"#F0638A\" stroke-width=\"13\" stroke-linecap=\"round\"/><path d=\"M-4 0C-6 -20 6 -40 24 -40\" fill=\"none\" stroke=\"#FFB3C7\" stroke-width=\"4\" stroke-linecap=\"round\"/>"
          }
         ]
        },
        {
         "t": "art",
         "box": [
          -135,
          -135,
          270,
          270
         ],
         "xml": "<defs><radialGradient id=\"woolby-ball\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FF9DB8\"/><stop offset=\".5\" stop-color=\"#EB5F87\"/><stop offset=\"1\" stop-color=\"#B0325C\"/></radialGradient><clipPath id=\"woolby-head\"><circle r=\"90\"/></clipPath><radialGradient id=\"woolby-shade\" cx=\".34\" cy=\".24\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\".45\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#6E1438\" stop-opacity=\".5\"/></radialGradient><radialGradient id=\"woolby-skin\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF0EC\"/><stop offset=\".5\" stop-color=\"#FFD3CB\"/><stop offset=\"1\" stop-color=\"#E79A97\"/></radialGradient></defs><circle r=\"90\" fill=\"url(#woolby-ball)\"/><g clip-path=\"url(#woolby-head)\"><ellipse rx=\"8\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"22\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"36\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"50\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"64\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"78\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"92\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\"0.6\"/><ellipse rx=\"13\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"27\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"41\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"55\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"69\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"83\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><ellipse rx=\"97\" ry=\"98\" transform=\"rotate(62)\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\"0.55\"/><g transform=\"rotate(-38)\"><path d=\"M-52 -100C18 -60 18 60 -52 100C-86 60 -86 -60 -52 -100Z\" fill=\"url(#woolby-ball)\"/><path d=\"M-52 -100C-86 -60 -86 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-70 -60 -70 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-62 -60 -62 60 -52 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-50 -60 -50 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-42 -60 -42 60 -52 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-30 -60 -30 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-22 -60 -22 60 -52 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C-8 -60 -8 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C0 -60 0 60 -52 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-52 -100C18 -60 18 60 -52 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/></g><g transform=\"rotate(104)\"><path d=\"M-60 -100C10 -60 10 60 -60 100C-94 60 -94 -60 -60 -100Z\" fill=\"url(#woolby-ball)\"/><path d=\"M-60 -100C-94 -60 -94 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-78 -60 -78 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-70 -60 -70 60 -60 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-58 -60 -58 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-50 -60 -50 60 -60 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-38 -60 -38 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-30 -60 -30 60 -60 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-16 -60 -16 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C-8 -60 -8 60 -60 100\" fill=\"none\" stroke=\"#FFA9C0\" stroke-width=\"3\" opacity=\".6\"/><path d=\"M-60 -100C10 -60 10 60 -60 100\" fill=\"none\" stroke=\"#A82C56\" stroke-width=\"3\" opacity=\".6\"/></g><circle r=\"90\" fill=\"url(#woolby-shade)\"/></g><ellipse cx=\"0\" cy=\"23\" rx=\"67\" ry=\"55\" fill=\"#8E2348\" opacity=\".35\"/><ellipse cx=\"0\" cy=\"19\" rx=\"66\" ry=\"54\" fill=\"url(#woolby-skin)\"/>"
        },
        {
         "t": "part",
         "n": "face",
         "x": 0,
         "y": 0,
         "kids": [
          {
           "t": "art",
           "box": [
            -65,
            23,
            130,
            26
           ],
           "xml": "<defs><radialGradient id=\"woolby-blush\"><stop offset=\"0\" stop-color=\"#F2708F\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#F2708F\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"-47\" cy=\"36\" rx=\"17\" ry=\"12\" fill=\"url(#woolby-blush)\"/><ellipse cx=\"47\" cy=\"36\" rx=\"17\" ry=\"12\" fill=\"url(#woolby-blush)\"/>"
          },
          {
           "t": "eye",
           "n": "eyeL",
           "x": -29,
           "y": 14,
           "lid": "#FFD9D2",
           "rim": "#E79A97",
           "ink": "#4A1430",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"woolby-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#woolby-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#4A1430\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#C2436E\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "eye",
           "n": "eyeR",
           "x": 29,
           "y": 14,
           "lid": "#FFD9D2",
           "rim": "#E79A97",
           "ink": "#4A1430",
           "w": 6.5,
           "xml": "<defs><clipPath id=\"woolby-eye\"><ellipse cx=\"0\" cy=\"0\" rx=\"16\" ry=\"20\"/></clipPath></defs><g clip-path=\"url(#woolby-eye)\"><rect x=\"-22\" y=\"-26\" width=\"44\" height=\"52\" fill=\"#4A1430\"/><ellipse cx=\"0\" cy=\"12\" rx=\"13\" ry=\"11\" fill=\"#C2436E\" opacity=\".75\"/><circle cx=\"5.5\" cy=\"-8\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"-6\" cy=\"8\" r=\"3\" fill=\"#fff\" opacity=\".85\"/></g>"
          },
          {
           "t": "part",
           "n": "browL",
           "x": -30,
           "y": -15,
           "r": -4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#4A1430\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "part",
           "n": "browR",
           "x": 30,
           "y": -15,
           "r": 4,
           "kids": [
            {
             "t": "art",
             "box": [
              -13,
              -7,
              26,
              13
             ],
             "xml": "<path d=\"M-9 2Q0 -6 9 0\" fill=\"none\" stroke=\"#4A1430\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".8\"/>"
            }
           ]
          },
          {
           "t": "mouth",
           "x": 0,
           "y": 40,
           "fill": "#6B1F2A",
           "ink": "#4A1430",
           "w": 5,
           "tongue": "#FF8C8C"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "t": "limb",
     "n": "armL",
     "strokes": [
      {
       "c": "#C9B994",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#F3E9D2",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#FFFDF5",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "limb",
     "n": "armR",
     "strokes": [
      {
       "c": "#C9B994",
       "w": 33,
       "o": 1,
       "x": 0,
       "y": 0
      },
      {
       "c": "#F3E9D2",
       "w": 26,
       "o": 1,
       "x": -2,
       "y": -1.5
      },
      {
       "c": "#FFFDF5",
       "w": 10,
       "o": 0.7,
       "x": -6,
       "y": -3
      }
     ]
    },
    {
     "t": "part",
     "n": "mug",
     "x": 200,
     "y": 298,
     "kids": [
      {
       "t": "art",
       "box": [
        -30,
        -35,
        74,
        65
       ],
       "xml": "<defs><radialGradient id=\"woolby-mug\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF3C9\"/><stop offset=\".5\" stop-color=\"#FFCF5A\"/><stop offset=\"1\" stop-color=\"#C98C14\"/></radialGradient></defs><path d=\"M22 -14C44 -18 44 16 20 14\" fill=\"none\" stroke=\"#C98C14\" stroke-width=\"8\"/><path d=\"M-25 -22L-22 18C-21 27 21 27 22 18L25 -22Z\" fill=\"url(#woolby-mug)\"/><ellipse cy=\"-22\" rx=\"25\" ry=\"7.5\" fill=\"#FFF3C9\"/><ellipse cy=\"-21\" rx=\"20\" ry=\"5\" fill=\"#6B3A22\"/><rect x=\"-20\" y=\"-3\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#B4355F\" opacity=\".85\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "book",
     "x": 200,
     "y": 304,
     "kids": [
      {
       "t": "art",
       "box": [
        -65,
        -40,
        130,
        77
       ],
       "xml": "<path d=\"M-54 -28C-36 -38 -14 -36 0 -26C14 -36 36 -38 54 -28L54 24L-54 24Z\" fill=\"#fff\"/><path d=\"M0 -26L0 22\" stroke=\"#C9C2B8\" stroke-width=\"3\"/><path d=\"M-60 -22C-40 -30 -16 -28 0 -18L0 32C-16 22 -40 20 -60 28Z\" fill=\"#B4355F\"/><path d=\"M60 -22C40 -30 16 -28 0 -18L0 32C16 22 40 20 60 28Z\" fill=\"#B4355F\"/><path d=\"M0 -18L0 32\" stroke=\"#000\" stroke-width=\"7\" opacity=\".22\"/><rect x=\"20\" y=\"-10\" width=\"24\" height=\"18\" rx=\"5\" fill=\"#fff\" opacity=\".85\" transform=\"rotate(-6 32 0)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handL",
     "x": 134,
     "y": 300,
     "kids": [
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"woolby-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF0EC\"/><stop offset=\".5\" stop-color=\"#FFD3CB\"/><stop offset=\"1\" stop-color=\"#FFD3CB\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#C9B994\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#FFFDF5\"/><g fill=\"url(#woolby-hand)\" stroke=\"#E79A97\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#woolby-hand)\"/>"
      }
     ]
    },
    {
     "t": "part",
     "n": "handR",
     "x": 266,
     "y": 300,
     "kids": [
      {
       "t": "part",
       "n": "pen",
       "x": 0,
       "y": 0,
       "kids": [
        {
         "t": "art",
         "box": [
          -23,
          -6,
          34,
          52
         ],
         "xml": "<path d=\"M-3 34L-3 -2L8 -4L9 32Z\" fill=\"#FFB52E\" transform=\"rotate(24)\"/><path d=\"M-3 34L3 45L9 32Z\" fill=\"#5B3A29\" transform=\"rotate(24)\"/>"
        }
       ]
      },
      {
       "t": "art",
       "box": [
        -20,
        -16,
        49,
        49
       ],
       "xml": "<defs><radialGradient id=\"woolby-hand\" cx=\"0.36\" cy=\"0.26\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFF0EC\"/><stop offset=\".5\" stop-color=\"#FFD3CB\"/><stop offset=\"1\" stop-color=\"#FFD3CB\"/></radialGradient></defs><ellipse cx=\"0\" cy=\"-4\" rx=\"18\" ry=\"10\" fill=\"#C9B994\"/><ellipse cx=\"-1\" cy=\"-5\" rx=\"16\" ry=\"8\" fill=\"#FFFDF5\"/><g fill=\"url(#woolby-hand)\" stroke=\"#E79A97\" stroke-width=\"1.6\"><ellipse cx=\"13\" cy=\"4\" rx=\"8\" ry=\"11\" transform=\"rotate(-42 13 4)\"/><ellipse cx=\"-10\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"9\" cy=\"17\" rx=\"7.5\" ry=\"10\"/><ellipse cx=\"-.5\" cy=\"20\" rx=\"8\" ry=\"11\"/></g><ellipse cx=\"0\" cy=\"7\" rx=\"17\" ry=\"14\" fill=\"url(#woolby-hand)\"/>"
      }
     ]
    }
   ]
  }
 ]
};

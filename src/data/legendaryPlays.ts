import type { Play } from '../types/playbook';

export const LEGENDARY_PLAYS: Play[] = [

  // --------------------------------------------------------------------------
  // 1. PHIL JACKSON — TRIANGLE OFFENSE (SIDELINE TRIANGLE & POST SPLIT)
  // --------------------------------------------------------------------------
  {
    id: 'phil-triangle',
    group: 'legendary',
    coach: 'Phil Jackson',
    team: 'Chicago Bulls / LA Lakers',
    playName: 'Triangle Offense',
    subtitle: 'Sideline Triangle & Post Split',
    category: 'Motion / Read & React',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/30',
    whyItWorks:
      'Equidistant 15–18 ft spacing between the corner, wing, and low post stretches help defenders to the breaking point. Once the ball enters the low post, a two-man split action on the strong side forces defenders to navigate a blind screen while the weak-side elbow and wing prevent double-teams.',
    counters: [
      { label: 'If X1 & X2 Switch the Split:', text: '2 slips immediately down the lane to the basket for a layup off 5\'s bounce pass.' },
      { label: 'If Weak-Side X4 Doubles 5:', text: '5 skips across to 4 flashing to the elbow or 3 spotting up on the weak-side wing.' },
      { label: 'If X2 Denies the Wing Entry:', text: '2 back-cuts to the rim while 4 flashes high to initiate the pinch-post option.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: '2-3 Entry Alignment',
        desc: '1 starts at the top/right slot with the ball, 2 stretches the right wing, and 5 seals on the right low block. Weak-side 4 occupies the left elbow while 3 holds the left wing.',
        cues: [
          'Maintain 15–18 feet between every offensive player so one defender cannot guard two.',
          '5 establishes deep low-post position just above the right block.',
          '4 and 3 stay active on the weak side to pin X4 and X3 away from the ball.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 295, y: 342 },
          2: { x: 475, y: 228 },
          3: { x: 86, y: 234 },
          4: { x: 196, y: 214 },
          5: { x: 382, y: 112 },
        },
        defense: {
          1: { x: 286, y: 302 },
          2: { x: 435, y: 210 },
          3: { x: 126, y: 212 },
          4: { x: 216, y: 184 },
          5: { x: 348, y: 108 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Wing Entry & Strong-Side Corner Cut',
        desc: '1 passes to 2 on the right wing and immediately cuts hard to the strong-side right corner to form the iconic Sideline Triangle (1–2–5). 4 steps solidly to the left elbow while 3 holds weak-side spacing.',
        cues: [
          '1 cuts with pace all the way to the corner, dragging X1 out of the driving and post-passing lane.',
          '2 catches in triple-threat position and immediately looks inside to 5.',
          'The 1–2–5 triangle creates clean passing angles at the corner, wing, and block.',
        ],
        ballHolder: 2,
        passWindow: [0.05, 0.42],
        curves: {
          1: { x: 435, y: 145 },
        },
        offense: {
          1: { x: 512, y: 86 },
          2: { x: 475, y: 228 },
          3: { x: 82, y: 242 },
          4: { x: 200, y: 215 },
          5: { x: 382, y: 112 },
        },
        defense: {
          1: { x: 472, y: 94 },
          2: { x: 440, y: 206 },
          3: { x: 150, y: 202 },
          4: { x: 224, y: 186 },
          5: { x: 348, y: 108 },
        },
        diagrams: [
          { type: 'pass', from: { x: 295, y: 342 }, to: { x: 475, y: 228 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 295, y: 342 }, to: { x: 512, y: 86 }, ctrl: { x: 435, y: 145 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Low-Post Entry to 5',
        desc: '2 feeds the ball into 5 sealed on the right low block. Defenders X5, X2, and X1 shift their focus to the post entry, setting up the blind-side split action.',
        cues: [
          '5 sits wide, seals X5 on the high hip, and shows a clear target hand away from the defense.',
          '2 throws a crisp low bounce pass away from X2\'s active hands.',
          '4 and 3 stay poised in the weak-side two-man game so X4 cannot freely double.',
        ],
        ballHolder: 5,
        passWindow: [0.15, 0.65],
        offense: {
          1: { x: 512, y: 86 },
          2: { x: 468, y: 224 },
          3: { x: 84, y: 248 },
          4: { x: 200, y: 215 },
          5: { x: 380, y: 112 },
        },
        defense: {
          1: { x: 470, y: 96 },
          2: { x: 428, y: 198 },
          3: { x: 164, y: 192 },
          4: { x: 238, y: 178 },
          5: { x: 346, y: 106 },
        },
        diagrams: [
          { type: 'pass', from: { x: 475, y: 228 }, to: { x: 380, y: 112 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Post Split Action (Down Screen & Slip)',
        desc: '2 dives toward the corner to set a split down-screen on X1. 1 curls tightly off 2\'s shoulder out to the right wing/slot, while 2 slips straight to the basket after making contact.',
        cues: [
          '1 walks X1 down slightly before exploding shoulder-to-shoulder off 2\'s screen.',
          '2 holds the screen for a beat, then opens to the ball and dives hard to the rim.',
          '5 stays patient on the block, keeping eyes up to read whether X1 and X2 switch or chase.',
        ],
        ballHolder: 5,
        curves: {
          1: { x: 492, y: 186 },
          2: { x: 446, y: 146 },
        },
        offense: {
          1: { x: 426, y: 270 },
          2: { x: 322, y: 88 },
          3: { x: 84, y: 248 },
          4: { x: 202, y: 215 },
          5: { x: 380, y: 112 },
        },
        defense: {
          1: { x: 445, y: 182 },
          2: { x: 388, y: 152 },
          3: { x: 166, y: 190 },
          4: { x: 252, y: 154 },
          5: { x: 346, y: 106 },
        },
        diagrams: [
          { type: 'screen', from: { x: 468, y: 224 }, to: { x: 448, y: 148 }, angle: 122, trimStart: 18 },
          { type: 'cut', from: { x: 512, y: 86 }, to: { x: 426, y: 270 }, ctrl: { x: 492, y: 186 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 448, y: 148 }, to: { x: 322, y: 88 }, trimStart: 10, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Post Read & Finish',
        desc: 'X1 trails behind the screen and X2 drops to protect the rim against 2\'s slip. 5 hits 1 popping wide open on the right wing for a rhythm jumper (or dumps inside to 2 if X2 switches out).',
        cues: [
          '5 delivers the kickout pass directly into 1\'s shooting pocket.',
          '1 catches squared to the hoop on a 1–2 hop for an immediate shot.',
          'Secondary read: If X2 chases 1 to the perimeter, 5 hits 2 at the rim for an uncontested layup.',
        ],
        ballHolder: 1,
        passWindow: [0.15, 0.7],
        offense: {
          1: { x: 426, y: 270 },
          2: { x: 312, y: 84 },
          3: { x: 84, y: 248 },
          4: { x: 202, y: 215 },
          5: { x: 380, y: 112 },
        },
        defense: {
          1: { x: 424, y: 228 },
          2: { x: 320, y: 118 },
          3: { x: 166, y: 190 },
          4: { x: 248, y: 158 },
          5: { x: 350, y: 108 },
        },
        diagrams: [
          { type: 'pass', from: { x: 380, y: 112 }, to: { x: 426, y: 270 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 380, y: 112 }, to: { x: 312, y: 84 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'phil-triangle-pinch-backdoor',
        name: 'Pinch-Post Backdoor',
        perspective: 'offense',
        trigger: 'When X2 aggressively denies the initial right-wing entry pass.',
        whyItWorks:
          'Overplaying the wing entry opens the backdoor lane and pulls weak-side attention high. Flashing 4 to the right elbow ("pinch post") gives 1 a safe release valve and creates an instant high-low give-and-go to 2 cutting behind X2.',
        steps: [
          {
            label: 'Setup',
            title: 'Wing Denial Read',
            desc: 'X2 steps into the passing lane to deny 2 on the right wing. 4 prepares to flash up from the left elbow to the right pinch-post elbow.',
            cues: [
              '1 reads X2\'s chest high in the passing lane and holds the ball safely.',
              '2 sets X2 up by stepping two feet toward the ball before planting hard.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 295, y: 342 }, 2: { x: 475, y: 228 }, 3: { x: 86, y: 234 }, 4: { x: 196, y: 214 }, 5: { x: 382, y: 112 } },
            defense: { 1: { x: 286, y: 302 }, 2: { x: 416, y: 256 }, 3: { x: 126, y: 212 }, 4: { x: 224, y: 184 }, 5: { x: 348, y: 108 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Pinch-Post Flash & Backdoor Cut',
            desc: '4 flashes across to the right elbow ("pinch post") and catches the entry from 1. Simultaneously, 2 plants and cuts hard backdoor behind X2 toward the hoop as 5 clears across to the weak-side block.',
            cues: [
              '5 vacates the right block immediately so the backdoor lane is completely empty.',
              '2 explodes backdoor off his outside foot the instant 1 looks at 4.',
            ],
            ballHolder: 4,
            passWindow: [0.15, 0.55],
            offense: { 1: { x: 295, y: 342 }, 2: { x: 356, y: 128 }, 3: { x: 86, y: 234 }, 4: { x: 358, y: 215 }, 5: { x: 214, y: 112 } },
            defense: { 1: { x: 286, y: 302 }, 2: { x: 404, y: 196 }, 3: { x: 136, y: 204 }, 4: { x: 326, y: 184 }, 5: { x: 248, y: 108 } },
            diagrams: [
              { type: 'cut', from: { x: 196, y: 214 }, to: { x: 358, y: 215 }, trimStart: 18, trimEnd: 18 },
              { type: 'pass', from: { x: 295, y: 342 }, to: { x: 358, y: 215 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 475, y: 228 }, to: { x: 356, y: 128 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 382, y: 112 }, to: { x: 214, y: 112 }, trimStart: 18, trimEnd: 18 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Pinch-Post Bounce Pass Layup',
            desc: '4 catches at the right elbow and immediately drops a crisp bounce pass in stride to 2 finishing at the rim (or keeps for a dribble-handoff with 1 if X2 recovers).',
            cues: [
              '4 keeps the ball high on the catch and hits 2 before X5 can rotate across.',
              'If X4 drops low to help, 1 cuts into a pinch-post handoff for an open elbow jumper.',
            ],
            ballHolder: 2,
            passWindow: [0.15, 0.65],
            offense: { 1: { x: 326, y: 288 }, 2: { x: 304, y: 88 }, 3: { x: 86, y: 234 }, 4: { x: 358, y: 215 }, 5: { x: 202, y: 110 } },
            defense: { 1: { x: 306, y: 266 }, 2: { x: 354, y: 132 }, 3: { x: 144, y: 196 }, 4: { x: 334, y: 182 }, 5: { x: 242, y: 104 } },
            diagrams: [
              { type: 'pass', from: { x: 358, y: 215 }, to: { x: 304, y: 88 }, trimStart: 18, trimEnd: 18 },
              { type: 'counter', from: { x: 295, y: 342 }, to: { x: 326, y: 288 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'phil-triangle-def-breaker',
        name: 'Front Post & X-Out Wing',
        perspective: 'defense',
        trigger: 'How to Break the Triangle: Take away the low-post entry & stall the split.',
        whyItWorks:
          'The Triangle loses its teeth if the ball never reaches 5 in the low post. By three-quarter fronting 5 on the top side with weak-side help (X4) parked at the rim against the lob, and X1 stunting the post-entry angle, you force perimeter swings late in the shot clock.',
        steps: [
          {
            label: 'Setup',
            title: 'Recognize Sideline Triangle',
            desc: '1 enters to 2 on the wing and cuts to the corner. Immediately recognize the 1–2–5 triangle forming on the strong side.',
            cues: [
              'X5 communicates "Front! Front!" early before 2 squares up to pass inside.',
              'X4 sinks directly to the midline/rim to protect the lob behind X5.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 512, y: 86 }, 2: { x: 475, y: 228 }, 3: { x: 82, y: 242 }, 4: { x: 200, y: 215 }, 5: { x: 382, y: 112 } },
            defense: { 1: { x: 472, y: 94 }, 2: { x: 440, y: 206 }, 3: { x: 150, y: 202 }, 4: { x: 224, y: 186 }, 5: { x: 348, y: 108 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Top-Side Front & Rim Help ("I-Formation")',
            desc: 'X5 fights across 5\'s high hip to take a full top-side front, denying the direct wing pass. X4 drops straight to the middle of the paint ("help the helper") to take away the lob, while X3 zones between 3 and 4.',
            cues: [
              'X5 uses forearm bar on 5\'s chest and denies the direct bounce pass from 2.',
              'X4 puts both feet in the paint, eyes on 2\'s shoulder to pick off any lob.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 512, y: 86 }, 2: { x: 475, y: 228 }, 3: { x: 82, y: 242 }, 4: { x: 200, y: 215 }, 5: { x: 382, y: 112 } },
            defense: { 1: { x: 454, y: 112 }, 2: { x: 432, y: 212 }, 3: { x: 168, y: 194 }, 4: { x: 274, y: 112 }, 5: { x: 404, y: 142 } },
            diagrams: [
              { type: 'defCut', from: { x: 348, y: 108 }, to: { x: 404, y: 142 }, trimStart: 14, trimEnd: 14 },
              { type: 'defCut', from: { x: 224, y: 186 }, to: { x: 274, y: 112 }, trimStart: 14, trimEnd: 14 },
              { type: 'defCut', from: { x: 472, y: 94 }, to: { x: 454, y: 112 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Force Skip Pass & X-Out Closeout',
            desc: 'With the post completely sealed off, 2 is forced to skip the ball back up top to 4. X3 closes out high to 4 while X4 sprints out to 3 — breaking the Triangle and resetting the offense with wasted shot clock.',
            cues: [
              'Never let 2 throw a comfortable entry pass to the block.',
              'X3 and X4 talk loudly on the skip pass ("I got ball / I got wing!") to complete the X-out.',
            ],
            ballHolder: 4,
            passWindow: [0.12, 0.6],
            offense: { 1: { x: 512, y: 86 }, 2: { x: 475, y: 228 }, 3: { x: 82, y: 242 }, 4: { x: 216, y: 278 }, 5: { x: 382, y: 112 } },
            defense: { 1: { x: 468, y: 96 }, 2: { x: 422, y: 206 }, 3: { x: 202, y: 244 }, 4: { x: 124, y: 214 }, 5: { x: 360, y: 118 } },
            diagrams: [
              { type: 'pass', from: { x: 475, y: 228 }, to: { x: 216, y: 278 }, trimStart: 18, trimEnd: 18 },
              { type: 'defCut', from: { x: 168, y: 194 }, to: { x: 202, y: 244 }, trimStart: 14, trimEnd: 14 },
              { type: 'defCut', from: { x: 274, y: 112 }, to: { x: 124, y: 214 }, trimStart: 14, trimEnd: 14 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. GREGG POPOVICH — "HAMMER" ACTION (SAN ANTONIO SPURS)
  // --------------------------------------------------------------------------
  {
    id: 'pop-hammer',
    group: 'legendary',
    coach: 'Gregg Popovich',
    team: 'San Antonio Spurs',
    playName: '"Hammer" Action',
    subtitle: 'Baseline Drive & Blindside Corner Flare',
    category: 'Baseline Drive',
    badgeClass: 'bg-slate-400/15 text-slate-200 border-slate-400/35',
    whyItWorks:
      'When the ball-handler attacks the baseline aggressively, every weak-side defender naturally turns their head to watch the drive and "tag" the paint. The blindside Hammer screen exploits X3\'s ball-watching tunnel vision, springing a shooter into the highest-percentage 3-point spot on the floor.',
    counters: [
      { label: 'If X3 Jumps Under Early:', text: '3 flares high to the right wing instead of the corner, or 5 slips to the rim behind X3.' },
      { label: 'If X5 Stays Home on the Weak Side:', text: '1 has an uncontested lane all the way to the left side of the rim for a layup.' },
      { label: 'If X4 Switches onto 1:', text: '4 seals the smaller X1 on the roll/pop while 1 keeps probing baseline to trigger the Hammer.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Side Ball-Screen Alignment',
        desc: '1 holds the ball on the left wing, 2 starts near the left corner/low wing, and 4 aligns on the left elbow ready to screen. On the weak side, 3 holds the right wing while 5 lurks near the right block.',
        cues: [
          '1 sets up above the break on the left wing to create a deep downhill runway.',
          '3 stays stationary on the right wing early to keep X3 relaxed and ball-watching.',
          '5 positions near the right block ready to step out once 1 initiates the baseline drive.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 104, y: 262 },
          2: { x: 52, y: 152 },
          3: { x: 478, y: 238 },
          4: { x: 202, y: 218 },
          5: { x: 362, y: 116 },
        },
        defense: {
          1: { x: 132, y: 238 },
          2: { x: 88, y: 150 },
          3: { x: 434, y: 212 },
          4: { x: 218, y: 186 },
          5: { x: 334, y: 108 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Side Ball Screen & Baseline Attack',
        desc: '4 sprints out to set a side ball screen on X1. 2 clears up to the left slot to empty the baseline, and 1 drives hard downhill toward the left baseline — pulling X5 and weak-side eyes into the paint.',
        cues: [
          '2 vacates the left corner immediately so 1 has a clear baseline driving angle.',
          '1 drives low and hard toward the baseline to force X5 to rotate across the rim.',
          'X3 naturally sinks a step toward the paint watching 1\'s drive — setting the Hammer trap.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 132, y: 106 },
          2: { x: 178, y: 324 },
          3: { x: 478, y: 224 },
          4: { x: 146, y: 220 },
          5: { x: 368, y: 126 },
        },
        defense: {
          1: { x: 144, y: 150 },
          2: { x: 182, y: 286 },
          3: { x: 414, y: 196 },
          4: { x: 176, y: 196 },
          5: { x: 250, y: 104 },
        },
        diagrams: [
          { type: 'screen', from: { x: 202, y: 218 }, to: { x: 128, y: 232 }, angle: 30, trimStart: 18 },
          { type: 'dribble', from: { x: 104, y: 262 }, to: { x: 132, y: 106 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 52, y: 152 }, to: { x: 178, y: 324 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'The Blindside "Hammer" Screen',
        desc: 'As 1 probes deep along the left baseline drawing X5 to the rim, 5 steps out from the right block and sets a blindside "Hammer" flare screen on X3\'s back hip.',
        cues: [
          'Timing is everything: 5 waits until 1 crosses the free-throw line extended before springing the screen.',
          '5 sets a wide, angled back screen facing the right sideline so X3 cannot chase into the corner.',
          '1 keeps his dribble alive along the baseline, eyes scanning the weak side.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 150, y: 86 },
          2: { x: 182, y: 328 },
          3: { x: 476, y: 218 },
          4: { x: 194, y: 224 },
          5: { x: 426, y: 178 },
        },
        defense: {
          1: { x: 156, y: 122 },
          2: { x: 190, y: 285 },
          3: { x: 416, y: 196 },
          4: { x: 234, y: 172 },
          5: { x: 212, y: 92 },
        },
        diagrams: [
          { type: 'dribble', from: { x: 132, y: 106 }, to: { x: 150, y: 86 }, trimStart: 16, trimEnd: 16 },
          { type: 'screen', from: { x: 368, y: 126 }, to: { x: 426, y: 178 }, angle: 42, trimStart: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Weak-Side Corner Drift Cut',
        desc: '3 rubs tightly off 5\'s hammer screen and drifts smoothly behind the 3-point line into the wide-open right corner while X3 is completely sealed behind 5.',
        cues: [
          '3 waits for 5 to make contact before exploding down into the corner pocket.',
          '3 keeps hands ready and feet set behind the 3-point line for an instant release.',
          '5 holds the seal legally until 3 clears into the corner.',
        ],
        ballHolder: 1,
        curves: {
          3: { x: 496, y: 152 },
        },
        offense: {
          1: { x: 162, y: 84 },
          2: { x: 184, y: 328 },
          3: { x: 514, y: 86 },
          4: { x: 212, y: 224 },
          5: { x: 426, y: 178 },
        },
        defense: {
          1: { x: 166, y: 118 },
          2: { x: 192, y: 285 },
          3: { x: 402, y: 184 },
          4: { x: 244, y: 166 },
          5: { x: 216, y: 94 },
        },
        diagrams: [
          { type: 'cut', from: { x: 476, y: 218 }, to: { x: 514, y: 86 }, ctrl: { x: 496, y: 152 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Baseline Drift Pass & Corner 3',
        desc: '1 whips a crisp one-handed baseline drift pass across the paint to 3 standing completely uncontested in the right corner for a rhythm catch-and-shoot 3-pointer.',
        cues: [
          '1 fires the pass on a line (or slight loft over X5) right into 3\'s shooting pocket.',
          'Because X3 is trapped behind 5 and X5 helped on the drive, the closeout arrives way too late.',
          '4 and 5 crash the glass immediately on the release.',
        ],
        ballHolder: 3,
        passWindow: [0.15, 0.72],
        offense: {
          1: { x: 168, y: 84 },
          2: { x: 184, y: 328 },
          3: { x: 514, y: 86 },
          4: { x: 212, y: 224 },
          5: { x: 426, y: 178 },
        },
        defense: {
          1: { x: 174, y: 118 },
          2: { x: 195, y: 285 },
          3: { x: 452, y: 134 },
          4: { x: 262, y: 158 },
          5: { x: 235, y: 96 },
        },
        diagrams: [
          { type: 'pass', from: { x: 162, y: 84 }, to: { x: 514, y: 86 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'pop-hammer-slip-rim',
        name: 'Hammer Slip & High Flare',
        perspective: 'offense',
        trigger: 'When X3 spots 5 coming and jumps under to blow up the corner screen.',
        whyItWorks:
          'Once defenders scout Hammer, X3 will cheat below the screen to protect the corner 3. That leaves the front of the rim completely unguarded for 5 to slip directly down the pipe for a layup—or leaves 3 wide open flaring up to the wing.',
        steps: [
          {
            label: 'Setup',
            title: 'Baseline Drive & X3 Anticipates',
            desc: '1 has attacked the left baseline, pulling X5 across the paint. 5 steps up to set the Hammer screen, but X3 jumps early toward the right baseline to deny the corner.',
            cues: [
              '5 reads X3\'s feet: the instant X3 drops below him, 5 abandons the screen.',
              '3 stops his baseline drift and prepares to flare high behind the 3-point arc.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 150, y: 86 }, 2: { x: 182, y: 328 }, 3: { x: 476, y: 218 }, 4: { x: 194, y: 224 }, 5: { x: 426, y: 178 } },
            defense: { 1: { x: 156, y: 122 }, 2: { x: 190, y: 285 }, 3: { x: 454, y: 138 }, 4: { x: 234, y: 172 }, 5: { x: 212, y: 92 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '5 Slips to Rim / 3 Flares High',
            desc: '5 pivots toward the hoop and sprints straight down the right side of the paint while 3 pops back up to the right wing above the break.',
            cues: [
              '5 shows big target hands toward the baseline as he dives behind X5.',
              '3 stays shot-ready on the right wing if X3 recovers onto 5\'s slip.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 158, y: 84 }, 2: { x: 182, y: 328 }, 3: { x: 468, y: 256 }, 4: { x: 194, y: 224 }, 5: { x: 318, y: 96 } },
            defense: { 1: { x: 162, y: 118 }, 2: { x: 190, y: 285 }, 3: { x: 432, y: 158 }, 4: { x: 238, y: 172 }, 5: { x: 214, y: 94 } },
            diagrams: [
              { type: 'cut', from: { x: 426, y: 178 }, to: { x: 318, y: 96 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 476, y: 218 }, to: { x: 468, y: 256 }, trimStart: 16, trimEnd: 14 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Pocket Pass Dunk or Wing 3',
            desc: '1 drops a simple wrap-around pass across the restricted area to 5 for an uncontested layup/dunk (green arrow: kick to 3 high if X3 stunts inside).',
            cues: [
              'No risky cross-court skip needed when X3 cheats early — hit the slip at the rim!',
            ],
            ballHolder: 5,
            passWindow: [0.12, 0.65],
            offense: { 1: { x: 162, y: 84 }, 2: { x: 182, y: 328 }, 3: { x: 468, y: 256 }, 4: { x: 194, y: 224 }, 5: { x: 298, y: 86 } },
            defense: { 1: { x: 166, y: 118 }, 2: { x: 190, y: 285 }, 3: { x: 382, y: 168 }, 4: { x: 242, y: 172 }, 5: { x: 222, y: 94 } },
            diagrams: [
              { type: 'pass', from: { x: 158, y: 84 }, to: { x: 298, y: 86 }, trimStart: 18, trimEnd: 18 },
              { type: 'counter', from: { x: 158, y: 84 }, to: { x: 468, y: 256 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'pop-hammer-def-breaker',
        name: 'ICE Screen + No-Tag Weak Side',
        perspective: 'defense',
        trigger: 'How to Break Hammer: Kill the baseline drive angle & refuse weak-side tags.',
        whyItWorks:
          'Hammer relies on two things: a downhill baseline drive and X3 ball-watching into the paint. By "ICE-ing" the side ball screen (X1 jumps below 1\'s hip while X4 drops to wall off the baseline) AND enforcing a strict "No-Tag" rule on X3, the Hammer pass never opens.',
        steps: [
          {
            label: 'Setup',
            title: 'Call "ICE! ICE!" on Side Ball Screen',
            desc: 'As 4 sprints from the left elbow to set the side screen, X1 immediately squares his chest toward the baseline and X4 drops vertically toward the paint.',
            cues: [
              'X1 gets onto 1\'s left (baseline) hip BEFORE 4 arrives to take away the baseline lane.',
              'X3 hears "Hammer!" from the bench and refuses to sink into the paint.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 104, y: 262 }, 2: { x: 52, y: 152 }, 3: { x: 478, y: 238 }, 4: { x: 202, y: 218 }, 5: { x: 362, y: 116 } },
            defense: { 1: { x: 112, y: 224 }, 2: { x: 88, y: 150 }, 3: { x: 444, y: 222 }, 4: { x: 184, y: 174 }, 5: { x: 334, y: 108 } },
            diagrams: [
              { type: 'defCut', from: { x: 132, y: 238 }, to: { x: 112, y: 224 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 218, y: 186 }, to: { x: 184, y: 174 }, trimStart: 10, trimEnd: 10 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Force 1 Middle & Wall Off Baseline',
            desc: '1 is forced to reject the screen toward the middle of the floor straight into X4\'s waiting help, while X5 stays home near the rim. Meanwhile X3 locks onto 3\'s top shoulder—making 5\'s screen hit air.',
            cues: [
              'X4 contains 1\'s middle probe without fouling; X1 stays attached on the hip.',
              'X3 hugs 3 above the break ("No Tag!") so 5 cannot blindside him.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 162, y: 226 }, 2: { x: 156, y: 318 }, 3: { x: 492, y: 158 }, 4: { x: 146, y: 228 }, 5: { x: 416, y: 176 } },
            defense: { 1: { x: 142, y: 256 }, 2: { x: 168, y: 282 }, 3: { x: 468, y: 152 }, 4: { x: 196, y: 196 }, 5: { x: 298, y: 104 } },
            diagrams: [
              { type: 'dribble', from: { x: 104, y: 262 }, to: { x: 162, y: 226 }, trimStart: 18, trimEnd: 18 },
              { type: 'defCut', from: { x: 444, y: 222 }, to: { x: 468, y: 152 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 334, y: 108 }, to: { x: 298, y: 104 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. STEVE KERR — "ELEVATOR DOORS" (GOLDEN STATE WARRIORS)
  // --------------------------------------------------------------------------
  {
    id: 'kerr-elevator',
    group: 'legendary',
    coach: 'Steve Kerr',
    team: 'Golden State Warriors',
    playName: '"Elevator Doors"',
    subtitle: 'After-Timeout (ATO) Shooter Special',
    category: 'ATO Special',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/35',
    whyItWorks:
      'Elite shooters draw tight face-guarding defenders who chase straight over single screens. Elevator Doors weaponizes that aggression: by opening a narrow seam between two bigs and snapping it shut the instant the shooter clears, X2 runs straight into a legal double wall with zero room to squeeze through.',
    counters: [
      { label: 'If X4 or X5 Switches Out to 2:', text: 'The big who closed the door (4 or 5) immediately slips to the rim against the smaller X2.' },
      { label: 'If X2 Tries to Jump Above the Doors Early:', text: '2 plants his foot, reverses back-door to the rim, and 3 throws a lob for a layup.' },
      { label: 'If X1 Helps Off the Right Slot:', text: '2 catches and makes one extra swing pass to 1 wide open on the right wing.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'High-Post Split Alignment',
        desc: '1 starts at the top of the key with the ball, 2 sits deep near the baseline/rim, 3 starts in the left corner, and 4 & 5 position near the left and right elbows.',
        cues: [
          '2 starts low to disguise the play and build maximum sprinting momentum.',
          '4 and 5 stay relaxed near the elbows until the wing entry initiates the doors.',
          '3 gets ready to lift cleanly to the left wing for the optimal passing angle.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 280, y: 348 },
          2: { x: 280, y: 102 },
          3: { x: 46, y: 88 },
          4: { x: 214, y: 214 },
          5: { x: 346, y: 214 },
        },
        defense: {
          1: { x: 280, y: 308 },
          2: { x: 280, y: 134 },
          3: { x: 86, y: 98 },
          4: { x: 224, y: 184 },
          5: { x: 336, y: 184 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Wing Entry & Open Elevator Doors',
        desc: '3 lifts to the left wing and catches the pass from 1, while 1 clears out to the right slot to vacate the top of the key. 4 and 5 align side-by-side at the free-throw line leaving a narrow seam — the "open elevator doors."',
        cues: [
          '1 clears wide to the right wing/slot so X1 cannot stunt at the top of the key.',
          '4 and 5 leave just enough width (about 4–5 feet) for 2 to sprint cleanly between them.',
          '3 catches and stays patient, scanning the paint for 2\'s burst.',
        ],
        ballHolder: 3,
        passWindow: [0.22, 0.7],
        offense: {
          1: { x: 382, y: 320 },
          2: { x: 280, y: 96 },
          3: { x: 88, y: 242 },
          4: { x: 240, y: 218 },
          5: { x: 320, y: 218 },
        },
        defense: {
          1: { x: 356, y: 288 },
          2: { x: 280, y: 128 },
          3: { x: 124, y: 222 },
          4: { x: 242, y: 184 },
          5: { x: 318, y: 184 },
        },
        diagrams: [
          { type: 'cut', from: { x: 46, y: 88 }, to: { x: 88, y: 242 }, trimStart: 18, trimEnd: 18 },
          { type: 'pass', from: { x: 280, y: 348 }, to: { x: 88, y: 242 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 280, y: 348 }, to: { x: 382, y: 320 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'The Sprint Through the Seam',
        desc: '2 sells a quick jab toward the baseline, then sprints straight up the middle of the lane directly through the open gap between 4 and 5 — with X2 trailing tightly on his heels.',
        cues: [
          '2 runs in a tight straight line right between 4 and 5 to pull X2 straight into the middle.',
          '4 and 5 stay set and ready to step inward the exact instant 2\'s hips clear them.',
          '3 prepares the passing window toward the top of the 3-point arc.',
        ],
        ballHolder: 3,
        offense: {
          1: { x: 396, y: 312 },
          2: { x: 280, y: 268 },
          3: { x: 88, y: 242 },
          4: { x: 242, y: 218 },
          5: { x: 318, y: 218 },
        },
        defense: {
          1: { x: 366, y: 282 },
          2: { x: 280, y: 196 },
          3: { x: 124, y: 222 },
          4: { x: 234, y: 184 },
          5: { x: 326, y: 184 },
        },
        diagrams: [
          { type: 'cut', from: { x: 280, y: 96 }, to: { x: 280, y: 268 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Shut the Elevator Doors!',
        desc: 'The millisecond 2 clears the free-throw line, 4 and 5 step inward shoulder-to-shoulder to "shut the doors," legally trapping X2 behind an impenetrable double screen as 2 pops to the 3-point arc.',
        cues: [
          '4 and 5 get their feet planted BEFORE X2 arrives to avoid an illegal moving screen call.',
          '2 slows his momentum cleanly behind the 3-point line, hands up and eyes on the rim.',
          'X2 has no choice but to run into the wall or take a massive detour around the outside.',
        ],
        ballHolder: 3,
        offense: {
          1: { x: 412, y: 302 },
          2: { x: 280, y: 336 },
          3: { x: 88, y: 242 },
          4: { x: 263, y: 218 },
          5: { x: 297, y: 218 },
        },
        defense: {
          1: { x: 378, y: 274 },
          2: { x: 280, y: 184 },
          3: { x: 124, y: 222 },
          4: { x: 236, y: 186 },
          5: { x: 324, y: 186 },
        },
        diagrams: [
          { type: 'screen', from: { x: 240, y: 218 }, to: { x: 263, y: 218 }, angle: 0, trimStart: 10 },
          { type: 'screen', from: { x: 320, y: 218 }, to: { x: 297, y: 218 }, angle: 180, trimStart: 10 },
          { type: 'cut', from: { x: 280, y: 268 }, to: { x: 280, y: 336 }, trimStart: 16, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Catch & Fire at the Top',
        desc: '3 delivers a crisp, on-time pass to 2 wide open at the top of the key for an uncontested catch-and-shoot 3-pointer before X4 can scramble out to contest.',
        cues: [
          '3 hits 2 on the hop so 2 can rise straight into his shot without dipping.',
          'If X4 jumps out late, 4 slips to the rim as a bonus counter.',
          'Classic Warriors ATO execution: simple, deceptive, and almost impossible to chase.',
        ],
        ballHolder: 2,
        passWindow: [0.12, 0.65],
        offense: {
          1: { x: 418, y: 298 },
          2: { x: 280, y: 336 },
          3: { x: 88, y: 242 },
          4: { x: 263, y: 218 },
          5: { x: 297, y: 218 },
        },
        defense: {
          1: { x: 386, y: 270 },
          2: { x: 280, y: 194 },
          3: { x: 128, y: 226 },
          4: { x: 258, y: 262 },
          5: { x: 318, y: 198 },
        },
        diagrams: [
          { type: 'pass', from: { x: 88, y: 242 }, to: { x: 280, y: 336 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'kerr-elevator-backdoor',
        name: 'Backdoor Lob Counter',
        perspective: 'offense',
        trigger: 'When X2 cheats above the doors or top-locks 2 at the free-throw line.',
        whyItWorks:
          'Defenders who know Elevator Doors try to beat the shooter to the top of the key by shooting above 4 and 5 early. That over-pursuit completely empties the paint behind them for an effortless backdoor lob at the rim.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Jumps Above the Doors',
            desc: '3 holds the ball on the left wing while 4 and 5 stand open at the elbows. Anticipating the sprint, X2 jumps above the seam at the free-throw line to top-lock 2.',
            cues: [
              '2 sprints up two steps into the lane to sell the normal Elevator sprint.',
              'The moment X2 crosses above 2\'s shoulder, 2 plants hard.',
            ],
            ballHolder: 3,
            offense: { 1: { x: 396, y: 312 }, 2: { x: 280, y: 172 }, 3: { x: 88, y: 242 }, 4: { x: 240, y: 218 }, 5: { x: 320, y: 218 } },
            defense: { 1: { x: 366, y: 282 }, 2: { x: 280, y: 212 }, 3: { x: 124, y: 222 }, 4: { x: 234, y: 184 }, 5: { x: 326, y: 184 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Plant & Backdoor Cut to Rim',
            desc: '2 plants his outside foot, reverses directly back to the rim, and 4 & 5 seal X4 and X5 high near the elbows so no rim protector can rotate down.',
            cues: [
              '4 and 5 stay wide and seal X4/X5 away from the restricted area.',
              '3 steps toward the lane to shorten the lob angle.',
            ],
            ballHolder: 3,
            offense: { 1: { x: 406, y: 306 }, 2: { x: 280, y: 94 }, 3: { x: 108, y: 236 }, 4: { x: 242, y: 214 }, 5: { x: 318, y: 214 } },
            defense: { 1: { x: 374, y: 278 }, 2: { x: 274, y: 176 }, 3: { x: 138, y: 218 }, 4: { x: 238, y: 188 }, 5: { x: 322, y: 188 } },
            diagrams: [
              { type: 'cut', from: { x: 280, y: 172 }, to: { x: 280, y: 94 }, trimStart: 16, trimEnd: 18 },
            ],
          },
          {
            label: 'Step 2',
            title: 'High-Arc Lob Finish',
            desc: '3 lofts a soft lob pass over the top right to 2 at the front of the rim for an uncontested layup.',
            cues: [
              'Throw the lob toward the rim so only 2 can catch it in stride.',
            ],
            ballHolder: 2,
            passWindow: [0.15, 0.68],
            offense: { 1: { x: 406, y: 306 }, 2: { x: 280, y: 88 }, 3: { x: 108, y: 236 }, 4: { x: 242, y: 214 }, 5: { x: 318, y: 214 } },
            defense: { 1: { x: 374, y: 278 }, 2: { x: 272, y: 146 }, 3: { x: 138, y: 218 }, 4: { x: 242, y: 174 }, 5: { x: 318, y: 174 } },
            diagrams: [
              { type: 'pass', from: { x: 108, y: 236 }, to: { x: 280, y: 88 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'kerr-elevator-def-breaker',
        name: 'Top-Lock & Switch the Doors',
        perspective: 'defense',
        trigger: 'How to Break Elevator Doors: Jam the cutter early & switch X4 out to the arc.',
        whyItWorks:
          'Chasing through the Elevator Doors is a losing battle. To break this ATO play, X2 gets physical early at the free-throw line while X4 recognizes the double-wall alignment and pre-switches out onto 2 at the 3-point line, with X2 peeling onto 4 inside.',
        steps: [
          {
            label: 'Setup',
            title: 'Call Out "Elevator! Switch It!"',
            desc: 'When 4 and 5 line up side-by-side at the free-throw line, X4 and X5 immediately recognize the Elevator alignment and call out the switch to X2.',
            cues: [
              'X4 inches one step toward the top of the key ready to jump out onto 2.',
              'X2 stays glued to 2\'s top hip to deny an easy sprint, ready to peel onto 4.',
            ],
            ballHolder: 3,
            offense: { 1: { x: 382, y: 320 }, 2: { x: 280, y: 132 }, 3: { x: 88, y: 242 }, 4: { x: 240, y: 218 }, 5: { x: 320, y: 218 } },
            defense: { 1: { x: 356, y: 288 }, 2: { x: 280, y: 158 }, 3: { x: 124, y: 222 }, 4: { x: 232, y: 246 }, 5: { x: 318, y: 184 } },
            diagrams: [
              { type: 'defCut', from: { x: 242, y: 184 }, to: { x: 232, y: 246 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'X4 Switches Out & X2 Peels to 4',
            desc: 'As 2 pops through the doors, X4 is already waiting in 2\'s catch space to take away the 3-pointer! X2 immediately peels under onto 4 to neutralize the slip.',
            cues: [
              'X4 meets 2 BEFORE the ball arrives — zero airspace for a catch-and-shoot 3.',
              'X2 fronts/bodies 4 in the lane while X5 protects the rim behind them.',
            ],
            ballHolder: 3,
            offense: { 1: { x: 412, y: 302 }, 2: { x: 280, y: 336 }, 3: { x: 88, y: 242 }, 4: { x: 263, y: 218 }, 5: { x: 297, y: 218 } },
            defense: { 1: { x: 378, y: 274 }, 2: { x: 258, y: 192 }, 3: { x: 124, y: 222 }, 4: { x: 278, y: 302 }, 5: { x: 306, y: 174 } },
            diagrams: [
              { type: 'cut', from: { x: 280, y: 132 }, to: { x: 280, y: 336 }, trimStart: 18, trimEnd: 18 },
              { type: 'defCut', from: { x: 232, y: 246 }, to: { x: 278, y: 302 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 280, y: 158 }, to: { x: 258, y: 192 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. JERRY SLOAN — FLEX OFFENSE CONTINUITY (UTAH JAZZ)
  // --------------------------------------------------------------------------
  {
    id: 'sloan-flex',
    group: 'legendary',
    coach: 'Jerry Sloan',
    team: 'Utah Jazz',
    playName: 'Flex Offense',
    subtitle: 'Classic Continuity & Screen-the-Screener',
    category: 'Continuity',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    whyItWorks:
      'Relentless, physical "screen-the-screener" action wears defenders down possession after possession. Every single defender has to fight through both a baseline cross-screen AND a vertical pin-down screen — and if neither produces an immediate layup or jumper, the play resets seamlessly in a mirror image on the opposite side.',
    counters: [
      { label: 'If X3 & X4 Switch the Flex Screen:', text: '3 immediately seals the mismatched X4 inside, or 4 slips early off 5\'s down screen.' },
      { label: 'If X3 Goes Under the Flex Screen:', text: '3 curls tight over the top of 4 into the middle of the lane for a quick runner.' },
      { label: 'If X5 Helps on 3\'s Cut:', text: '5 pops wide open to the elbow/mid-range after screening down for 4.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Classic Flex Alignment',
        desc: '1 starts with the ball at the left top slot, 2 fills the right top slot, 3 sits in the right corner, 4 anchors the right low block, and 5 stands at the left elbow.',
        cues: [
          'Notice the balanced 5-man geometry: two guards up top, one corner, one low block, one opposite elbow.',
          '4 gets ready to angle his body toward the right corner for a physical cross-screen.',
          '5 tracks the ball reversal so his down-screen timing hits right after 4 screens for 3.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 182, y: 326 },
          2: { x: 378, y: 326 },
          3: { x: 512, y: 92 },
          4: { x: 378, y: 114 },
          5: { x: 200, y: 216 },
        },
        defense: {
          1: { x: 194, y: 288 },
          2: { x: 366, y: 288 },
          3: { x: 474, y: 98 },
          4: { x: 346, y: 112 },
          5: { x: 216, y: 186 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Top Swing & Baseline Flex Cut',
        desc: '1 swings the ball to 2 at the right top slot. On the pass, 4 sets a hard horizontal Flex cross-screen on X3, and 3 cuts violently across the lane toward the left low block hunting a layup.',
        cues: [
          '3 sets X3 up with a quick step toward the baseline before rubbing shoulder-to-shoulder off 4.',
          '2 catches facing the lane immediately looking for the quick hit to 3 flashing across the paint.',
          '4 holds a wide, physical base on X3 before preparing for the next action.',
        ],
        ballHolder: 2,
        passWindow: [0.06, 0.42],
        offense: {
          1: { x: 182, y: 326 },
          2: { x: 378, y: 326 },
          3: { x: 186, y: 112 },
          4: { x: 404, y: 110 },
          5: { x: 200, y: 216 },
        },
        defense: {
          1: { x: 212, y: 284 },
          2: { x: 368, y: 292 },
          3: { x: 236, y: 118 },
          4: { x: 356, y: 116 },
          5: { x: 224, y: 186 },
        },
        diagrams: [
          { type: 'pass', from: { x: 182, y: 326 }, to: { x: 378, y: 326 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 378, y: 114 }, to: { x: 410, y: 108 }, angle: 0, trimStart: 14 },
          { type: 'cut', from: { x: 512, y: 92 }, to: { x: 186, y: 112 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Screen the Screener (Down Screen)',
        desc: 'Immediately after screening for 3, 4 receives a vertical down screen from 5 stepping across from the left elbow. 4 curls up around 5 to the top/right slot hunting a catch-and-shoot jumper.',
        cues: [
          'Classic "Screen the Screener": X4 just stepped up to help on 3\'s cut and gets blindsided by 5.',
          '2 takes one spacing dribble toward the right wing to improve both passing angles.',
          '4 sprints straight off 5\'s shoulder, ready to shoot or swing.',
        ],
        ballHolder: 2,
        curves: {
          4: { x: 422, y: 210 },
        },
        offense: {
          1: { x: 172, y: 324 },
          2: { x: 432, y: 286 },
          3: { x: 196, y: 108 },
          4: { x: 316, y: 332 },
          5: { x: 368, y: 188 },
        },
        defense: {
          1: { x: 202, y: 284 },
          2: { x: 404, y: 262 },
          3: { x: 228, y: 114 },
          4: { x: 354, y: 214 },
          5: { x: 324, y: 174 },
        },
        diagrams: [
          { type: 'screen', from: { x: 200, y: 216 }, to: { x: 368, y: 188 }, angle: 120, trimStart: 18 },
          { type: 'cut', from: { x: 404, y: 110 }, to: { x: 316, y: 332 }, ctrl: { x: 422, y: 210 }, trimStart: 18, trimEnd: 18 },
          { type: 'dribble', from: { x: 378, y: 326 }, to: { x: 432, y: 286 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Two-Option Pass & Read',
        desc: '2 reads the defense cleanly from the right wing: first option is 3 sealing inside on the left low block for a layup; second option is 4 popping open at the top off 5\'s down screen.',
        cues: [
          'Primary Read #1: If X3 gets stuck behind the Flex screen, hit 3 inside at the rim.',
          'Secondary Read #2: If X4 trails behind 5\'s down screen, hit 4 at the top for an open jumper.',
          '5 holds his seal briefly to prevent X4 from recovering cleanly.',
        ],
        ballHolder: 2,
        offense: {
          1: { x: 176, y: 326 },
          2: { x: 432, y: 286 },
          3: { x: 206, y: 104 },
          4: { x: 318, y: 332 },
          5: { x: 366, y: 184 },
        },
        defense: {
          1: { x: 204, y: 284 },
          2: { x: 404, y: 262 },
          3: { x: 234, y: 112 },
          4: { x: 336, y: 248 },
          5: { x: 326, y: 170 },
        },
        diagrams: [
          { type: 'pass', from: { x: 432, y: 286 }, to: { x: 206, y: 104 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 432, y: 286 }, to: { x: 318, y: 332 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Seamless Continuity Reset (Mirrored)',
        desc: 'If both scoring looks are covered, 2 swings the ball to 4 at the right slot. 3 pops out to the left corner, 5 drops to the left block, and 2 slides into the right elbow — mirroring the exact Flex alignment on the opposite side!',
        cues: [
          'Look at the final formation: 4 & 1 at top slots, 3 left corner, 5 left block, 2 right elbow.',
          'It is a 100% mirror image of Setup — ready to swing 4 → 1 and run the Flex cut from the left corner!',
          'Zero wasted motion: defenses must defend the exact sequence again with a fresh shot clock.',
        ],
        ballHolder: 4,
        passWindow: [0.08, 0.45],
        offense: {
          1: { x: 182, y: 326 },
          2: { x: 360, y: 216 },
          3: { x: 48, y: 92 },
          4: { x: 378, y: 326 },
          5: { x: 182, y: 114 },
        },
        defense: {
          1: { x: 196, y: 288 },
          2: { x: 344, y: 186 },
          3: { x: 86, y: 98 },
          4: { x: 366, y: 288 },
          5: { x: 214, y: 112 },
        },
        diagrams: [
          { type: 'pass', from: { x: 432, y: 286 }, to: { x: 378, y: 326 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 206, y: 104 }, to: { x: 48, y: 92 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 366, y: 184 }, to: { x: 182, y: 114 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 432, y: 286 }, to: { x: 360, y: 216 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'sloan-flex-slip-curl',
        name: 'Down-Screen Slip & Flex Curl',
        perspective: 'offense',
        trigger: 'When X4 & X5 switch or X5 jumps early over the Screen-the-Screener action.',
        whyItWorks:
          'When defenses try to jump the Flex down-screen early to take away 4 popping to the top, 4 immediately stops and slips straight to the basket while X5 is out of position above the free-throw line.',
        steps: [
          {
            label: 'Setup',
            title: 'Flex Cut Completed & X5 Jumps Screen',
            desc: '3 has cut across to the left block. As 5 steps across to down-screen for 4, X5 steps high to jump the screen and prevent 4 from popping to the top.',
            cues: [
              '4 reads X5\'s high position and X4 trailing behind.',
              '2 holds the ball on the right wing, eyes locked on the middle lane.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 178, y: 326 }, 2: { x: 432, y: 286 }, 3: { x: 186, y: 112 }, 4: { x: 404, y: 110 }, 5: { x: 348, y: 196 } },
            defense: { 1: { x: 206, y: 284 }, 2: { x: 404, y: 262 }, 3: { x: 224, y: 118 }, 4: { x: 368, y: 128 }, 5: { x: 348, y: 232 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '4 Slips Straight to Rim & 5 Pops',
            desc: 'Instead of running up off 5\'s down-screen, 4 seals X4 on his back and slips straight down the paint to the rim! 5 pops out to the top/elbow.',
            cues: [
              '4 keeps a big target hand up toward 2 as he dives into the open paint.',
              '3 clears slightly toward the left short corner to keep X3 from clogging the rim.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 178, y: 326 }, 2: { x: 432, y: 286 }, 3: { x: 146, y: 92 }, 4: { x: 288, y: 96 }, 5: { x: 326, y: 256 } },
            defense: { 1: { x: 206, y: 284 }, 2: { x: 404, y: 262 }, 3: { x: 194, y: 108 }, 4: { x: 344, y: 138 }, 5: { x: 332, y: 224 } },
            diagrams: [
              { type: 'cut', from: { x: 404, y: 110 }, to: { x: 288, y: 96 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 348, y: 196 }, to: { x: 326, y: 256 }, trimStart: 16, trimEnd: 16 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Bounce Pass Layup or Elbow Pop',
            desc: '2 hits 4 right at the front of the rim for a layup (or hits 5 popping wide open if X5 drops back inside).',
            cues: [
              'Punishes any defense that tries to overplay or switch the Flex down-screen.',
            ],
            ballHolder: 4,
            passWindow: [0.12, 0.65],
            offense: { 1: { x: 178, y: 326 }, 2: { x: 432, y: 286 }, 3: { x: 146, y: 92 }, 4: { x: 282, y: 88 }, 5: { x: 326, y: 256 } },
            defense: { 1: { x: 206, y: 284 }, 2: { x: 404, y: 262 }, 3: { x: 198, y: 108 }, 4: { x: 324, y: 118 }, 5: { x: 318, y: 196 } },
            diagrams: [
              { type: 'pass', from: { x: 432, y: 286 }, to: { x: 282, y: 88 }, trimStart: 18, trimEnd: 18 },
              { type: 'counter', from: { x: 432, y: 286 }, to: { x: 326, y: 256 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'sloan-flex-def-breaker',
        name: 'Switch Both Screens & Deny Reversal',
        perspective: 'defense',
        trigger: 'How to Break Flex Offense: Switch the cross & down screens + deny the top reversal.',
        whyItWorks:
          'Flex relies on defenders chasing through two consecutive screens and an easy top-slot reversal to reset continuity. Switching the Flex cross-screen AND down-screen eliminates separation, while X1/X2 denying the top reversal stalls the entire offense.',
        steps: [
          {
            label: 'Setup',
            title: 'Switch the Baseline Flex Cut',
            desc: 'On 1\'s pass to 2, X4 steps up onto 3\'s baseline cut ("Switch!") while X3 immediately takes 4\'s low-side hip — completely taking away the layup.',
            cues: [
              'X4 communicates early so there is zero lane for 3 to curl or cut.',
              'X1 creeps up toward the passing lane to take away the top reversal.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 182, y: 326 }, 2: { x: 378, y: 326 }, 3: { x: 212, y: 112 }, 4: { x: 404, y: 110 }, 5: { x: 200, y: 216 } },
            defense: { 1: { x: 238, y: 318 }, 2: { x: 368, y: 292 }, 3: { x: 366, y: 128 }, 4: { x: 248, y: 118 }, 5: { x: 224, y: 186 } },
            diagrams: [
              { type: 'defCut', from: { x: 346, y: 112 }, to: { x: 248, y: 118 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 474, y: 98 }, to: { x: 366, y: 128 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Switch Down-Screen & Deny Top Slot',
            desc: 'As 5 down-screens for 4, X5 switches straight out onto 4 at the top while X3 drops onto 5. Simultaneously, X2 pressures 2\'s top shoulder so the continuity reversal is dead.',
            cues: [
              'Two clean switches leave zero open catch-and-shoot jumpers.',
              'With top reversal denied, Flex continuity stalls late in the shot clock.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 172, y: 324 }, 2: { x: 432, y: 286 }, 3: { x: 196, y: 108 }, 4: { x: 316, y: 332 }, 5: { x: 368, y: 188 } },
            defense: { 1: { x: 224, y: 306 }, 2: { x: 402, y: 298 }, 3: { x: 334, y: 174 }, 4: { x: 224, y: 114 }, 5: { x: 324, y: 296 } },
            diagrams: [
              { type: 'defCut', from: { x: 224, y: 186 }, to: { x: 324, y: 296 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 366, y: 128 }, to: { x: 334, y: 174 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. ERIK SPOELSTRA — HORNS FLARE (MIAMI HEAT ATO SPECIAL)
  // --------------------------------------------------------------------------
  {
    id: 'spo-horns-flare',
    group: 'legendary',
    coach: 'Erik Spoelstra',
    team: 'Miami Heat',
    playName: 'Horns Flare',
    subtitle: 'High-Post Entry, Decoy Handoff & Flare 3',
    category: 'ATO Special',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
    whyItWorks:
      'Horns alignment puts both bigs at the elbows, opening the middle of the floor and keeping defenders guessing between ball screens, handoffs, and splits. By running a strong-side handoff decoy simultaneously with a weak-side flare screen, Spoelstra hijacks weak-side help and creates a clean 2-on-2 read for a playmaking big at the elbow.',
    counters: [
      { label: 'If X1 & X4 Switch the Flare:', text: '4 immediately slips straight down the middle of the lane for a layup from 5.' },
      { label: 'If X3 Overplays the Decoy Handoff:', text: '3 rejects the handoff and cuts backdoor to the rim for an easy bounce pass.' },
      { label: 'If X2 Helps Up on 1\'s Flare:', text: '1 catches and makes an instant extra pass down to 2 wide open in the left corner.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Classic Horns Formation',
        desc: '1 starts at the top of the key with the ball, 4 and 5 stand symmetrically on the left and right elbows ("the horns"), and shooters 2 and 3 space deep in both corners.',
        cues: [
          '4 and 5 stand slightly above the elbows to stretch X4 and X5 away from the rim.',
          '2 and 3 stay glued to the deep corners to maximize passing lanes across the court.',
          '1 surveys X5 to make sure the right-elbow entry is clean.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 280, y: 346 },
          2: { x: 46, y: 86 },
          3: { x: 514, y: 86 },
          4: { x: 198, y: 214 },
          5: { x: 362, y: 214 },
        },
        defense: {
          1: { x: 280, y: 306 },
          2: { x: 86, y: 94 },
          3: { x: 474, y: 94 },
          4: { x: 212, y: 184 },
          5: { x: 348, y: 184 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Right-Elbow High-Post Entry',
        desc: '1 enters the ball to 5 at the right elbow and takes a subtle setup step toward the top-left to bait X1 into turning his head toward the ball.',
        cues: [
          '5 catches at the elbow, chinning the ball high so he can see the entire floor.',
          '1 takes a relaxed step left to get X1 on his inside hip before the flare screen arrives.',
          '4 locks eyes on X1\'s outside shoulder, timing his sprint up.',
        ],
        ballHolder: 5,
        passWindow: [0.12, 0.6],
        offense: {
          1: { x: 256, y: 336 },
          2: { x: 46, y: 86 },
          3: { x: 514, y: 86 },
          4: { x: 198, y: 214 },
          5: { x: 362, y: 214 },
        },
        defense: {
          1: { x: 272, y: 298 },
          2: { x: 96, y: 98 },
          3: { x: 468, y: 102 },
          4: { x: 222, y: 192 },
          5: { x: 346, y: 186 },
        },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 346 }, to: { x: 362, y: 214 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 280, y: 346 }, to: { x: 256, y: 336 }, trimStart: 16, trimEnd: 14 },
        ],
      },
      {
        label: 'Step 2',
        title: 'High Flare Screen on X1',
        desc: '4 sprints diagonally up from the left elbow to plant a high flare screen on X1\'s outer shoulder. 1 reads the screen and fades smoothly beyond the 3-point arc toward the left wing.',
        cues: [
          '4 sets the screen angle facing the left sideline so X1 cannot slide over the top.',
          '1 fades deep behind the arc, keeping his chest open to 5 the entire way.',
          '5 sells a fake toward the strong side to keep X4 from anticipating the flare.',
        ],
        ballHolder: 5,
        curves: {
          1: { x: 194, y: 332 },
        },
        offense: {
          1: { x: 128, y: 288 },
          2: { x: 46, y: 86 },
          3: { x: 514, y: 86 },
          4: { x: 238, y: 292 },
          5: { x: 362, y: 214 },
        },
        defense: {
          1: { x: 254, y: 280 },
          2: { x: 96, y: 98 },
          3: { x: 468, y: 102 },
          4: { x: 220, y: 258 },
          5: { x: 346, y: 186 },
        },
        diagrams: [
          { type: 'screen', from: { x: 198, y: 214 }, to: { x: 238, y: 292 }, angle: 34, trimStart: 18 },
          { type: 'cut', from: { x: 256, y: 336 }, to: { x: 128, y: 288 }, ctrl: { x: 194, y: 332 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Strong-Side Handoff Decoy & Slip Threat',
        desc: 'Simultaneously, 3 lifts hard from the right corner toward 5 for a handoff decoy, pulling defensive eyes to the right side! Meanwhile 4 opens up and prepares to slip down the lane if X4 jumps out.',
        cues: [
          '3 sprints at full speed toward 5 so X3 MUST chase and cannot stunt into the paint.',
          '5 pivots slightly toward 3 as a convincing decoy before snapping his eyes back left.',
          '4 reads X4: if X4 switches onto 1, 4 immediately dives down the wide-open middle lane.',
        ],
        ballHolder: 5,
        offense: {
          1: { x: 112, y: 274 },
          2: { x: 46, y: 86 },
          3: { x: 418, y: 232 },
          4: { x: 248, y: 186 },
          5: { x: 362, y: 214 },
        },
        defense: {
          1: { x: 224, y: 278 },
          2: { x: 102, y: 102 },
          3: { x: 412, y: 192 },
          4: { x: 218, y: 244 },
          5: { x: 346, y: 186 },
        },
        diagrams: [
          { type: 'cut', from: { x: 514, y: 86 }, to: { x: 418, y: 232 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 238, y: 292 }, to: { x: 248, y: 186 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 128, y: 288 }, to: { x: 112, y: 274 }, trimStart: 14, trimEnd: 14 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Overhead Skip Pass or Slip Read',
        desc: '5 looks off the decoy to 3 and whips an overhead skip pass across the court to 1 wide open on the left wing for a catch-and-shoot 3 (OR hits 4 slipping down the lane if X1 & X4 switch).',
        cues: [
          '5 steps through the pass to hit 1 in rhythm before X1 can recover over the screen.',
          'Counter Read: If X4 jumps out to contest 1, 5 delivers a bounce pass to 4 slipping to the rim.',
          '2 stays locked in the left corner to keep X2 from helping up onto 1.',
        ],
        ballHolder: 1,
        passWindow: [0.15, 0.7],
        offense: {
          1: { x: 112, y: 274 },
          2: { x: 46, y: 86 },
          3: { x: 418, y: 232 },
          4: { x: 264, y: 118 },
          5: { x: 362, y: 214 },
        },
        defense: {
          1: { x: 164, y: 266 },
          2: { x: 102, y: 104 },
          3: { x: 410, y: 196 },
          4: { x: 244, y: 162 },
          5: { x: 342, y: 184 },
        },
        diagrams: [
          { type: 'pass', from: { x: 362, y: 214 }, to: { x: 112, y: 274 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 362, y: 214 }, to: { x: 264, y: 118 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'spo-horns-backdoor-slip',
        name: 'Handoff Backdoor & Slip',
        perspective: 'offense',
        trigger: 'When X3 overplays the decoy handoff AND X4 switches onto 1\'s flare.',
        whyItWorks:
          'Once teams scout Spoelstra\'s Horns Flare, X4 jumps out to stop 1\'s 3-pointer while X3 chases hard over 3\'s decoy handoff. That leaves both the middle lane (4 slipping) and the right baseline (3 backdoor) wide open for 5 at the elbow.',
        steps: [
          {
            label: 'Setup',
            title: 'Defense Overplays Both Reads',
            desc: '5 holds the ball at the right elbow. X4 jumps out early onto 1\'s flare on the left wing, while X3 top-locks 3 lifting from the right corner.',
            cues: [
              '4 feels X4 jump above him onto 1 and instantly pivots toward the hoop.',
              '3 sells two hard steps toward 5 before planting for the backdoor.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 128, y: 288 }, 2: { x: 46, y: 86 }, 3: { x: 438, y: 196 }, 4: { x: 238, y: 292 }, 5: { x: 362, y: 214 } },
            defense: { 1: { x: 224, y: 278 }, 2: { x: 102, y: 102 }, 3: { x: 406, y: 224 }, 4: { x: 182, y: 278 }, 5: { x: 346, y: 186 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '4 Slips Middle & 3 Cuts Backdoor',
            desc: '4 sprints straight down the wide-open middle lane while 3 plants and dives backdoor along the right baseline behind X3!',
            cues: [
              '5 keeps the ball chinned high at the elbow with two easy layup reads.',
              '2 holds deep in the left corner to pin X2 out of the paint.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 112, y: 274 }, 2: { x: 46, y: 86 }, 3: { x: 326, y: 92 }, 4: { x: 266, y: 102 }, 5: { x: 362, y: 214 } },
            defense: { 1: { x: 218, y: 268 }, 2: { x: 102, y: 104 }, 3: { x: 394, y: 174 }, 4: { x: 158, y: 266 }, 5: { x: 326, y: 162 } },
            diagrams: [
              { type: 'cut', from: { x: 238, y: 292 }, to: { x: 266, y: 102 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 438, y: 196 }, to: { x: 326, y: 92 }, trimStart: 18, trimEnd: 18 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Bounce Pass to Rim',
            desc: '5 hits 4 slipping down the middle for an easy layup (or hits 3 backdoor at the right block if X5 drops onto 4).',
            cues: [
              'Zero panic when the flare is covered: Horns elbow spacing gives 5 two rim cutters.',
            ],
            ballHolder: 4,
            passWindow: [0.12, 0.65],
            offense: { 1: { x: 112, y: 274 }, 2: { x: 46, y: 86 }, 3: { x: 326, y: 92 }, 4: { x: 272, y: 92 }, 5: { x: 362, y: 214 } },
            defense: { 1: { x: 218, y: 268 }, 2: { x: 102, y: 104 }, 3: { x: 368, y: 138 }, 4: { x: 158, y: 266 }, 5: { x: 312, y: 146 } },
            diagrams: [
              { type: 'pass', from: { x: 362, y: 214 }, to: { x: 272, y: 92 }, trimStart: 18, trimEnd: 18 },
              { type: 'counter', from: { x: 362, y: 214 }, to: { x: 326, y: 92 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'spo-horns-def-breaker',
        name: 'Deny Elbow & Switch Flare',
        perspective: 'defense',
        trigger: 'How to Break Horns Flare: Blow up the elbow entry & switch the flare cleanly.',
        whyItWorks:
          'Horns Flare stalls if 5 cannot catch comfortably at the elbow. X5 pushes 5 off the elbow line and forces 1 to dribble off, while X4 switches out onto 1\'s flare and X1 immediately peels to protect the middle slip.',
        steps: [
          {
            label: 'Setup',
            title: 'X5 Pressures Elbow Entry',
            desc: 'As 1 brings the ball up in Horns, X5 steps high above the right elbow to deny the easy entry pass, while X4 stays ready to switch the flare.',
            cues: [
              'X5 plays on 5\'s top-side hip ("No Elbow Catch!").',
              'X1 shades 1 away from the middle to prevent direct passes.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 280, y: 346 }, 2: { x: 46, y: 86 }, 3: { x: 514, y: 86 }, 4: { x: 198, y: 214 }, 5: { x: 362, y: 214 } },
            defense: { 1: { x: 280, y: 306 }, 2: { x: 86, y: 94 }, 3: { x: 474, y: 94 }, 4: { x: 218, y: 244 }, 5: { x: 332, y: 256 } },
            diagrams: [
              { type: 'defCut', from: { x: 348, y: 184 }, to: { x: 332, y: 256 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 212, y: 184 }, to: { x: 218, y: 244 }, trimStart: 10, trimEnd: 10 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Switch Flare & Peel Under',
            desc: 'If 5 still catches off a high bounce pass, X4 jumps out early onto 1\'s flare ("Switch!") while X1 drops straight down the lane to wall off 4\'s slip — breaking both options at once.',
            cues: [
              'X1 protects the paint behind X4 so 4 cannot slip for a layup.',
              'X3 stays attached to 3\'s decoy handoff.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 128, y: 288 }, 2: { x: 46, y: 86 }, 3: { x: 428, y: 224 }, 4: { x: 244, y: 228 }, 5: { x: 362, y: 214 } },
            defense: { 1: { x: 248, y: 176 }, 2: { x: 98, y: 102 }, 3: { x: 426, y: 184 }, 4: { x: 158, y: 266 }, 5: { x: 346, y: 186 } },
            diagrams: [
              { type: 'defCut', from: { x: 218, y: 244 }, to: { x: 158, y: 266 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 280, y: 306 }, to: { x: 248, y: 176 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. MIKE D'ANTONI / MODERN NBA — SPAIN (STACK) PICK & ROLL
  // --------------------------------------------------------------------------
  {
    id: 'dantoni-spain-pnr',
    group: 'legendary',
    coach: "Mike D'Antoni",
    team: 'Modern NBA / Rockets & Suns',
    playName: 'Spain Pick & Roll',
    subtitle: 'High Ball Screen + Stack Back-Screen',
    category: 'Ball-Screen Action',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    whyItWorks:
      'One of the deadliest actions in modern basketball. Standard drop coverage handles a 2-man pick-and-roll by having X5 contain both the ball and the roller. Adding a third player (2) who back-screens X5 and pops to the 3-point line creates a brutal 3-on-2 math problem with no easy defensive answer.',
    counters: [
      { label: 'If X2 Sinks to Tag the Rolling 5:', text: '1 pulls up or kicks straight back to 2 wide open at the top of the 3-point arc for a catch-and-shoot 3.' },
      { label: 'If X3 or X4 Collapses from the Corners:', text: '1 whips a skip pass to either corner shooter (3 or 4) for an open corner 3.' },
      { label: 'If X5 & X2 Switch the Back Screen:', text: '5 seals the smaller X2 directly under the rim for a mismatch post-up or lob.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Middle Stack Alignment',
        desc: '1 brings the ball to the top of the key with 5 set for a high ball screen and shooter 2 stacked directly behind 5 near the free-throw line. 3 and 4 pin defenders in both deep corners to empty the lane.',
        cues: [
          '3 and 4 MUST stay deep in the corners so the entire middle lane is wide open.',
          '2 starts near the free-throw line, poised to strike X5 as soon as the ball screen triggers.',
          '1 dribbles patiently to set X1 up directly into 5\'s high screen.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 280, y: 354 },
          2: { x: 280, y: 216 },
          3: { x: 46, y: 86 },
          4: { x: 514, y: 86 },
          5: { x: 280, y: 294 },
        },
        defense: {
          1: { x: 280, y: 322 },
          2: { x: 280, y: 186 },
          3: { x: 90, y: 96 },
          4: { x: 470, y: 96 },
          5: { x: 280, y: 258 },
        },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'High Middle Ball Screen',
        desc: '5 sets a solid middle ball screen on X1. 1 turns the corner downhill toward the right slot and elbow while X5 drops back toward the paint to contain the drive.',
        cues: [
          '1 comes off shoulder-to-shoulder with 5, forcing X1 to fight over the top.',
          '1 attacks downhill with eyes up — pulling X5 backward into drop coverage.',
          '2 holds near the free-throw line for one beat so X5 doesn\'t feel the back screen coming.',
        ],
        ballHolder: 1,
        curves: {
          1: { x: 342, y: 326 },
        },
        offense: {
          1: { x: 366, y: 252 },
          2: { x: 276, y: 214 },
          3: { x: 46, y: 86 },
          4: { x: 514, y: 86 },
          5: { x: 298, y: 310 },
        },
        defense: {
          1: { x: 316, y: 304 },
          2: { x: 268, y: 178 },
          3: { x: 96, y: 100 },
          4: { x: 464, y: 100 },
          5: { x: 302, y: 214 },
        },
        diagrams: [
          { type: 'screen', from: { x: 280, y: 294 }, to: { x: 298, y: 316 }, angle: 40, trimStart: 12 },
          { type: 'dribble', from: { x: 280, y: 354 }, to: { x: 366, y: 252 }, ctrl: { x: 342, y: 326 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Hard Roll & Stack Back-Screen',
        desc: '5 rolls hard straight down the middle of the lane toward the rim. A split-second later, 2 steps up and plants a blindside back screen on X5\'s top shoulder, stopping X5 from recovering back to 5!',
        cues: [
          '5 sprints straight down the center pipe with hands up, ready for a lob.',
          '2 makes solid contact on X5\'s upper shoulder near the free-throw line.',
          '1 keeps probing toward the right elbow to hold X5\'s attention and open the passing window.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 364, y: 198 },
          2: { x: 296, y: 224 },
          3: { x: 46, y: 86 },
          4: { x: 514, y: 86 },
          5: { x: 282, y: 168 },
        },
        defense: {
          1: { x: 368, y: 240 },
          2: { x: 262, y: 162 },
          3: { x: 104, y: 102 },
          4: { x: 460, y: 102 },
          5: { x: 304, y: 196 },
        },
        diagrams: [
          { type: 'dribble', from: { x: 366, y: 252 }, to: { x: 364, y: 198 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 298, y: 310 }, to: { x: 282, y: 168 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 276, y: 214 }, to: { x: 296, y: 224 }, angle: 30, trimStart: 10 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Pop to the Arc (2-on-1 Dilemma)',
        desc: '5 finishes his dive wide open to the rim while 2 immediately sprints back out to the top of the 3-point arc. X2 is now trapped in a hopeless 2-on-1 choice: protect the rim against 5, or chase 2 out to the 3-point line.',
        cues: [
          '2 sprints directly out to the top of the key with hands ready to shoot.',
          'X5 is stuck behind the back screen and completely out of the play.',
          '1 reads X2\'s feet: the entire play boils down to what X2 chooses to guard.',
        ],
        ballHolder: 1,
        offense: {
          1: { x: 352, y: 168 },
          2: { x: 266, y: 336 },
          3: { x: 46, y: 86 },
          4: { x: 514, y: 86 },
          5: { x: 278, y: 100 },
        },
        defense: {
          1: { x: 366, y: 208 },
          2: { x: 260, y: 184 },
          3: { x: 114, y: 102 },
          4: { x: 452, y: 104 },
          5: { x: 300, y: 194 },
        },
        diagrams: [
          { type: 'dribble', from: { x: 364, y: 198 }, to: { x: 352, y: 168 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 282, y: 168 }, to: { x: 278, y: 100 }, trimStart: 16, trimEnd: 18 },
          { type: 'cut', from: { x: 296, y: 224 }, to: { x: 266, y: 336 }, trimStart: 16, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'The Read: Lob Dunk or Pop 3',
        desc: 'As X2 steps upward to respect 2\'s shooting threat, 1 floats a lob/pocket pass to 5 right at the rim for an easy dunk! (Counter Read: if X2 sinks to tag 5, 1 kicks back to 2 wide open at the top for 3).',
        cues: [
          'Primary Read: Soft lob or pocket bounce pass to 5 soaring to the rim.',
          'Secondary Read (green arrow): If X2 stays low to stop the dunk, kick straight back to 2 for an open 3.',
          'If either corner defender (X3/X4) rotates in, whip it out for an uncontested corner 3.',
        ],
        ballHolder: 5,
        passWindow: [0.12, 0.68],
        offense: {
          1: { x: 350, y: 166 },
          2: { x: 266, y: 336 },
          3: { x: 46, y: 86 },
          4: { x: 514, y: 86 },
          5: { x: 278, y: 94 },
        },
        defense: {
          1: { x: 364, y: 202 },
          2: { x: 264, y: 224 },
          3: { x: 118, y: 102 },
          4: { x: 448, y: 104 },
          5: { x: 296, y: 152 },
        },
        diagrams: [
          { type: 'pass', from: { x: 352, y: 168 }, to: { x: 278, y: 94 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 352, y: 168 }, to: { x: 266, y: 336 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'spain-pnr-switch-seal',
        name: 'Switch-Bust Seal & Pop 3',
        perspective: 'offense',
        trigger: 'When X5 & X2 switch the Spain back-screen to take away the roll.',
        whyItWorks:
          'Switching the Spain back-screen puts smaller guard X2 onto giant center 5 under the rim, and puts slower center X5 onto shooter 2 popping to the 3-point arc. Either 5 seals X2 for an easy duck-in, or 2 shoots over X5\'s late closeout.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Switches onto 5 on Back-Screen',
            desc: '5 rolls past 2\'s stack back-screen. X2 switches directly onto 5 to deny the lob, while X5 stays high toward 2.',
            cues: [
              '5 feels the smaller X2 on his body and immediately stops under the rim to bury him.',
              '2 pops straight back behind the 3-point arc.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 364, y: 198 }, 2: { x: 296, y: 224 }, 3: { x: 46, y: 86 }, 4: { x: 514, y: 86 }, 5: { x: 282, y: 168 } },
            defense: { 1: { x: 368, y: 240 }, 2: { x: 276, y: 138 }, 3: { x: 104, y: 102 }, 4: { x: 460, y: 102 }, 5: { x: 292, y: 256 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '5 Buries X2 / 2 Pops for 3',
            desc: '5 plants both feet deep in the restricted area to seal smaller X2 on his back, while 2 spaces cleanly to the top of the key.',
            cues: [
              '5 creates a wide seal ("sit on X2\'s lap") and shows one hand for the lob.',
              '1 probes slightly toward the elbow to improve the angle into 5.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 356, y: 174 }, 2: { x: 270, y: 336 }, 3: { x: 46, y: 86 }, 4: { x: 514, y: 86 }, 5: { x: 280, y: 102 } },
            defense: { 1: { x: 364, y: 212 }, 2: { x: 280, y: 124 }, 3: { x: 112, y: 102 }, 4: { x: 454, y: 102 }, 5: { x: 278, y: 292 } },
            diagrams: [
              { type: 'cut', from: { x: 282, y: 168 }, to: { x: 280, y: 102 }, trimStart: 16, trimEnd: 18 },
              { type: 'cut', from: { x: 296, y: 224 }, to: { x: 270, y: 336 }, trimStart: 16, trimEnd: 18 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Mismatch Lob or Kickout 3',
            desc: '1 lobs over tiny X2 to 5 at the rim for an automatic two points (or kicks to 2 if X5 drops back into the lane).',
            cues: [
              'Never force a bounce pass through traffic — lob high over X2\'s head.',
            ],
            ballHolder: 5,
            passWindow: [0.12, 0.65],
            offense: { 1: { x: 356, y: 174 }, 2: { x: 270, y: 336 }, 3: { x: 46, y: 86 }, 4: { x: 514, y: 86 }, 5: { x: 280, y: 94 } },
            defense: { 1: { x: 364, y: 212 }, 2: { x: 280, y: 118 }, 3: { x: 116, y: 102 }, 4: { x: 452, y: 102 }, 5: { x: 276, y: 284 } },
            diagrams: [
              { type: 'pass', from: { x: 356, y: 174 }, to: { x: 280, y: 94 }, trimStart: 18, trimEnd: 18 },
              { type: 'counter', from: { x: 356, y: 174 }, to: { x: 270, y: 336 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'spain-pnr-def-breaker',
        name: 'Scram Switch + Weak-Side Peel',
        perspective: 'defense',
        trigger: 'How to Break Spain PnR: Pre-switch the stack & "Scram" the mismatch out.',
        whyItWorks:
          'This is the exact NBA playoff blueprint to break Spain PnR: X2 switches early onto 5\'s roll to absorb the dive, X5 sprints out onto 2\'s pop, and weak-side big X4 "Scram Switches" into the paint onto 5 so tiny X2 isn\'t stuck under the rim!',
        steps: [
          {
            label: 'Setup',
            title: 'Call "Spain! Switch & Scram!"',
            desc: 'As 5 sets the high ball screen and 2 stacks behind at the free-throw line, X2 and X5 communicate the early switch while X4 prepares to Scram from the right corner.',
            cues: [
              'X5 stays slightly higher to contest 1\'s pull-up and switch out to 2.',
              'X2 drops inside onto 5\'s body to bump the roll immediately.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 366, y: 252 }, 2: { x: 276, y: 214 }, 3: { x: 46, y: 86 }, 4: { x: 514, y: 86 }, 5: { x: 298, y: 310 } },
            defense: { 1: { x: 316, y: 304 }, 2: { x: 286, y: 178 }, 3: { x: 96, y: 100 }, 4: { x: 422, y: 108 }, 5: { x: 304, y: 224 } },
            diagrams: [
              { type: 'defCut', from: { x: 268, y: 178 }, to: { x: 286, y: 178 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 464, y: 100 }, to: { x: 422, y: 108 }, trimStart: 10, trimEnd: 10 },
            ],
          },
          {
            label: 'Step 1',
            title: 'X2 Bumps Roll & X4 Scrams In',
            desc: 'X2 takes the initial bump on rolling 5, X5 steps out to take 2\'s pop 3, and X4 sprints across into the paint ("Scram!") to take 5 while X2 peels out to 4 in the right corner!',
            cues: [
              'X4 arrives in the paint BEFORE 1 can throw the lob to 5.',
              'X2 sprints out to 4 ("I got corner!") — neutralizing the size mismatch completely.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 352, y: 168 }, 2: { x: 266, y: 336 }, 3: { x: 46, y: 86 }, 4: { x: 514, y: 86 }, 5: { x: 278, y: 100 } },
            defense: { 1: { x: 366, y: 204 }, 2: { x: 454, y: 104 }, 3: { x: 118, y: 102 }, 4: { x: 294, y: 118 }, 5: { x: 276, y: 296 } },
            diagrams: [
              { type: 'defCut', from: { x: 304, y: 224 }, to: { x: 276, y: 296 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 422, y: 108 }, to: { x: 294, y: 118 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 286, y: 178 }, to: { x: 454, y: 104 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },
];

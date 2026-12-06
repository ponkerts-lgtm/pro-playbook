import type { Play } from '../types/playbook';

export const COMMON_PLAYS: Play[] = [
  // --------------------------------------------------------------------------
  // 7. COMMON STAPLE — 5-OUT MOTION (PASS, CUT & FILL)
  // --------------------------------------------------------------------------
  {
    id: 'common-5-out',
    group: 'common',
    coach: 'Universal Motion',
    team: 'Youth / High School / College / NBA',
    playName: '5-Out Motion (Pass & Cut)',
    subtitle: '5-Spot Perimeter Spacing, Rim Cut & Fill',
    category: 'Common Staple',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    whyItWorks:
      'Putting all five players outside the 3-point arc empties the entire paint for basket cuts and driving lanes. Every pass triggers an immediate rim cut and perimeter fill ("Pass, Cut, Fill"), forcing off-ball defenders to constantly turn their heads and make split-second decisions.',
    counters: [
      { label: 'If X2 Denies the Wing Entry:', text: '2 plants his top foot and cuts straight backdoor to the rim for a bounce pass from 1.' },
      { label: 'If X4 Over-Helps on 1\'s Rim Cut:', text: '4 lifts cleanly to the right wing and catches for an uncontested 3-pointer.' },
      { label: 'How Defense Breaks It (Pack-Line):', text: 'Defenders jump to the ball on the pass and pack the gaps inside the arc to wall off rim cuts.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: '5-Out Perimeter Spacing',
        desc: 'All 5 offensive players align outside the 3-point arc: 1 at the top, 2 and 3 on the right and left wings, and 4 and 5 in the deep corners.',
        cues: [
          'Keep 15–18 feet of separation between all 5 perimeter spots.',
          'The paint is 100% empty — ready for hard rim cuts.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 228 }, 3: { x: 88, y: 228 }, 4: { x: 512, y: 88 }, 5: { x: 48, y: 88 } },
        defense: { 1: { x: 280, y: 306 }, 2: { x: 432, y: 210 }, 3: { x: 128, y: 210 }, 4: { x: 470, y: 98 }, 5: { x: 90, y: 98 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Wing Pass & Give-and-Go Rim Cut',
        desc: '1 passes to 2 on the right wing and immediately sprints straight at the rim ("Pass & Cut") looking for a quick return bounce pass from 2.',
        cues: [
          '1 takes one fake step toward the left before exploding down the right-center lane.',
          '2 catches facing the rim immediately looking to feed 1.',
        ],
        ballHolder: 2,
        passWindow: [0.06, 0.42],
        curves: { 1: { x: 356, y: 218 } },
        offense: { 1: { x: 284, y: 112 }, 2: { x: 472, y: 228 }, 3: { x: 88, y: 228 }, 4: { x: 512, y: 88 }, 5: { x: 48, y: 88 } },
        defense: { 1: { x: 320, y: 158 }, 2: { x: 436, y: 214 }, 3: { x: 146, y: 204 }, 4: { x: 468, y: 102 }, 5: { x: 118, y: 106 } },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 344 }, to: { x: 472, y: 228 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 280, y: 344 }, to: { x: 284, y: 112 }, ctrl: { x: 356, y: 218 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Clear to Corner & Perimeter Fill',
        desc: 'When X1 recovers to take away the layup, 1 clears through to the weak-side left corner. 3 fills up to the top spot while 5 lifts to the left wing ("Fill Toward the Ball").',
        cues: [
          'Never stand under the rim after a cut — clear out immediately to keep the paint open.',
          '3 and 5 fill upward toward the vacated top and wing spots in sync.',
        ],
        ballHolder: 2,
        offense: { 1: { x: 48, y: 88 }, 2: { x: 472, y: 228 }, 3: { x: 280, y: 344 }, 4: { x: 512, y: 88 }, 5: { x: 88, y: 228 } },
        defense: { 1: { x: 96, y: 102 }, 2: { x: 436, y: 214 }, 3: { x: 266, y: 304 }, 4: { x: 468, y: 102 }, 5: { x: 132, y: 206 } },
        diagrams: [
          { type: 'cut', from: { x: 284, y: 112 }, to: { x: 48, y: 88 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 88, y: 228 }, to: { x: 280, y: 344 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 48, y: 88 }, to: { x: 88, y: 228 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Reversal Pass & Second Rim Cut',
        desc: '2 reverses the ball up to 3 at the top and cuts hard off the reversal straight down the lane! 4 lifts from the right corner to fill the right wing.',
        cues: [
          'Every perimeter pass triggers a cut — defenders never get to rest.',
          '4 fills up to the right wing ready to catch and shoot if X4 helps inside.',
        ],
        ballHolder: 3,
        passWindow: [0.06, 0.42],
        offense: { 1: { x: 48, y: 88 }, 2: { x: 302, y: 106 }, 3: { x: 280, y: 344 }, 4: { x: 472, y: 228 }, 5: { x: 88, y: 228 } },
        defense: { 1: { x: 94, y: 98 }, 2: { x: 332, y: 146 }, 3: { x: 280, y: 306 }, 4: { x: 430, y: 206 }, 5: { x: 132, y: 206 } },
        diagrams: [
          { type: 'pass', from: { x: 472, y: 228 }, to: { x: 280, y: 344 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 472, y: 228 }, to: { x: 302, y: 106 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 512, y: 88 }, to: { x: 472, y: 228 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Give-and-Go Finish or Wing Skip',
        desc: '3 hits 2 cutting down the lane for an uncontested layup (or swings to 5/4 spotting up behind the 3-point arc if weak-side defenders collapse).',
        cues: [
          'Primary Read: Bounce pass to 2 in stride at the rim.',
          'Secondary Read: Swing to 5 on the left wing for a rhythm catch-and-shoot 3.',
        ],
        ballHolder: 2,
        passWindow: [0.12, 0.65],
        offense: { 1: { x: 48, y: 88 }, 2: { x: 286, y: 88 }, 3: { x: 280, y: 344 }, 4: { x: 472, y: 228 }, 5: { x: 88, y: 228 } },
        defense: { 1: { x: 96, y: 100 }, 2: { x: 326, y: 126 }, 3: { x: 280, y: 306 }, 4: { x: 422, y: 204 }, 5: { x: 144, y: 202 } },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 344 }, to: { x: 286, y: 88 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 280, y: 344 }, to: { x: 88, y: 228 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: '5-out-backdoor-denial',
        name: 'Backdoor vs. Wing Denial',
        perspective: 'offense',
        trigger: 'When X2 overplays the passing lane to deny the 5-Out wing entry.',
        whyItWorks:
          '5-Out spacing leaves the entire paint empty behind a denying wing defender. The instant X2 crosses the passing line to stop the wing catch, 2 cuts hard backdoor to the rim for an automatic layup.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Denies the Wing Passing Lane',
            desc: '1 holds the ball at the top, looking to pass to 2 on the right wing. X2 aggressively steps up into the passing lane to deny the catch.',
            cues: [
              '2 reads X2\'s chest/hand in the passing lane and steps two feet toward 1 to sell it.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 228 }, 3: { x: 88, y: 228 }, 4: { x: 512, y: 88 }, 5: { x: 48, y: 88 } },
            defense: { 1: { x: 280, y: 306 }, 2: { x: 416, y: 256 }, 3: { x: 128, y: 210 }, 4: { x: 470, y: 98 }, 5: { x: 90, y: 98 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Plant & Explode Backdoor (4 Lifts)',
            desc: '2 plants hard on his outside foot and sprints straight backdoor to the rim behind X2! Simultaneously, 4 lifts out of the right corner toward the wing so X4 cannot protect the rim.',
            cues: [
              '4 lifts up immediately ("clear the corner!") to drag X4 away from the basket.',
              '1 takes one dribble right to improve the bounce-pass angle.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 318, y: 324 }, 2: { x: 326, y: 102 }, 3: { x: 88, y: 228 }, 4: { x: 492, y: 196 }, 5: { x: 48, y: 88 } },
            defense: { 1: { x: 304, y: 294 }, 2: { x: 386, y: 184 }, 3: { x: 142, y: 204 }, 4: { x: 454, y: 176 }, 5: { x: 106, y: 102 } },
            diagrams: [
              { type: 'dribble', from: { x: 280, y: 344 }, to: { x: 318, y: 324 }, trimStart: 18, trimEnd: 16 },
              { type: 'cut', from: { x: 472, y: 228 }, to: { x: 326, y: 102 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 512, y: 88 }, to: { x: 492, y: 196 }, trimStart: 18, trimEnd: 18 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Bounce Pass Layup at the Rim',
            desc: '1 delivers a crisp bounce pass in stride to 2 for an uncontested layup.',
            cues: [
              'Lead 2 to the rim with a waist-high bounce pass.',
            ],
            ballHolder: 2,
            passWindow: [0.1, 0.65],
            offense: { 1: { x: 318, y: 324 }, 2: { x: 296, y: 88 }, 3: { x: 88, y: 228 }, 4: { x: 492, y: 196 }, 5: { x: 48, y: 88 } },
            defense: { 1: { x: 304, y: 294 }, 2: { x: 344, y: 128 }, 3: { x: 142, y: 204 }, 4: { x: 446, y: 174 }, 5: { x: 112, y: 104 } },
            diagrams: [
              { type: 'pass', from: { x: 318, y: 324 }, to: { x: 296, y: 88 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: '5-out-def-breaker',
        name: 'Pack-Line Gap & Jump-to-Ball',
        perspective: 'defense',
        trigger: 'How to Break 5-Out Motion: Jump to the ball & build a Pack-Line wall inside the arc.',
        whyItWorks:
          '5-Out wants clean cutting lanes and driving gaps. By enforcing Pack-Line principles—every off-ball defender drops inside an imaginary 16-foot arc and jumps toward the ball on every pass—you take away every give-and-go cut and force low-percentage contested jumpers.',
        steps: [
          {
            label: 'Setup',
            title: 'Set the Pack-Line Shell',
            desc: '1 holds the ball at the top. X1 applies ball pressure while X2, X3, X4, and X5 sink inside the 16-foot Pack-Line ("one pass away in the gap, two passes away in help").',
            cues: [
              'Only X1 guards tightly on the ball; all four off-ball defenders pack the gaps.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 228 }, 3: { x: 88, y: 228 }, 4: { x: 512, y: 88 }, 5: { x: 48, y: 88 } },
            defense: { 1: { x: 280, y: 308 }, 2: { x: 382, y: 238 }, 3: { x: 196, y: 238 }, 4: { x: 384, y: 142 }, 5: { x: 192, y: 138 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Jump to the Ball & Wall Off the Cut',
            desc: 'As 1 passes to 2 and tries to cut down the lane, X1 immediately jumps toward the ball ("ball-side hip!") to bump 1\'s cut while X3 & X4 stay packed in the paint—killing the give-and-go.',
            cues: [
              'X1 jumps toward 2 the instant the ball leaves 1\'s hands — never let a cutter cross your face.',
              'X2 closes out under control to 2 while X4 stunts the driving lane.',
            ],
            ballHolder: 2,
            passWindow: [0.06, 0.4],
            offense: { 1: { x: 318, y: 226 }, 2: { x: 472, y: 228 }, 3: { x: 88, y: 228 }, 4: { x: 512, y: 88 }, 5: { x: 48, y: 88 } },
            defense: { 1: { x: 356, y: 214 }, 2: { x: 436, y: 216 }, 3: { x: 214, y: 204 }, 4: { x: 374, y: 148 }, 5: { x: 198, y: 138 } },
            diagrams: [
              { type: 'pass', from: { x: 280, y: 344 }, to: { x: 472, y: 228 }, trimStart: 18, trimEnd: 18 },
              { type: 'defCut', from: { x: 280, y: 308 }, to: { x: 356, y: 214 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 382, y: 238 }, to: { x: 436, y: 216 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. COMMON STAPLE — UCLA CUT (JOHN WOODEN CLASSIC)
  // --------------------------------------------------------------------------
  {
    id: 'common-ucla-cut',
    group: 'common',
    coach: 'John Wooden',
    team: 'UCLA / All Levels',
    playName: 'UCLA Cut',
    subtitle: 'Wing Entry, High-Post Back-Screen & Ball Screen',
    category: 'Common Staple',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    whyItWorks:
      'One of the most timeless plays in basketball. Passing to the wing and cutting straight over a high-post elbow back-screen forces X1 to navigate a blind pick while the lane is wide open—and if X1 fights through, the screener immediately steps up into a clean top ball screen.',
    counters: [
      { label: 'If X4 Drops Low to Stop 1\'s Cut:', text: '4 pops open at the high post or 5 ducks in from the block for a high-low seal.' },
      { label: 'If X2 Overplays the Wing Entry:', text: '2 back-cuts to the rim or 1 keeps on the dribble handoff with 4.' },
      { label: 'How Defense Breaks It (Elbow Stunt & Switch):', text: 'X4 stunts 1\'s cut at the elbow while X1 trails over or switches cleanly with X4.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: '1-4 / 2-3 UCLA Alignment',
        desc: '1 holds the ball at the left slot, 2 spaces on the right wing, 4 anchors the left elbow (high post), 5 sits on the right low block, and 3 stretches the left corner.',
        cues: [
          '1 aligns slightly above the left slot so the back-screen angle leads straight to the rim.',
          '4 sets up solidly at the left elbow, ready to screen X1\'s back hip.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 204, y: 334 }, 2: { x: 472, y: 236 }, 3: { x: 48, y: 92 }, 4: { x: 204, y: 216 }, 5: { x: 374, y: 112 } },
        defense: { 1: { x: 216, y: 298 }, 2: { x: 432, y: 216 }, 3: { x: 92, y: 102 }, 4: { x: 224, y: 186 }, 5: { x: 344, y: 108 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Wing Entry & High-Post Back-Screen',
        desc: '1 enters the ball to 2 on the right wing. 4 steps slightly up toward X1\'s outside hip to set a blindside back-screen at the left elbow.',
        cues: [
          '1 pauses for a half-beat after passing so X1 turns his head toward 2.',
          '4 faces the left sideline to set a wide, solid screen.',
        ],
        ballHolder: 2,
        passWindow: [0.08, 0.55],
        offense: { 1: { x: 204, y: 334 }, 2: { x: 472, y: 236 }, 3: { x: 48, y: 92 }, 4: { x: 218, y: 248 }, 5: { x: 374, y: 112 } },
        defense: { 1: { x: 224, y: 286 }, 2: { x: 436, y: 220 }, 3: { x: 104, y: 104 }, 4: { x: 246, y: 192 }, 5: { x: 344, y: 108 } },
        diagrams: [
          { type: 'pass', from: { x: 204, y: 334 }, to: { x: 472, y: 236 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 204, y: 216 }, to: { x: 218, y: 248 }, angle: 0, trimStart: 12 },
        ],
      },
      {
        label: 'Step 2',
        title: 'The UCLA Rim Cut',
        desc: '1 rubs tightly off 4\'s high-post screen and sprints straight down the lane toward the basket hunting a quick bounce-pass layup from 2!',
        cues: [
          '1 cuts shoulder-to-shoulder off 4 — leaving zero room for X1 to squeeze through.',
          '2 catches facing the lane ready to feed 1 at the rim.',
        ],
        ballHolder: 2,
        offense: { 1: { x: 256, y: 112 }, 2: { x: 472, y: 236 }, 3: { x: 48, y: 92 }, 4: { x: 224, y: 248 }, 5: { x: 374, y: 112 } },
        defense: { 1: { x: 228, y: 222 }, 2: { x: 436, y: 220 }, 3: { x: 112, y: 104 }, 4: { x: 266, y: 174 }, 5: { x: 342, y: 108 } },
        diagrams: [
          { type: 'cut', from: { x: 204, y: 334 }, to: { x: 256, y: 112 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 472, y: 236 }, to: { x: 256, y: 112 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Clear Out & Follow-Up Ball Screen',
        desc: 'If 1\'s layup is covered, 1 clears cleanly to the left corner while 3 lifts to the left wing. Immediately, 4 sprints across to set a high ball screen for 2!',
        cues: [
          'Classic Wooden two-part sequence: UCLA Cut flows directly into a high ball screen.',
          '2 waits patiently on the right wing for 4 to arrive.',
        ],
        ballHolder: 2,
        offense: { 1: { x: 48, y: 88 }, 2: { x: 446, y: 264 }, 3: { x: 88, y: 232 }, 4: { x: 392, y: 268 }, 5: { x: 374, y: 112 } },
        defense: { 1: { x: 96, y: 102 }, 2: { x: 414, y: 246 }, 3: { x: 132, y: 212 }, 4: { x: 348, y: 236 }, 5: { x: 338, y: 108 } },
        diagrams: [
          { type: 'cut', from: { x: 256, y: 112 }, to: { x: 48, y: 88 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 48, y: 92 }, to: { x: 88, y: 232 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 224, y: 248 }, to: { x: 392, y: 268 }, angle: 35, trimStart: 18 },
        ],
      },
      {
        label: 'Step 4',
        title: 'Middle Attack & Roll / Kick Read',
        desc: '2 turns the corner off 4\'s ball screen toward the free-throw line while 4 rolls hard down the lane (or 5 ducks in on the opposite block).',
        cues: [
          '2 attacks downhill with 3 & 1 spacing the weak side.',
          'Hit 4 rolling to the rim or kick to 3 if X3 tags the paint.',
        ],
        ballHolder: 4,
        passWindow: [0.22, 0.72],
        curves: { 2: { x: 368, y: 306 } },
        offense: { 1: { x: 48, y: 88 }, 2: { x: 298, y: 224 }, 3: { x: 88, y: 232 }, 4: { x: 288, y: 112 }, 5: { x: 382, y: 104 } },
        defense: { 1: { x: 104, y: 104 }, 2: { x: 336, y: 246 }, 3: { x: 146, y: 204 }, 4: { x: 274, y: 168 }, 5: { x: 344, y: 106 } },
        diagrams: [
          { type: 'dribble', from: { x: 446, y: 264 }, to: { x: 298, y: 224 }, ctrl: { x: 368, y: 306 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 392, y: 268 }, to: { x: 288, y: 112 }, trimStart: 18, trimEnd: 18 },
          { type: 'pass', from: { x: 298, y: 224 }, to: { x: 288, y: 112 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'ucla-high-low-counter',
        name: 'High-Low Seal vs. Rim Help',
        perspective: 'offense',
        trigger: 'When X4 drops into the lane to take away 1\'s UCLA cut.',
        whyItWorks:
          'When X4 abandons the elbow to help on 1\'s rim cut, 4 pops cleanly to the top of the key with zero pressure—and 5 seals X5 on the low block for an unstoppable High-Low entry.',
        steps: [
          {
            label: 'Setup',
            title: 'X4 Drops to Stop UCLA Cut',
            desc: '1 cuts off 4\'s high-post screen, and X4 drops deep into the paint to stop the layup while X1 trails behind.',
            cues: [
              '4 recognizes X4 dropping below the free-throw line and pops straight to the top.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 256, y: 112 }, 2: { x: 472, y: 236 }, 3: { x: 48, y: 92 }, 4: { x: 224, y: 248 }, 5: { x: 374, y: 112 } },
            defense: { 1: { x: 232, y: 208 }, 2: { x: 436, y: 220 }, 3: { x: 112, y: 104 }, 4: { x: 262, y: 146 }, 5: { x: 342, y: 108 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '4 Pops to Top & 5 Seals High-Low',
            desc: '2 swings the ball up to 4 wide open above the 3-point arc! 1 clears to the left corner while 5 steps across X5\'s top hip to seal the middle of the lane.',
            cues: [
              '5 gets inside position across the lane line, showing two big hands to 4.',
            ],
            ballHolder: 4,
            passWindow: [0.08, 0.45],
            offense: { 1: { x: 48, y: 88 }, 2: { x: 472, y: 236 }, 3: { x: 88, y: 232 }, 4: { x: 280, y: 318 }, 5: { x: 318, y: 114 } },
            defense: { 1: { x: 98, y: 102 }, 2: { x: 436, y: 220 }, 3: { x: 132, y: 208 }, 4: { x: 274, y: 236 }, 5: { x: 342, y: 112 } },
            diagrams: [
              { type: 'cut', from: { x: 224, y: 248 }, to: { x: 280, y: 318 }, trimStart: 18, trimEnd: 18 },
              { type: 'pass', from: { x: 472, y: 236 }, to: { x: 280, y: 318 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 374, y: 112 }, to: { x: 318, y: 114 }, trimStart: 14, trimEnd: 14 },
            ],
          },
          {
            label: 'Step 2',
            title: 'Lob High-Low Over X5',
            desc: '4 looks off the perimeter and lobs a soft high-low pass over X5 straight to 5 for an easy layup.',
            cues: [
              'If X4 sprints out to contest 4\'s shot, the paint is wide open for 5.',
            ],
            ballHolder: 5,
            passWindow: [0.12, 0.65],
            offense: { 1: { x: 48, y: 88 }, 2: { x: 472, y: 236 }, 3: { x: 88, y: 232 }, 4: { x: 280, y: 318 }, 5: { x: 296, y: 94 } },
            defense: { 1: { x: 98, y: 102 }, 2: { x: 436, y: 220 }, 3: { x: 132, y: 208 }, 4: { x: 276, y: 278 }, 5: { x: 334, y: 116 } },
            diagrams: [
              { type: 'pass', from: { x: 280, y: 318 }, to: { x: 296, y: 94 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'ucla-def-breaker',
        name: 'Elbow Stunt & Switch PnR',
        perspective: 'defense',
        trigger: 'How to Break UCLA Cut: Speed-bump 1 at the elbow & switch the follow-up ball screen.',
        whyItWorks:
          'A small "speed-bump" stunt by X4 slows 1\'s cut long enough for X1 to get over the top, and switching the follow-up 4-2 ball screen prevents 2 from turning the corner downhill.',
        steps: [
          {
            label: 'Setup',
            title: 'X4 Stunts the Elbow & X1 Goes Over',
            desc: 'On 1\'s pass to 2, X4 steps into the lane to bump/delay 1\'s cut ("Stunt!") while X1 fights over the top side of 4\'s screen.',
            cues: [
              'X4 does NOT commit fully to 1 — just shows a chest in the lane for one beat.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 244, y: 162 }, 2: { x: 472, y: 236 }, 3: { x: 48, y: 92 }, 4: { x: 218, y: 248 }, 5: { x: 374, y: 112 } },
            defense: { 1: { x: 242, y: 214 }, 2: { x: 436, y: 220 }, 3: { x: 104, y: 104 }, 4: { x: 272, y: 184 }, 5: { x: 342, y: 108 } },
            diagrams: [
              { type: 'defCut', from: { x: 224, y: 186 }, to: { x: 272, y: 184 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 216, y: 298 }, to: { x: 242, y: 214 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Recover & Switch Follow-Up Screen',
            desc: 'X1 stays attached to 1\'s cut to kill the layup, then as 4 sprints out to ball-screen for 2, X4 and X2 call an aggressive switch to contain 2 above the 3-point arc.',
            cues: [
              'No middle drive allowed for 2; X2 stays glued to 4\'s roll.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 48, y: 88 }, 2: { x: 446, y: 264 }, 3: { x: 88, y: 232 }, 4: { x: 392, y: 268 }, 5: { x: 374, y: 112 } },
            defense: { 1: { x: 96, y: 102 }, 2: { x: 368, y: 246 }, 3: { x: 132, y: 212 }, 4: { x: 418, y: 282 }, 5: { x: 338, y: 108 } },
            diagrams: [
              { type: 'defCut', from: { x: 272, y: 184 }, to: { x: 418, y: 282 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 436, y: 220 }, to: { x: 368, y: 246 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. COMMON STAPLE — PRINCETON "CHIN" ACTION
  // --------------------------------------------------------------------------
  {
    id: 'common-princeton-chin',
    group: 'common',
    coach: 'Pete Carril',
    team: 'Princeton / Kings / NBA',
    playName: 'Princeton "Chin" Action',
    subtitle: 'Guard Swing, Elbow Back-Screen & Flare',
    category: 'Common Staple',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35',
    whyItWorks:
      'Princeton Chin punishes aggressive man-to-man defense with a two-part screen-the-screener trap: first a guard cuts straight to the rim off a high-post back-screen, then the big who set the back-screen immediately gets a down-screen/flare to pop wide open behind the arc.',
    counters: [
      { label: 'If X5 Switches onto 1\'s Chin Cut:', text: '5 slips straight into the open paint or seals X1 for a mismatch duck-in.' },
      { label: 'If X3 Overplays the Wing Reversal:', text: '3 cuts backdoor to the rim while 2 keeps the ball at the slot.' },
      { label: 'How Defense Breaks It (Switch Back-Screen):', text: 'X5 switches early onto 1\'s back-screen cut while X1 absorbs 5 at the elbow.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Princeton Two-Guard Front',
        desc: '1 and 2 occupy the left and right top slots, 5 anchors the left elbow, 3 spaces on the right wing, and 4 holds the left corner.',
        cues: [
          'Keep the middle of the paint completely clear for the Chin back-screen cut.',
          '5 sets up high at the left elbow ready to back-screen X1.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 192, y: 326 }, 2: { x: 368, y: 326 }, 3: { x: 484, y: 228 }, 4: { x: 48, y: 88 }, 5: { x: 202, y: 214 } },
        defense: { 1: { x: 204, y: 288 }, 2: { x: 356, y: 288 }, 3: { x: 444, y: 210 }, 4: { x: 92, y: 98 }, 5: { x: 222, y: 184 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Slot-to-Slot Pass & Chin Back-Screen',
        desc: '1 passes across to 2 at the right slot and takes a setup step right before cutting off 5\'s blindside back-screen at the left elbow. 4 lifts to the left wing.',
        cues: [
          '5 sets the back-screen on X1\'s low hip facing the rim.',
          '4 lifts up to the left wing to maintain 4-out spacing.',
        ],
        ballHolder: 2,
        passWindow: [0.06, 0.45],
        offense: { 1: { x: 244, y: 112 }, 2: { x: 368, y: 326 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 206, y: 242 } },
        defense: { 1: { x: 214, y: 212 }, 2: { x: 356, y: 288 }, 3: { x: 444, y: 210 }, 4: { x: 128, y: 210 }, 5: { x: 246, y: 184 } },
        diagrams: [
          { type: 'pass', from: { x: 192, y: 326 }, to: { x: 368, y: 326 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 202, y: 214 }, to: { x: 206, y: 242 }, angle: 35, trimStart: 10 },
          { type: 'cut', from: { x: 192, y: 326 }, to: { x: 244, y: 112 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 48, y: 88 }, to: { x: 88, y: 234 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Wing Reversal & Screen-the-Screener',
        desc: 'If 1 isn\'t open at the rim, 1 clears out to the right corner while 2 swings the ball to 3 on the right wing — triggering a double-action: 2 sets a flare/down-screen for 5!',
        cues: [
          '2 passes to 3 and immediately screens down onto X5 ("Screen the Screener").',
          '5 waits a half-beat after setting the Chin screen, then pops straight to the top of the key.',
        ],
        ballHolder: 3,
        passWindow: [0.08, 0.45],
        offense: { 1: { x: 512, y: 88 }, 2: { x: 274, y: 228 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 278, y: 332 } },
        defense: { 1: { x: 468, y: 98 }, 2: { x: 306, y: 242 }, 3: { x: 446, y: 212 }, 4: { x: 136, y: 204 }, 5: { x: 256, y: 248 } },
        diagrams: [
          { type: 'cut', from: { x: 244, y: 112 }, to: { x: 512, y: 88 }, trimStart: 18, trimEnd: 18 },
          { type: 'pass', from: { x: 368, y: 326 }, to: { x: 484, y: 228 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 368, y: 326 }, to: { x: 274, y: 228 }, angle: 135, trimStart: 18 },
          { type: 'cut', from: { x: 206, y: 242 }, to: { x: 278, y: 332 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Pop 3 or DHO Continuity',
        desc: '3 hits 5 popping wide open at the top of the key for a rhythm 3-pointer — OR 5 flows straight into a dribble-handoff with 4 on the left wing to restart the motion!',
        cues: [
          'Shooting bigs destroy drop coverage at the top of the key.',
          'If X5 recovers in time, 5 dribbles directly toward 4 for a side DHO.',
        ],
        ballHolder: 5,
        passWindow: [0.12, 0.65],
        offense: { 1: { x: 512, y: 88 }, 2: { x: 224, y: 178 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 278, y: 332 } },
        defense: { 1: { x: 468, y: 98 }, 2: { x: 258, y: 176 }, 3: { x: 446, y: 212 }, 4: { x: 132, y: 210 }, 5: { x: 272, y: 282 } },
        diagrams: [
          { type: 'pass', from: { x: 484, y: 228 }, to: { x: 278, y: 332 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 278, y: 332 }, to: { x: 128, y: 258 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'chin-slip-seal',
        name: 'Chin Switch-Bust Slip',
        perspective: 'offense',
        trigger: 'When X5 & X1 switch the initial Chin back-screen at the elbow.',
        whyItWorks:
          'Switching the Chin back-screen puts guard X1 onto big 5 in the middle of the lane. 5 immediately slips down the center pipe and seals X1 under the basket for an easy mismatch finish.',
        steps: [
          {
            label: 'Setup',
            title: 'X5 Switches onto 1\'s Cut',
            desc: '1 cuts off 5\'s back-screen, and X5 jumps onto 1\'s cut while X1 switches onto 5 at the elbow.',
            cues: [
              '5 feels the smaller X1 switch onto him and immediately pivots toward the rim.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 244, y: 112 }, 2: { x: 368, y: 326 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 206, y: 242 } },
            defense: { 1: { x: 222, y: 212 }, 2: { x: 356, y: 288 }, 3: { x: 444, y: 210 }, 4: { x: 128, y: 210 }, 5: { x: 258, y: 148 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '5 Slips & Seals X1 Under Rim',
            desc: '1 clears out immediately to the left corner while 5 sprints straight down the middle and seals smaller X1 right under the hoop for a quick bounce pass from 2.',
            cues: [
              '1 must clear out fast so X5 cannot double-team 5 at the rim.',
            ],
            ballHolder: 5,
            passWindow: [0.35, 0.85],
            offense: { 1: { x: 48, y: 88 }, 2: { x: 368, y: 326 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 274, y: 102 } },
            defense: { 1: { x: 272, y: 132 }, 2: { x: 356, y: 288 }, 3: { x: 444, y: 210 }, 4: { x: 128, y: 210 }, 5: { x: 116, y: 108 } },
            diagrams: [
              { type: 'cut', from: { x: 206, y: 242 }, to: { x: 274, y: 102 }, trimStart: 16, trimEnd: 18 },
              { type: 'cut', from: { x: 244, y: 112 }, to: { x: 48, y: 88 }, trimStart: 16, trimEnd: 18 },
              { type: 'pass', from: { x: 368, y: 326 }, to: { x: 274, y: 102 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'chin-def-breaker',
        name: 'Switch Back-Screen & Trail Pop',
        perspective: 'defense',
        trigger: 'How to Break Princeton Chin: Switch the back-screen with help-side ready & blow up 5\'s pop.',
        whyItWorks:
          'If X5 stays high and switches onto 1\'s back-screen cut while X1 bodies 5 high off the elbow (denying the slip), AND X2 stays attached to 5\'s flare/pop, Chin produces zero layups and zero open 3s.',
        steps: [
          {
            label: 'Setup',
            title: 'Switch Chin Cut & Body 5 High',
            desc: 'As 1 cuts off 5\'s back-screen, X5 switches onto 1 ("Switch!") while X1 gets on 5\'s low-side hip to prevent the rim slip.',
            cues: [
              'X1 pushes 5 up toward the perimeter rather than letting him dive inside.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 244, y: 112 }, 2: { x: 368, y: 326 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 206, y: 242 } },
            defense: { 1: { x: 224, y: 212 }, 2: { x: 356, y: 288 }, 3: { x: 444, y: 210 }, 4: { x: 128, y: 210 }, 5: { x: 262, y: 146 } },
            diagrams: [
              { type: 'defCut', from: { x: 222, y: 184 }, to: { x: 262, y: 146 }, trimStart: 10, trimEnd: 10 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Switch Screen-the-Screener Up Top',
            desc: 'When 2 passes to 3 and screens for 5, X2 stays high above 5\'s pop ("Switch Out!") while X1 stays attached to 2 — completely shutting down the pop 3.',
            cues: [
              'Zero daylight for 5 at the top of the arc.',
            ],
            ballHolder: 3,
            offense: { 1: { x: 512, y: 88 }, 2: { x: 274, y: 228 }, 3: { x: 484, y: 228 }, 4: { x: 88, y: 234 }, 5: { x: 278, y: 332 } },
            defense: { 1: { x: 256, y: 206 }, 2: { x: 284, y: 298 }, 3: { x: 446, y: 212 }, 4: { x: 136, y: 204 }, 5: { x: 468, y: 98 } },
            diagrams: [
              { type: 'defCut', from: { x: 356, y: 288 }, to: { x: 284, y: 298 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 262, y: 146 }, to: { x: 468, y: 98 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 10. COMMON STAPLE — FLOPPY ACTION (SINGLE-DOUBLE SHOOTER PLAY)
  // --------------------------------------------------------------------------
  {
    id: 'common-floppy',
    group: 'common',
    coach: 'NBA / College Staple',
    team: 'Universal Shooter Set',
    playName: 'Floppy Action',
    subtitle: 'Single vs. Double Baseline Screen Read',
    category: 'Common Staple',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
    whyItWorks:
      'Floppy gives your best shooter complete freedom to read how their defender cheats. With a single screen on one side and a staggered double screen on the other, X2 cannot pre-guess which direction 2 will break—creating clean catch-and-shoot 3s or curls to the rim.',
    counters: [
      { label: 'If X2 Cheats Over the Double Screen:', text: '2 plants hard and breaks back off 4\'s single screen on the left side for an open jumper or curl.' },
      { label: 'If X2 Trails Behind the Double Screen:', text: '2 curls tightly around 3 into the lane instead of popping to the 3-point arc.' },
      { label: 'How Defense Breaks It (Top-Lock & High Show):', text: 'X2 top-locks 2\'s shoulder while X5/X3 stay compact and show high to take away the catch.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Single-Double Baseline Setup',
        desc: '1 holds the ball at the top of the key while shooter 2 starts directly under the rim. 4 anchors the left low block (single screen) and 5 & 3 form a staggered double screen on the right block/wing.',
        cues: [
          '2 stands centered under the hoop so both sides are equally threatening.',
          '4, 5, and 3 align just outside the lane ready to set solid screens.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 280, y: 348 }, 2: { x: 280, y: 102 }, 3: { x: 416, y: 164 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
        defense: { 1: { x: 280, y: 308 }, 2: { x: 280, y: 136 }, 3: { x: 392, y: 174 }, 4: { x: 214, y: 128 }, 5: { x: 346, y: 128 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Jab Left & Sprint Off Staggered Double',
        desc: '2 gives a sharp jab step toward 4\'s single screen, then sprints right straight off 5 and 3\'s staggered double screen toward the right wing!',
        cues: [
          '5 sets the first screen at the right block; 3 sets the second screen angled toward the wing.',
          '2 rubs shoulder-to-shoulder off both screeners to force X2 into traffic.',
        ],
        ballHolder: 1,
        curves: { 2: { x: 404, y: 126 } },
        offense: { 1: { x: 294, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 416, y: 164 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
        defense: { 1: { x: 286, y: 306 }, 2: { x: 376, y: 162 }, 3: { x: 394, y: 188 }, 4: { x: 218, y: 132 }, 5: { x: 342, y: 128 } },
        diagrams: [
          { type: 'screen', from: { x: 374, y: 122 }, to: { x: 374, y: 122 }, angle: 45, trimStart: 0 },
          { type: 'screen', from: { x: 416, y: 164 }, to: { x: 416, y: 164 }, angle: 45, trimStart: 0 },
          { type: 'cut', from: { x: 280, y: 102 }, to: { x: 472, y: 234 }, ctrl: { x: 404, y: 126 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Wing Catch & Screen Roll/Pop',
        desc: '1 hits 2 popping behind the 3-point arc on the right wing! Simultaneously, 5 rolls toward the rim against trailing traffic and 4 pops out to the left slot.',
        cues: [
          '2 catches on a hop squared to the basket for an instant catch-and-shoot 3.',
          'If X5 jumps out to contest 2, 5 rolls wide open into the paint.',
        ],
        ballHolder: 2,
        passWindow: [0.1, 0.6],
        offense: { 1: { x: 294, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 498, y: 92 }, 4: { x: 146, y: 256 }, 5: { x: 308, y: 106 } },
        defense: { 1: { x: 286, y: 306 }, 2: { x: 422, y: 208 }, 3: { x: 456, y: 106 }, 4: { x: 188, y: 222 }, 5: { x: 346, y: 148 } },
        diagrams: [
          { type: 'pass', from: { x: 294, y: 344 }, to: { x: 472, y: 234 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 374, y: 122 }, to: { x: 308, y: 106 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 416, y: 164 }, to: { x: 498, y: 92 }, trimStart: 16, trimEnd: 16 },
          { type: 'counter', from: { x: 472, y: 234 }, to: { x: 308, y: 106 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'floppy-single-curl',
        name: 'Single-Side Curl vs. Cheat',
        perspective: 'offense',
        trigger: 'When X2 anticipates the double screen and jumps early toward the right side.',
        whyItWorks:
          'That is the whole genius of Floppy: the instant X2 cheats over toward 5 & 3\'s double screen, 2 reverses direction and sprints off 4\'s single screen on the opposite side for a wide-open left-wing 3 or curl layup.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Cheats Right Toward Double Screen',
            desc: 'Anticipating the double screen, X2 jumps above 5 on the right side before 2 commits.',
            cues: [
              '2 reads X2\'s hips moving right and instantly plants.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 280, y: 348 }, 2: { x: 280, y: 102 }, 3: { x: 416, y: 164 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
            defense: { 1: { x: 280, y: 308 }, 2: { x: 326, y: 146 }, 3: { x: 392, y: 174 }, 4: { x: 214, y: 128 }, 5: { x: 346, y: 128 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Break Left Off Single Screen & Curl',
            desc: '2 sprints left tightly off 4\'s single screen and pops cleanly to the left wing (or curls straight into the middle if X2 trails over the top).',
            cues: [
              '4 holds a wide base at the left block as X2 gets caught fighting back across the lane.',
            ],
            ballHolder: 2,
            passWindow: [0.3, 0.85],
            curves: { 2: { x: 152, y: 128 } },
            offense: { 1: { x: 268, y: 344 }, 2: { x: 88, y: 236 }, 3: { x: 498, y: 92 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
            defense: { 1: { x: 274, y: 306 }, 2: { x: 172, y: 168 }, 3: { x: 454, y: 104 }, 4: { x: 218, y: 132 }, 5: { x: 346, y: 128 } },
            diagrams: [
              { type: 'screen', from: { x: 186, y: 122 }, to: { x: 186, y: 122 }, angle: 135, trimStart: 0 },
              { type: 'cut', from: { x: 280, y: 102 }, to: { x: 88, y: 236 }, ctrl: { x: 152, y: 128 }, trimStart: 18, trimEnd: 18 },
              { type: 'pass', from: { x: 268, y: 344 }, to: { x: 88, y: 236 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'floppy-def-breaker',
        name: 'Top-Lock & High Show on Double',
        perspective: 'defense',
        trigger: 'How to Break Floppy: Top-lock the curl & have X5/X3 force the shooter wide.',
        whyItWorks:
          'By having X2 stay tight on 2\'s top hip ("No Curl!") and having X3 show high off the second staggered screen, you push 2 wide toward the sideline so X2 can trail into a contested catch—breaking both the curl and the rhythm 3.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Locks Top Shoulder',
            desc: 'X2 stays square above 2\'s shoulders in the lane to deny any tight curl into the paint.',
            cues: [
              'Force 2 to take the long path underneath/outside the screeners.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 280, y: 348 }, 2: { x: 280, y: 102 }, 3: { x: 416, y: 164 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
            defense: { 1: { x: 280, y: 308 }, 2: { x: 280, y: 146 }, 3: { x: 406, y: 196 }, 4: { x: 214, y: 128 }, 5: { x: 348, y: 152 } },
            diagrams: [
              { type: 'defCut', from: { x: 392, y: 174 }, to: { x: 406, y: 196 }, trimStart: 10, trimEnd: 10 },
            ],
          },
          {
            label: 'Step 1',
            title: 'X3 Shows High & X2 Contests Wide',
            desc: 'As 2 comes off the double screen, X3 steps high into 2\'s catching window ("Show!") to delay the pass while X2 recovers underneath onto 2 — forcing a reset.',
            cues: [
              'X5 protects the paint behind X3 in case 5 slips.',
            ],
            ballHolder: 1,
            offense: { 1: { x: 294, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 416, y: 164 }, 4: { x: 186, y: 122 }, 5: { x: 374, y: 122 } },
            defense: { 1: { x: 286, y: 306 }, 2: { x: 448, y: 204 }, 3: { x: 432, y: 222 }, 4: { x: 218, y: 132 }, 5: { x: 326, y: 128 } },
            diagrams: [
              { type: 'defCut', from: { x: 406, y: 196 }, to: { x: 432, y: 222 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 280, y: 146 }, to: { x: 448, y: 204 }, trimStart: 12, trimEnd: 12 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11. COMMON STAPLE — ZOOM / "CHICAGO" ACTION (PIN-DOWN INTO DHO)
  // --------------------------------------------------------------------------
  {
    id: 'common-zoom',
    group: 'common',
    coach: 'Modern NBA & College',
    team: 'Nuggets / Kings / Celtics',
    playName: 'Zoom ("Chicago") Action',
    subtitle: 'Corner Pin-Down Directly Into Big DHO',
    category: 'Common Staple',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/35',
    whyItWorks:
      'Zoom (also called Chicago Action) chains two actions back-to-back in under two seconds: a corner pin-down screen straight into a big-man dribble handoff (DHO). Trailing X2 gets hit by a double wall of momentum and cannot stop 2 from turning downhill at full speed.',
    counters: [
      { label: 'If X2 Shoots Under & Overplays DHO:', text: '5 fakes the handoff, keeps the ball, and drives straight down the wide-open lane.' },
      { label: 'If X5 Drops Deep Into the Paint:', text: '2 pulls up behind 5\'s DHO screen for an uncontested 3-pointer.' },
      { label: 'How Defense Breaks It (Shoot Gap / Switch):', text: 'X2 shoots under 4\'s pin-down to meet 2 early, OR X5 switches the DHO immediately.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Elbow & Corner Zoom Alignment',
        desc: '1 starts at the top-left slot with the ball, 5 occupies the right elbow, 2 sits in the right corner, 4 stands on the right wing/slot ready to pin down, and 3 spaces in the left corner.',
        cues: [
          '5 sets up on the right elbow with room to dribble toward the right wing.',
          '4 gets ready to sprint straight down onto X2.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 192, y: 326 }, 2: { x: 512, y: 88 }, 3: { x: 48, y: 88 }, 4: { x: 422, y: 222 }, 5: { x: 358, y: 214 } },
        defense: { 1: { x: 204, y: 290 }, 2: { x: 472, y: 98 }, 3: { x: 92, y: 98 }, 4: { x: 392, y: 198 }, 5: { x: 338, y: 184 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Elbow Entry & Corner Pin-Down',
        desc: '1 passes to 5 at the right elbow and clears to the left wing. Simultaneously, 4 sprints down to plant a sharp pin-down screen on X2 in the right corner.',
        cues: [
          '1 clears wide to the left wing so X1 cannot stunt the middle.',
          '4 sets the pin-down squarely on X2\'s top shoulder.',
        ],
        ballHolder: 5,
        passWindow: [0.08, 0.48],
        offense: { 1: { x: 88, y: 234 }, 2: { x: 512, y: 88 }, 3: { x: 48, y: 88 }, 4: { x: 472, y: 132 }, 5: { x: 358, y: 214 } },
        defense: { 1: { x: 128, y: 214 }, 2: { x: 468, y: 102 }, 3: { x: 98, y: 102 }, 4: { x: 416, y: 136 }, 5: { x: 338, y: 184 } },
        diagrams: [
          { type: 'pass', from: { x: 192, y: 326 }, to: { x: 358, y: 214 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 192, y: 326 }, to: { x: 88, y: 234 }, trimStart: 18, trimEnd: 18 },
          { type: 'screen', from: { x: 422, y: 222 }, to: { x: 472, y: 132 }, angle: 85, trimStart: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Sprint Off Pin-Down Into Big DHO',
        desc: '2 explodes straight up off 4\'s pin-down screen into a tight dribble handoff (DHO) from 5 dribbling toward the right wing!',
        cues: [
          '5 dribbles out toward the wing ("meet the cutter!") to create a tight handoff pitch.',
          '2 brushes shoulder-to-shoulder off 5 at full speed.',
        ],
        ballHolder: 2,
        passWindow: [0.45, 0.85],
        offense: { 1: { x: 88, y: 234 }, 2: { x: 414, y: 256 }, 3: { x: 48, y: 88 }, 4: { x: 498, y: 92 }, 5: { x: 426, y: 224 } },
        defense: { 1: { x: 132, y: 212 }, 2: { x: 454, y: 196 }, 3: { x: 104, y: 104 }, 4: { x: 458, y: 112 }, 5: { x: 392, y: 194 } },
        diagrams: [
          { type: 'dribble', from: { x: 358, y: 214 }, to: { x: 426, y: 224 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 512, y: 88 }, to: { x: 414, y: 256 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 472, y: 132 }, to: { x: 498, y: 92 }, trimStart: 14, trimEnd: 14 },
        ],
      },
      {
        label: 'Step 3',
        title: 'Turn the Corner & 5 Rolls to Rim',
        desc: '2 takes the handoff downhill into the middle of the lane while 5 flips and rolls hard to the rim — forcing X5 into a brutal 2-on-1 decision!',
        cues: [
          'Primary Read: 2 attacks for a floater or hits 5 rolling straight down the pipe.',
          'Secondary Read: Kick to 3 or 4 in the corners if help collapses.',
        ],
        ballHolder: 5,
        passWindow: [0.35, 0.85],
        offense: { 1: { x: 88, y: 234 }, 2: { x: 312, y: 214 }, 3: { x: 48, y: 88 }, 4: { x: 498, y: 92 }, 5: { x: 288, y: 106 } },
        defense: { 1: { x: 144, y: 204 }, 2: { x: 358, y: 234 }, 3: { x: 112, y: 104 }, 4: { x: 456, y: 106 }, 5: { x: 298, y: 164 } },
        diagrams: [
          { type: 'dribble', from: { x: 414, y: 256 }, to: { x: 312, y: 214 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 426, y: 224 }, to: { x: 288, y: 106 }, trimStart: 18, trimEnd: 18 },
          { type: 'pass', from: { x: 312, y: 214 }, to: { x: 288, y: 106 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 312, y: 214 }, to: { x: 48, y: 88 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'zoom-fake-dho-keep',
        name: 'Fake DHO Keep & Drive',
        perspective: 'offense',
        trigger: 'When X2 shoots the gap early or X5 overplays the handoff expecting 2 to catch.',
        whyItWorks:
          'Defenders scouting Zoom sell out to blow up the handoff to the shooter. When X5 jumps out toward 2 on the wing, 5 simply chin-fakes the handoff, keeps the ball, and drives straight down an empty middle lane!',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Shoots Under & X5 Overplays Wing',
            desc: '5 dribbles out toward 2 coming off the pin-down, but X2 shoots the gap early and X5 jumps wide to cut off 2\'s catch.',
            cues: [
              '5 keeps his dribble alive and reads X5\'s chest jumping toward the sideline.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 88, y: 234 }, 2: { x: 452, y: 216 }, 3: { x: 48, y: 88 }, 4: { x: 498, y: 92 }, 5: { x: 404, y: 224 } },
            defense: { 1: { x: 132, y: 212 }, 2: { x: 426, y: 248 }, 3: { x: 104, y: 104 }, 4: { x: 458, y: 112 }, 5: { x: 396, y: 196 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '5 Fakes Handoff & Drives Downhill',
            desc: '5 tucks the ball cleanly on the fake handoff, crosses back left behind X5\'s momentum, and attacks straight down the wide-open paint for a layup!',
            cues: [
              '2 clears wide to the right wing to pull X2 & X5 completely out of the lane.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 88, y: 234 }, 2: { x: 472, y: 256 }, 3: { x: 48, y: 88 }, 4: { x: 498, y: 92 }, 5: { x: 288, y: 106 } },
            defense: { 1: { x: 144, y: 204 }, 2: { x: 438, y: 242 }, 3: { x: 118, y: 104 }, 4: { x: 458, y: 108 }, 5: { x: 342, y: 158 } },
            diagrams: [
              { type: 'dribble', from: { x: 404, y: 224 }, to: { x: 288, y: 106 }, trimStart: 18, trimEnd: 18 },
              { type: 'cut', from: { x: 452, y: 216 }, to: { x: 472, y: 256 }, trimStart: 14, trimEnd: 14 },
            ],
          },
        ],
      },
      {
        id: 'zoom-def-breaker',
        name: 'Shoot Gap Under & Switch DHO',
        perspective: 'defense',
        trigger: 'How to Break Zoom Action: X2 shoots under 4\'s pin-down OR X5 switches the DHO early.',
        whyItWorks:
          'Zoom depends on trailing X2 getting caught behind two screens. If X2 shoots underneath 4\'s pin-down while X5 stays inside to wall off the elbow keep, you force 2 to catch out near the volleyball line with zero downhill momentum.',
        steps: [
          {
            label: 'Setup',
            title: 'X2 Shoots Under 4\'s Pin-Down',
            desc: 'As 4 drops to screen X2 in the corner, X4 calls "Under! Under!" and pushes 4 slightly so X2 slides cleanly underneath the pin-down.',
            cues: [
              'X5 stays inside the elbow lane line to protect against the fake-handoff keep.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 88, y: 234 }, 2: { x: 512, y: 88 }, 3: { x: 48, y: 88 }, 4: { x: 472, y: 132 }, 5: { x: 358, y: 214 } },
            defense: { 1: { x: 128, y: 214 }, 2: { x: 422, y: 158 }, 3: { x: 98, y: 102 }, 4: { x: 432, y: 124 }, 5: { x: 332, y: 184 } },
            diagrams: [
              { type: 'defCut', from: { x: 468, y: 102 }, to: { x: 422, y: 158 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Beat Shooter to Spot & Switch DHO',
            desc: 'X2 meets 2 on the inside hip before the DHO arrives while X5 stays home on the roll lane — shutting down both the downhill drive and the pocket pass.',
            cues: [
              'Force 2 laterally toward the sideline rather than downhill toward the paint.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 88, y: 234 }, 2: { x: 414, y: 256 }, 3: { x: 48, y: 88 }, 4: { x: 498, y: 92 }, 5: { x: 426, y: 224 } },
            defense: { 1: { x: 132, y: 212 }, 2: { x: 394, y: 236 }, 3: { x: 104, y: 104 }, 4: { x: 458, y: 112 }, 5: { x: 338, y: 162 } },
            diagrams: [
              { type: 'defCut', from: { x: 422, y: 158 }, to: { x: 394, y: 236 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 332, y: 184 }, to: { x: 338, y: 162 }, trimStart: 10, trimEnd: 10 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 12. COMMON STAPLE — 2-3 ZONE ATTACK: HIGH-LOW FLASH
  // --------------------------------------------------------------------------
  {
    id: 'common-zone-high-low',
    group: 'common',
    coach: 'Zone Offense Staple',
    team: 'All Levels vs. 2-3 Zone',
    playName: 'High-Low vs. 2-3 Zone',
    subtitle: 'Free-Throw Nail Flash & Baseline Dunker Seal',
    category: 'Zone Offense',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
    whyItWorks:
      'Every 2-3 zone has one universal soft spot: right in the middle at the free-throw line ("the nail") between the top two guards and the bottom three defenders. Catching at the nail collapses the entire zone inward, opening an automatic high-low seal on the baseline or wide-open perimeter 3s.',
    counters: [
      { label: 'If X4 Sits on 4 in the Dunker Spot:', text: '4 pops out to the right corner for an open skip 3, or 5 hits 3 on the weak-side wing.' },
      { label: 'If X1 & X2 Pinch the Nail Hard:', text: '5 catches, pivots, and immediately kicks back out to 1 or 2 for an uncontested 3.' },
      { label: 'How 2-3 Zone Breaks It (Bump Nail + X-Out):', text: 'Top guards bump 5\'s flash so X5 stays home on the rim, while X3 covers the backside dunker.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Attacking the 2-3 Zone Shell',
        desc: 'Defense sits in a classic 2-3 Zone (X1 & X2 up top; X3, X5, X4 across the bottom). Offense aligns in gaps: 1 top, 2 right wing, 3 left wing, 4 left baseline, 5 right block.',
        cues: [
          'Offense always lines up in the SEAMS (gaps) between two zone defenders.',
          '4 and 5 stay active along the baseline ready to flash and slide.',
        ],
        ballHolder: 1,
        offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 154, y: 88 }, 5: { x: 374, y: 112 } },
        defense: { 1: { x: 224, y: 256 }, 2: { x: 336, y: 256 }, 3: { x: 162, y: 138 }, 4: { x: 398, y: 138 }, 5: { x: 280, y: 114 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Wing Pass, Nail Flash & Dunker Slide',
        desc: '1 passes to 2 on the right wing (forcing X2 to close out). 5 flashes straight into the wide-open middle gap at the free-throw line while 4 slides behind X5 into the right dunker spot!',
        cues: [
          '5 flashes right to the free-throw nail with two big target hands.',
          '4 slides silently along the baseline behind X5\'s back.',
        ],
        ballHolder: 2,
        passWindow: [0.06, 0.45],
        offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 356, y: 84 }, 5: { x: 280, y: 214 } },
        defense: { 1: { x: 256, y: 254 }, 2: { x: 422, y: 224 }, 3: { x: 196, y: 138 }, 4: { x: 396, y: 124 }, 5: { x: 288, y: 124 } },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 344 }, to: { x: 472, y: 234 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 374, y: 112 }, to: { x: 280, y: 214 }, trimStart: 18, trimEnd: 18 },
          { type: 'cut', from: { x: 154, y: 88 }, to: { x: 356, y: 84 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Feed the High Post (Zone Collapses)',
        desc: '2 zips the entry pass into 5 at the free-throw line! Immediately X5 MUST step up to guard the jumper while X1 & X2 pinch inward.',
        cues: [
          '5 catches, chin-pivots to face the rim, and reads X5 & X4.',
          '4 seals X4 behind him right near the right side of the rim.',
        ],
        ballHolder: 5,
        passWindow: [0.12, 0.6],
        offense: { 1: { x: 266, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 342, y: 88 }, 5: { x: 280, y: 214 } },
        defense: { 1: { x: 248, y: 242 }, 2: { x: 374, y: 228 }, 3: { x: 218, y: 134 }, 4: { x: 376, y: 116 }, 5: { x: 282, y: 174 } },
        diagrams: [
          { type: 'pass', from: { x: 472, y: 234 }, to: { x: 280, y: 214 }, trimStart: 18, trimEnd: 18 },
        ],
      },
      {
        label: 'Step 3',
        title: 'High-Low Seal & Rim Finish (or Skip 3)',
        desc: 'With X5 stepped up to the foul line, 4 seals X4 inside and 5 delivers a crisp high-low pass down to 4 for an easy layup (or skips to 3 wide open on the left wing if X3 sinks!).',
        cues: [
          'Primary Read: High-low pass to 4 sealed directly under the basket.',
          'Secondary Read: Skip pass to 3 wide open on the weak-side wing.',
        ],
        ballHolder: 4,
        passWindow: [0.15, 0.7],
        offense: { 1: { x: 266, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 298, y: 86 }, 5: { x: 280, y: 214 } },
        defense: { 1: { x: 248, y: 242 }, 2: { x: 374, y: 228 }, 3: { x: 228, y: 132 }, 4: { x: 356, y: 114 }, 5: { x: 282, y: 174 } },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 214 }, to: { x: 298, y: 86 }, trimStart: 18, trimEnd: 18 },
          { type: 'counter', from: { x: 280, y: 214 }, to: { x: 88, y: 234 }, trimStart: 18, trimEnd: 18 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'zone-skip-corner',
        name: 'Dunker Pop-to-Corner Overload',
        perspective: 'offense',
        trigger: 'When X4 drops under the rim to deny 4\'s high-low seal.',
        whyItWorks:
          'If the zone\'s bottom wing defender (X4) stays collapsed inside on 4 to stop the high-low layup, the right corner becomes 100% deserted. 4 simply steps out behind the corner 3-point line for an uncontested catch-and-shoot 3.',
        steps: [
          {
            label: 'Setup',
            title: 'X4 Collapses Inside on 4',
            desc: '5 catches at the free-throw line. X5 steps up and X4 pinches tightly toward the rim to deny the high-low pass.',
            cues: [
              '4 reads X4 pinching inside and immediately pops straight to the right corner.',
            ],
            ballHolder: 5,
            offense: { 1: { x: 266, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 356, y: 84 }, 5: { x: 280, y: 214 } },
            defense: { 1: { x: 248, y: 242 }, 2: { x: 374, y: 228 }, 3: { x: 218, y: 134 }, 4: { x: 342, y: 108 }, 5: { x: 282, y: 174 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: '4 Steps to Corner for Uncontested 3',
            desc: '4 sprints out to the deep right corner behind the arc. 5 whips a crisp pass to 4 for a wide-open corner 3 before X4 or X2 can close out.',
            cues: [
              '2 lifts slightly higher on the right wing so X2 cannot drop to the corner.',
            ],
            ballHolder: 4,
            passWindow: [0.3, 0.8],
            offense: { 1: { x: 256, y: 344 }, 2: { x: 458, y: 278 }, 3: { x: 88, y: 234 }, 4: { x: 514, y: 86 }, 5: { x: 280, y: 214 } },
            defense: { 1: { x: 248, y: 246 }, 2: { x: 392, y: 248 }, 3: { x: 218, y: 138 }, 4: { x: 426, y: 112 }, 5: { x: 282, y: 174 } },
            diagrams: [
              { type: 'cut', from: { x: 356, y: 84 }, to: { x: 514, y: 86 }, trimStart: 18, trimEnd: 18 },
              { type: 'pass', from: { x: 280, y: 214 }, to: { x: 514, y: 86 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
      {
        id: 'zone-def-breaker',
        name: 'Bump the Nail & X-Out Backside',
        perspective: 'defense',
        trigger: 'How to Break 2-3 High-Low: Top guard bumps the nail flasher so X5 never leaves the rim.',
        whyItWorks:
          'A 2-3 zone only breaks when X5 gets pulled up to the free-throw line. By instructing the backside top guard (X1) to drop and "bump" 5 at the nail, X5 stays anchored at the rim to protect the dunker spot while X3 covers the skip.',
        steps: [
          {
            label: 'Setup',
            title: 'X1 Drops to Bump 5 at the Nail',
            desc: 'When 1 passes to 2 on the right wing, X2 closes out on 2 while backside guard X1 immediately drops to the free-throw nail to deny/bump 5!',
            cues: [
              'X5 stays anchored at the rim ("Never leave the paint!").',
            ],
            ballHolder: 2,
            offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 356, y: 84 }, 5: { x: 280, y: 214 } },
            defense: { 1: { x: 292, y: 242 }, 2: { x: 426, y: 222 }, 3: { x: 188, y: 158 }, 4: { x: 396, y: 124 }, 5: { x: 280, y: 108 } },
            diagrams: [
              { type: 'defCut', from: { x: 224, y: 256 }, to: { x: 292, y: 242 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 336, y: 256 }, to: { x: 426, y: 222 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Kill the High-Post Pass & Protect Rim',
            desc: 'X1 fronts 5 at the free-throw line to take away the nail catch, X5 stays home directly in front of 4, and X3 sits in the midline ready to close out on any skip.',
            cues: [
              'Zero touches at the nail = zero collapse of the 2-3 zone.',
            ],
            ballHolder: 2,
            offense: { 1: { x: 280, y: 344 }, 2: { x: 472, y: 234 }, 3: { x: 88, y: 234 }, 4: { x: 342, y: 88 }, 5: { x: 280, y: 214 } },
            defense: { 1: { x: 316, y: 218 }, 2: { x: 428, y: 222 }, 3: { x: 178, y: 168 }, 4: { x: 368, y: 112 }, 5: { x: 280, y: 106 } },
            diagrams: [
              { type: 'defCut', from: { x: 292, y: 242 }, to: { x: 316, y: 218 }, trimStart: 10, trimEnd: 10 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 13. COMMON STAPLE — BOX BLOB (BASELINE OUT-OF-BOUNDS)
  // --------------------------------------------------------------------------
  {
    id: 'common-box-blob',
    group: 'common',
    courtMode: 'blob',
    coach: 'Universal BLOB',
    team: 'All Levels (Baseline Inbound)',
    playName: 'Box BLOB (Rim & Corner)',
    subtitle: 'Baseline Out-of-Bounds Cross & Pin-Down',
    category: 'BLOB Set',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/35',
    whyItWorks:
      'The Box formation disguises every cutter\'s direction until the referee hands 3 the ball. A simultaneous baseline screen for the rim layup and vertical screen to the opposite corner creates two scoring looks within 2 seconds.',
    counters: [
      { label: 'If X4 & X5 Switch the Rim Screen:', text: '4 slips straight back to the front of the rim sealing the smaller defender.' },
      { label: 'If Defense Plays Zone BLOB:', text: '2 pops to the top safety valve while 1 flares to the weak-side corner.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Classic 4-Man Box Alignment',
        desc: '3 holds the ball out-of-bounds along the baseline. 1 and 2 stand at the elbows while 4 and 5 occupy the low blocks.',
        cues: ['Wait for 3 to slap the ball before initiating cuts so timing stays crisp.'],
        ballHolder: 3,
        offense: { 1: { x: 202, y: 212 }, 2: { x: 358, y: 212 }, 3: { x: 342, y: 24 }, 4: { x: 202, y: 112 }, 5: { x: 358, y: 112 } },
        defense: { 1: { x: 222, y: 188 }, 2: { x: 338, y: 188 }, 3: { x: 326, y: 58 }, 4: { x: 226, y: 106 }, 5: { x: 332, y: 106 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Baseline Cross-Screen & Corner Flare',
        desc: '5 sets a hard cross-screen on X4 as 4 cuts directly to the basket for a layup! Simultaneously, 1 screens for 2 breaking to the weak-side corner/wing.',
        cues: ['3 looks first to 4 flashing across the restricted area, second to 2 on the perimeter.'],
        ballHolder: 4,
        passWindow: [0.35, 0.85],
        offense: { 1: { x: 244, y: 274 }, 2: { x: 76, y: 114 }, 3: { x: 342, y: 24 }, 4: { x: 298, y: 86 }, 5: { x: 248, y: 118 } },
        defense: { 1: { x: 242, y: 236 }, 2: { x: 146, y: 142 }, 3: { x: 326, y: 58 }, 4: { x: 256, y: 108 }, 5: { x: 296, y: 126 } },
        diagrams: [
          { type: 'screen', from: { x: 358, y: 112 }, to: { x: 248, y: 118 }, angle: 180, trimStart: 16 },
          { type: 'cut', from: { x: 202, y: 112 }, to: { x: 298, y: 86 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 358, y: 212 }, to: { x: 76, y: 114 }, trimStart: 16, trimEnd: 16 },
          { type: 'pass', from: { x: 342, y: 24 }, to: { x: 298, y: 86 }, trimStart: 16, trimEnd: 16 },
          { type: 'counter', from: { x: 342, y: 24 }, to: { x: 76, y: 114 }, trimStart: 16, trimEnd: 16 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'box-blob-def-breaker',
        name: 'Switch All + Protect Rim',
        perspective: 'defense',
        trigger: 'How to Break Box BLOB: Switch every box screen and keep X3 shadowing the rim.',
        whyItWorks:
          'Switching the low cross-screen takes away the layup immediately while X3 stays in the paint between 3 and the rim to deflect bounce passes.',
        steps: [
          {
            label: 'Setup',
            title: 'Zone-Switch Shell on Box',
            desc: 'X3 steps inside the paint guarding the rim pass while X4 and X5 communicate "Switch everything!"',
            cues: ['Never let 4 cut across the rim untouched.'],
            ballHolder: 3,
            offense: { 1: { x: 202, y: 212 }, 2: { x: 358, y: 212 }, 3: { x: 342, y: 24 }, 4: { x: 202, y: 112 }, 5: { x: 358, y: 112 } },
            defense: { 1: { x: 222, y: 188 }, 2: { x: 338, y: 188 }, 3: { x: 296, y: 68 }, 4: { x: 226, y: 106 }, 5: { x: 332, y: 106 } },
            diagrams: [],
          },
          {
            label: 'Step 1',
            title: 'Switch Cross & Force High Safety Release',
            desc: 'X5 jumps onto 4\'s rim cut while X4 takes 5 and X1/X2 switch the perimeter, forcing 3 to inbound safely out to 1 near half-court.',
            cues: ['Zero paint catches — force the inbound above the 3-point arc.'],
            ballHolder: 1,
            passWindow: [0.35, 0.85],
            offense: { 1: { x: 280, y: 318 }, 2: { x: 76, y: 114 }, 3: { x: 342, y: 24 }, 4: { x: 298, y: 86 }, 5: { x: 248, y: 118 } },
            defense: { 1: { x: 118, y: 126 }, 2: { x: 274, y: 272 }, 3: { x: 304, y: 64 }, 4: { x: 248, y: 138 }, 5: { x: 286, y: 104 } },
            diagrams: [
              { type: 'defCut', from: { x: 332, y: 106 }, to: { x: 286, y: 104 }, trimStart: 10, trimEnd: 10 },
              { type: 'defCut', from: { x: 222, y: 188 }, to: { x: 118, y: 126 }, trimStart: 12, trimEnd: 12 },
              { type: 'pass', from: { x: 342, y: 24 }, to: { x: 280, y: 318 }, trimStart: 18, trimEnd: 18 },
            ],
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 14. COMMON STAPLE — FULL-COURT PRESS BREAK (1-2-1-1)
  // --------------------------------------------------------------------------
  {
    id: 'common-press-break',
    group: 'common',
    courtMode: 'full',
    coach: 'Universal Press Break',
    team: 'All Levels (Full Court)',
    playName: 'Full-Court Press Break',
    subtitle: 'Middle Flash & Sideline Split vs. 1-2-1-1',
    category: 'Full Court',
    badgeClass: 'bg-lime-500/15 text-lime-300 border-lime-500/35',
    whyItWorks:
      'Full-court presses want you trapped along the sidelines. Breaking directly into the middle of the floor (4 flashing to the center circle) shatters the trap and creates an instant 3-on-2 advantage attacking the frontcourt hoop.',
    counters: [
      { label: 'If Defense Denies the Middle Flash:', text: '2 reverses back to inbounder 5 stepping inbounds for an easy swing to the weak-side sideline.' },
    ],
    steps: [
      {
        label: 'Setup',
        title: 'Press Break Alignment vs. Diamond Press',
        desc: '5 inbounds from the backcourt baseline. 1 and 2 split the backcourt slots, 4 holds the center circle ("middle breaker"), and 3 stretches deep near the frontcourt.',
        cues: ['Stay calm, meet every pass, and keep eyes toward the middle of the court.'],
        ballHolder: 5,
        offense: { 1: { x: 175, y: 386 }, 2: { x: 385, y: 386 }, 3: { x: 185, y: 148 }, 4: { x: 280, y: 256 }, 5: { x: 280, y: 472 } },
        defense: { 1: { x: 280, y: 422 }, 2: { x: 196, y: 346 }, 3: { x: 364, y: 346 }, 4: { x: 280, y: 224 }, 5: { x: 280, y: 112 } },
        diagrams: [],
      },
      {
        label: 'Step 1',
        title: 'Inbound to Side & Flash to Middle',
        desc: '5 inbounds to 2 on the right side. As X1 & X3 sprint to trap 2 along the sideline, 4 flashes decisively into the open middle seam while 1 sprints up the opposite sideline!',
        cues: ['2 catches and pivots immediately toward the center — NEVER dribble into the sideline trap.'],
        ballHolder: 2,
        passWindow: [0.1, 0.5],
        offense: { 1: { x: 146, y: 252 }, 2: { x: 404, y: 368 }, 3: { x: 185, y: 132 }, 4: { x: 280, y: 296 }, 5: { x: 332, y: 428 } },
        defense: { 1: { x: 368, y: 392 }, 2: { x: 226, y: 294 }, 3: { x: 382, y: 336 }, 4: { x: 280, y: 214 }, 5: { x: 280, y: 108 } },
        diagrams: [
          { type: 'pass', from: { x: 280, y: 472 }, to: { x: 404, y: 368 }, trimStart: 16, trimEnd: 16 },
          { type: 'cut', from: { x: 280, y: 256 }, to: { x: 280, y: 296 }, trimStart: 14, trimEnd: 14 },
          { type: 'cut', from: { x: 175, y: 386 }, to: { x: 146, y: 252 }, trimStart: 16, trimEnd: 16 },
        ],
      },
      {
        label: 'Step 2',
        title: 'Hit the Middle & Attack 3-on-2',
        desc: '2 hits 4 cleanly in the middle of the floor! The entire press is now behind the ball — 4 dribbles across half-court attacking a wide-open 3-on-2 with 1 and 3 filling the wings.',
        cues: ['Middle catch breaks any full-court press immediately.'],
        ballHolder: 4,
        passWindow: [0.1, 0.55],
        offense: { 1: { x: 146, y: 176 }, 2: { x: 412, y: 214 }, 3: { x: 366, y: 112 }, 4: { x: 280, y: 204 }, 5: { x: 296, y: 356 } },
        defense: { 1: { x: 344, y: 316 }, 2: { x: 224, y: 244 }, 3: { x: 366, y: 266 }, 4: { x: 278, y: 164 }, 5: { x: 280, y: 98 } },
        diagrams: [
          { type: 'pass', from: { x: 404, y: 368 }, to: { x: 280, y: 296 }, trimStart: 16, trimEnd: 16 },
          { type: 'dribble', from: { x: 280, y: 296 }, to: { x: 280, y: 204 }, trimStart: 16, trimEnd: 16 },
          { type: 'counter', from: { x: 280, y: 204 }, to: { x: 366, y: 112 }, trimStart: 16, trimEnd: 16 },
        ],
      },
    ],
    counterPlays: [
      {
        id: 'press-break-def-breaker',
        name: 'Deny Middle & Force Sideline Trap',
        perspective: 'defense',
        trigger: 'How to Break the Press Break: X2 pinches the middle flasher while X1/X3 trap hard.',
        whyItWorks:
          'When weak-side interceptor X2 drops straight onto 4\'s chest in the middle, the trapped ball-handler has nowhere to pass except a high, stealable lob.',
        steps: [
          {
            label: 'Setup',
            title: 'Trap Sideline & Wall Off Middle',
            desc: 'X1 and X3 lock 2 on the right sideline while X2 sprints diagonally into the middle to front 4!',
            cues: ['Hands high on the trap; X2 denies the middle chest-to-chest.'],
            ballHolder: 2,
            offense: { 1: { x: 146, y: 252 }, 2: { x: 404, y: 368 }, 3: { x: 185, y: 132 }, 4: { x: 280, y: 296 }, 5: { x: 332, y: 428 } },
            defense: { 1: { x: 374, y: 382 }, 2: { x: 312, y: 306 }, 3: { x: 382, y: 342 }, 4: { x: 214, y: 214 }, 5: { x: 280, y: 112 } },
            diagrams: [
              { type: 'defCut', from: { x: 196, y: 346 }, to: { x: 312, y: 306 }, trimStart: 12, trimEnd: 12 },
              { type: 'defCut', from: { x: 280, y: 422 }, to: { x: 374, y: 382 }, trimStart: 12, trimEnd: 12 },
            ],
          },
          {
            label: 'Step 1',
            title: 'Force Backwards Escape & Reset Trap',
            desc: 'With the middle fronted, 2 must retreat-pass to 5, letting the defense reset the 10-second clock trap.',
            cues: ['Make them pass backwards — burn their 10-second backcourt count.'],
            ballHolder: 5,
            passWindow: [0.2, 0.7],
            offense: { 1: { x: 146, y: 252 }, 2: { x: 404, y: 368 }, 3: { x: 185, y: 132 }, 4: { x: 280, y: 296 }, 5: { x: 316, y: 428 } },
            defense: { 1: { x: 334, y: 398 }, 2: { x: 296, y: 314 }, 3: { x: 374, y: 348 }, 4: { x: 220, y: 214 }, 5: { x: 280, y: 112 } },
            diagrams: [
              { type: 'pass', from: { x: 404, y: 368 }, to: { x: 316, y: 428 }, trimStart: 16, trimEnd: 16 },
            ],
          },
        ],
      },
    ],
  },
];

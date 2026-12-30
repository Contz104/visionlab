/* ==========================================================================
   VISIONLAB — Accessible Science Experiment Application
   Module: experiments.js (Structured educational experiment data)
   NOTE: Safe secondary-school science demonstrations with clear visual,
   tactile, and audio-friendly descriptions designed for low-vision learners.
   ========================================================================== */

window.VISIONLAB_EXPERIMENTS = [
  {
    id: 'plant-growth',
    title: 'Plant Growth Observation',
    category: 'Biology',
    categoryIcon: 'leaf',
    difficulty: 'Beginner',
    duration: '15 min setup (+ 7 days)',
    shortDesc: 'Compare how bean seedlings grow under sunlight versus shade using clearly labelled containers and tactile markers.',
    objective: 'To observe how light affects the height, leaf colour, and direction of growth of green bean seedlings over seven days.',
    outcomes: [
      'Explain why green plants require light energy for healthy growth.',
      'Compare seedling growth between lit and shaded conditions using recorded measurements.',
      'Practise safe handling of soil, water, and labelled observation cups.'
    ],
    materials: [
      '2 opaque coloured plastic cups (Cup A: bright YELLOW tape, Cup B: solid BLACK tape)',
      '6 green bean seeds soaked overnight in warm water',
      '12 tablespoons of clean potting soil or damp cotton wool',
      '1 plastic measuring cup with bold black 50 mL marking line',
      '1 wooden ruler with raised/high-contrast centimetre marks',
      '1 small tray to catch spills and keep the desk tidy',
      'Clean drinking water at room temperature'
    ],
    safety: [
      'Work over the tray so water and soil do not spill onto slippery floors.',
      'Wash hands thoroughly with soap and water after touching soil or seeds.',
      'Do not taste or put any seeds or potting soil near your mouth or eyes.',
      'Place Cup A on a stable windowsill away from sharp edges.'
    ],
    svgKey: 'plant',
    steps: [
      {
        title: 'Prepare your workspace',
        instruction: 'Place the flat tray in front of you on a clear desk. Put the two plastic cups side by side inside the tray so nothing can roll away.',
        safetyNote: 'Clear away loose papers and keep liquids on the back half of the tray.',
        tip: 'Use your hands to feel the shape of each cup rim and confirm both cups sit flat.'
      },
      {
        title: 'Check the high-contrast cup labels',
        instruction: 'Identify Cup A by the wide yellow textured tape around its top edge. Identify Cup B by the smooth black tape around its top edge.',
        safetyNote: 'Ask your teacher to confirm the labels if the lighting creates glare on the cups.',
        tip: 'Cup A will be placed in sunlight. Cup B will stay in a dark cupboard or box.'
      },
      {
        title: 'Add soil or cotton wool',
        instruction: 'Use the tablespoon to place six spoons of damp cotton wool or potting soil into Cup A, then place six spoons into Cup B.',
        safetyNote: 'Avoid raising dust if using dry potting soil; dampen it slightly before scooping.',
        tip: 'Tap each cup gently on the tray twice so the surface settles evenly.'
      },
      {
        title: 'Plant the bean seeds',
        instruction: 'Press three soaked green bean seeds into Cup A, spaced like points of a triangle, about 2 centimetres deep. Repeat with three seeds in Cup B.',
        safetyNote: 'Do not eat the soaked seeds. Wash your hands after the setup finishes.',
        tip: 'Press gently with your fingertip up to the first finger joint to estimate depth.'
      },
      {
        title: 'Measure and pour water',
        instruction: 'Fill the plastic measuring cup with room-temperature water up to the bold 50 mL mark. Slowly pour half into Cup A and half into Cup B.',
        safetyNote: 'Pour slowly over the tray to prevent splashes. Wipe spills immediately with paper towels.',
        tip: 'Cup the bottom rim with one hand while pouring steadily with the other.'
      },
      {
        title: 'Position both cups and record Day 1',
        instruction: 'Place Cup A (yellow tape) near a bright window. Place Cup B (black tape) inside a dark box or cupboard. Record Day 1 height as 0 cm in your notes.',
        safetyNote: 'Ensure Cup A cannot be knocked off the windowsill. Check with your teacher before leaving.',
        tip: 'Check both cups daily at the same time for 7 days and feel or measure stem height with a high-contrast ruler.'
      }
    ]
  },
  {
    id: 'water-filtration',
    title: 'Water Filtration Demonstration',
    category: 'Environmental Science',
    categoryIcon: 'drop',
    difficulty: 'Beginner',
    duration: '20 minutes',
    shortDesc: 'Build a layered sand-and-gravel filter to observe how physical materials remove solid debris from muddy water.',
    objective: 'To construct a simple multi-layer water filter and understand how different particle sizes trap suspended dirt and debris.',
    outcomes: [
      'Identify the role of cotton wool, fine sand, coarse sand, and gravel layers in filtration.',
      'Compare the appearance and clarity of water before and after filtration.',
      'Understand that physical filtration removes visible dirt but does NOT make water safe to drink.'
    ],
    materials: [
      '1 sturdy clear plastic bottle cut in half by the teacher (top acts as funnel, bottom catches water)',
      '1 large dark rubber band to hold the bottle funnel steady on a non-slip mat',
      'Clean cotton wool balls (enough for a 3 cm bottom plug)',
      '4 large spoons of fine clean sand (in a yellow-labelled cup)',
      '4 large spoons of small clean gravel or pebbles (in a white-labelled cup)',
      '1 jug of muddy demonstration water (soil mixed in room-temperature water)',
      '1 flat spill tray and paper towels'
    ],
    safety: [
      'CRITICAL: Never drink filtered water from this demonstration — it still contains microscopic germs.',
      'The bottle must be pre-cut by the teacher so students do not handle sharp scissors or blades.',
      'Keep the spill tray underneath the bottle to prevent wet, slippery tabletops.',
      'Wash hands thoroughly after handling muddy water, sand, and gravel.'
    ],
    svgKey: 'filter',
    steps: [
      {
        title: 'Place the bottle stand securely',
        instruction: 'Set the non-slip mat inside the tray. Put the bottom half of the bottle upright on the mat, then rest the inverted top half firmly inside it with the cap removed.',
        safetyNote: 'Check with your teacher that the cut plastic edge is smooth or covered with tape.',
        tip: 'Gently tap the side of the funnel to make sure it sits tightly and will not tip.'
      },
      {
        title: 'Insert the cotton wool plug',
        instruction: 'Push three cotton wool balls gently down into the narrow neck of the inverted bottle funnel to stop sand from falling through.',
        safetyNote: 'Do not pack the cotton so tightly that water cannot pass through.',
        tip: 'Use a wooden spoon handle to press the cotton down without straining your fingers.'
      },
      {
        title: 'Add the fine sand layer',
        instruction: 'Find the cup marked with yellow tape containing fine sand. Slowly scoop four spoons of fine sand over the cotton wool layer.',
        safetyNote: 'Keep sand away from your eyes and face. Pour low inside the funnel.',
        tip: 'Listen to the soft pouring sound to guide the spoon into the wide bottle opening.'
      },
      {
        title: 'Add the gravel layer',
        instruction: 'Find the cup marked with white tape containing small pebbles. Carefully spoon four spoons of gravel on top of the fine sand to create the top layer.',
        safetyNote: 'Add gravel gently so it does not disturb the flat sand layer below.',
        tip: 'Notice the weight and rough feel of gravel compared with the smooth sand below.'
      },
      {
        title: 'Pour the muddy water slowly',
        instruction: 'Stir the muddy water once with a spoon. Slowly pour about half a cup onto the gravel layer, resting the spout against the bottle rim.',
        safetyNote: 'Do not overfill the funnel. Stop pouring if water nears 2 cm from the top edge.',
        tip: 'Listen for steady dripping into the bottom container — this confirms the filter is working.'
      },
      {
        title: 'Observe and compare water clarity',
        instruction: 'Wait two minutes until dripping slows. Hold a sheet of dark paper behind the lower cup to compare the clearer filtered water against the original muddy water.',
        safetyNote: 'Do NOT drink or taste the filtered water. Dispose of it as instructed by your teacher.',
        tip: 'Using a high-contrast dark card behind clear liquid makes changes much easier to see.'
      }
    ]
  },
  {
    id: 'simple-circuit',
    title: 'Simple Electric Circuit',
    category: 'Physics',
    categoryIcon: 'bolt',
    difficulty: 'Intermediate',
    duration: '20 minutes',
    shortDesc: 'Connect a low-voltage battery, large toggle switch, and bright LED bulb to learn how a closed electric circuit works.',
    objective: 'To build a safe, low-voltage series circuit and demonstrate how an open or closed switch controls the flow of electricity.',
    outcomes: [
      'Identify the four basic components: power source, wires, switch, and load (bulb/buzzer).',
      'Distinguish between an open circuit (OFF) and a closed circuit (ON).',
      'Recognise electrical safety practices using low-voltage DC batteries only.'
    ],
    materials: [
      '1 AA battery holder with two 1.5 V AA batteries (3 V total, safe low voltage)',
      '1 large high-contrast rocker switch labelled ON and OFF',
      '1 bright yellow/green LED bulb mounted on a sturdy plastic base (or optional buzzer)',
      '3 thick insulated jumper wires with large alligator clips (RED, BLACK, and YELLOW)',
      '1 dark non-conductive rubber mat to increase visual contrast for parts',
      'Tactile bump stickers marking the positive (+) side of the battery holder'
    ],
    safety: [
      'Use ONLY 1.5 V AA batteries. Never connect circuits to wall electrical outlets.',
      'Ensure the switch is turned OFF before attaching or removing any alligator clip.',
      'Do not connect the battery positive (+) and negative (−) ends directly together (short circuit).',
      'If any wire feels warm, turn OFF the switch immediately and notify your teacher.'
    ],
    svgKey: 'circuit',
    steps: [
      {
        title: 'Arrange parts on the dark mat',
        instruction: 'Place the battery holder on the left side of the dark mat, the rocker switch at the bottom centre, and the bulb holder on the right side.',
        safetyNote: 'Confirm the rocker switch is in the OFF position before making connections.',
        tip: 'A dark mat makes yellow, red, and white circuit pieces stand out clearly.'
      },
      {
        title: 'Identify positive and negative terminals',
        instruction: 'Find the raised bump sticker on the battery holder marking the positive (+) terminal and the flat smooth side marking the negative (−) terminal.',
        safetyNote: 'Keep batteries inside the holder; do not force reversed batteries into the slots.',
        tip: 'Match the red wire to the positive (+) side so colours stay consistent.'
      },
      {
        title: 'Connect battery to switch (RED wire)',
        instruction: 'Pinch the red alligator clip open and attach one end to the positive (+) terminal of the battery holder. Attach the other end to the left terminal of the switch.',
        safetyNote: 'Clip onto bare metal terminals only — never onto plastic insulation.',
        tip: 'Gently tug each clip once to confirm it has gripped firmly.'
      },
      {
        title: 'Connect switch to bulb (YELLOW wire)',
        instruction: 'Attach one end of the yellow wire to the right terminal of the switch. Attach the other end to the left metal terminal of the bulb holder.',
        safetyNote: 'Check that no loose metal strands touch nearby terminals.',
        tip: 'Trace the path with one finger from battery → red wire → switch → yellow wire → bulb.'
      },
      {
        title: 'Complete the loop (BLACK wire)',
        instruction: 'Attach the black wire from the right terminal of the bulb holder back to the negative (−) terminal of the battery holder to form a complete loop.',
        safetyNote: 'Do not leave metal clips hanging loose. Ask your teacher to check your loop before switching ON.',
        tip: 'A complete circle lets electric current flow once the switch is closed.'
      },
      {
        title: 'Test the circuit with the switch',
        instruction: 'Press the rocker switch to ON and check whether the bulb lights brightly (or the buzzer sounds). Then press OFF to break the circuit and turn it off.',
        safetyNote: 'Turn the switch OFF when finished and disconnect one wire before packing away.',
        tip: 'The optional buzzer provides clear sound feedback even when ambient light is bright.'
      }
    ]
  },
  {
    id: 'states-of-matter',
    title: 'States of Matter',
    category: 'Chemistry',
    categoryIcon: 'thermometer',
    difficulty: 'Beginner',
    duration: '15 minutes',
    shortDesc: 'Explore solid ice melting into liquid water safely without open flames, using tactile clues and temperature comparison.',
    objective: 'To observe how heat from the surroundings changes water from a solid state (ice) into a liquid state (water).',
    outcomes: [
      'Describe the physical differences between solids and liquids using shape and flow.',
      'Explain how thermal energy causes ice to melt at temperatures above 0 °C.',
      'Apply safe observation practices without requiring a Bunsen burner or open flame.'
    ],
    materials: [
      '2 insulated white bowls or wide plastic trays (high contrast against coloured ice)',
      '2 large ice cubes tinted with dark blue food colouring (for clear visibility)',
      '1 bowl containing room-temperature tap water',
      '1 large-digit digital thermometer (or teacher verbal temperature readings)',
      '1 kitchen timer with an audible beep set to 3 minutes',
      '1 absorbent towel to dry hands and mop condensation'
    ],
    safety: [
      'This experiment intentionally avoids Bunsen burners and hot flames for maximum lab safety.',
      'Do not hold ice tightly for more than 10 seconds to prevent cold discomfort.',
      'Dry wet hands and spilled water promptly to prevent slipping.',
      'Inform your teacher if the tinted water gets onto clothing or skin.'
    ],
    svgKey: 'matter',
    steps: [
      {
        title: 'Set up the two wide bowls',
        instruction: 'Place two white plastic bowls side by side on the spill towel. Bowl 1 will hold air at room temperature; Bowl 2 will hold room-temperature water.',
        safetyNote: 'Keep the bowls near the centre of the table so they are not knocked off the edge.',
        tip: 'Using dark blue tinted ice inside white bowls creates strong visual contrast.'
      },
      {
        title: 'Feel and describe the solid ice cube',
        instruction: 'Pick up one blue ice cube briefly with a spoon or fingertips and place it into Bowl 1. Notice that it is hard, cold, and holds a fixed cube shape.',
        safetyNote: 'Put the cube down after a few seconds so your fingers do not become too cold.',
        tip: 'Solids keep their own shape unless broken or melted.'
      },
      {
        title: 'Add water and second ice cube to Bowl 2',
        instruction: 'Pour half a cup of room-temperature water into Bowl 2. Gently lower the second blue ice cube into Bowl 2 using the spoon.',
        safetyNote: 'Pour slowly over the towel to avoid splashing tinted water.',
        tip: 'Listen to the soft splash and notice the ice cube floats slightly at the top.'
      },
      {
        title: 'Start the 3-minute audible timer',
        instruction: 'Start the audible timer for 3 minutes. Wait patiently while room heat transfers into both ice cubes.',
        safetyNote: 'Do not stir vigorously or splash water while waiting.',
        tip: 'While waiting, read aloud or listen to the definition of melting: solid changing into liquid.'
      },
      {
        title: 'Compare melting speed',
        instruction: 'When the timer beeps, gently observe both bowls. Notice how the ice cube in Bowl 2 (water) has shrunk much faster and turned the water darker blue.',
        safetyNote: 'Use the large spoon to nudge the ice gently instead of reaching deep into cold water.',
        tip: 'Water transfers heat to the ice faster than surrounding air does.'
      },
      {
        title: 'Summarise solid vs liquid properties',
        instruction: 'State one way the remaining solid ice differs from the liquid water around it. Clean up by pouring tinted water into the sink as instructed.',
        safetyNote: 'Wipe the desk dry and wash hands with warm water after finishing.',
        tip: 'Liquids flow and take the shape of their container, while solids hold their shape.'
      }
    ]
  },
  {
    id: 'acid-base-indicator',
    title: 'Acid and Base Indicator Demonstration',
    category: 'Chemistry',
    categoryIcon: 'flask',
    difficulty: 'Intermediate',
    duration: '20 minutes',
    shortDesc: 'Test everyday household liquids safely with high-contrast red cabbage juice indicator and large labelled droppers.',
    objective: 'To classify safe household solutions as acidic, neutral, or basic (alkaline) using natural red cabbage indicator and verbal colour confirmation.',
    outcomes: [
      'Recognise that acids turn red cabbage indicator bright pink/red and bases turn it deep blue/green.',
      'Use labelled pipettes and structured step order to avoid mixing solutions.',
      'Combine visual high-contrast indicators with teacher/peer verification for accurate results.'
    ],
    materials: [
      'Safety goggles (worn throughout the demonstration)',
      '3 wide white cups marked with bold labels: A (Lemon juice), B (Plain water), C (Baking soda solution)',
      '1 bottle of prepared purple red cabbage indicator liquid (high-contrast dark purple)',
      '3 clean plastic droppers/pipettes (one per cup to avoid cross-mixing)',
      '1 white backing card placed behind the cups to make colour changes vivid',
      'Spill tray and paper towels'
    ],
    safety: [
      'Wear safety goggles at all times even when working with safe kitchen liquids.',
      'NEVER taste, smell directly, or touch liquids to your eyes or skin.',
      'Keep each dropper strictly inside its assigned cup (A, B, or C).',
      'Ask your teacher to confirm colour changes verbally if lighting makes shades look similar.'
    ],
    svgKey: 'acidbase',
    steps: [
      {
        title: 'Put on safety goggles and arrange cups',
        instruction: 'Put on your safety goggles first. Place Cups A, B, and C from left to right inside the tray, with the white backing card standing behind them.',
        safetyNote: 'Confirm your goggles fit comfortably before handling any liquid.',
        tip: 'Keeping A, B, and C in strict left-to-right order prevents confusion.'
      },
      {
        title: 'Confirm each labelled sample',
        instruction: 'Check the bold label on each cup: Cup A is Lemon Juice (acid), Cup B is Plain Water (neutral), and Cup C is Baking Soda Solution (base).',
        safetyNote: 'Never assume what a clear liquid is by sight alone — always read or check the label.',
        tip: 'Tactile rubber bands can also mark Cup A (1 band), Cup B (0 bands), Cup C (2 bands).'
      },
      {
        title: 'Add indicator to Cup A (Lemon juice)',
        instruction: 'Squeeze one full dropper of purple cabbage indicator into Cup A. Gently swirl the cup once on the tray surface.',
        safetyNote: 'Lift the cup only slightly — keep it low over the tray to prevent spills.',
        tip: 'Acidic lemon juice shifts dark purple indicator to bright pink or red.'
      },
      {
        title: 'Add indicator to Cup B (Plain water)',
        instruction: 'Use the clean indicator dropper to add one full dropper of purple cabbage indicator into Cup B. Swirl gently once.',
        safetyNote: 'Do not dip the dropper tip into the liquid inside Cup B.',
        tip: 'Neutral plain water remains purple, serving as your comparison control.'
      },
      {
        title: 'Add indicator to Cup C (Baking soda)',
        instruction: 'Add one full dropper of purple cabbage indicator into Cup C. Swirl gently once and observe for five seconds.',
        safetyNote: 'Keep goggles on and wipe any purple drops quickly because cabbage juice can stain.',
        tip: 'Basic baking soda solution shifts purple indicator toward deep blue or teal-green.'
      },
      {
        title: 'Verify and record your results',
        instruction: 'Compare Cups A, B, and C against the white card. Confirm the colour shifts verbally with your teacher or lab partner, then record: A = Acid, B = Neutral, C = Base.',
        safetyNote: 'Pour liquids into the sink with running water and wash hands thoroughly.',
        tip: 'Recording both the colour name AND the scientific category ensures clarity without relying on colour alone.'
      }
    ]
  }
];

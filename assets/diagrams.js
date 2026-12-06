// Technical SVG form diagrams, keyed by exercise.diagram
    function getDiagramSVG(type) {
      const baseOpen = `<svg viewBox="0 0 220 120" class="diagram" role="img" aria-label="Form diagram" fill="none" xmlns="http://www.w3.org/2000/svg">`;
      const baseClose = `</svg>`;

      const diagrams = {
        widePullup: `
          <!-- Pull-up bar -->
          <line x1="25" y1="22" x2="195" y2="22" stroke="#202124" stroke-width="3" stroke-linecap="round"/>
          <!-- Wide overhand grip markers -->
          <circle cx="52" cy="22" r="4.5" fill="#1A73E8"/>
          <circle cx="168" cy="22" r="4.5" fill="#1A73E8"/>
          <!-- Arms pulling down/in -->
          <path d="M52 22 L76 58 L92 58" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M168 22 L144 58 L128 58" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Torso & head -->
          <circle cx="110" cy="40" r="9" stroke="#202124" stroke-width="2"/>
          <path d="M92 58 L128 58 L120 98 L100 98 Z" fill="#E8F0FE" stroke="#1A73E8" stroke-width="2" stroke-linejoin="round"/>
          <!-- Upward force arrow -->
          <path d="M110 112 L110 102 M106 106 L110 102 L114 106" stroke="#1A73E8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="110" y="13" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">WIDE OVERHAND (1.5× SHOULDER)</text>
        `,
        neutralPullup: `
          <!-- Parallel neutral handles -->
          <line x1="30" y1="20" x2="190" y2="20" stroke="#DADCE0" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="82" y="16" width="6" height="16" rx="2" fill="#1A73E8"/>
          <rect x="132" y="16" width="6" height="16" rx="2" fill="#1A73E8"/>
          <!-- Palms facing in arrows -->
          <path d="M93 24 L101 24 M98 21 L101 24 L98 27" stroke="#1A73E8" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M127 24 L119 24 M122 21 L119 24 L122 27" stroke="#1A73E8" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Arms & torso -->
          <path d="M85 32 L85 60 L96 60" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M135 32 L135 60 L124 60" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="110" cy="44" r="8.5" stroke="#202124" stroke-width="2"/>
          <path d="M96 60 L124 60 L118 98 L102 98 Z" fill="#E8F0FE" stroke="#1A73E8" stroke-width="2"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">PALMS FACING IN · ELBOWS FORWARD</text>
        `,
        inclinePress: `
          <!-- Floor & 30 deg angle arc -->
          <line x1="30" y1="98" x2="190" y2="98" stroke="#DADCE0" stroke-width="2"/>
          <path d="M80 98 A26 26 0 0 0 75 84" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="2 2"/>
          <text x="86" y="92" font-family="JetBrains Mono" font-size="9" fill="#1A73E8">30°</text>
          <!-- Incline bench -->
          <line x1="50" y1="98" x2="112" y2="62" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="112" y1="62" x2="148" y2="82" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Lifter torso & head -->
          <circle cx="116" cy="49" r="7.5" stroke="#202124" stroke-width="2"/>
          <!-- Vertical press path -->
          <line x1="102" y1="22" x2="102" y2="58" stroke="#1A73E8" stroke-width="2" stroke-dasharray="3 3"/>
          <path d="M98 28 L102 22 L106 28" stroke="#1A73E8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Dumbbell / Bar -->
          <rect x="88" y="16" width="28" height="7" rx="3" fill="#1A73E8"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">30° BENCH · VERTICAL FOREARMS</text>
        `,
        latPulldown: `
          <!-- Pulley & Cable -->
          <circle cx="110" cy="14" r="5" stroke="#202124" stroke-width="2"/>
          <line x1="110" y1="19" x2="110" y2="38" stroke="#1A73E8" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Handle -->
          <line x1="84" y1="38" x2="136" y2="38" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <!-- Downward arrow -->
          <path d="M110 43 L110 56 M106 52 L110 56 L114 52" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <!-- Seated torso (slight lean back) -->
          <circle cx="106" cy="64" r="7.5" stroke="#202124" stroke-width="2"/>
          <path d="M104 72 L96 100 L128 100" stroke="#5F6368" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="110" y="115" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">FULL STRETCH TOP · PULL TO UPPER CHEST</text>
        `,
        flatPress: `
          <!-- Flat bench / Machine back pad -->
          <line x1="42" y1="86" x2="172" y2="86" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="60" y1="86" x2="60" y2="102" stroke="#DADCE0" stroke-width="2.5"/>
          <line x1="154" y1="86" x2="154" y2="102" stroke="#DADCE0" stroke-width="2.5"/>
          <!-- Head & Torso -->
          <circle cx="62" cy="74" r="7.5" stroke="#202124" stroke-width="2"/>
          <line x1="72" y1="78" x2="124" y2="78" stroke="#5F6368" stroke-width="4" stroke-linecap="round"/>
          <!-- Press path -->
          <line x1="94" y1="26" x2="94" y2="72" stroke="#1A73E8" stroke-width="2" stroke-dasharray="3 3"/>
          <path d="M90 32 L94 26 L98 32" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <rect x="78" y="20" width="32" height="7" rx="3" fill="#1A73E8"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">SCAPULAE RETRACTED · 45° ELBOW TUCK</text>
        `,
        lateralRaise: `
          <!-- Standing figure -->
          <circle cx="110" cy="26" r="8" stroke="#202124" stroke-width="2"/>
          <path d="M98 42 L122 42 L117 88 L103 88 Z" fill="#F8F9FA" stroke="#5F6368" stroke-width="2"/>
          <!-- Raised arms to shoulder height -->
          <line x1="98" y1="45" x2="46" y2="48" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="122" y1="45" x2="174" y2="48" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Dumbbells -->
          <rect x="40" y="43" width="6" height="10" rx="2" fill="#202124"/>
          <rect x="174" y="43" width="6" height="10" rx="2" fill="#202124"/>
          <!-- Arc motion lines -->
          <path d="M52 84 A48 48 0 0 1 46 54" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <path d="M168 84 A48 48 0 0 0 174 54" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="110" y="109" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">30° SCAPULAR PLANE · LEAD WITH ELBOWS</text>
        `,
        overheadTri: `
          <!-- Torso & Head -->
          <circle cx="112" cy="48" r="8" stroke="#202124" stroke-width="2"/>
          <line x1="112" y1="56" x2="108" y2="96" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Upper arm fixed overhead -->
          <line x1="112" y1="60" x2="106" y2="26" stroke="#202124" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Forearm extending -->
          <line x1="106" y1="26" x2="146" y2="20" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Extension arc -->
          <path d="M84 44 A28 28 0 0 1 136 18" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <!-- Cable line -->
          <line x1="54" y1="88" x2="84" y2="44" stroke="#DADCE0" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">ELBOWS HIGH · DEEP LONG-HEAD STRETCH</text>
        `,
        rdl: `
          <!-- Floor -->
          <line x1="30" y1="100" x2="190" y2="100" stroke="#DADCE0" stroke-width="2"/>
          <!-- Slight knee bend & hinged torso -->
          <path d="M112 100 L118 74 L94 56 L148 44" stroke="#202124" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="158" cy="41" r="7.5" stroke="#202124" stroke-width="2"/>
          <!-- Horizontal hip push arrow -->
          <path d="M86 56 L62 56 M68 52 L62 56 L68 60" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <!-- Bar close to shins -->
          <line x1="132" y1="48" x2="128" y2="82" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="128" cy="84" r="6" fill="#E8F0FE" stroke="#1A73E8" stroke-width="2"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">PUSH HIPS BACK · BAR SKIMS SHINS</text>
        `,
        splitSquat: `
          <!-- Floor & Rear Bench -->
          <line x1="25" y1="100" x2="195" y2="100" stroke="#DADCE0" stroke-width="2"/>
          <rect x="44" y="72" width="32" height="28" rx="3" fill="#F8F9FA" stroke="#DADCE0" stroke-width="2"/>
          <!-- Rear leg elevated, front leg bent 90 deg -->
          <path d="M74 72 L96 86 L108 58 L138 68 L138 100" stroke="#202124" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Slight forward torso lean for glute bias -->
          <line x1="108" y1="58" x2="118" y2="30" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="122" cy="21" r="7" stroke="#202124" stroke-width="2"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">SLIGHT FORWARD LEAN · DRIVE FRONT HEEL</text>
        `,
        legCurl: `
          <!-- Machine Pad -->
          <line x1="46" y1="56" x2="128" y2="56" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Thigh & Lower leg curling -->
          <line x1="68" y1="50" x2="128" y2="50" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="128" y1="50" x2="144" y2="90" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <!-- Curl arc -->
          <path d="M168 62 A42 42 0 0 1 146 92" stroke="#1A73E8" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="144" cy="90" r="4.5" fill="#1A73E8"/>
          <text x="110" y="112" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">LOCK HIPS DOWN · 2–3s ECCENTRIC</text>
        `,
        calfRaise: `
          <!-- Step block -->
          <rect x="76" y="84" width="68" height="16" rx="2" fill="#F8F9FA" stroke="#202124" stroke-width="2"/>
          <!-- Vertical leg & foot on edge -->
          <line x1="112" y1="24" x2="112" y2="74" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Foot stretched down vs raised -->
          <path d="M112 74 L132 84" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <!-- Up/down range arrow -->
          <path d="M154 58 L154 88 M150 62 L154 58 L158 62 M150 84 L154 88 L158 84" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">2s PAUSE AT BOTTOM STRETCH · FULL PEAK</text>
        `,
        hangingLegRaise: `
          <!-- Bar -->
          <line x1="60" y1="18" x2="160" y2="18" stroke="#202124" stroke-width="3" stroke-linecap="round"/>
          <!-- Hanging body -->
          <line x1="94" y1="18" x2="94" y2="66" stroke="#5F6368" stroke-width="3" stroke-linecap="round"/>
          <circle cx="94" cy="34" r="7" stroke="#202124" stroke-width="2"/>
          <!-- Legs curling up -->
          <path d="M94 66 L142 54" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <path d="M104 96 A44 44 0 0 0 144 58" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">CURL PELVIS UP · NO SWINGING</text>
        `,
        ohp: `
          <!-- 80 deg bench -->
          <line x1="78" y1="98" x2="88" y2="42" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="78" y1="98" x2="132" y2="98" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Lifter -->
          <circle cx="102" cy="48" r="7.5" stroke="#202124" stroke-width="2"/>
          <line x1="100" y1="56" x2="94" y2="92" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Press up path -->
          <line x1="108" y1="18" x2="108" y2="54" stroke="#1A73E8" stroke-width="2" stroke-dasharray="3 2"/>
          <path d="M104 24 L108 18 L112 24" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <rect x="96" y="12" width="24" height="6" rx="2" fill="#1A73E8"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">80° BENCH · ELBOWS SLIGHTLY FORWARD</text>
        `,
        chestRow: `
          <!-- Chest Pad -->
          <line x1="126" y1="98" x2="146" y2="46" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Torso leaning on pad -->
          <circle cx="152" cy="34" r="7.5" stroke="#202124" stroke-width="2"/>
          <line x1="142" y1="46" x2="120" y2="92" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Horizontal pull arrow -->
          <line x1="74" y1="62" x2="122" y2="62" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M84 58 L74 62 L84 66" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">FULL PROTRACTION · SQUEEZE SHOULDER BLADES</text>
        `,
        inclineCurl: `
          <!-- 45 deg bench -->
          <line x1="68" y1="98" x2="122" y2="48" stroke="#202124" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="128" cy="36" r="7.5" stroke="#202124" stroke-width="2"/>
          <!-- Arm hanging behind torso -->
          <line x1="112" y1="54" x2="112" y2="86" stroke="#5F6368" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Forearm curling up -->
          <line x1="112" y1="86" x2="142" y2="72" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M126 94 A22 22 0 0 0 144 74" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">ARMS BEHIND TORSO · ELBOWS PINNED</text>
        `,
        ropePushdown: `
          <!-- Cable from top -->
          <line x1="110" y1="12" x2="110" y2="48" stroke="#DADCE0" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Lifter torso -->
          <circle cx="84" cy="32" r="7.5" stroke="#202124" stroke-width="2"/>
          <line x1="84" y1="40" x2="84" y2="96" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Upper arm pinned, forearm pushing down -->
          <line x1="84" y1="48" x2="88" y2="72" stroke="#202124" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="88" y1="72" x2="116" y2="88" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Downward arc -->
          <path d="M118 54 A30 30 0 0 1 118 86" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">ELBOWS PINNED · FLARE ROPE AT BOTTOM</text>
        `,
        squat: `
          <!-- Floor -->
          <line x1="30" y1="100" x2="190" y2="100" stroke="#DADCE0" stroke-width="2"/>
          <!-- Squatting figure -->
          <circle cx="116" cy="30" r="7.5" stroke="#202124" stroke-width="2"/>
          <path d="M110 38 L92 70 L126 74 L120 100" stroke="#202124" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Bar on upper back -->
          <circle cx="108" cy="40" r="5" fill="#1A73E8"/>
          <!-- Vertical bar path -->
          <line x1="108" y1="46" x2="108" y2="98" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">MID-FOOT BAR PATH · CONTROLLED DEPTH</text>
        `,
        hipThrust: `
          <!-- Bench & Floor -->
          <rect x="40" y="64" width="30" height="36" rx="3" fill="#F8F9FA" stroke="#DADCE0" stroke-width="2"/>
          <line x1="25" y1="100" x2="195" y2="100" stroke="#DADCE0" stroke-width="2"/>
          <!-- Tabletop bridge -->
          <circle cx="62" cy="54" r="7" stroke="#202124" stroke-width="2"/>
          <path d="M70 64 L138 64 L138 100" stroke="#202124" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Barbell on hips -->
          <circle cx="108" cy="58" r="6" fill="#E8F0FE" stroke="#1A73E8" stroke-width="2"/>
          <!-- Upward hip drive arrow -->
          <path d="M108 86 L108 72 M104 76 L108 72 L112 76" stroke="#1A73E8" stroke-width="2" stroke-linecap="round"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">VERTICAL SHINS · 1s PAUSE AT LOCKOUT</text>
        `,
        walkingLunge: `
          <!-- Floor -->
          <line x1="25" y1="100" x2="195" y2="100" stroke="#DADCE0" stroke-width="2"/>
          <!-- Stride -->
          <path d="M74 100 L86 84 L106 58 L138 72 L138 100" stroke="#202124" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="58" x2="110" y2="30" stroke="#1A73E8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="110" cy="21" r="7" stroke="#202124" stroke-width="2"/>
          <text x="110" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">LONG STRIDE · SOFT BACK-KNEE TOUCH</text>
        `,
        rearDelt: `
          <!-- Top-down view of shoulders & arms pulling wide -->
          <ellipse cx="110" cy="64" rx="22" ry="12" fill="#F8F9FA" stroke="#5F6368" stroke-width="2"/>
          <circle cx="110" cy="64" r="7" stroke="#202124" stroke-width="2"/>
          <!-- Wide pull arms -->
          <line x1="90" y1="62" x2="46" y2="48" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="130" y1="62" x2="174" y2="48" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Sweep arcs -->
          <path d="M84 26 A46 46 0 0 0 46 46" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <path d="M136 26 A46 46 0 0 1 174 46" stroke="#1A73E8" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="110" y="106" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">SWEEP WIDE · KEEP TRAPS RELAXED</text>
        `,
        hammerCurl: `
          <!-- Standing figure -->
          <circle cx="88" cy="28" r="7.5" stroke="#202124" stroke-width="2"/>
          <line x1="88" y1="36" x2="88" y2="96" stroke="#5F6368" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Upper arm vertical, forearm curling with neutral thumb-up grip -->
          <line x1="88" y1="46" x2="88" y2="76" stroke="#202124" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="88" y1="76" x2="126" y2="58" stroke="#1A73E8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Cable -->
          <line x1="146" y1="98" x2="126" y2="58" stroke="#DADCE0" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="110" y="113" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#5F6368">THUMBS-UP NEUTRAL GRIP · FULL CONTROL</text>
        `
      };

      return baseOpen + (diagrams[type] || diagrams.inclinePress) + baseClose;
    }

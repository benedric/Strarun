import type { ArticleCategory, GuideArticle } from '../types/runningGuide'

export const ARTICLE_CATEGORIES: readonly ArticleCategory[] = [
  {
    id: 'race-strategy',
    name: 'Race Strategy',
    description: 'Split planning, pacing discipline, and race execution tactics.',
    badgeVariant: 'primary',
  },
  {
    id: 'tempo-training',
    name: 'Tempo & Training',
    description: 'Structuring easy runs, long runs, tempo efforts, and intervals.',
    badgeVariant: 'neutral',
  },
  {
    id: 'hydration-nutrition',
    name: 'Hydration & Nutrition',
    description: 'Practical fueling and fluid habits tested during training.',
    badgeVariant: 'success',
  },
  {
    id: 'energy-gels',
    name: 'Energy Gels',
    description: 'Understanding carbohydrate gels and practicing race-day fueling.',
    badgeVariant: 'warning',
  },
  {
    id: 'running-technique',
    name: 'Running Technique',
    description: 'Posture, cadence, and relaxed breathing cues for efficiency.',
    badgeVariant: 'neutral',
  },
  {
    id: 'injury-prevention',
    name: 'Injury Prevention',
    description: 'General education on recovery habits and early warning signs.',
    badgeVariant: 'danger',
  },
  {
    id: 'race-preparation',
    name: 'Race Preparation',
    description: 'Taper week structure, race kit organization, and start-line calm.',
    badgeVariant: 'warning',
  },
] as const

export const GUIDE_ARTICLES: readonly GuideArticle[] = [
  // 1. Race Strategy
  {
    id: 'understanding-negative-split',
    title: 'Understanding Negative Split Pacing',
    category: 'race-strategy',
    shortDescription:
      'Learn how opening slightly slower than average target pace helps conserve energy for a stronger closing half.',
    readingTimeMinutes: 4,
    featured: true,
    sections: [
      {
        heading: 'What a Negative Split Means',
        paragraphs: [
          'A negative split occurs when you complete the second half of a race faster than the first half. Rather than chasing time in the opening kilometers when adrenaline is high, you settle into a controlled rhythm that protects your energy reserves.',
          'For distances from 10K to the marathon, starting just a few seconds per kilometer slower than your overall target average can make late-race pacing feel more manageable.',
        ],
      },
      {
        heading: 'Executing the Transition Smoothly',
        paragraphs: [
          'A practical negative split does not require a sudden surge at halfway. Instead, aim for a gradual shift after the opening third of the race, easing onto goal pace through the middle segments and letting effort build only when the finish is within reach.',
          'Course hills, wind, and temperature should always guide your effort. On hilly routes, holding steady effort up climbs often works better than forcing identical stopwatch splits.',
        ],
      },
    ],
    keyTakeaways: [
      'Open the first 20-30% of the race at a controlled, slightly conservative pace.',
      'Shift gradually toward target pace instead of accelerating abruptly.',
      'Adjust split expectations for wind, heat, and elevation changes.',
    ],
  },
  {
    id: 'how-to-run-even-split',
    title: 'How to Run an Even Split',
    category: 'race-strategy',
    shortDescription:
      'Build steady pacing discipline from kilometer one to the finish line on flat road courses.',
    readingTimeMinutes: 3,
    sections: [
      {
        heading: 'Why Even Pacing Works on Flat Courses',
        paragraphs: [
          'Even-split pacing keeps your speed close to your target average pace across every kilometer. By avoiding early surges, you reduce unnecessary spikes in fatigue during the opening half.',
          'It is also one of the simplest strategies to monitor on race day because every checkpoint follows a single predictable pace reference.',
        ],
      },
      {
        heading: 'Practicing Pace Control in Training',
        paragraphs: [
          'Use steady aerobic runs and short race-pace segments in training to learn what your target pace feels like without staring continuously at a watch.',
          'Check splits at 5 km milestones rather than reacting to minor second-to-second fluctuations.',
        ],
      },
    ],
    keyTakeaways: [
      'Lock onto one realistic target pace suited to your recent training.',
      'Treat the first kilometer as a discipline check against starting too fast.',
      'Evaluate pacing over 3-5 km blocks instead of overcorrecting every few seconds.',
    ],
  },

  // 2. Tempo & Training
  {
    id: 'what-is-a-tempo-run',
    title: 'What Is a Tempo Run?',
    category: 'tempo-training',
    shortDescription:
      'Understand the purpose of comfortably hard sustained runs and how to structure them safely.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Defining Tempo Effort',
        paragraphs: [
          'A tempo run is a sustained effort performed at a comfortably hard intensity. You should feel focused and working steadily, able to speak only a few short words at a time rather than holding a full conversation.',
          'Tempo sessions bridge the gap between easy aerobic mileage and short, fast interval work, helping runners practice holding rhythm under controlled fatigue.',
        ],
      },
      {
        heading: 'Structuring a Practical Tempo Session',
        paragraphs: [
          'Begin with 10 to 15 minutes of easy jogging so your legs and breathing settle before the main block. Run the tempo segment smoothly for 15 to 30 minutes depending on your current experience, then finish with 10 minutes of easy cooldown.',
          'Avoid turning a tempo run into an all-out race. Finishing with the sense that you could hold the pace a little longer is usually a sign of well-judged pacing.',
        ],
      },
    ],
    keyTakeaways: [
      'Always sandwich tempo blocks between an easy warm-up and cooldown.',
      'Target a focused, sustainable effort rather than maximum speed.',
      'Scale tempo duration gradually as your weekly consistency improves.',
    ],
  },
  {
    id: 'easy-run-vs-long-run',
    title: 'Easy Run vs Long Run',
    category: 'tempo-training',
    shortDescription:
      'Clarify the distinct roles of daily easy runs and weekly long runs inside a balanced schedule.',
    readingTimeMinutes: 3,
    sections: [
      {
        heading: 'The Role of Easy Runs',
        paragraphs: [
          'Easy runs form the backbone of weekly volume. Running at a genuinely conversational pace lets you accumulate consistent mileage while leaving your legs fresh enough for key quality sessions.',
          'When easy days creep too fast, fatigue carries over and makes tempo or long-run pacing harder to sustain.',
        ],
      },
      {
        heading: 'The Role of the Weekly Long Run',
        paragraphs: [
          'The long run extends your time on feet at a controlled aerobic effort. It helps you build endurance, practice hydration and fueling habits, and get comfortable maintaining form late in a session.',
          'Start the opening kilometers conservatively so the final stretch stays smooth and upright.',
        ],
      },
    ],
    keyTakeaways: [
      'Keep easy days genuinely conversational so recovery stays on track.',
      'Use long runs to build time on feet and rehearse race-day fueling.',
      'Balance hard and easy days rather than making every run moderate.',
    ],
  },

  // 3. Hydration & Nutrition
  {
    id: 'hydration-before-running',
    title: 'Hydration Habits Before and During Runs',
    category: 'hydration-nutrition',
    shortDescription:
      'Practical hydration awareness tailored to weather, sweat rate, and individual comfort.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Starting Adequately Hydrated',
        paragraphs: [
          'Good race hydration begins with steady fluid intake throughout the day before your run rather than drinking large volumes right before the start line. Arriving comfortably hydrated reduces the need to catch up early in the race.',
          'Fluid needs vary widely based on body size, sweat rate, humidity, and temperature, so there is no single volume that fits every runner.',
        ],
      },
      {
        heading: 'Listening to Thirst and Conditions',
        paragraphs: [
          'On longer or warmer sessions, taking small sips at regular aid stations is usually easier on the stomach than gulping large amounts infrequently.',
          'Practice drinking while jogging during long training runs so you know what volume and timing feel comfortable for your stomach.',
        ],
      },
    ],
    keyTakeaways: [
      'Sip fluids consistently the day before rather than overdrinking at the start.',
      'Adjust fluid intake for heat, humidity, and personal sweat rate.',
      'Practice drinking on the move during training runs.',
    ],
    safetyNote:
      'Hydration needs differ significantly from person to person. Test your fluid plan during training and avoid forcing excessive water intake beyond your personal comfort.',
  },
  {
    id: 'what-to-eat-before-race-day',
    title: 'What to Eat Before a Long Run or Race',
    category: 'hydration-nutrition',
    shortDescription:
      'Choose familiar, easy-to-digest pre-run meals that keep stomach comfort predictable.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Prioritize Familiarity Over Novelty',
        paragraphs: [
          'Race morning is not the time to experiment with unfamiliar breakfast items, heavy sauces, or high-fiber meals. Stick to simple carbohydrate-focused foods you have already tested before long training runs.',
          'Common options many runners tolerate well include toast, bananas, oatmeal, or rice, adjusted in portion size and timing to match your digestion.',
        ],
      },
      {
        heading: 'Timing Your Pre-Run Meal',
        paragraphs: [
          'Eating a moderate meal 2 to 3 hours before the start gives your stomach time to settle. If you prefer a smaller snack closer to the start, keep it light and simple.',
          'Track how different meal timings feel during weekend long runs so race morning follows a proven routine.',
        ],
      },
    ],
    keyTakeaways: [
      'Never introduce untested foods on race morning.',
      'Favor simple, familiar carbohydrates that digest comfortably for you.',
      'Rehearse both meal choice and timing before long training runs.',
    ],
    safetyNote:
      'Individual dietary needs and tolerances vary. Adjust food choices and timing based on your own training experience or guidance from a qualified nutrition professional.',
  },

  // 4. Energy Gels
  {
    id: 'what-are-energy-gels',
    title: 'What Are Energy Gels and How Do Runners Use Them?',
    category: 'energy-gels',
    shortDescription:
      'An introduction to concentrated carbohydrate gels, textures, and why testing them in training matters.',
    readingTimeMinutes: 3,
    sections: [
      {
        heading: 'Purpose of Energy Gels',
        paragraphs: [
          'Energy gels are portable packets of easily accessible carbohydrates designed for endurance runs lasting longer than roughly an hour. They offer a compact way to carry fuel without chewing solid food at race pace.',
          'Formulations vary in thickness, flavor, sodium content, and whether they include caffeine or require extra water.',
        ],
      },
      {
        heading: 'Choosing a Gel That Suits You',
        paragraphs: [
          'Some runners prefer thinner isotonic gels that go down easily without water, while others prefer thicker gels paired with a few sips at an aid station.',
          'Because stomach comfort varies widely, test one brand and flavor at a time during training before committing to it for a race.',
        ],
      },
    ],
    keyTakeaways: [
      'Gels provide portable carbohydrates for longer endurance runs.',
      'Check whether a gel requires water and whether it contains caffeine.',
      'Always test your chosen gel during training runs first.',
    ],
    safetyNote:
      'Energy gel timing and tolerance are highly individual. Practice your fueling strategy during long training runs rather than adopting an untested schedule on race day.',
  },
  {
    id: 'practicing-fueling-during-long-runs',
    title: 'How to Practice Fueling During Long Runs',
    category: 'energy-gels',
    shortDescription:
      'Build a repeatable fueling routine in training so taking gels at race pace feels automatic.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Rehearse Timing Before You Feel Depleted',
        paragraphs: [
          'Many runners find that starting their fueling plan before energy drops noticeably makes late kilometers steadier. Rather than copying a rigid universal schedule, use your long runs to test intervals that match your pace, duration, and stomach comfort.',
          'Practice opening packets while moving and pairing standard gels with small sips of water.',
        ],
      },
      {
        heading: 'Keep Simple Fueling Notes',
        paragraphs: [
          'After each long run, note which gel you took, when you took it, and how your stomach and energy felt afterward. Two or three successful rehearsals give you a reliable race-day routine.',
        ],
      },
    ],
    keyTakeaways: [
      'Test fueling timing and water pairing across multiple long runs.',
      'Practice carrying and opening packets at your planned race pace.',
      'Adjust your fueling plan based on personal comfort, not a one-size-fits-all chart.',
    ],
    safetyNote:
      'Carbohydrate intake needs differ by duration, intensity, and individual digestive tolerance. Test any fueling plan gradually during training.',
  },

  // 5. Running Technique
  {
    id: 'proper-running-posture',
    title: 'Proper Running Posture and Relaxation Cues',
    category: 'running-technique',
    shortDescription:
      'Simple upright posture and upper-body relaxation cues that help preserve form when tired.',
    readingTimeMinutes: 3,
    sections: [
      {
        heading: 'Tall Posture Without Stiffness',
        paragraphs: [
          'Running tall with your gaze directed ahead rather than down at your shoes helps keep your hips aligned and your breathing open. Avoid hinging forward sharply at the waist as fatigue builds.',
          'Think of a light, relaxed alignment from ankles through hips and shoulders rather than forcing a rigid posture.',
        ],
      },
      {
        heading: 'Relaxed Shoulders and Compact Arm Swing',
        paragraphs: [
          'Check in periodically during a run: drop your shoulders away from your ears, unclench your jaw and hands, and let your arms swing forward and back naturally rather than crossing tightly in front of your chest.',
        ],
      },
    ],
    keyTakeaways: [
      'Keep your gaze forward and maintain a tall, relaxed torso.',
      'Drop tense shoulders and keep hands lightly cupped, not clenched.',
      'Use brief form check-ins during the second half of long runs.',
    ],
  },
  {
    id: 'understanding-running-cadence',
    title: 'Understanding Running Cadence and Stride',
    category: 'running-technique',
    shortDescription:
      'How light, quick footstrikes beneath your center of mass can support smoother running mechanics.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Cadence Is Individual, Not One Magic Number',
        paragraphs: [
          'Cadence refers to the number of steps you take per minute. While numbers like 170 to 180 steps per minute are often mentioned as broad examples, comfortable cadence naturally varies with height, leg length, terrain, and running speed.',
          'Instead of chasing an exact target overnight, focus on avoiding heavy overstriding where your foot lands far in front of your knee.',
        ],
      },
      {
        heading: 'Making Gradual Adjustments',
        paragraphs: [
          'If your stride feels heavy or loud, try shortening your step slightly and landing more softly beneath your hips for brief 1-2 minute segments during easy runs.',
        ],
      },
    ],
    keyTakeaways: [
      'Comfortable cadence varies with individual build and running speed.',
      'Aim for light footstrikes landing beneath your hips rather than overstriding.',
      'Introduce any form cues gradually rather than forcing sudden changes.',
    ],
  },

  // 6. Injury Prevention
  {
    id: 'importance-of-recovery',
    title: 'Why Recovery Days Support Consistent Training',
    category: 'injury-prevention',
    shortDescription:
      'General guidance on balancing training stress with sleep, rest days, and gradual load progression.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Adaptation Happens Between Hard Sessions',
        paragraphs: [
          'Training provides the stimulus, while rest, sleep, and easy days give your muscles, tendons, and joints time to adapt. Skipping recovery frequently leads to lingering fatigue that reduces workout quality.',
          'Scheduling at least one dedicated rest or light mobility day each week helps keep training sustainable across a multi-week build.',
        ],
      },
      {
        heading: 'Progressing Weekly Volume Gradually',
        paragraphs: [
          'Sudden jumps in weekly mileage or intensity are a common trigger for training setbacks. Increasing load conservatively and including lighter cutback weeks gives tissues time to keep up with aerobic fitness.',
        ],
      },
    ],
    keyTakeaways: [
      'Treat sleep and rest days as active parts of your training plan.',
      'Avoid abrupt spikes in both weekly mileage and speed work at the same time.',
      'Use lighter recovery weeks during longer race builds.',
    ],
    safetyNote:
      'This article provides general educational information only and is not medical advice. If you experience severe, persistent, or worsening pain, stop running and consult a qualified healthcare professional.',
  },
  {
    id: 'recognizing-training-warning-signs',
    title: 'How to Recognize Early Warning Signs During Training',
    category: 'injury-prevention',
    shortDescription:
      'Learn the general difference between normal workout soreness and pain that warrants rest or medical evaluation.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Normal Fatigue vs Warning Signs',
        paragraphs: [
          'Mild, symmetrical muscle fatigue after a harder run or long session typically eases within a couple of days of easy movement and rest. By contrast, sharp, localized, or one-sided pain that worsens as you run or alters your stride deserves immediate attention.',
          'Swelling, pain at rest, or discomfort that persists from run to run are signals to pause training rather than pushing through.',
        ],
      },
      {
        heading: 'Taking a Conservative Step Back',
        paragraphs: [
          'Taking a few unplanned rest days early is far less disruptive than ignoring symptoms until they sideline you for weeks. When in doubt, prioritize long-term health over a single workout.',
        ],
      },
    ],
    keyTakeaways: [
      'Do not run through sharp, localized pain or discomfort that alters your stride.',
      'Distinguish general mild muscle tiredness from persistent joint or bone pain.',
      'Seek professional medical evaluation whenever pain is severe, persistent, or worsening.',
    ],
    safetyNote:
      'General educational guidance only. STRARUN does not provide medical diagnosis or promise injury recovery. Consult a licensed healthcare professional or sports physiotherapist for persistent, severe, or worsening pain.',
  },

  // 7. Race Preparation
  {
    id: 'race-week-preparation-guide',
    title: 'Race Week Preparation Guide',
    category: 'race-preparation',
    shortDescription:
      'Stay sharp during the final seven days by trimming volume, resting well, and keeping logistics simple.',
    readingTimeMinutes: 4,
    sections: [
      {
        heading: 'Trusting the Taper',
        paragraphs: [
          'During race week, reducing overall running volume while keeping a few short, relaxed runs helps shed accumulated fatigue without losing rhythm. Resist the urge to squeeze in extra hard workouts to test fitness.',
          'Prioritize consistent sleep throughout the week, especially two nights before the race when pre-race nerves are lower.',
        ],
      },
      {
        heading: 'Simplifying Race Logistics',
        paragraphs: [
          'Confirm race kit pickup times, start corral details, transport, and weather forecasts by H-1 so race morning requires minimal decision-making.',
        ],
      },
    ],
    keyTakeaways: [
      'Reduce weekly volume during race week and avoid last-minute hard tests.',
      'Focus on steady sleep across the entire week, not only the final night.',
      'Finalize transport, gear, and start-line logistics the day before.',
    ],
  },
  {
    id: 'what-to-pack-for-race-day',
    title: 'What to Pack for Race Day',
    category: 'race-preparation',
    shortDescription:
      'A practical flat-lay approach to organizing tested shoes, apparel, bib, and post-race comfort items.',
    readingTimeMinutes: 3,
    sections: [
      {
        heading: 'Race Kit Essentials',
        paragraphs: [
          'Lay out your entire running outfit the evening before: broken-in shoes, tested socks, shorts or tights, race singlet or shirt, race bib, and safety pins or a race belt. Avoid wearing brand-new shoes or untested socks on race day.',
          'Check the morning forecast so you can pack sunscreen, a cap, or a light layer for waiting in the start area.',
        ],
      },
      {
        heading: 'Post-Race Bag Items',
        paragraphs: [
          'Pack a dry shirt, comfortable sandals or slip-on shoes, a small towel, water, and a simple post-race snack in your drop bag so you can warm up and recover comfortably after crossing the finish line.',
        ],
      },
    ],
    keyTakeaways: [
      'Use only shoes, socks, and apparel already tested in training.',
      'Prepare your bib, pins, and hydration the night before.',
      'Pack dry post-race clothing and recovery essentials in advance.',
    ],
  },
] as const

export function getCategoryById(id: ArticleCategory['id']): ArticleCategory {
  return (
    ARTICLE_CATEGORIES.find((cat) => cat.id === id) ?? ARTICLE_CATEGORIES[0]
  )
}

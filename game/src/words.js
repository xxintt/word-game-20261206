// words.js — the word list, letter values, and letter drawing.
// Word Well ships its own small dictionary: only words in WORDS score.
// Every word here is a common English word, 3 to 8 letters long.

export const WORDS = new Set(
  (
    // 3 letters
    'ace act add age ago aid aim air ale all amp and ant ape apt arc are arm art ash ask ate awe axe ' +
    'bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy ' +
    'cab can cap car cat cod cog con cop cow coy cry cup cut dab dam day den dew did die dig dim dip ' +
    'dog dot dry dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fee few fig fin fir ' +
    'fit fix flu fly fog for fox fun gap gas gem get gig gin got gum gun gut guy hat hay hen her hey ' +
    'hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion jam jar jaw joy jug ' +
    'jut keg ken key kid kin kit lab lad lag lap law lay leg let lid lie lip lit log lot low mad man ' +
    'map mat may men met mix mob mom mop mud mug mum nap net new nil nod nor not now nut oak oar oat ' +
    'odd off oil old one opt orb ore our out owl own pad pan par pat paw pay pea pen per pet pie pig ' +
    'pin pit pod pop pot pro pry pub pun pup put rag ram ran rap rat raw ray red rib rid rig rim rip ' +
    'rob rod rot row rub rug rum run rut sad sag sap sat saw say sea see set sew she shy sin sip sir ' +
    'sit six ski sky sly sob sod son sow soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten ' +
    'the tie tin tip toe ton top tow toy try tub tug two use van vat vet via vow war was wax way web ' +
    'wed wet who why wig win wit wok won yak yam yap yaw yes yet you zip zoo ' +
    // 4 letters
    'able acid aged aide airy also area army atom aunt auto away axle baby back bake ball band bank ' +
    'bare bark barn base bash bath beam bean bear beat beef beer been bell belt bend bent best beta ' +
    'bike bill bind bird bite bits blew blog blow blue blur boar boat body boil bold bolt bomb bond ' +
    'bone book boom boot bore born boss both bout bowl bulk bull bump burn bury bush busy butt buzz ' +
    'cage cake calf call calm came camp cane cape card care carp cart case cash cast cave cell cent ' +
    'chap char chat chef chew chin chip chop cite city clad clam clan clap claw clay clip club clue ' +
    'coal coat code coil coin cold colt comb come cone cook cool cope copy cord core cork corn cost ' +
    'cozy crab crew crib crop crow cube cue cuff cult cup cake cure curl cute cut dawn dare dark dart ' +
    'dash data date dawn daze deal dear debt deck deed deep deer defy demo dent deny desk dial dice ' +
    'died diet digs dime dine ding dirt dish dive dock does dogs doll dome done doom door dose dot ' +
    'down drag draw drew drip drop drum dual duck dude due dull dump dust duty each earl earn ears ' +
    'ease east easy eats echo edge edit eels eggs else emit ends epic era even ever evil exam exit ' +
    'face fact fade fail fair fall fame fang fans fare farm fast fate fawn fear feat feed feel feet ' +
    'fell felt fern few fife file fill film find fine fins fire firm fish fist fit fix flag flap flat ' +
    'flea fled flee flex flip flow foam foil fold folk fond font food fool foot ford fore fork form ' +
    'fort foul four fowl free frog from fuel full fund funk fury fuss gain gala gale game gap gaps ' +
    'gasp gate gave gaze gear gem gems gene gent germ gift girl give glad glam glen glow glue goal ' +
    'goat goes gold golf gone good gown grab gram gray grid grim grin grip grit grow grub gulf gull ' +
    'gums guns gush guts guys gym habit hail hair half hall halo halt hand hang hard harm harp hash ' +
    'hat hats haul have hawk haze head heal hear heat heel held hell helm help herb herd hero hers ' +
    'hide high hike hill hint hire hiss hits hive hoax hold hole holy home hone honk hood hoof hook ' +
    'hope horn hose host hour huge hull hump hunt hurl hurt hush hut hype icon idea idle inch into ' +
    'iron isle item jazz jeep jerk jest jets jewel jobs join joke jump junk jury just keen keep kept ' +
    'kick kids kind king kiss kite knee knew knit knot know lab labs lace lack ladder lady laid lake ' +
    'lamb lamp land lane lap laps large lark lash last late laugh lava lawn law laws lay lays lazy ' +
    'lead leaf leak lean leap learn lease least leather leave led left leg legs lend lens lent less ' +
    'let lets liar lice lick lid lids lie lies life lift like lily limb lime line link lion lip lips ' +
    'list lit lite live load loaf loan lock log logs lone long look loom loop loose lord lose loss ' +
    'lost lot lots loud love low lows luck lump lunch lung lure lush lust maid mail main make male ' +
    'mall malt mama man mane many map maps march mare mark mars mart mask mass mast mat mats mate ' +
    'math maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal meter ' +
    'mice mild mile milk mill mind mine mint mint miss mist mite mix moan mock mode mold mole moll ' +
    'mom moms monk mood moon moor mop more morn moss most moth move much mud mug mule mull mum muse ' +
    'mush must mute myth nail name nap nape near neat neck need nerd nest net nets new news next ' +
    'nice nick night nine node none noon norm nose noses not note noun nude null numb nuts oak oaks ' +
    'oar oath oats obey odds off oils old omit once one ones only onto open opt oral orbit ore ores ' +
    'ours out oven over owe owl owls own owns pace pack pact pad pads page paid pain pair pale palm ' +
    'pan pane pants pant papa par park part pass past pat path pats paw paws pay pays pea peak pear ' +
    'peas peat peck peek peel peep peer peg pen pens pep per perk pet pets pew pick pie pies pig ' +
    'pile pin pine pink pins pint pipe pit pits pity plan plant plate play plea plot plug plum plus ' +
    'pod pods poem poet poke pole poll pond pool poor pop pope pore pork port pose post pot pots ' +
    'pound pour pout pray prep prey price pride prime print prior prism prize pro prod prom prop ' +
    'proud prove prow pub puff pull pulp pulse pump punch pure purr push put puts quack quaint ' +
    'quake queen queer quest quick quiet quilt quit quite quiz race rack rage raid rail rain raise ' +
    'rake ram ramp ran ranch range rank rant rap rare rat rate rats raw ray rays react read real ' +
    'ream reap rear red redo reed reel refer reign rein rely remain rent repay reply rest rib ' +
    'rice rich ride ridge rifle right rigid ring rinse riot ripe rise risk rival river road roam ' +
    'roar roast robe rock rod rode role roll roof room root rope rose rosy rot rough round route ' +
    'row rub rude rug ruin rule rumble run rung rush rust rut sad safe sage said sail saint salad ' +
    'sale salt same sand sane sang sank sap sat save saw say scale scan scar scene scent school ' +
    'scope score scout scrap scream screen screw sea seal seam search season seat second secret ' +
    'see seed seek seem seen seep self sell send sense sent serve set sets seven sever sew shade ' +
    'shaft shake shall shame shape share sharp shave she shed sheep sheer sheet shelf shell shift ' +
    'shine ship shirt shock shoe shook shore short shot should shout show shown shut shy sick side ' +
    'sigh sight sign silk silly silver simple since sing single sink sir sit site sits six size ' +
    'skate ski skid skill skin skirt sky slam slap slash slate slave sleep sleet slept slice slick ' +
    'slide slim slip slope slow small smart smash smell smile smoke smooth snack snail snake snap ' +
    'snow soap sob sober sock soda sofa soft soil sold sole solid solve some son song soon sore ' +
    'sorrow sort soul sound soup sour south space spare spark speak spear special speed spell spend ' +
    'spent spill spin spine split spoke spoon sport spot spray spread spring square squeeze stab ' +
    'stack staff stage stain stair stake stale stamp stand star stare start state stay steady steak ' +
    'steal steam steel steep steer stem step stick stiff still sting stir stock stole stone stood ' +
    'stool stop store storm story stove straight strange strap straw stream street stress stretch ' +
    'strict strike string strip stroke strong stuck study stuff style sub such sudden suffer sugar ' +
    'suit suite sum sun sunny super sure surf surge surprise surround survey survive sweet swim ' +
    'swing switch sword symbol syrup system table tack tail take tale talk tall tank tape target ' +
    'task taste teach team tear tech tell temp ten tend term test text than thank that thaw the ' +
    'their them theme then there these they thick thief thin thing think third this those though ' +
    'thought thread three throat through throw thumb thus ticket tide tie tied tight tile till time ' +
    'tin tiny tip tire title toast today toe toes together told toll tomb tone tong tons too ' +
    'took tool top total touch tough tour toward towel tower town toy trace track trade trail train ' +
    'trap trash travel tread treat tree trend trial tribe trick tried tries trip troop truck true ' +
    'trunk trust truth try tube tuck tune turn turtle twice twin two type ugly ultimate unable ' +
    'uncle under union unit until upon upper upset urban urge use used user usual vacant valid ' +
    'value van vary vast veil vein vent verb very vest via vice video view village vine vinyl ' +
    'violin virtual virus visible vision visit visual vital voice void volume vote voyage wage ' +
    'wait wake walk wall want war warm warn wash waste watch water wave way weak wealth wear ' +
    'weather weave web wed week weigh weird welcome well west wet what wheel when where which ' +
    'while whip whisper white who whole whose why wide widow width wife wild will win wind ' +
    'window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf ' +
    'woman wonder wood wool word work world worry worth would wound wrap write writer wrong yard ' +
    'year yell yellow yes yet yield you young your youth zone zoo'
  ).split(' '),
);

// Letter point values: common letters are cheap, rare letters pay.
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

// How often each letter bubbles up, by rough English frequency.
const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

export const MIN_WORD_LENGTH = 3;

export function isWord(word) {
  return word.length >= MIN_WORD_LENGTH && WORDS.has(word.toLowerCase());
}

/** Draw one random letter from the bag. `rng` returns a float in [0, 1). */
export function drawLetter(rng) {
  const letter = LETTER_BAG[Math.floor(rng() * LETTER_BAG.length)];
  return { letter, golden: rng() < 0.08 };
}

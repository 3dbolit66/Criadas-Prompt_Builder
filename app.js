const DATA = {
  character: ["uploaded reference image", "Mónica", "Claire", "Carmen", "Ariadna", "Elena joven", "Elena adulta", "María joven", "María adulta", "Milagros", "Personalizado"],
  jewelry: ["none", "small pearl earrings", "small gold hoop earrings", "simple wedding band only"],
  makeup: ["minimal or no makeup", "no makeup", "very subtle natural grooming"],
  primaryColor: ["sage green", "dusty blue", "dusty rose", "muted olive", "warm taupe", "pale beige", "charcoal grey", "navy blue", "dusty terracotta", "cream white", "dusty mustard yellow", "dusty teal", "desert sand", "dusty caramel"],
  secondaryColor: ["white", "ivory", "pale grey", "cream", "navy", "soft blue"],
  fabric: ["subtle visible micro-striped housekeeping fabric", "solid cotton twill", "milleraies stripes", "bengal stripes", "gingham cotton", "oxford cotton", "brushed cotton", "matte linen blend", "textured chambray", "fine herringbone cotton"],
  apron: ["minimalist half apron", "full bib apron"],
  uniformPiping: ["white piping", "navy piping", "cream piping", "pale blue piping", "soft grey piping"],
  location: ["formal dining room", "grand salon", "luxury kitchen", "aristocratic library", "luxury terrace", "service corridor", "master suite", "service bedroom", "marble bathroom", "service Three-quarter bathroom", "private garden", "laundry room", "pantry", "staircase", "dressing room", "breakfast room", "silverware room"],
  activity: [
    "standing awaiting instructions", "preparing breakfast", "polishing silverware", "carrying folded towels", "changing bed linens",
    "cleaning marble countertop", "opening curtains", "serving dinner", "arranging flowers", "walking through service corridor",
    "tidy cushions, magazines, throws", "organizing wardrobe", "preparing guest room", "prepare breakfast: coffee, tea, toast, juice",
    "set the dining table", "clear the dining table", "wash dishes, cutlery, glassware", "dry dishes, cutlery, glassware",
    "put away dishes, cutlery, glassware", "wipe down countertops", "wipe down stovetop", "wipe down sink", "sweep kitchen floor",
    "mop kitchen floor", "take out organic waste", "clean coffee maker", "open curtains / blinds", "dust surfaces",
    "vacuum or sweep floors", "make beds with tight sheets and plumped pillows", "replace used towels", "fold clothes",
    "iron clothes", "water indoor plants", "feed and walk pets Coco and Lola", "answer doorbell / receive packages",
    "collecting the newspaper from the mailbox at the front gate", "checking pantry inventory", "answering house intercom",
    "cleaning chandelier", "vacuuming staircase", "inspecting wine glasses before dinner", "lighting candles before dinner",
    "folding tablecloth", "preparing guest bathroom", "labeling pantry jars", "polishing brass handles"
  ],
  moment: ["before guests arrive", "before breakfast", "before employer wakes", "during dinner service", "during housekeeping", "during afternoon tea", "after dinner", "after cleaning", "after guests leave"],
  light: ["early morning light", "golden hour", "overcast daylight", "evening lamp light", "mixed natural and artificial light", "candlelight during formal dinner", "strong window backlight", "soft diffused light"],
  shot: ["long shot", "medium long shot", "medium shot", "medium close-up", "close-up", "big close-up"],
  format: ["portrait 4:5", "portrait 2:3", "portrait 3:4", "cinematic 16:9", "square 1:1", "vertical story 9:16", "horizontal editorial 3:2"],
  camera: ["eye level", "low angle", "high angle", "top down", "floor level", "over shoulder", "through doorway", "through mirror reflection", "hidden observer perspective"],
  composition: ["centered composition", "left third", "right third", "foreground", "background", "framed by doorway", "reflected in mirror", "partially obscured by furniture"],
  pose: ["standing upright", "walking", "seated", "kneeling", "crouching", "bending forward", "reaching upward", "leaning against furniture", "carrying weight", "one foot on step ladder"],
  gaze: ["looking at camera", "looking down", "looking at object in hands", "looking through window", "looking toward doorway", "looking over shoulder", "eyes closed briefly", "looking at pet", "looking toward employer"],
  orientation: ["facing camera", "three-quarter left", "three-quarter right", "full profile left", "full profile right", "back view", "over-the-shoulder", "twisting torso while working"],
  emotion: ["neutral professional", "concentrated", "slightly tired", "satisfied after finishing task", "concerned", "attentive", "calm", "reflective"]
};

const DEFAULTS = {
  character: "uploaded reference image",
  primaryColor: "sage green",
  secondaryColor: "white",
  fabric: "subtle visible micro-striped housekeeping fabric",
  apron: "minimalist half apron",
  uniformPiping: "white piping",
  location: "grand salon",
  activity: "tidy cushions, magazines, throws",
  moment: "during housekeeping",
  light: "early morning light",
  shot: "medium shot",
  format: "portrait 3:4",
  camera: "eye level",
  composition: "right third",
  pose: "standing upright",
  gaze: "looking down",
  orientation: "three-quarter right",
  emotion: "neutral professional",
  makeup: "minimal or no makeup",
  jewelry: "none"
};

const FABRIC = {
  "subtle visible micro-striped housekeeping fabric": "Ultra realistic fine-striped housekeeping uniform fabric with clearly visible but restrained milleraies-inspired vertical micro stripes. Soft fine vertical stripes clearly readable in medium shots, evenly spaced, low-contrast stripe separation, subtle woven stripe depth, realistic textile scale, no aggressive graphic pattern, no moiré artifacts, no distorted stripe rendering, no noisy digital texture, no fashion shirting appearance. Tightly woven matte polyester blend, smooth structured drape, crisp ironed appearance, subtle natural folds, wrinkle-resistant domestic-service realism.",
  "solid cotton twill": "Ultra realistic solid cotton twill fabric texture, tightly woven diagonal twill weave, matte cotton surface, durable workwear textile appearance, subtle structured folds, realistic medium-weight cotton drape, soft natural shadows, perfectly ironed fabric.",
  "milleraies stripes": "Ultra realistic milleraies stripe cotton fabric texture, extremely fine alternating vertical pinstripes, refined woven cotton realism, matte surface, crisp structured folds, subtle textile depth, realistic stripe spacing.",
  "bengal stripes": "Ultra realistic bengal stripe cotton fabric texture, classic medium-width vertical woven stripes, refined European uniform textile, crisp cotton structure, subtle matte finish, realistic stripe rhythm.",
  "gingham cotton": "Ultra realistic gingham cotton fabric texture, small woven check pattern, balanced two-tone cotton weave, matte lightweight cotton appearance, realistic domestic textile structure, detailed woven intersections.",
  "oxford cotton": "Ultra realistic oxford cotton fabric texture, basket-weave cotton structure, slightly textured matte surface, refined professional shirting textile, realistic woven depth, subtle microtexture.",
  "brushed cotton": "Ultra realistic brushed cotton fabric texture, softly raised surface fibers, warm matte textile appearance, cozy slightly fuzzy cotton realism, subtle tactile softness.",
  "matte linen blend": "Ultra realistic matte linen blend fabric texture, natural woven irregularities, subtle slub texture, breathable structured textile appearance, dry matte finish, realistic linen-cotton blend drape.",
  "textured chambray": "Ultra realistic textured chambray cotton fabric texture, subtle heathered weave effect, softly irregular yarn coloration, lightweight woven cotton realism, matte professional textile surface.",
  "fine herringbone cotton": "Ultra realistic fine herringbone cotton fabric texture, delicate zigzag woven pattern, refined tailored textile realism, matte cotton surface, subtle directional weave depth."
};

const LOCATION = {
  "formal dining room": "Elegant aristocratic dining room inside a wealthy European residence: long dining table, warm ambient lighting, refined classical decoration, muted luxury palette, polished wood, soft shadows, quiet formal atmosphere.",
  "grand salon": "Refined luxury salon inspired by wealthy French and Spanish residences: large windows, warm natural light, understated aristocratic decoration, elegant furniture, quiet wealthy atmosphere, refined contemporary luxury.",
  "luxury kitchen": "Professional luxury residential kitchen: marble countertops, muted cabinetry, brass details, warm practical lighting, realistic domestic workspace, subtle signs of active household use.",
  "aristocratic library": "Quiet refined library inside a wealthy European private residence: dark wood bookshelves, warm lamp lighting, muted elegant tones, leather textures, intellectual aristocratic atmosphere.",
  "luxury terrace": "Elegant private terrace of a wealthy European residence: stone flooring, refined outdoor furniture, restrained Mediterranean luxury, elegant architectural details, calm atmosphere.",
  "service corridor": "Private domestic-service corridor inside a luxury residence: narrower functional architecture, subdued lighting, practical storage elements, discreet luxury finishes, realistic staff circulation space.",
  "master suite": "Large elegant master bedroom suite: luxury textiles, warm indirect lighting, restrained aristocratic elegance, quiet intimate atmosphere.",
  "service bedroom": "Modest but comfortable live-in housemaid bedroom: double bed, simple practical furniture, muted tones, discreet personal belongings, soft natural lighting, functional simplicity.",
  "marble bathroom": "Luxury private bathroom: marble surfaces, warm indirect lighting, brass fixtures, understated luxury, calm atmosphere.",
  "service Three-quarter bathroom": "Small practical service bathroom inside a luxury residence: clean tile, simple fixtures, understated finishes, functional staff realism.",
  "private garden": "Elegant private garden belonging to a wealthy European residence: trimmed vegetation, stone pathways, restrained landscaping, soft natural daylight, quiet atmosphere.",
  "laundry room": "Professional domestic laundry area inside luxury residence: folded linens, practical shelving, realistic service workflow, understated luxury infrastructure.",
  "pantry": "Orderly luxury-residence pantry with shelves, labeled jars, household supplies, quiet practical service atmosphere.",
  "staircase": "Elegant staircase inside a wealthy European residence, stone or polished wood steps, refined banister, natural light, realistic service circulation.",
  "dressing room": "Luxury private dressing room with wardrobes, mirrors, folded garments, subdued elegant lighting, realistic domestic-service use.",
  "breakfast room": "Intimate wealthy European breakfast room with small table, porcelain, morning light, restrained aristocratic comfort.",
  "silverware room": "Practical silverware room with cabinets, polished trays, cutlery storage, muted lighting, realistic formal-service preparation."
};

function el(id){ return document.getElementById(id); }
function value(id){ return el(id)?.value ?? ""; }

function populateSelect(id, arr){
  const select = el(id);
  if(!select) return;
  select.innerHTML = "";
  arr.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item;
    opt.textContent = item;
    select.appendChild(opt);
  });
  if(DEFAULTS[id]) select.value = DEFAULTS[id];
}

function framingBlock(shot){
  const map = {
    "long shot": "LONG SHOT: full body visible from head to shoes. Entire housekeeping uniform fully visible, including full skirt length, apron proportions, stockings and housekeeping shoes. Conservative mid-knee hemline clearly visible.",
    "medium long shot": "MEDIUM LONG SHOT: framed approximately from knees or mid-thigh upward. Visible skirt continuation must imply a hemline reaching mid-knee or slightly below.",
    "medium shot": "MEDIUM SHOT: framed approximately from upper thighs upward. Prioritize face, torso, apron upper section and natural hand visibility. Preserve realistic garment continuation below frame. Do not expand into full body.",
    "medium close-up": "MEDIUM CLOSE-UP: framed approximately from chest upward. Focus on collar construction, piping details, button alignment, realistic textile rendering and restrained expression.",
    "close-up": "CLOSE-UP: portrait framing from shoulders upward. Focus on realistic facial anatomy, skin texture, subtle asymmetry, natural expression and collar visibility.",
    "big close-up": "BIG CLOSE-UP: extreme facial close-up. Focus on pores, acne, subtle imperfections, realistic eyes, natural asymmetry and documentary realism. Only minimal garment visibility."
  };
  return map[shot] || map["medium shot"];
}

function apronBlock(){
  const color = value("primaryColor");
  if(value("apron") === "full bib apron"){
    return `FULL BIB APRON VERSION: Large traditional European bib apron inspired by luxury housekeeping uniforms. Crisp matte white cotton, large rectangular bib panel, broad shoulder straps, wide waistband, conservative utilitarian proportions. Apron covers approximately 95% of visible dress front. Exactly two large rectangular patch pockets, symmetrical placement, realistic housekeeping proportions. Thin inset contrast piping positioned approximately 4–5 cm inward from apron free edges, following bib contour, side edges and lower edge. Apron piping color: ${color} piping, automatically matching the primary dress color. Never under waistband. No lace, ruffles, embroidery, decorative bows or retro maid styling.`;
  }
  return `HALF APRON VERSION: Minimalist professional half apron. Crisp matte cotton, perfectly symmetrical, straight practical geometry, tied neatly at waist, conservative proportions, covers only lower skirt portion. Apron length ends approximately 5 cm above dress hemline. Thin inset contrast piping positioned approximately 4–5 cm inward from apron free edges, following only left side, right side and lower edge. Half apron piping color: ${color} piping, automatically matching the primary dress color. Never under waistband. No lace, frills, bows, embroidery or scalloped edges.`;
}

function characterText(){
  const selected = value("character");
  const custom = value("customCharacter").trim();
  if(selected === "Personalizado" && custom) return custom;
  if(custom && selected === "uploaded reference image") return `${selected}; ${custom}`;
  return selected;
}

function buildPrompt(){
  const primary = value("primaryColor");
  const shot = value("shot");
  const location = value("location");
  const fabric = value("fabric");

  const prompt = `Generame la imagen de una criada atendiendo estrictamente a las indicaciones del prompt.

A highly realistic professional European housekeeping uniform designed for luxury French and Spanish residences, photographed with documentary-style realism and authentic domestic-service proportions.

The image must depict a genuine working housemaid uniform with restrained elegance, realistic garment construction, practical professional functionality and believable domestic-service realism.

The uniform and environment must always feel like part of the same wealthy contemporary European private residence.

The uploaded reference image is the primary identity reference for facial structure, age appearance, grooming and hairstyle.

Character / identity reference: ${characterText()}.

The image must NEVER resemble cosplay, fetishwear, glamour photography, theatrical costumes, fashion-editorial uniforms, hotel uniforms or retro maid fantasy styling.

━━━━━━━━━━━━━━━━━━
SELECTED VARIABLES
━━━━━━━━━━━━━━━━━━

Shot type: ${shot}
Image format: ${value("format")}
Location type: ${location}
Current activity: ${value("activity")}
Narrative moment: ${value("moment")}
Pose: ${value("pose")}
Gaze direction: ${value("gaze")}
Body orientation: ${value("orientation")}
Composition: ${value("composition")}
Camera perspective: ${value("camera")}
Light: ${value("light")}
Emotional state: ${value("emotion")}

━━━━━━━━━━━━━━━━━━
FRAMING SYSTEM
━━━━━━━━━━━━━━━━━━

ABSOLUTE FRAMING RULE:
Only the selected shot type determines body visibility.
Do not reveal more of the body than specified.
Do not automatically expand framing.
Do not convert medium shots into medium-long shots.
Do not reveal knees or full skirt unless explicitly required by the selected shot type.

${framingBlock(shot)}

━━━━━━━━━━━━━━━━━━
STRUCTURAL LOCK
━━━━━━━━━━━━━━━━━━

• conservative mid-knee housekeeping dress
• authentic European domestic-service silhouette
• realistic functional tailoring
• modest professional fit
• gently shaped waist WITHOUT fashion exaggeration
• straight practical skirt structure
• realistic garment drape
• authentic working-housemaid proportions
• structured but practical construction
• matte textile appearance
• no decorative fashion elements

The neckline must remain modest, practical and utilitarian.
The skirt silhouette must remain straight, conservative and functional.

NEVER: bodycon, flared fashion silhouette, runway styling, glamour proportions.

━━━━━━━━━━━━━━━━━━
COLLAR / SLEEVE / BUTTON LOCK
━━━━━━━━━━━━━━━━━━

Collar: softly rounded open shirt-style collar, moderate collar spread, soft structured construction, thin contrast piping following collar edge, conservative utilitarian proportions.

Sleeves: short sleeves, relaxed practical sleeve width, folded clean sleeve hem, thin piping near sleeve edge, realistic housekeeping functionality. No puff sleeves, no tailored fashion sleeves, no exaggerated sleeve volume.

Buttons: Exactly THREE visible buttons. Classic translucent milky white four-hole buttons, 15 mm diameter, semi-transparent resin, soft pearlescent reflections, smooth round, slightly beveled edges, satin-matte finish, minimalist utilitarian appearance. Buttons aligned vertically from chest to upper waist only.

━━━━━━━━━━━━━━━━━━
FABRIC SYSTEM
━━━━━━━━━━━━━━━━━━

Main fabric type: ${fabric}

${FABRIC[fabric] || ""}

Fabric behavior: matte finish, realistic textile texture, subtle natural folds, perfectly ironed structure, restrained professional appearance, realistic garment weight.

━━━━━━━━━━━━━━━━━━
COLOR SYSTEM
━━━━━━━━━━━━━━━━━━

Primary dress color: ${primary}
Secondary fabric color: ${value("secondaryColor")}
Uniform piping color: ${value("uniformPiping")}

IMPORTANT COLOR RULE:
The half apron piping color must always match the primary dress color.
Therefore, apron piping color is: ${primary} piping.

Uniform piping is white by default and should remain white unless explicitly changed.

Piping must remain thin, subtle, symmetrical, utilitarian and never decorative.

━━━━━━━━━━━━━━━━━━
APRON SYSTEM
━━━━━━━━━━━━━━━━━━

Apron type: ${value("apron")}

${apronBlock()}

━━━━━━━━━━━━━━━━━━
STOCKINGS / FOOTWEAR
━━━━━━━━━━━━━━━━━━

Nude sunkissed stockings: semi-transparent nude sunkissed, elegant restrained transparency, realistic domestic-service formality, semi-matte appearance. No fishnets, glossy tights or fetish styling.

Minimalist white housekeeping slip-on shoes: white canvas textile upper, rounded toe, matte finish, low wedge sole, approximately 4 cm heel height, realistic domestic-service footwear. No luxury shoes, glossy leather, sneakers or fashion footwear.

━━━━━━━━━━━━━━━━━━
MODEL / FACE SYSTEM
━━━━━━━━━━━━━━━━━━

Age range: ${value("age")}

Skin must show: visible pores, fine vellus facial hair, natural oil variation, subtle redness around nose and cheeks, realistic under-eye texture, natural forehead texture, small blemishes, blackheads, acne marks, faint pigmentation irregularities, realistic lip texture, natural skin roughness, realistic neck texture, slightly uneven complexion, faint capillaries, subtle texture transitions.

Expression: ${value("emotion")}
Makeup: ${value("makeup")}
Jewelry: ${value("jewelry")}

━━━━━━━━━━━━━━━━━━
HAIR REFERENCE LOCK
━━━━━━━━━━━━━━━━━━

Hair styling must closely follow the uploaded reference image.

The generated subject must preserve hairstyle structure, hair length, hair volume, hair texture, hairline shape, fringe/bangs configuration, tied vs untied state, parting direction and grooming realism.

If the reference image shows a bun, preserve a bun.
If the reference image shows a ponytail, preserve a ponytail.
If the reference image shows short hair, preserve short hair.
If the reference image shows a bob haircut, preserve a bob haircut.
If the reference image shows a pixie haircut, preserve a pixie haircut.

The hairstyle must remain realistic, practical and coherent with professional domestic-service grooming.
No reinterpretation. No alternative hairstyle. No glamour restyling.

━━━━━━━━━━━━━━━━━━
BODY PROPORTION LOCK
━━━━━━━━━━━━━━━━━━

The subject must have realistic adult body proportions.

NO fashion-model proportions, exaggerated slimness, elongated limbs, unnaturally narrow waist, oversized eyes, stylized anatomy or glamour posture.

Posture must remain natural, practical, restrained and domestic-service realistic.

━━━━━━━━━━━━━━━━━━
ENVIRONMENT SYSTEM
━━━━━━━━━━━━━━━━━━

${LOCATION[location] || ""}

All environments must feel realistic, lived-in, aristocratic, understated, European, wealthy but restrained, contemporary and functional for domestic service.

NEVER: palace fantasy, influencer interiors, fashion campaign environments, excessive glamour, theatrical luxury.

━━━━━━━━━━━━━━━━━━
PHOTOGRAPHY SYSTEM
━━━━━━━━━━━━━━━━━━

• ultra realistic photography
• documentary-style realism
• 85mm lens compression
• shallow depth of field
• warm cinematic indoor lighting
• soft natural shadows
• photorealistic textile rendering
• restrained Vogue realism WITHOUT glamour styling
• aristocratic contemporary luxury interior
• calm understated atmosphere
• high textile detail priority
• stripe visibility priority
• fabric weave readability
• microtexture clarity
• realistic woven contrast retention

━━━━━━━━━━━━━━━━━━
NEGATIVE PROMPT
━━━━━━━━━━━━━━━━━━

NO glamour maid, NO sexy maid, NO fetish maid, NO lace apron, NO frills, NO mini skirt, NO shortened hemline, NO runway styling, NO catwalk silhouette, NO exaggerated waist, NO ultra slim body, NO fashion-model anatomy, NO elongated legs, NO oversized head, NO seductive styling, NO pin-up aesthetics, NO glossy plastic skin, NO latex, NO fishnets, NO beauty retouching, NO CGI look, NO anime, NO cartoon, NO exaggerated femininity, NO fashion campaign styling, NO unrealistic anatomy, NO flat fabric texture, NO invisible stripes, NO overly subtle stripe rendering.`;

  el("output").value = prompt;
  el("promptStats").textContent = `${prompt.length.toLocaleString("es-ES")} caracteres`;
  setStatus("Prompt generado.");
}

function randomChoice(arr){ return arr[Math.floor(Math.random() * arr.length)]; }

function randomize(ids){
  ids.forEach(id => {
    if(DATA[id]) el(id).value = randomChoice(DATA[id]);
  });
  // locked defaults
  if(ids.includes("uniformPiping")) el("uniformPiping").value = "white piping";
  buildPrompt();
}

function getState(){
  const ids = Object.keys(DATA).concat(["customCharacter", "age"]);
  const obj = {};
  ids.forEach(id => { if(el(id)) obj[id] = value(id); });
  return obj;
}

function setState(obj){
  Object.keys(obj).forEach(id => { if(el(id)) el(id).value = obj[id]; });
  buildPrompt();
}

function presetKey(){ return "criadasPromptPresetsV1"; }
function loadPresets(){ try { return JSON.parse(localStorage.getItem(presetKey()) || "{}"); } catch(e){ return {}; } }
function savePresets(obj){ localStorage.setItem(presetKey(), JSON.stringify(obj)); }

function refreshPresetList(){
  const list = el("presetList");
  const presets = loadPresets();
  list.innerHTML = "";
  Object.keys(presets).sort().forEach(name => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    list.appendChild(opt);
  });
}

function setStatus(text){ el("status").textContent = text; }

async function copyPrompt(){
  const text = el("output").value;
  try {
    await navigator.clipboard.writeText(text);
    setStatus("Prompt copiado.");
  } catch(e) {
    el("output").focus();
    el("output").select();
    try {
      document.execCommand("copy");
      setStatus("Prompt copiado.");
    } catch(err) {
      setStatus("No se pudo copiar automáticamente. Selecciona el texto manualmente.");
    }
  }
}

function initTabs(){
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tabpane").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      el(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

function init(){
  Object.keys(DATA).forEach(id => populateSelect(id, DATA[id]));
  el("age").value = "realistic adult woman, age consistent with uploaded reference";
  initTabs();

  document.querySelectorAll("select,input").forEach(control => {
    control.addEventListener("change", buildPrompt);
    control.addEventListener("input", buildPrompt);
  });

  el("generateBtn").addEventListener("click", buildPrompt);
  el("copyBtn").addEventListener("click", copyPrompt);

  el("randomSceneBtn").addEventListener("click", () => randomize(["location", "activity", "moment", "light", "pose", "gaze", "orientation", "composition", "camera", "shot", "format", "emotion"]));
  el("randomAllBtn").addEventListener("click", () => {
    randomize(["primaryColor", "secondaryColor", "fabric", "apron", "uniformPiping", "location", "activity", "moment", "light", "shot", "format", "camera", "composition", "pose", "gaze", "orientation", "emotion", "makeup", "jewelry"]);
    el("uniformPiping").value = "white piping";
    buildPrompt();
  });

  el("savePresetBtn").addEventListener("click", () => {
    const name = el("presetName").value.trim();
    if(!name){ setStatus("Escribe un nombre para el preset."); return; }
    const presets = loadPresets();
    presets[name] = getState();
    savePresets(presets);
    refreshPresetList();
    el("presetList").value = name;
    setStatus(`Preset guardado: ${name}`);
  });

  el("loadPresetBtn").addEventListener("click", () => {
    const name = value("presetList");
    const presets = loadPresets();
    if(presets[name]) {
      setState(presets[name]);
      setStatus(`Preset cargado: ${name}`);
    }
  });

  el("deletePresetBtn").addEventListener("click", () => {
    const name = value("presetList");
    const presets = loadPresets();
    if(presets[name]) {
      delete presets[name];
      savePresets(presets);
      refreshPresetList();
      setStatus(`Preset borrado: ${name}`);
    }
  });

  refreshPresetList();
  buildPrompt();

  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    el("installBtn").classList.remove("hidden");
  });
  el("installBtn").addEventListener("click", async () => {
    if(!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt = null;
    el("installBtn").classList.add("hidden");
  });
}

document.addEventListener("DOMContentLoaded", init);

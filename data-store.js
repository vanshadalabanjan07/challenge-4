/**
 * ArenaFlow 2026 - Data Store & Mock AI Models
 * Contains the shared state, live simulation data, and predictive models.
 */

const DATA_STORE = {
  activeStadium: 'metlife',
  
  stadiums: {
    metlife: {
      name: "MetLife Stadium, NY/NJ",
      capacity: 82500,
      matchday: "Group Stage: USA vs. Italy",
      weather: "78°F | Clear Sky",
      gates: [
        { id: 'gateA', name: 'Gate A (North Transit)', waitTime: 4, status: 'Optimal', x: 400, y: 80 },
        { id: 'gateB', name: 'Gate B (Parking Lot E/F)', waitTime: 25, status: 'Congested', x: 680, y: 220 },
        { id: 'gateC', name: 'Gate C (Main Plaza)', waitTime: 12, status: 'Optimal', x: 580, y: 420 },
        { id: 'gateD', name: 'Gate D (Rideshare)', waitTime: 8, status: 'Optimal', x: 220, y: 420 },
        { id: 'gateE', name: 'Gate E (South Parking)', waitTime: 15, status: 'Optimal', x: 120, y: 220 }
      ],
      concessions: [
        { name: "Jersey Grill & Brew", type: "Food & Drinks", distance: "45m", waitTime: 8, rating: "4.8", popular: "Taylor Ham Slider" },
        { name: "Copa Tacos", type: "Mexican / Vegan", distance: "90m", waitTime: 18, rating: "4.6", popular: "Chipotle Jackfruit Tacos" },
        { name: "Metro Merch Stand", type: "Official Gear", distance: "120m", waitTime: 22, rating: "4.9", popular: "World Cup 2026 Jersey" },
        { name: "Green Earth Eats", type: "Eco-Foods / Gluten-Free", distance: "180m", waitTime: 5, rating: "4.7", popular: "Organic Grain Bowl" }
      ],
      routes: {
        entryA: { sec101: ['Pass through Gate A ticketing', 'Head straight 50m to escalator 1', 'Arrive at Sector 101, row 12'], sec112: ['Enter Gate A', 'Follow ADA step-free ramp 1B to the left', 'Elevator access to mid-tier concourse', 'Arrive Sector 112 (ADA Seating)'], sec220: ['Enter Gate A', 'Escalator to upper concourse', 'Follow signage clockwise for 120m', 'Arrive Sector 220'], sec305: ['Enter Gate A VIP lobby', 'Take Club Elevator to level 4', 'Proceed left to Suite 305'] },
        entryB: { sec101: ['Enter Gate B', 'Walk clockwise along lower concourse 80m', 'Sector 101 entry corridor is on the right'], sec112: ['Enter Gate B', 'ADA ramp A-West on the right', 'Elevator to tier 2', 'Sector 112 access path'], sec220: ['Enter Gate B', 'Stairs or escalators to level 3', 'Proceed counter-clockwise 40m to Sector 220'], sec305: ['Enter Gate B', 'Navigate to VIP concourse entry', 'Take suite elevators to Level 4'] },
        entryC: { sec101: ['Enter Gate C', 'Proceed left to main level tunnel 2', 'Sector 101 is straight ahead'], sec112: ['Enter Gate C', 'Follow direct ADA corridor (wheelchair accessible)', 'Sector 112 row C seating'], sec220: ['Enter Gate C', 'Escalator B to upper tier', 'Signage directs clockwise 90m to Sector 220'], sec305: ['Enter Gate C', 'Take private elevator next to Copa Tacos to Level 4', 'Suite 305'] },
        entryD: { sec101: ['Enter Gate D', 'Walk along lower ring to Sector 101'], sec112: ['Enter Gate D', 'Follow step-free corridor signs for Sector 112'], sec220: ['Enter Gate D', 'Escalator C to Upper Ring', 'Counter-clockwise walking path to Sector 220'], sec305: ['Enter Gate D', 'VIP elevators to Suite level 4'] }
      }
    },
    azteca: {
      name: "Estadio Azteca, CDMX",
      capacity: 87500,
      matchday: "Round of 32: Mexico vs. Argentina",
      weather: "72°F | Partly Cloudy",
      gates: [
        { id: 'gateA', name: 'Acceso A (Calzada de Tlalpan)', waitTime: 18, status: 'Optimal', x: 400, y: 80 },
        { id: 'gateB', name: 'Acceso B (Estacionamiento G)', waitTime: 32, status: 'Congested', x: 680, y: 220 },
        { id: 'gateC', name: 'Acceso C (Insurgentes Sur)', waitTime: 20, status: 'Optimal', x: 580, y: 420 },
        { id: 'gateD', name: 'Acceso D (VIP Central)', waitTime: 5, status: 'Optimal', x: 220, y: 420 }
      ],
      concessions: [
        { name: "Tacos el Azteca", type: "Local Specialties", distance: "30m", waitTime: 15, rating: "4.9", popular: "Tacos al Pastor" },
        { name: "La Birria de la Esquina", type: "Local Food", distance: "70m", waitTime: 10, rating: "4.7", popular: "Birria Quesadilla" },
        { name: "FIFA Official Shop", type: "Gear", distance: "110m", waitTime: 25, rating: "4.8", popular: "Azteca Commemorative Ball" },
        { name: "Nutri-Sano Verde", type: "Eco-Foods", distance: "200m", waitTime: 3, rating: "4.5", popular: "Nopal Salad Wrap" }
      ],
      routes: {
        entryA: { sec101: ['Acceso A', 'Subir rampa norte', 'Sector 101'], sec112: ['Acceso A', 'Rampa accesible (ADA)', 'Ascensor B', 'Sector 112'], sec220: ['Acceso A', 'Subir escaleras sector azul', 'Fila 220'], sec305: ['Acceso A', 'Zona de palcos', 'Suite 305'] },
        entryB: { sec101: ['Acceso B', 'Pasillo inferior derecho', 'Sector 101'], sec112: ['Acceso B', 'Rampa accesible oeste', 'Sector 112'], sec220: ['Acceso B', 'Escaleras amarillas a nivel superior', 'Sector 220'], sec305: ['Acceso B', 'Ascensor VIP', 'Suite 305'] },
        entryC: { sec101: ['Acceso C', 'Pasillo central izquierdo', 'Sector 101'], sec112: ['Acceso C', 'Zona preferente adaptada', 'Sector 112'], sec220: ['Acceso C', 'Nivel 2 escaleras sur', 'Sector 220'], sec305: ['Acceso C', 'Palco suites este', 'Suite 305'] },
        entryD: { sec101: ['Acceso D VIP', 'Túnel VIP central', 'Sector 101'], sec112: ['Acceso D VIP', 'Acceso directo ADA', 'Sector 112'], sec220: ['Acceso D VIP', 'Ascensor directo nivel superior', 'Sector 220'], sec305: ['Acceso D VIP', 'Suite Presidencial/305'] }
      }
    },
    bcplace: {
      name: "BC Place, Vancouver",
      capacity: 54500,
      matchday: "Group Stage: Canada vs. Japan",
      weather: "64°F | Rain (Roof Closed)",
      gates: [
        { id: 'gateA', name: 'Gate A (Terry Fox Plaza)', waitTime: 6, status: 'Optimal', x: 400, y: 80 },
        { id: 'gateB', name: 'Gate B (Pacific Boulevard)', waitTime: 14, status: 'Optimal', x: 680, y: 220 },
        { id: 'gateC', name: 'Gate C (Griffiths Way)', waitTime: 30, status: 'Congested', x: 580, y: 420 },
        { id: 'gateD', name: 'Gate D (Robson Street)', waitTime: 9, status: 'Optimal', x: 220, y: 420 }
      ],
      concessions: [
        { name: "Poutine Nation", type: "Canadian Food", distance: "40m", waitTime: 12, rating: "4.8", popular: "Maple Bacon Poutine" },
        { name: "Pacific Rim Sushi", type: "Japanese Cuisine", distance: "60m", waitTime: 16, rating: "4.7", popular: "Spicy Tuna Roll" },
        { name: "Cascadia Green Cafe", type: "Eco-Foods / Organic", distance: "130m", waitTime: 4, rating: "4.6", popular: "Sustainable Salmon Wrap" },
        { name: "World Cup Superstore", type: "Merchandise", distance: "150m", waitTime: 20, rating: "4.9", popular: "Official Scarf" }
      ],
      routes: {
        entryA: { sec101: ['Gate A', 'Down corridor A to lower bowl', 'Section 101'], sec112: ['Gate A', 'Direct accessible path', 'Section 112 (Row wheelchair)'], sec220: ['Gate A', 'Elevator to upper concourse', 'Section 220'], sec305: ['Gate A VIP', 'Private suite elevators', 'Suite 305'] },
        entryB: { sec101: ['Gate B', 'Proceed right to section 101'], sec112: ['Gate B', 'ADA ramp right', 'Section 112'], sec220: ['Gate B', 'Stairwell B to Level 2', 'Section 220'], sec305: ['Gate B', 'VIP elevator to Suite 305'] },
        entryC: { sec101: ['Gate C', 'Enter and go left 50m to section 101'], sec112: ['Gate C', 'Step-free entry portal 3', 'Section 112'], sec220: ['Gate C', 'Escalator 2 to Level 2', 'Section 220'], sec305: ['Gate C', 'VIP check-in desk 2', 'Suite 305'] },
        entryD: { sec101: ['Gate D', 'Down ramp directly into section 101'], sec112: ['Gate D', 'Follow ADA floor indicators', 'Section 112'], sec220: ['Gate D', 'Escalator D to Upper ring', 'Section 220'], sec305: ['Gate D', 'Take elevator 3 to Club 305'] }
      }
    }
  },

  incidents: [
    {
      id: "INC-2041",
      type: "Overcrowding",
      location: "Gate B Outer Plaza",
      severity: "Medium",
      timeElapsed: "8m",
      description: "Transit shuttle dump created a sudden crowd bottleneck at Gate B ticketing scanners.",
      suggestedDispatch: "Deploy Volunteer Teams 4 & 7 to divert traffic to Gate C; post digital message on plaza signage.",
      status: "Active"
    },
    {
      id: "INC-2042",
      type: "Medical Assistance",
      location: "Section 122, Row K",
      severity: "High",
      timeElapsed: "3m",
      description: "Fan experiencing heat exhaustion and dehydration. Conscious but unable to stand.",
      suggestedDispatch: "Dispatch Medical Unit Alpha from Field Station 2; assign nearest Volunteer (Sophia) for site escort.",
      status: "Active"
    },
    {
      id: "INC-2043",
      type: "Debris Hazard",
      location: "Gate C Escalator Base",
      severity: "Low",
      timeElapsed: "15m",
      description: "Spilled soft drinks on tiles, creating a slipping hazard near exit gates.",
      suggestedDispatch: "Assign Janitorial Unit 3 to clean tiles; place warning cone.",
      status: "Acknowledged"
    }
  ],

  volunteers: [
    { name: "Sophia (Medical Escort)", location: "Concourse Sec 120", status: "Available", expertise: "First Aid, Spanish", x: 420, y: 150 },
    { name: "Diego (Crowd Flow)", location: "Gate B Entryway", status: "Assigned", expertise: "Crowd control, Portuguese", x: 670, y: 200 },
    { name: "John (Tech Support)", location: "Main Hub Control", status: "Available", expertise: "IT systems, English", x: 300, y: 250 },
    { name: "Aisha (Info Host)", location: "Gate C Plaza", status: "Available", expertise: "Multilingual, Arabic/French", x: 550, y: 390 },
    { name: "Yuki (ADA Escort)", location: "Section 112 Ramp", status: "Available", expertise: "Accessibility assistance, Japanese", x: 260, y: 190 }
  ],

  fanChatHistory: [],
  opsChatHistory: [],
  ecoPoints: 120,

  // Fan Multilingual AI templates
  fanResponses: {
    en: {
      welcome: "Hi! I am your FIFA 2026 Stadium Concierge. Ask me about gates, wait times, accessible routes, or food options. I can translate in real-time!",
      gateC: "<strong>Gate C (Main Plaza)</strong> has a wait time of approximately 12 minutes. Traffic is moderate. The best route from Gate C to Section 220 is to take Escalator B to the upper tier and walk clockwise for 90 meters.",
      accessibility: "For a <strong>step-free accessible route to Section 112</strong>: Enter through Gate C, follow the blue floor indicators along the dedicated step-free ADA corridor, and utilize Ramp 2-West. Elevators are also available behind Concession 3.",
      transit: "To return to Manhattan via <strong>public transit</strong>, take the NJ Transit Shuttle from Gate A directly to Secaucus Junction. Trains run every 10 minutes post-match. Alternatively, Coach USA buses depart from Parking Lot K.",
      ecofood: "For <strong>eco-friendly/sustainable food options</strong>, visit <em>Green Earth Eats</em> near Section 118 (180m away). They serve organic, locally sourced dishes and vegan specialties in fully compostable packaging. Order ahead to skip the 5-minute queue!"
    },
    es: {
      welcome: "¡Hola! Soy tu asistente de estadio FIFA 2026. Pregúntame sobre accesos, tiempos de espera, rutas accesibles o comida. ¡Puedo ayudarte en tu idioma!",
      gateC: "La <strong>Puerta C (Plaza Principal)</strong> tiene un tiempo de espera de unos 12 minutos. El flujo es moderado. Para llegar a la Sección 220 desde la Puerta C, toma la Escalera Mecánica B hacia el nivel superior y camina 90 metros en sentido horario.",
      accessibility: "Para una <strong>ruta accesible sin escalones a la Sección 112</strong>: Entra por la Puerta C, sigue los indicadores azules en el suelo a lo largo del pasillo ADA sin escalones, y usa la Rampa Oeste 2. Los ascensores están detrás del puesto de comida 3.",
      transit: "Para volver a Manhattan en <strong>transporte público</strong>, toma el transbordador de NJ Transit en la Puerta A hacia Secaucus Junction. Los trenes salen cada 10 minutos al terminar el partido. Los autobuses de Coach USA salen del estacionamiento K.",
      ecofood: "Para comida <strong>sostenible y ecológica</strong>, visita <em>Green Earth Eats</em> cerca de la Sección 118 (a 180m). Sirven comida orgánica, de origen local y especialidades veganas en envases compostables. ¡Haz tu pedido antes para evitar los 5 minutos de fila!"
    },
    fr: {
      welcome: "Bonjour! Je suis votre concierge de stade de la Coupe du Monde 2026. Posez-moi des questions sur les portes, l'accessibilité ou la restauration.",
      gateC: "La <strong>Porte C (Place Principale)</strong> a un temps d'attente d'environ 12 minutes. Pour rejoindre la Section 220, prenez l'escalier mécanique B vers le niveau supérieur et marchez 90 mètres dans le sens des aiguilles d'une montre.",
      accessibility: "Pour un <strong>itinéraire accessible sans escaliers vers la Section 112</strong>: Entrez par la Porte C, suivez les bandes bleues au sol du couloir ADA dédié, et empruntez la rampe 2-Ouest. Des ascenseurs sont disponibles derrière le stand 3.",
      transit: "Pour retourner à Manhattan en <strong>transports en commun</strong>, prenez la navette NJ Transit à la Porte A vers Secaucus Junction. Trains toutes les 10 minutes après le match. Bus Coach USA au parking K.",
      ecofood: "Pour de la <strong>nourriture éco-responsable</strong>, allez chez <em>Green Earth Eats</em> près de la Section 118 (180m). Plats biologiques, locaux et options végétaliennes dans des emballages 100% compostables. File d'attente de seulement 5 min."
    },
    de: {
      welcome: "Hallo! Ich bin Ihr FIFA 2026 Stadion-Concierge. Fragen Sie mich nach Toren, Wartezeiten, barrierefreien Wegen oder Speisen.",
      gateC: "<strong>Tor C (Hauptplatz)</strong> hat derzeit eine Wartezeit von ca. 12 Minuten. Der schnellste Weg zu Sektor 220 führt über die Rolltreppe B in die obere Ebene, dann 90 Meter im Uhrzeigersinn gehen.",
      accessibility: "Für einen <strong>stufenfreien Weg zu Sektor 112</strong>: Nutzen Sie Tor C, folgen Sie den blauen Bodenmarkierungen auf dem ADA-Pfad und nutzen Sie die Rampe 2-West. Aufzüge befinden sich hinter dem Kiosk 3.",
      transit: "Für die Rückfahrt nach Manhattan mit <strong>öffentlichen Verkehrsmitteln</strong> nehmen Sie den NJ Transit Shuttle von Tor A direkt zur Secaucus Junction. Züge fahren nach dem Spiel alle 10 Minuten. Busse fahren ab Parkplatz K.",
      ecofood: "Für <strong>umweltfreundliche Speisen</strong> besuchen Sie <em>Green Earth Eats</em> bei Sektor 118 (180m entfernt). Bietet Bio-Gerichte und vegane Optionen in kompostierbarer Verpackung. Wartezeit nur ca. 5 Minuten."
    },
    ar: {
      welcome: "مرحباً! أنا مساعدك الذكي في ملعب كأس العالم 2026. اسألني عن البوابات، وأوقات الانتظار، والمسارات المخصصة لذوي الاحتياجات الخاصة، والمطاعم.",
      gateC: "<strong>البوابة C (الساحة الرئيسية)</strong> لديها وقت انتظار حوالي 12 دقيقة. أفضل طريق للوصول إلى القسم 220 هو صعود السلم الكهربائي B إلى الطابق العلوي والمشي مع اتجاه عقارب الساعة لمسافة 90 متراً.",
      accessibility: "للحصول على <strong>مسار خالٍ من الدرج للقسم 112</strong>: ادخل من البوابة C، واتبع العلامات الزرقاء على الأرض على طول ممر ADA المخصص، ثم استخدم المنحدر 2-West. تتوفر مصاعد خلف كشك الطعام 3.",
      transit: "للعودة إلى مانهاتن عبر <strong>وسائل النقل العام</strong>، استقل حافلة NJ Transit من البوابة A مباشرة إلى Secaucus Junction. تغادر القطارات كل 10 دقائق بعد المباراة. كما تنطلق حافلات Coach USA من موقف السيارات K.",
      ecofood: "للحصول على <strong>خياطات طعام صديقة للبيئة</strong>، تفضل بزيارة <em>Green Earth Eats</em> بالقرب من القسم 118 (على بعد 180 مترًا). يقدمون أطباقًا عضوية ومحلية مع عبوات قابلة للتحلل بالكامل. اطلب مسبقاً لتجنب طابور الـ 5 دقائق."
    },
    ja: {
      welcome: "こんにちは！FIFA 2026 スタジアム・コンシェルジュです。ゲートの待ち時間、バリアフリールート、お食事など何でもお尋ねください。",
      gateC: "<strong>ゲートC (メイン広場)</strong>の待ち時間は約12分です。セクション220へは、ゲートCからエスカレーターBで上層階へ上がり、時計回りに90メートル進むのが最短ルートです。",
      accessibility: "<strong>セクション112への階段のないバリアフリールート</strong>: ゲートCから入場し、床の青いインジケーターに沿ってADA専用通路を進み、スロープ2-Westをご利用ください。飲食スタンド3の裏手にエレベーターもございます。",
      transit: "公共交通機関で<strong>マンハッタンへ戻るには</strong>、ゲートAからセコーカス・ジャンクション直行のNJトランジット・シャトルバスをご利用ください。試合後は10分間隔で運行します。駐車場KからはCoach USAバスも運行しています。",
      ecofood: "<strong>環境に配慮したサステナブルな食事</strong>なら、セクション118近くの「<em>Green Earth Eats</em>」(180m先)がおすすめです。堆肥化可能な容器を使用し、地元産のオーガニック食材やビーガン料理を提供しています。待ち時間はわずか5分です。"
    }
  }
};

/**
 * Generate responses for the Stadium Command Center AI
 */
function generateOpsAIResponse(query, updateCallbacks) {
  const q = query.toLowerCase();
  
  if (q.includes('gate') && (q.includes('close') || q.includes('shut') || q.includes('route'))) {
    // Modify system state
    if (updateCallbacks && typeof updateCallbacks.onGateStatusChange === 'function') {
      updateCallbacks.onGateStatusChange('gateB', 'Closed', 99); // Increase Gate B wait time, shut it
      updateCallbacks.onGateStatusChange('gateC', 'Optimal', 30); // Gate C takes spillover
    }

    return `### 🚨 Simulation Triggered: Gate B Closure & Traffic Re-routing

**Scenario:** Gate B Outer Plaza experiences an unexpected bottleneck due to scanner failures. Simulating redirect of arriving fans to Gate C.

#### 📊 Impact Assessment
- **Gate B status:** CLOSED. Wait times spiked to **99m** before closure.
- **Gate C impact:** Expected wait times rise from 12m to **30m** due to spillover (approx. 4,500 fans redirected).
- **Transit Hub Gate A impact:** Stable (4m wait).

#### 💡 AI Actions Executed & Recommendations:
1. **Digital Signage Updated:** Parking Lots E & F message boards updated: *"Gate B Closed. Please proceed to Gate C."*
2. **Push Notifications Dispatched:** Sent geo-targeted mobile notifications to fans within 200m of Gate B.
3. **Volunteer Deployment:** 
   - Assigned **Diego (Crowd Flow)** to the junction of Gate B/C.
   - Recommended moving **Sophia** to Gate C entry to assist with ticket scanning.
4. **Actionable Command:** Click "Divert Flow" on the Gate B incident row to confirm these volunteer re-assignments.`;
  }
  
  if (q.includes('transit') || q.includes('delay') || q.includes('bus') || q.includes('train')) {
    return `### 🚆 Operations Intelligence: Transit Delay Impact Analysis

**Scenario Analysis:** NJ Transit reports a 20-minute signal delay on the rail corridor heading to Secaucus Junction.

#### ⚠️ Predicted Consequences (Match Exit - 80 min from now)
- **Congestion Surge:** Rail platform capacity will breach threshold level orange.
- **Gate Bottleneck:** Gate A (North Transit Gate) exit flow will stall, causing a stack-back into the inner concourse.
- **Rideshare Surge:** App-based requests at Gate D will surge by **+140%**, driving local traffic gridlock.

#### 🛠️ AI-Recommended Mitigation Plan:
1. **Hold Gate Outflow:** Throttle stadium exit gates A1-A4 by 15% to buffer platform crowding.
2. **Leverage Charter Bus Reserve:** Direct 12 standby shuttle buses to Gate A loading dock to bridge rail gaps.
3. **Draft Fan Broadcast Alert:** *"Transit Notice: Train delays detected. Food stalls and merch shops in Level 1 concourse will remain open 30 mins post-match with 10% discounts for fans waiting out traffic."*`;
  }

  if (q.includes('volunteer') || q.includes('reallocate') || q.includes('optimize')) {
    if (updateCallbacks && typeof updateCallbacks.onVolunteersReallocate === 'function') {
      updateCallbacks.onVolunteersReallocate();
    }
    return `### 👥 GenAI Volunteer Optimization Plan

**Analysis:** Current staff distribution shows a surplus at the Main Plaza and a critical shortage at Section 112 (ADA Seating) and Gate B (Congested).

#### 🔄 Recommended Reallocations
* **Yuki (ADA Escort):** Move from Section 112 Ramp to Gate B ticket scanners to assist disabled visitors stuck in bottlenecks.
* **Aisha (Info Host):** Move from Gate C Plaza to the main transit intersection to assist with multilingual routing.
* **Sophia (Medical Escort):** Position at Section 120 (near active Heat Exhaustion incident INC-2042).

*I have synchronized these recommendations with the operational map. Pins have updated to show the optimized volunteer positions.*`;
  }

  if (q.includes('weather') || q.includes('heat') || q.includes('advisory') || q.includes('hot')) {
    return `### ☀️ Weather Intelligence: Extreme Heat Action Plan

**Forecast:** High of 88°F with 72% humidity. Wet Bulb Globe Temperature (WBGT) reaches **82°F** (High Risk).

#### 📋 Action Advisory Drafted:
1. **Hydration Stations:** Activate 14 mobile water stations. Remind volunteers to rotate shifts every 45 mins.
2. **Cooling Zones:** Direct fans to air-conditioned Club suites and indoor pavilion near Gate C.
3. **Operations Broadcast Alert:**
   - *Title:* "Stay Hydrated at MetLife Stadium"
   - *Body:* "Free water refill stations are active at Sectors 101, 122, 204, and 220. Show this message at any food kiosk for a free cup of ice. Seek air-conditioned cooling centers at Level 2 Suites if needed."
4. **Medical Alert:** Advise Medical Units to expect heat-related issues in sun-exposed east stands (Sectors 130-145).`;
  }

  // General prompt response
  return `### 🧠 Gemini Operations Command System

**Query Processed:** "${query}"

Based on the operational telemetry of ${DATA_STORE.stadiums[DATA_STORE.activeStadium].name}:
- **Crowd Safety Index:** 94% (Stable)
- **Active Alerts:** ${DATA_STORE.incidents.filter(i => i.status === 'Active').length} unresolved incidents.
- **Recommendation:** Keep monitoring Gate B wait times. To run simulations, ask me to **"simulate gate closure"** or **"optimize volunteer layout"**.`;
}

/**
 * Generate responses for the Multilingual Fan Chat Assistant
 */
function generateFanAIResponse(query, lang) {
  const q = query.toLowerCase();
  const res = DATA_STORE.fanResponses[lang] || DATA_STORE.fanResponses.en;
  
  if (q.includes('gate') || q.includes('wait') || q.includes('espera') || q.includes('attente') || q.includes('warten')) {
    return res.gateC;
  }
  if (q.includes('wheelchair') || q.includes('step-free') || q.includes('accessible') || q.includes('silla') || q.includes('handicap') || q.includes('rollstuhl') || q.includes('車いす')) {
    return res.accessibility;
  }
  if (q.includes('transit') || q.includes('manhattan') || q.includes('train') || q.includes('bus') || q.includes('transporte') || q.includes('transport') || q.includes('電車') || q.includes('バス')) {
    return res.transit;
  }
  if (q.includes('eco') || q.includes('green') || q.includes('food') || q.includes('comida') || q.includes('nourriture') || q.includes('essen') || q.includes('エコ') || q.includes('食べ物')) {
    return res.ecofood;
  }

  // Fallback translation response
  const fallbacks = {
    en: "I can help with gate wait times, step-free access, transit options, and eco-friendly concessions. Try typing 'wheelchair route' or 'Gate C wait time'.",
    es: "Puedo ayudarte con los tiempos de espera de las puertas, accesibilidad, transporte público y comida ecológica. Escribe 'ruta accesible' o 'tiempo de espera puerta C'.",
    fr: "Je peux vous aider avec les temps d'attente aux portes, l'accès handicapé, les transports et les restaurants écologiques. Essayez 'accès fauteuil roulant' ou 'temps d'attente Porte C'.",
    de: "Ich kann bei Tor-Wartezeiten, Barrierefreiheit, Nahverkehr und Bio-Essen helfen. Versuchen Sie 'Rollstuhlweg' oder 'Wartezeit Tor C'.",
    ar: "يمكنني المساعدة في معرفة أوقات انتظار البوابات، ومسارات ذوي الاحتياجات الخاصة، وخيارات النقل، والأطعمة الصديقة للبيئة. جرب كتابة 'مسار الكراسي المتحركة' أو 'وقت انتظار البوابة C'.",
    ja: "ゲートの待ち時間、車いす用ルート、交通機関、環境に優しい飲食についてご案内します。「車いすルート」や「ゲートCの待ち時間」と入力してください。"
  };

  return fallbacks[lang] || fallbacks.en;
}

/**
 * Simulate scanning an uploaded recycling image
 */
function simulateEcoScan(callback) {
  setTimeout(() => {
    callback({
      success: true,
      pointsEarned: 50,
      confidence: 0.96,
      message: "AI recognized a biodegradable FIFA cup inside the smart recycling bin chute."
    });
  }, 2000); // 2 second scan delay
}

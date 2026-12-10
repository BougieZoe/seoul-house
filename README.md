![SEOUL HOUSE — a modern brick villa in Seoul](docs/img/cover.jpg)

<h1 align="center">SEOUL HOUSE</h1>
<h3 align="center">SEOUL · 2026</h3>

<p align="center"><em>A brick villa on a quiet Seoul street, written to be walked through.</em></p>

<p align="center"><sub>For 시경 아저씨 — made with love, just because it was fun to make something for him.</sub></p>

<p align="center">
  <a href="https://bougiezoe.github.io/seoul-house/"><strong>▶ OPEN SEOUL HOUSE →</strong></a><br>
  <sub>One file · 760 KB · desktop and phone · no install · WebGL2</sub>
</p>

<p align="center">
  <code>three.js r160</code> &nbsp;·&nbsp; <code>single HTML</code> &nbsp;·&nbsp; <code>0 external requests</code> &nbsp;·&nbsp; <code>MIT</code> &nbsp;·&nbsp; <code>EN · 한국어 · 中文 · 日本語</code>
</p>

---

## The weather

![Clear, rain, snow and dusk on the street outside the villa](docs/img/weather-loop.gif)

Open the link above, or download `index.html` and double-click it. It is one self-contained file, so it also runs offline, without a server, a CDN or a single network request.

The loop above cycles the five states the street can be in: **clear → rain → snow → dusk → night**. Press `1` `2` `3` `4` to switch, or use the buttons top-left on a phone.

![Clear, rain, snow and night](docs/img/weather.jpg)

<sub>Clear, rain, snow and night from the same spot on the street. Rain draws layered ripple rings and splashes on the asphalt; snow settles only on up-facing surfaces.</sub>

<details>
<summary>How the weather behaves</summary>

| State | What changes |
|---|---|
| **Clear** | rain and snow layers are hidden outright, not just faded to zero; leaves drift |
| **Rain** | layered ripple rings and splash flashes on asphalt, puddle tint, wet-surface darkening |
| **Snow** | accumulation only on up-facing surfaces; roads and pavements turn white |
| **Dusk / night** | windows, room lights and street lamps follow the darkness |
| **Indoors** | weather is suppressed inside shops and restored, exactly as chosen, on the way out |

Weather moves on **real elapsed time**, not the capped frame step, so the sky clears in a second or two on a slow phone as well as a fast desktop.

</details>

---

## The house

![Dining table set for dinner](docs/img/dining.png)

**SEOUL HOUSE** is a three-storey brick villa behind a low wall, on a street of ginkgo trees, a convenience store, a cafe and a cat that has somewhere to be. It begins with the domestic detail of a Seoul family house — ondol floors, a fridge that is never quite empty, a rooftop where the cabbage is salted in November — and turns it into a place you can walk through.

> The goal is not realism by polygon count. It is **legibility**: kimchi is kimchi, the stove is a stove, and everything sits on something.

---

## The project

| | |
|---|---|
| **Site** | a villa and a street block: convenience store, cafe, stalls, ginkgo avenue |
| **Levels** | 1F living, dining, kitchen, bath · 2F bedroom and desk · 3F rooftop kimjang |
| **Delivery** | one self-contained `index.html`, ~760 KB, three.js inlined and tree-shaken |
| **Assets** | none: geometry, textures, music and voice lines are all generated in code |
| **Source** | ~6,000 lines across ten parts, concatenated into one module scope |
| **Platforms** | current Chrome, Edge, Safari; iOS and Android with touch controls |
| **Languages** | English, 한국어, 中文, 日本語, switched at runtime |
| **Network** | 0 external requests |

---

## The plan

| Ground floor | Upper floors |
|---|---|
| ![](docs/img/living.png) | ![](docs/img/bedroom.png) |

The house is a stack of rooms joined by a stair rather than a corridor with doors.

On the **ground floor** the living room faces the street; the **dining table** sits between it and the **kitchen**, and the bathroom is tucked behind. **Upstairs** is the bedroom, with a desk whose monitor shows a Mac-style desktop. The **stair** opens onto the **rooftop**, where the kimjang is laid out.

> The best rooms are not the largest ones. They are the ones that look lived in at a glance.

---

## Why it works

### 1. A fridge that behaves
Contents are placed by a **shelf packer**: it measures each item, fills shelves row by row, and is audited at build time. `window.__fridge.violations` must be empty — every jar stays inside the fridge, on a shelf, with the door able to close.

![Fridge with packed shelves](docs/img/fridge.png)

### 2. Rooftop kimjang
Napa cabbage halves with layered red paste, a brine tub, chilli threads drying on a mat and onggi jars. Readable from across the roof, because each shape is recognisable before it is detailed.

![Rooftop kimjang](docs/img/rooftop-kimjang.png)

### 3. Weather that settles
Rain, snow and night are controlled by a single state that **always wins**. Choosing *Clear* clears every precipitation layer; shop interiors can only hide the weather, never re-enable it; and the choice you made is restored when you step back outside.

### 4. Shadows stay on
Shadows are what ground the props. Performance work goes through **adaptive resolution** and a manual **Quality** switch, never through disabling `shadowMap`.

### 5. Every prop has a surface
The 2F floor exists only for part of the plan (there is a stair opening), so anything placed there has to be checked. `test/float.mjs` flags every small mesh with nothing under it.

### 6. A street that lives
Pedestrians, a cat, ginkgo leaves, a synthesised ballad playing on the living-room TV, voice lines from neighbours, and shops you can walk into.

![Ginkgo street in daylight](docs/img/street-day.jpg)

### The street after dark

| Dusk · the barbecue stall | Night · the convenience store |
|---|---|
| ![Dusk on the street, a barbecue stall sign lit](docs/img/street-dusk.jpg) | ![Night, a convenience store with customers inside](docs/img/street-night.jpg) |

![Inside the convenience store, Drinks and Coffee counter](docs/img/store-interior.jpg)

<sub>In-scene captures, including the HUD basket: you can walk into the shops, pick things up and pay at the counter.</sub>

---

## Lived-in details

- Dining table with place settings and a stew pot
- TV unit with soundbar, sofa and coffee table
- Kitchen counter with dish rack, cutting board and a ramen pot you can cook
- A bed with a crumpled duvet and uneven pillows
- A desk, a monitor and a lamp
- Bathroom with towels and a stool
- Convenience store, cafe, stalls and a chicken-and-beer order
- Wet roads, snow on rooftops, leaves along the kerb

---

## Palette

![Brick, ginkgo, asphalt, onggi, gochugaru, snow and window light](docs/img/palette.jpg)

| Colour | Where it is used |
|---|---|
| **Brick** | facades, garden walls, the house itself |
| **Ginkgo** | street trees and leaf litter; the one warm accent in the street |
| **Asphalt** | roads, and the surface that rain ripples read on |
| **Onggi** | kimjang jars and storage pots |
| **Gochugaru** | chilli, kimchi paste, the red mailbox |
| **Snow** | up-facing surfaces only |
| **Window light** | dusk interiors, the reason the house looks occupied |

<sub>Swatches are approximate values read from the scene, not a separate design system.</sub>

---

## Controls

| | Desktop | Phone |
|---|---|---|
| Move | `W` `A` `S` `D` | left stick |
| Look | mouse (click to capture) | drag right half |
| Interact | `E` | tap the prompt |
| Weather | `1` clear · `2` rain · `3` snow · `4` night | top-left buttons |
| Room tour, sound, language, quality | menu (top right) | menu (top right) |

Phone: adaptive resolution keeps the frame rate up, and **Quality: high** can be switched on manually when the device can afford it.

---

## Technical notes

```text
src/
  template.html    HTML/CSS shell: HUD, menu, hints, no-WebGL fallback
  p0_i18n.js       EN / KO / ZH / JA strings
  p1_core.js       renderer, helpers (box/cyl/sph/grp/cm), canvas textures, weather-aware materials
  p2_world.js      ground, street, buildings, trees, sky
  p3_house.js      the three floors, stairs, rooms, lights, colliders
  p5_detail.js     kitchen, living, small details, people, talk interactions
  p7_life.js       fridge shelf packer, ramen, soju, lived-in clutter
  p8_props.js      table setting, stove, TV, sofa, toilet, Mac desktop, bed, kimchi
  p4_systems.js    main loop, weather, day/night, audio, interactions, collisions
  p6_tour.js       room tour, menu, quality control, audio suspend on tab hide
  p9_ds.js         street shops, music, voice, basket, faces, optional dusk
test/              headless-Chromium audits: fridge containment, floating objects, screenshots
docs/img/          README images
```

Design choices worth knowing:

- **One module scope.** `build.sh` concatenates the parts, so shared helpers are plain top-level bindings. `const` helpers are not hoisted — `p8` sits after `p7` for that reason.
- **Helper convention.** `box / cyl / sph` take `y` as the **bottom** of the object, `el` (ellipsoid) takes `y` as the **centre**, and a rotated cylinder needs an explicit centre. Most "floating object" bugs come from mixing these up.
- **Weather layers own their visibility.** Rain, snow and leaves are tagged `userData.wx`; other systems (shop interiors) may hide them but never switch them back on.
- **Time-based animation.** Weather and day/night use real elapsed time, so behaviour is frame-rate independent.

---

## Build

```bash
./build_standalone.sh      # installs three@0.160.0 + esbuild locally, writes ./index.html
```

Requires Node 18+ and Python 3. The output is a single file with three.js inlined.

`./build.sh` alone only concatenates the sources into `all.js` and syntax-checks them; the result is not runnable without the bundle step, so always test `index.html`.

## Tests

```bash
npm i --no-save playwright
node test/run_audit2.mjs index.html          # fridge containment audit
node test/float.mjs index.html               # floating-object report
node test/shots.mjs index.html out '[{"n":"dining","x":-3.2,"z":-4.4,"y":0.1,"yaw":0,"pitch":-0.25}]'
```

## Scaling notes

The scene is built from many small meshes. That is fine today, but per-object draw calls are the first thing to hurt on low-end phones as props are added. Static batching of non-moving props is the planned next step.

## Roadmap

- Static batching for non-moving props
- Reflective puddles, snow footprints
- Contact shadows and more Korean street furniture

---

## License

[MIT](LICENSE) — use it, learn from it, remix it; keep the copyright notice.

## Credits

Built on [three.js](https://threejs.org/) (MIT). All geometry, textures, music and voice lines are generated in code; there are no third-party assets or real people in the scene. The convenience store is set-dressed as CU, a Korean chain; the name is street dressing only and implies no affiliation.

---

## The Korean-aesthetic branch

`korean-aesthetic` is a pass over the street shop and the house with one rule:
a Korean would have to recognise each thing as theirs.

**The shop.** The convenience store is now CU — purple and lime fascia, 서
울집 앞 편의점 / 24시간 / 연중무휴 on the light box, a CU floor decal at the
door. Inside: four glass-door drinks coolers holding 삼다수, 게토레이,
포카리스웨트, 코카콜라, 칠성사이다, 참이슬, 카스, 바나나맛우유, 맥심 모카골드;
four shelf runs a side with 신라면, 진라면, 불닭볶음면, 짜파게티, 햇반,
스팸, 김, 새우깡, 허니버터칩, 월드콘, 투게더 and the rest, each facing
carrying its own brand block and price tag. The 즉석라면 counter with its
induction hob, pot and cup-noodle rack is at the back, next to the microwave
and the hot-water tap. A purple 택배함 parcel locker stands on the pavement
outside. The original sign had no rotation and sat behind the new shopfront,
so it never faced the street — that is fixed.

**The house.** Skirting board along every wall, a stand-alone 김치냉장고
beside the kitchen, a rented 정수기 by the balcony door, a 벽걸이 에어컨 over
the bedroom, a bidet panel on the toilet, slippers left at the entry, a wall
clock over the kitchen, quartz worktop in place of the dark one, stainless
(not sky-blue) hood and duct, door seams and handles on the kitchen run, and
tile to the ceiling in the bathroom. The walls are papered a warm off-white
and the ceiling white board, both with a little self-light, because the sky
hemisphere can only give them the cool end of its gradient and the whole
interior used to read grey.

---

<p align="center"><sub>For 시경 아저씨, with love.</sub></p>

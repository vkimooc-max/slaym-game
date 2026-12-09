# Level complete screen (احسنت!) with a self-bouncing jelly slime

level_complete.html = complete working reference (open in any browser; the animated torch background frames are embedded).
slime_icon.png = the original icon (transparent PNG).

Screen layout (scene 768 x 1396, design pixels, built in HTML/CSS inside a scaled container)
- Top bar: back button, "المستوى N", "الخطوات: N", gem icon
- Gold title "احسنت!", panel with gold border, "اكتمل المستوى N!", 3 stars (pop in one by one), stats box (time / score with count-up), green button "المستوى التالي", gray button "القائمة الرئيسية"
- Font: Cairo (Google Fonts, weights 600/800/900). Falls back to system Arabic fonts offline.
- Data at the top of the script: const DATA = {level:6, steps:12, time:'0:45', score:1560, stars:3};
- Buttons dispatch window events: 'next-level' and 'main-menu' (hook your game logic there).
- Slime placement: const CFG = {x:395, y:478, size:1.0} (bottom-center of the slime, design px)

Slime animation (all procedural, no keyframes)
- Rigid body bounces by itself: rest, squat (anticipation), launch, air, landing. Cycle: big hop, big hop, small hop.
- Global squash and stretch follows velocity (stretches when fast, squashes on landing).
- The icon is drawn on a 22x14 textured mesh with spring physics. Inertial force from the body acceleration is applied to every vertex (heavier at the top), so the head lags and wobbles on takeoff and landing; the arms are looser and heavier so they flap and swing outward.
- Touch: press and drag the slime to stretch it (follows the finger, wobbles back on release); a quick tap makes it hop.

## Prompt to give Claude Code
Add the level-complete screen from level_complete.html (reference implementation) to my game, using slime_icon.png for the character.
- Recreate the layout and styling exactly (RTL Arabic, gold-bordered dark panel, stars, stats, two buttons) and feed it real data: level, steps, time, score, stars.
- Keep the slime bouncing by itself with jelly physics (mesh deformation driven by body acceleration, squash and stretch, flapping arms), and keep drag-to-stretch and tap-to-hop.
- Wire the buttons to my game's next-level and main-menu actions; show it over the animated dungeon background with the dim overlay.
- Port it to my game's engine and code style, run physics at a fixed 60 Hz step.

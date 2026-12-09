# Interactive slime (5 expressions) on the animated torch background

slime_game.html = complete working reference (open in any browser; torch frames are embedded).
sprites/ = the 5 expressions, cut out from the original art, all 912x752 with transparent background and perfectly aligned
(angry, happy, dizzy, wink, shock), so they can cross-fade without any shift.

Placement (scene 768 x 1396): const CFG = {x:384, y:704, size:1.0}
- x, y = bottom-center of the slime body (it stands on the lit platform in front of the arch). size 1.0 = body about 360 px wide.
- A gear button in the page opens sliders for size / x / y; the numbers are shown under the sliders.

Behavior
- Sprite is drawn on a 20x18 textured mesh with spring physics (jelly). Press and drag: the mesh near the finger follows the finger and stretches; on release it wobbles back. Bottom rows are stiffer and clamped to the floor.
- Expressions:
  - default / idle: angry (with a faint tremble)
  - while pressing and dragging (stretching): shock
  - release after a big stretch: dizzy for 2 s, then back to angry
  - quick tap (under 320 ms): jump with squash and stretch + speech bubble; taps cycle happy -> wink -> angry; happy and wink go back to angry after 6 s
- Puddle: a glossy slime puddle under the slime (wobbling edge, wet sheen on the stone, mirrored reflection of the slime, warm torch reflections, glints). It widens when the slime squashes; on landing from a jump it shows ripple rings and a small splash of droplets.
- Faces cross-fade (about 7 frames); a bubble with Arabic phrases appears above the head.

## Prompt to give Claude Code
Add the interactive slime character to my game's dungeon scene, using slime_game.html in slime_final_pack/ as the reference implementation and the sprites in slime_final_pack/sprites/ (angry, happy, dizzy, wink, shock).
- Keep the behavior: jelly mesh deformation that follows the finger while dragging; shock face while stretching; dizzy after a big stretch; quick tap = jump + speech bubble + cycle happy / wink / angry; cross-fade between expressions; back to angry after a few seconds.
- Stand it at the center of the scene on the floor, on top of the animated torch background; keep x, y and size configurable.
- Port it to my game's engine and code style, run physics at a fixed 60 Hz step, support touch and mouse, keep the speech texts configurable.

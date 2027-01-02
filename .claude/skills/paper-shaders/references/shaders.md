# Shaders and their own parameters

From the docs of @paper-design/shaders 0.0.84. In vanilla JS each parameter `name` is the uniform `u_name`.

## Color Panels
Glowing translucent 3D panels rotating around a central axis.
- `colors`: Up to 7 colors used to color the panels
- `colorBack`: Background color
- `density` [0, 7]: Angle between every 2 panels
- `angle1` [-1, 1]: Skew angle applied to all panes
- `angle2` [-1, 1]: Skew angle applied to all panes
- `length` [0, 3]: Panel length (relative to total height)
- `edges`: Color highlight on the panels edges
- `blur` [0, 0.5]: Side blur (0 for sharp edges)
- `fadeIn` [0, 1]: Transparency near central axis
- `fadeOut` [0, 1]: Transparency near viewer
- `gradient`: Color mixing within a panel (0 = solid panel color, 1 = gradient of two colors), needs 2+ colors

## Dithering
Animated 2-color dithering over multiple pattern sources (noise, warp, dots, waves, ripple, swirl, sphere). Great for retro, print-like, or stylized UI textures.
- `colorBack`: Background color
- `colorFront`: Foreground (ink) color
- `type`: Dithering type
- `shape`: Shape pattern type
- `size` [0.1, 120]: Pixel size of dithering grid

## Dot Grid
Static grid pattern made of circles, diamonds, squares or triangles.
- `colorBack`: Background color
- `colorFill`: Shape fill color
- `colorStroke`: Shape stroke color (needs strokeWidth > 0)
- `shape`: Shape type
- `size` [0, 100]: Base size of each shape, pixels
- `gapX` [0, 1000]: Pattern horizontal spacing, pixels
- `gapY` [0, 1000]: Pattern vertical spacing, pixels
- `strokeWidth` [0, 100]: Outline stroke width, pixels (needs colorStroke alpha > 0)
- `sizeRange` [0, 1]: Random variation in shape size (0 = uniform size, higher = random value up to base size)
- `opacityRange` [0, 1]: Random variation in shape opacity (0 = all shapes opaque, higher = semi-transparent dots)

## Dot Orbit
Animated multi-color dots pattern with each dot orbiting around its cell center. Supports up to (4 x 10) colors, shape and motion controls. Great for playful, dynamic backgrounds and UI textures.
- `colors`: Up to 10 base colors
- `colorBack`: Background color
- `size`: Dot radius relative to cell size
- `sizeRange` [0, 1]: Random variation in shape size (0 = uniform size, higher = random value up to base size)
- `spreading` [0, 1]: Maximum orbit distance (dots are static at spreading = 0)
- `stepsPerColor`: Number of extra colors between base colors (1 = N colors, 2 = 2×N, 3 = 3×N, …), needs 2+ colors

## Fluted Glass
Fluted glass image filter transforms an image into streaked, ribbed distortions, giving a mix of clarity and obscurity.
- `colorBack`: Background color
- `colorShadow`: Shadows color (needs shadows > 0)
- `colorHighlight`: Highlights color (needs highlights > 0)
- `image`: Image to use for the effect
- `shape`: Shape of the grid
- `distortionShape`: Shape of the distortion
- `size` [0.01, 1]: Size of the distortion shape grid
- `highlights`: Thin strokes along distortion shape; useful for antialiasing on the small grid
- `shadows` [0, 1]: Color gradient added over both image and background, following the distortion shape (needs colorShadow alpha > 0)
- `angle` [-360, 360]: Direction of the grid relative to the image
- `distortion` [0, 1]: Power of distortion applied within each stripe
- `shift` [-1, 1]: Texture shift in direction opposite to the grid (needs distortion > 0)
- `stretch` [0, 1]: Extra distortion along the grid lines
- `blur`: One-directional blur over the image and extra blur around the edges
- `edges` [0, 1]: Glass distortion and softness on the image edges
- `grainMixer` [0, 1]: Strength of grain distortion applied to the shapes’ edges (needs distortion > 0)
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay
- `marginLeft`: Distance from the left edge to the effect
- `marginRight`: Distance from the right edge to the effect
- `marginTop`: Distance from the top edge to the effect
- `marginBottom`: Distance from the bottom edge to the effect
- `margin`: Shorthand for marginLeft, marginRight, marginTop and marginBottom: sets all four at once, a side set on its own wins

## Gem Smoke
Fluid, smoke shape animating behind the input image and being distorted by shape
- `colors`: Up to 6 colors
- `colorBack`: Background color
- `colorInner`: Additional color inside the input shape, mixing with smoke
- `image`: Optional image used as an effect mask. A transparent background is required.
- `shape`: Predefined shape used as an effect mask (needs no image)
- `size` [0, 1]: Size of smoke shape relative to the image box
- `outerDistortion` [0, 1]: Power of smoke distortion outside the input shape, defined by the alpha channel (needs outerGlow > 0)
- `innerDistortion` [0, 1]: Power of smoke distortion inside the input shape, defined by the alpha channel (needs innerGlow > 0)
- `outerGlow` [0, 1]: Visibility of smoke shape out of the input shape (shape defined by alpha channel)
- `innerGlow` [0, 1]: Visibility of smoke shape inside the input shape (shape defined by alpha channel)
- `offset` [-1, 1]: Vertical offset of smoke inside the shape (needs innerGlow > 0)
- `angle` [-360, 360]: Smoke direction

## God Rays
Animated rays of light radiating from the center, blended with up to 5 colors. The rays are adjustable by size, density, brightness and center glow. Great for dramatic backgrounds, logo reveals, and VFX like energy bursts or sun shafts.
- `colors`: Up to 5 ray colors
- `colorBack`: Background color
- `colorBloom`: Color overlay blended with the rays (needs bloom > 0)
- `intensity` [0, 1]: Visibility/strength of the rays
- `density` [0, 1]: Number of rays
- `spotty` [0, 1]: Length of the rays
- `midSize` [0, 10]: Size of the circular glow shape in the center (needs midIntensity > 0)
- `midIntensity` [0, 1]: Brightness/intensity of the central glow (needs midSize > 0)
- `bloom` [0, 1]: Strength of the bloom/overlay effect

## Grain Gradient
Multi-color gradients with grainy, noise-textured distortion available in 7 animated abstract forms.
- `colors`: Up to 7 colors used in the gradient
- `colorBack`: Background color
- `shape`: Shape type
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `intensity` [0, 1]: Distortion between color bands
- `noise`: Grainy noise overlay

## Halftone CMYK
CMYK halftone printing effect with customizable dot patterns and ink colors for each channel
- `colorBack`: Background (paper) color
- `colorC`: Cyan ink color (alpha controls layer transparency, not dot size)
- `colorM`: Magenta ink color (alpha controls layer transparency, not dot size)
- `colorY`: Yellow ink color (alpha controls layer transparency, not dot size)
- `colorK`: Black ink color (alpha controls layer transparency, not dot size)
- `image`: Image to use for the effect
- `type`: Dot type style (dots and ink differ most at low softness)
- `size` [0.01, 1]: Grid size (relative to image box)
- `gridNoise`: Displaces both dot positions and color sampling points (positions only with sharp type); naturally makes the background more visible
- `softness`: Dots edge softness
- `contrast` [0, 2]: Input image contrast
- `gainC`: Proportional cyan gain that enhances existing dots (needs colorC alpha > 0)
- `gainM`: Proportional magenta gain that enhances existing dots (needs colorM alpha > 0)
- `gainY`: Proportional yellow gain that enhances existing dots (needs colorY alpha > 0)
- `gainK`: Proportional black gain that enhances existing dots (needs colorK alpha > 0)
- `floodC` [0, 1]: Uniform cyan flood applied to all dots (needs colorC alpha > 0)
- `floodM` [0, 1]: Uniform magenta flood applied to all dots (needs colorM alpha > 0)
- `floodY` [0, 1]: Uniform yellow flood applied to all dots (needs colorY alpha > 0)
- `floodK` [0, 1]: Uniform black flood applied to all dots (needs colorK alpha > 0)
- `grainMixer` [0, 1]: Strength of grain disturbing dots shape
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay
- `grainSize` [0, 1]: Grain texture size for both grain and overlay, relative to image box (needs grainMixer or grainOverlay > 0)

## Halftone Dots
A halftone-dot image filter featuring customizable grids, color palettes, and dot styles
- `colorBack`: Background color
- `colorFront`: Foreground color (needs originalColors off)
- `image`: Image to use for the effect
- `type`: Dot style
- `originalColors`: Use the sampled image’s original colors instead of colorFront
- `inverted`: Inverts the image luminance, doesn’t affect the color scheme (needs contrast > 0)
- `grid`: Dots grid type
- `size` [0.01, 1]: Grid size relative to the image box
- `radius` [0, 2]: Maximum dot size (relative to the grid cell)
- `contrast` [0, 1]: Contrast of the sampled image: at 0 luminance is flat, so all dots are equal size and the image is lost (with originalColors, dots still take the image colors)
- `grainMixer` [0, 1]: Strength of grain distortion applied to shape edges
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay
- `grainSize` [0, 1]: Scale of both grain distortion and grain overlay (needs grainMixer or grainOverlay > 0)

## Heatmap
A glowing gradient of colors flowing through an input shape. The effect creates a smoothly animated wave of intensity across the image. With default colors, it shifts from cool blues to hot reds, like thermal energy radiating through the shape.
- `colors`: Up to 10 colors used to color the heatmap
- `colorBack`: Background color
- `image`: Image to use for the effect
- `angle` [-360, 360]: Direction of the heatwaves (angle relative to the shape), needs innerGlow or outerGlow > 0
- `noise` [0, 1]: Grain applied across the entire graphic
- `innerGlow` [0, 1]: Size of the heated area inside the input shape
- `outerGlow` [0, 1]: Size of the heated area outside the input shape
- `contour` [0, 1]: Heat intensity near the edges of the input shape

## Image Dithering
A dithering image filter with support for 4 dithering modes and multiple color palettes (2-color, 3-color, and multicolor options, using either predefined colors or colors sampled from the original image).
- `colorBack`: Background color (needs originalColors off)
- `colorFront`: Foreground color (needs originalColors off)
- `colorHighlight`: Secondary foreground color (set it same as colorFront to get a classic 2-color dithering), needs originalColors off
- `image`: Image to use for the effect
- `type`: Dithering type
- `originalColors`: Use the original colors of the image
- `inverted`: Inverts the image luminance, doesn’t affect the color scheme
- `size` [0.1, 120]: Pixel size of dithering grid; linked to the screen space, not to the image box
- `colorSteps`: Number of colors to use (applies to both color modes)

## Lens Distortion
Lens Distortion image filter separates an image into shifting color layers (recreating the chromatic aberration of a lens) and warps the image geometry itself, curving it outward or inward like barrel and pincushion distortion.
- `image`: Image to use for the effect
- `imageX` [-1, 1]: Pans the image horizontally behind the effect without moving the effect (0 = centered)
- `imageY` [-1, 1]: Pans the image vertically behind the effect without moving the effect (0 = centered)
- `spread` [0, 1]: Color split strength, how far the layers are pushed apart; the master control for chromatic aberration: at 0 there is no split and other color controls do nothing
- `bias` [-1, 1]: Color distribution along the spread: 0 = even, toward ±1 = bunched at one end of the fan and spread out at the other (needs spread > 0, count > 2)
- `angle` [-360, 360]: Angle of the color spread in degrees (needs spread > 0, perspective < 1)
- `perspective` [0, 1]: Spread direction: 0 = straight line along angle, 1 = radial burst from the center (needs spread > 0)
- `count`: Number of color layers in the spread: more blend into a blur, fewer stay as separate ghost copies (needs spread > 0)
- `dispersion` [0, 1]: Color dispersion: 1 = each layer gets its own spectrum color for a chromatic aberration look, 0 = all layers keep the image color for a plain blur (needs spread > 0)
- `dispersionShift` [-1, 1]: Where dispersion applies: 0 = whole image, -1 = soft circular center zone only, 1 = edges only (needs spread > 0, dispersion > 0)
- `dispersionColor`: Rotates the colors around the hue wheel, 0 to 1 for a full turn (needs spread > 0, dispersion > 0)
- `focusCenter`: Reduces the spread in a circular center zone: 0 = full spread, higher = layers move closer, creating a focus illusion (needs spread > 0)
- `focusEdges`: Reduces the spread along the image edges: 0 = full spread, 1 = original image at the edges whatever the spread (needs spread > 0)
- `swirl` [-1, 1]: Bends the spread around the image center so layers trail along circles like a vortex; each layer rotates by an angle growing along the spread, fading out beyond the inscribed circle (needs spread > 0)
- `noise` [0, 1]: Noise distortion over the spread direction within the spread distance (needs spread > 0)
- `noiseFrequency` [0, 1]: Noise frequency (scale), higher value gives more detailed distortion (needs spread > 0, noise > 0)
- `noiseOffset` [0, 1]: Moves the noise diagonally; works as a seed for a different scatter (needs spread > 0, noise > 0)
- `lensBulge` [-1, 1]: Lens warp of the image geometry, applied before the color spread: 0 = flat, positive = fisheye bulge, negative = pincushion; strong positive values fade the corners
- `lensCircle` [0, 1]: Squeezes pixels outside the circle inward: 0 = off, 1 = exact circular image at any lensBulge; near the rim it also makes the spread radial and damps it, keeping the edge clean
- `grainMixer` [0, 1]: Scatters the spread with grain noise, breaking up the edges of the colored layers (needs spread > 0)
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay

## Liquid Metal
Futuristic liquid metal material applied to uploaded logo or abstract shape.
- `colorBack`: Background color
- `colorTint`: Overlay color (color burn blending used)
- `image`: Optional image used as an effect mask. A transparent background is required.
- `shape`: Predefined shape used as an effect mask (none = the effect fills the canvas), needs no image
- `repetition` [1, 10]: Density of pattern stripes
- `contour`: Strength of the distortion on the shape edges
- `distortion` [0, 1]: Noise distortion over the stripes pattern
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `angle` [-360, 360]: Direction of pattern animation (angle relative to the shape)
- `shiftRed` [-1, 1]: R-channel dispersion
- `shiftBlue` [-1, 1]: B-channel dispersion

## Mesh Gradient
A flowing composition of color spots, moving along distinct trajectories and transformed by organic distortion.
- `colors`: Up to 10 color spots
- `distortion` [0, 1]: Power of organic noise distortion
- `swirl` [0, 1]: Power of vortex distortion
- `grainMixer` [0, 1]: Strength of grain distortion applied to the shapes’ edges
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay

## Metaballs
Up to 20 colored gooey balls moving around the center and merging into smooth organic shapes.
- `colors`: Up to 8 base colors, applied to the balls in order (colors beyond count are unused)
- `colorBack`: Background color
- `size` [0.01, 1.25]: Size of the balls
- `count`: Number of balls (fractional values shrink the last ball)

## Neuro Noise
A glowing, web-like structure of fluid lines and soft intersections. Great for creating atmospheric, organic-yet-futuristic visuals.
- `colorFront`: Graphics highlight color
- `colorMid`: Graphics main color
- `colorBack`: Background color
- `brightness` [0, 1]: Luminosity of the crossing points
- `contrast` [0, 1]: Sharpness of the transition between colorMid and colorBack

## Paper Texture
Static texture built from a combination of grains, noises and fold patterns; works as an image filter or as a standalone texture
- `colorBack`: Color behind the paper sheet, visible where clip cuts the image away, or through a semi-transparent colorPaper or colorShadow
- `colorPaper`: Color of the paper sheet, can be blended into the image
- `colorShadow`: Color of the patterns (grain, fiber, crumples, wrinkles and folds) over the paper sheet, can be blended into the image
- `image`: Image over the paper texture; it can be blended into the texture and bend by it
- `clip`: Cuts the paper sheet to the image frame (needs image)
- `distortion` [-1, 1]: How much the image bends with the paper surface; negative values bend it the opposite way (needs image)
- `blending` [0, 1]: Amount of image-to-paper blending (0 = original image color, 1 = image multiplied with the paper pattern), needs image
- `seed` [0, 1000]: Seed applied to every pattern: crumples, wrinkles, folds, roughness, fiber and drops
- `angle` [-360, 360]: Light direction, clockwise from the canvas top; also sets the direction of the roughness rows (needs crumples, wrinkles, folds, roughnessRows or drops > 0)
- `roughness` [0, 1]: Fine grain covering the surface evenly
- `roughnessSize` [0, 1]: Scale of the roughness grain (needs roughness > 0)
- `roughnessRows` [0, 1]: Aligns roughness into stripes: 0 = even scatter, 1 = laid-paper rows running across the angle direction (needs roughness > 0)
- `fiber` [0, 1]: Curly thread-like noise covering the surface evenly
- `fiberSize` [0, 1]: Scale of the fiber noise (needs fiber > 0)
- `drops` [0, 1]: Speckle visibility; unlike other patterns it darkens the image instead of adding a colorShadow shape
- `folds`: Straight vertical and horizontal fold lines producing ridges and valleys, depending on the angle value
- `foldSizeX` [0, 1]: Size of the vertical folds; higher values give fewer and wider folds (needs folds > 0)
- `foldSizeY` [0, 1]: Size of the horizontal folds; higher values give fewer and wider folds (needs folds > 0)
- `foldOffsetX` [0, 1]: Shifts the vertical folds across the surface (needs folds > 0)
- `foldOffsetY` [0, 1]: Shifts the horizontal folds across the surface (needs folds > 0)
- `wrinkles` [0, 1]: Even facet pattern over the surface; looks like crumple lines but repeats instead of being counted; shaped by seed and angle
- `wrinkleSize` [0, 1]: Scale of the wrinkle facets (needs wrinkles > 0)
- `crumples` [0, 1]: Set of irregular folding lines, shaped by a combination of seed and angle values
- `crumpleCount`: Number of facets in the crumple field (needs crumples > 0)

## Perlin Noise
Classic animated 3D Perlin noise with exposed controls.
- `colorBack`: Background color
- `colorFront`: Foreground color
- `proportion`: Blend point between two colors (0.5 = equal distribution)
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `octaveCount`: Perlin noise octaves number (more octaves for more detailed patterns)
- `lacunarity`: Frequency step, typically around 2. Defines how compressed the pattern is (needs octaveCount > 1)
- `persistence` [0, 1]: Roughness, falloff between octaves (needs octaveCount > 1)

## Pulsing Border
Luminous trails of color merging into a glowing gradient contour.
- `colors`: Up to 5 colors
- `colorBack`: Background color
- `aspectRatio`: Aspect ratio of the effect
- `roundness`: Border radius
- `softness`: Border edge sharpness (0 = hard edge, 1 = smooth gradient)
- `thickness` [0, 1]: Border base width
- `intensity` [0, 1]: Thickness of individual color spots (amplified by softness)
- `bloom` [0, 1]: Power of glow (0 = normal color blending, 1 = fully additive blending)
- `spots`: Number of spots added for each color
- `spotSize` [0, 1]: Angular size of spots
- `pulse`: Optional pulsing animation
- `smoke` [0, 1]: Optional noisy shape extending the border shape
- `smokeSize` [0, 1]: Size of the smoke effect (needs smoke > 0)
- `marginLeft`: Distance from the left edge to the effect
- `marginRight`: Distance from the right edge to the effect
- `marginTop`: Distance from the top edge to the effect
- `marginBottom`: Distance from the bottom edge to the effect
- `margin`: Shorthand for marginLeft, marginRight, marginTop and marginBottom: sets all four at once, a side set on its own wins

## Simplex Noise
A multi-color gradient mapped into smooth, animated curves built as a combination of 2 Simplex noises.
- `colors`: Up to 10 base colors
- `stepsPerColor` [1, 10]: Number of extra colors between base colors (1 = N colors, 2 = 2×N, 3 = 3×N, …), needs 2+ colors
- `softness`: Color transition sharpness (0 = hard edge, 1 = smooth gradient), needs 2+ colors

## Smoke Ring
Radial multi-colored gradient shaped with layered noise for a natural, smoky aesthetic.
- `colors`: Up to 10 colors used for the gradient
- `colorBack`: Background color
- `thickness` [0, 1]: Thickness of the ring shape
- `radius` [0, 1]: Radius of the ring shape
- `innerShape`: Ring inner fill (needs radius > 0)
- `noiseScale` [0, 5]: Noise frequency
- `noiseIterations`: Number of noise layers, more layers gives more details

## Spiral
A single-colored animated spiral that morphs across a wide range of shapes - from crisp, thin-lined geometry to flowing whirlpool forms and wavy, abstract rings.
- `colorBack`: Background color
- `colorFront`: Foreground (ink) color
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `density`: Spacing falloff simulating perspective (0 = flat spiral)
- `distortion` [0, 1]: Power of shape distortion applied along the spiral
- `strokeWidth`: Thickness of spiral curve
- `strokeTaper` [0, 1]: How much the stroke thins away from center (0 = constant width)
- `strokeCap`: Round cap at the start of the stroke (0 = pointed, 1 = round)
- `noise` [0, 1]: Noise distortion applied over the canvas (needs noiseFrequency > 0)
- `noiseFrequency`: Noise frequency (needs noise > 0)

## Static Mesh Gradient
Multi-point mesh gradient with up to 10 color spots, enhanced by two-direction warping, adjustable blend sharpness, and grain controls. Perfect for elegant wallpapers and atmospheric backdrops.
- `colors`: Up to 10 colors used in the gradient
- `positions` [0, 100]: Color spots placement
- `waveX` [0, 1]: Strength of sine wave distortion along X axis
- `waveXShift` [0, 1]: Phase offset applied to the X-axis wave (needs waveX > 0)
- `waveY` [0, 1]: Strength of sine wave distortion along Y axis
- `waveYShift` [0, 1]: Phase offset applied to the Y-axis wave (needs waveY > 0)
- `mixing`: Blending behavior (sharper vs. smoother color transitions)
- `grainMixer` [0, 1]: Strength of grain distortion applied to the shapes’ edges
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay

## Static Radial Gradient
Radial gradient with up to 10 blended colors, featuring advanced mixing modes, focal point controls, shape distortion, and grain effects
- `colors`: Up to 10 colors used in the gradient
- `colorBack`: Background color
- `radius` [0, 3]: Size of the shape
- `focalDistance` [0, 3]: Distance of the focal point from center
- `focalAngle` [-360, 360]: Angle of the focal point in degrees (needs focalDistance > 0)
- `falloff` [-1, 1]: Gradient decay (0 = equal color distribution)
- `mixing` [0, 1]: Blending behavior (sharper vs. smoother color transitions)
- `distortion` [0, 1]: Strength of radial distortion
- `distortionShift`: Radial distortion offset (needs distortion > 0)
- `distortionFreq` [0, 40]: Radial distortion frequency (needs distortion > 0)
- `grainMixer` [0, 1]: Strength of grain distortion applied to the shapes’ edges
- `grainOverlay` [0, 1]: Post-processing b/w grain overlay

## Swirl
Animated bands of color twisting and bending, producing spirals, arcs, and flowing circular patterns.
- `colors`: Up to 10 colors used for the stripes
- `colorBack`: Background color
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `bandCount` [0, 15]: Number of color bands (0 for concentric ripples)
- `twist` [0, 1]: Vortex power (0 = straight sectoral shapes)
- `proportion` [0, 1]: Blend point between colors (0.5 = equal distribution)
- `center` [0, 1]: How far from the center the swirl colors begin to appear (needs twist > 0)
- `noise`: Strength of noise distortion (needs noiseFrequency > 0)
- `noiseFrequency` [0, 2]: Noise frequency (needs noise > 0)

## Voronoi
Anti-aliased animated Voronoi pattern with smooth and customizable edges.
- `colors`: Base cell colors (up to 5)
- `colorGlow`: Color tint for the radial inner shadow effect inside cells (needs glow > 0)
- `colorGap`: Color used for cell borders/gaps
- `stepsPerColor`: Number of extra colors between base colors (1 = N colors, 2 = 2×N, 3 = 3×N, …), needs 2+ colors
- `glow` [0, 1]: Strength of the radial inner shadow inside cells (needs colorGlow alpha > 0)
- `gap` [0, 0.1]: Width of the border/gap between cells
- `distortion`: Strength of noise-driven displacement of cell centers

## Warp
Animated color fields warped by noise and swirls, applied over base patterns (checks, stripes, or split edge). Blends up to 10 colors with adjustable distribution, softness, distortion, and swirl. Great for fluid, smoky, or marbled effects.
- `colors`: Up to 10 colors in the gradient
- `shape`: Base pattern type
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `proportion` [0, 1]: Blend point between two colors (0.5 = equal distribution)
- `swirl` [0, 2]: Strength of the swirl distortion (needs swirlIterations > 1)
- `swirlIterations`: Number of layered swirl passes (integer), needs swirl > 0
- `distortion` [0, 2]: Strength of noise-based distortion
- `shapeScale` [0, 2]: Zoom level of the base pattern

## Water
Water-like surface distortion with natural caustic realism. Works as an image filter or standalone animated texture.
- `colorBack`: Background color
- `colorHighlight`: Highlight color (needs highlights > 0)
- `image`: Image to use for the effect
- `caustic` [0, 1]: Power of caustic distortion (needs image)
- `edges`: Caustic distortion power on the image edges (needs image and caustic > 0)
- `size` [0.01, 7]: Pattern scale relative to the image
- `highlights` [0, 1]: Coloring added over the image/background, following the caustic shape (needs colorHighlight alpha > 0)
- `layering` [0, 1]: Power of 2nd layer of caustic distortion (needs caustic or highlights > 0)
- `waves` [0, 1]: Additional distortion based in simplex noise, independent from caustic

## Waves
Static line pattern configurable into textures ranging from sharp zigzags to smooth flowing waves.
- `colorBack`: Background color
- `colorFront`: Foreground color
- `frequency` [0, 2]: Wave frequency (needs amplitude > 0)
- `amplitude` [0, 10]: Wave amplitude (at frequency = 0 it only shifts the lines)
- `spacing` [0, 10]: Space between every two wavy lines
- `proportion`: Blend point between front and back colors (0.5 = equal distribution)
- `softness` [0, 1]: Color transition sharpness (0 = hard edge, 1 = smooth gradient)
- `shape`: Line shape: 0 = zigzag, 1 = sine, 2 and 3 = irregular waves, morphing gradually in between (needs amplitude > 0, frequency > 0)

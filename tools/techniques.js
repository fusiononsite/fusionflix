        const techniquesData = [
            // Category 1 — Grids & Guidelines
            { id: 1, num: "01", cat: "Grids & Guidelines", name: "Rule of Thirds", desc: "Position key elements along grid lines or intersections to create tension, energy and interest.", 
              img: "comp_images/img_1.jpg",
              svg: `<g class="svg-grid"><path d="M53.3 0 v90 M106.6 0 v90 M0 30 h160 M0 60 h160"/></g>
                    <g class="anim-fade"><circle cx="53.3" cy="30" r="1.5" class="svg-accent anim-pulse"/><circle cx="106.6" cy="30" r="1.5" class="svg-accent anim-pulse d-1"/><circle cx="53.3" cy="60" r="1.5" class="svg-accent anim-pulse d-2"/><circle cx="106.6" cy="60" r="1.5" class="svg-accent anim-pulse d-3"/></g>` },
            { id: 2, num: "02", cat: "Grids & Guidelines", name: "Golden Triangle", desc: "Divide the frame with a diagonal line, then draw perpendicular lines from the other corners.", 
              img: "comp_images/img_2.jpg",
              svg: `<g class="svg-grid"><path d="M0 90 L160 0"/></g>
                    <path d="M0 0 L43 65" class="svg-line-thick anim-draw d-1"/><path d="M160 90 L117 25" class="svg-line-thick anim-draw d-2"/>
                    <circle cx="43" cy="65" r="1.5" class="svg-accent anim-fade d-3"/><circle cx="117" cy="25" r="1.5" class="svg-accent anim-fade d-3"/>` },
            { id: 3, num: "03", cat: "Grids & Guidelines", name: "Golden Spiral", desc: "Guides the viewer's eye through the frame in a sweeping arc towards the focal point.", 
              img: "comp_images/img_3.jpg",
              svg: `<g class="svg-grid"><rect x="10" y="5" width="140" height="80"/><path d="M96 5 v80 M96 36 h54 M117 36 v-31 M117 18 h21"/></g>
                    <path d="M10 85 Q 10 5, 96 5 Q 150 5, 150 36 Q 150 54, 117 54 Q 96 54, 96 36 Q 96 25, 106 25 Q 112 25, 112 30" class="svg-accent-stroke anim-draw"/>` },
            { id: 4, num: "04", cat: "Grids & Guidelines", name: "Center Eye", desc: "Placing the dominant eye of the subject exactly in the center of the frame.", 
              img: "comp_images/img_4.jpg",
              svg: `<path d="M60 45 Q 80 30, 100 45 Q 80 60, 60 45" class="svg-line anim-draw"/>
                    <circle cx="80" cy="45" r="6" class="svg-shape anim-fade d-1"/>
                    <circle cx="80" cy="45" r="2" class="svg-accent anim-pulse d-2"/>` },
            { id: 5, num: "05", cat: "Grids & Guidelines", name: "Geometric Shapes", desc: "Organize subjects within basic shapes (triangles, circles, squares) for structural harmony.", 
              img: "comp_images/IMG_5.jpg",
              svg: `<polygon points="80,15 30,75 130,75" class="svg-grid anim-draw"/>
                    <circle cx="80" cy="15" r="3" class="svg-shape anim-fade d-1"/><circle cx="30" cy="75" r="4" class="svg-shape anim-fade d-2"/><circle cx="130" cy="75" r="2" class="svg-shape anim-fade d-3"/>` },

            // Category 2 — Balance & Placement
            { id: 6, num: "06", cat: "Balance & Placement", name: "Symmetry", desc: "Creating a mirror image effect across the vertical or horizontal axis.", 
              img: "comp_images/img_6.jpg",
              svg: `<line x1="80" y1="0" x2="80" y2="90" class="svg-grid" stroke-dasharray="2,2"/>
                    <rect x="50" y="30" width="20" height="30" class="svg-shape anim-slide-x" style="transform-origin: right; transform: translateX(10px)"/>
                    <rect x="90" y="30" width="20" height="30" class="svg-shape anim-slide-x" style="transform-origin: left; transform: translateX(-10px)"/>` },
            { id: 7, num: "07", cat: "Balance & Placement", name: "Asymmetry", desc: "Balancing a large element on one side with smaller or lighter elements on the other.", 
              img: "comp_images/img_7.jpg",
              svg: `<line x1="80" y1="0" x2="80" y2="90" class="svg-grid" stroke-dasharray="2,2"/>
                    <circle cx="40" cy="45" r="25" class="svg-shape anim-fade"/>
                    <circle cx="120" cy="30" r="8" class="svg-shape anim-fade d-1"/>
                    <circle cx="135" cy="55" r="6" class="svg-shape anim-fade d-2"/>
                    <circle cx="110" cy="65" r="4" class="svg-shape anim-fade d-3"/>` },
            { id: 8, num: "08", cat: "Balance & Placement", name: "Visual Balance", desc: "Distributing visual weight (tone, color, texture) evenly across the frame.", 
              img: "comp_images/img_8.jpg",
              svg: `<path d="M30 60 L130 60" class="svg-line"/>
                    <polygon points="80,60 75,70 85,70" class="svg-shape"/>
                    <rect x="40" y="40" width="20" height="20" class="svg-shape anim-slide-y"/>
                    <circle cx="120" cy="48" r="12" class="svg-shape-light anim-slide-y d-1"/>` },
            { id: 9, num: "09", cat: "Balance & Placement", name: "Rule of Odds", desc: "An odd number of subjects (usually 3) is more visually appealing than an even number.", 
              img: "comp_images/img_9.jpg",
              svg: `<rect x="40" y="30" width="20" height="40" class="svg-shape-light anim-fade"/>
                    <rect x="70" y="20" width="20" height="50" class="svg-accent anim-scale-up d-1"/>
                    <rect x="100" y="35" width="20" height="35" class="svg-shape-light anim-fade d-2"/>` },

            // Category 3 — Space & Framing
            { id: 10, num: "10", cat: "Space & Framing", name: "Fill the Frame", desc: "Get close so the subject occupies the entire frame, eliminating distractions.", 
              img: "comp_images/img_10.jpg",
              svg: `<rect x="20" y="10" width="120" height="70" class="svg-grid"/>
                    <circle cx="80" cy="45" r="40" class="svg-shape anim-scale-up"/>` },
            { id: 11, num: "11", cat: "Space & Framing", name: "Negative Space", desc: "Leave vast empty areas around the subject to emphasize isolation or scale.", 
              img: "comp_images/img_11.jpg",
              svg: `<rect x="0" y="0" width="160" height="90" fill="#fafafa"/>
                    <circle cx="130" cy="70" r="3" class="svg-accent anim-pulse"/>` },
            { id: 12, num: "12", cat: "Space & Framing", name: "Rule of Space", desc: "Leave space in front of the subject in the direction they are looking or moving.", 
              img: "comp_images/img_12.jpg",
              svg: `<circle cx="30" cy="45" r="15" class="svg-shape anim-fade"/>
                    <polygon points="45,45 35,40 35,50" fill="#fff" class="anim-fade d-1"/>
                    <line x1="55" y1="45" x2="140" y2="45" class="svg-line anim-draw d-2" stroke-dasharray="4,4"/>
                    <polygon points="140,45 130,40 130,50" class="svg-shape anim-fade d-3"/>` },
            { id: 13, num: "13", cat: "Space & Framing", name: "Framing", desc: "Use elements within the scene (doors, branches, windows) to frame the main subject.", 
              img: "comp_images/img_13.jpg",
              svg: `<path d="M0 0 h160 v90 h-160 v-90 M30 20 h100 v50 h-100 v-50" fill="#e5e5e5" class="anim-fade"/>
                    <circle cx="80" cy="45" r="10" class="svg-accent anim-scale-up d-1"/>` },
            { id: 14, num: "14", cat: "Space & Framing", name: "Fore / Mid / Background", desc: "Include visual elements at varying depths to create a sense of 3D space.", 
              img: "comp_images/img_14.jpg",
              svg: `<path d="M0 60 Q 40 40, 80 60 T 160 50 v40 h-160 Z" fill="#e5e5e5" class="anim-slide-y"/>
                    <path d="M0 75 Q 50 65, 100 80 T 160 70 v20 h-160 Z" fill="#a3a3a3" class="anim-slide-y d-1"/>
                    <circle cx="120" cy="40" r="5" class="svg-accent anim-fade d-2"/>` },
            { id: 15, num: "15", cat: "Space & Framing", name: "Overlapping", desc: "Objects partially obscuring others create depth and layered composition.", 
              img: "comp_images/img_15.jpg",
              svg: `<rect x="40" y="20" width="40" height="40" class="svg-shape-light anim-slide-x"/>
                    <circle cx="90" cy="50" r="25" class="svg-shape anim-slide-x d-1" style="transform: translateX(20px)"/>` },
            { id: 16, num: "16", cat: "Space & Framing", name: "Scale Contrast", desc: "Place a known small object near a massive one to emphasize immense size.", 
              img: "comp_images/img_16.jpg",
              svg: `<polygon points="20,90 80,10 140,90" fill="#e5e5e5" class="anim-fade"/>
                    <circle cx="70" cy="85" r="2" class="svg-accent anim-pulse d-1"/>` },
            { id: 17, num: "17", cat: "Space & Framing", name: "Foreground Interest", desc: "Place a prominent object in the immediate foreground to anchor the image.", 
              img: "comp_images/img_17.jpg",
              svg: `<circle cx="20" cy="70" r="25" class="svg-shape anim-scale-up"/>
                    <line x1="45" y1="60" x2="110" y2="30" class="svg-grid anim-draw d-1"/>
                    <circle cx="120" cy="25" r="8" class="svg-shape-light anim-fade d-2"/>` },

            // Category 4 — Lines & Flow
            { id: 18, num: "18", cat: "Lines & Flow", name: "Leading Lines", desc: "Use natural lines (roads, fences, rivers) to guide the eye to the focal point.", 
              img: "comp_images/img_18.jpg",
              svg: `<line x1="0" y1="90" x2="70" y2="30" class="svg-line-thick anim-draw"/>
                    <line x1="160" y1="90" x2="90" y2="30" class="svg-line-thick anim-draw d-1"/>
                    <circle cx="80" cy="25" r="5" class="svg-accent anim-fade d-2"/>` },
            { id: 19, num: "19", cat: "Lines & Flow", name: "Implied Lines", desc: "Lines not physically present but created by subject gaze or pointing.", 
              img: "comp_images/img_19.jpg",
              svg: `<circle cx="40" cy="45" r="10" class="svg-shape anim-fade"/>
                    <line x1="55" y1="45" x2="115" y2="45" class="svg-grid anim-draw d-1" stroke-dasharray="2,2"/>
                    <circle cx="125" cy="45" r="4" class="svg-accent anim-fade d-2"/>` },
            { id: 20, num: "20", cat: "Lines & Flow", name: "Converging Lines", desc: "Parallel lines that recede into the distance, converging at a vanishing point.", 
              img: "comp_images/img_20.jpg",
              svg: `<line x1="20" y1="90" x2="80" y2="20" class="svg-line anim-draw"/>
                    <line x1="60" y1="90" x2="80" y2="20" class="svg-line anim-draw d-1"/>
                    <line x1="100" y1="90" x2="80" y2="20" class="svg-line anim-draw d-1"/>
                    <line x1="140" y1="90" x2="80" y2="20" class="svg-line anim-draw"/>` },
            { id: 21, num: "21", cat: "Lines & Flow", name: "Diagonal Lines", desc: "Diagonals convey energy, action, and movement, unlike static horizontal/vertical lines.", 
              img: "comp_images/img_21.jpg",
              svg: `<line x1="20" y1="80" x2="140" y2="20" class="svg-line-thick anim-draw"/>
                    <line x1="40" y1="90" x2="160" y2="30" class="svg-line anim-draw d-1"/>
                    <line x1="0" y1="70" x2="120" y2="10" class="svg-line anim-draw d-2"/>` },
            { id: 22, num: "22", cat: "Lines & Flow", name: "Horizontal Lines", desc: "Create a sense of calm, stability, and rest (like a horizon line).", 
              img: "comp_images/img_22.jpg",
              svg: `<line x1="10" y1="45" x2="150" y2="45" class="svg-line-thick anim-draw"/>
                    <line x1="30" y1="60" x2="130" y2="60" class="svg-line anim-draw d-1"/>` },
            { id: 23, num: "23", cat: "Lines & Flow", name: "Vertical Lines", desc: "Communicate power, height, strength, and growth.", 
              img: "comp_images/img_23.jpg",
              svg: `<line x1="60" y1="10" x2="60" y2="80" class="svg-line-thick anim-draw"/>
                    <line x1="80" y1="20" x2="80" y2="90" class="svg-line anim-draw d-1"/>
                    <line x1="100" y1="5" x2="100" y2="70" class="svg-line-thick anim-draw d-2"/>` },
            { id: 24, num: "24", cat: "Lines & Flow", name: "S & C Curves", desc: "Graceful curved lines that smoothly lead the eye through the frame.", 
              img: "comp_images/img_24.jpg",
              svg: `<path d="M20 80 C 60 80, 40 10, 100 20 C 140 30, 120 70, 150 70" class="svg-line-thick anim-draw"/>` },
            { id: 25, num: "25", cat: "Lines & Flow", name: "Visual Path", desc: "A deliberate arrangement of elements forming a path for the eye to follow.", 
              img: "comp_images/img_25.jpg",
              svg: `<circle cx="20" cy="70" r="3" class="svg-shape anim-fade"/>
                    <circle cx="60" cy="50" r="4" class="svg-shape anim-fade d-1"/>
                    <circle cx="110" cy="30" r="5" class="svg-shape anim-fade d-2"/>
                    <circle cx="140" cy="60" r="6" class="svg-accent anim-fade d-3"/>
                    <path d="M20 70 Q 40 60, 60 50 T 110 30 T 140 60" class="svg-grid anim-draw" stroke-dasharray="2,2"/>` },

            // Category 5 — Lighting & Contrast
            { id: 26, num: "26", cat: "Lighting & Contrast", name: "Chiaroscuro", desc: "Strong, bold contrasts between light and dark to create volume and drama.", 
              img: "comp_images/img_26.jpg",
              svg: `<rect x="0" y="0" width="80" height="90" fill="#000" class="anim-slide-x" style="transform: translateX(-20px)"/>
                    <rect x="80" y="0" width="80" height="90" fill="#fff" class="anim-slide-x" style="transform: translateX(20px)"/>
                    <circle cx="80" cy="45" r="20" fill="#a3a3a3" class="anim-fade d-1"/>` },
            { id: 27, num: "27", cat: "Lighting & Contrast", name: "High vs Low Key", desc: "High key is predominantly bright and airy; Low key is dark, moody, and shadowed.", 
              img: "comp_images/img_27.jpg",
              svg: `<rect x="10" y="20" width="60" height="50" fill="#f5f5f5" stroke="#000" stroke-width="0.5" class="anim-fade"/>
                    <rect x="90" y="20" width="60" height="50" fill="#262626" class="anim-fade d-1"/>
                    <circle cx="40" cy="45" r="10" fill="#fff" class="anim-scale-up d-2"/>
                    <circle cx="120" cy="45" r="10" fill="#000" class="anim-scale-up d-2"/>` },
            { id: 28, num: "28", cat: "Lighting & Contrast", name: "Silhouette", desc: "Subject is rendered as a dark shape against a brighter background.", 
              img: "comp_images/img_28.jpg",
              svg: `<rect x="0" y="0" width="160" height="90" fill="#f5f5f5"/>
                    <path d="M60 90 v-30 Q 60 40, 80 40 Q 100 40, 100 60 v30 Z" fill="#000" class="anim-slide-y"/>` },

            // Category 6 — Color Mastery
            { id: 29, num: "29", cat: "Color Mastery", name: "Complementary Colors", desc: "Using opposite colors on the wheel (e.g., Red/Green, Blue/Orange) for high contrast.", 
              img: "comp_images/img_29.jpg",
              svg: `<circle cx="60" cy="45" r="25" fill="#e5e5e5" class="anim-slide-x" style="transform: translateX(-10px)"/>
                    <circle cx="100" cy="45" r="25" fill="#dc2626" class="anim-slide-x d-1" style="transform: translateX(10px)"/>` },
            { id: 30, num: "30", cat: "Color Mastery", name: "Analogous Colors", desc: "Using colors next to each other on the wheel for a harmonious, soothing feel.", 
              img: "comp_images/img_30.jpg",
              svg: `<rect x="30" y="30" width="30" height="30" fill="#000" class="anim-fade"/>
                    <rect x="65" y="30" width="30" height="30" fill="#262626" class="anim-fade d-1"/>
                    <rect x="100" y="30" width="30" height="30" fill="#404040" class="anim-fade d-2"/>` },
            { id: 31, num: "31", cat: "Color Mastery", name: "Triadic Colors", desc: "Three colors evenly spaced on the wheel, forming a triangle.", 
              img: "comp_images/img_31.jpg",
              svg: `<polygon points="80,20 40,70 120,70" class="svg-grid anim-draw"/>
                    <circle cx="80" cy="20" r="8" fill="#dc2626" class="anim-scale-up d-1"/>
                    <circle cx="40" cy="70" r="8" fill="#000" class="anim-scale-up d-2"/>
                    <circle cx="120" cy="70" r="8" fill="#a3a3a3" class="anim-scale-up d-3"/>` },
            { id: 32, num: "32", cat: "Color Mastery", name: "Warm vs Cool", desc: "Juxtaposing warm tones (red, yellow) against cool tones (blue, cyan).", 
              img: "comp_images/img_32.jpg",
              svg: `<path d="M0 0 L160 90 L0 90 Z" fill="#f5f5f5" class="anim-fade"/>
                    <path d="M0 0 L160 0 L160 90 Z" fill="#fff" stroke="#e5e5e5" stroke-width="1" class="anim-fade d-1"/>
                    <circle cx="40" cy="60" r="10" fill="#000" class="anim-pulse d-2"/>
                    <circle cx="120" cy="30" r="10" fill="#dc2626" class="anim-pulse d-2"/>` },
            { id: 33, num: "33", cat: "Color Mastery", name: "Color Dominance", desc: "Letting one color heavily dominate the frame with only tiny accents of another.", 
              img: "comp_images/img_33.jpg",
              svg: `<rect x="0" y="0" width="160" height="90" fill="#000" class="anim-fade"/>
                    <circle cx="120" cy="60" r="5" fill="#dc2626" class="anim-scale-up d-1"/>` },
            { id: 34, num: "34", cat: "Color Mastery", name: "Monochrome", desc: "Using varying shades, tones, and tints of a single base hue (or black and white).", 
              img: "comp_images/img_34.jpg",
              svg: `<rect x="20" y="20" width="40" height="50" fill="#000" class="anim-slide-y"/>
                    <rect x="60" y="30" width="40" height="40" fill="#404040" class="anim-slide-y d-1"/>
                    <rect x="100" y="40" width="40" height="30" fill="#a3a3a3" class="anim-slide-y d-2"/>` },
            { id: 35, num: "35", cat: "Color Mastery", name: "Pop of Color", desc: "A mostly monochromatic or muted scene with one vibrant colored element.", 
              img: "comp_images/img_35.jpg",
              svg: `<circle cx="40" cy="40" r="10" class="svg-shape-light anim-fade"/>
                    <circle cx="70" cy="60" r="8" class="svg-shape-light anim-fade d-1"/>
                    <circle cx="110" cy="30" r="12" class="svg-shape-light anim-fade d-2"/>
                    <circle cx="90" cy="45" r="6" fill="#dc2626" class="anim-scale-up d-3"/>` },

            // Category 7 — Story & Mood
            { id: 36, num: "36", cat: "Story & Mood", name: "Point of View", desc: "Shooting from unexpected angles (bird's eye, worm's eye) to change psychological impact.", 
              img: "comp_images/img_36.jpg",
              svg: `<polygon points="80,20 140,80 20,80" class="svg-line anim-draw"/>
                    <circle cx="80" cy="20" r="4" class="svg-accent anim-pulse d-1"/>
                    <path d="M80 30 v40" class="svg-grid anim-draw d-2" stroke-dasharray="2,2"/>` },
            { id: 37, num: "37", cat: "Story & Mood", name: "Repetition", desc: "Repeating elements create rhythm, pattern, and structural harmony.", 
              img: "comp_images/img_37.jpg",
              svg: `<rect x="20" y="35" width="10" height="20" class="svg-shape anim-slide-x"/>
                    <rect x="40" y="35" width="10" height="20" class="svg-shape anim-slide-x d-1"/>
                    <rect x="60" y="35" width="10" height="20" class="svg-shape anim-slide-x d-2"/>
                    <rect x="80" y="35" width="10" height="20" class="svg-shape anim-slide-x d-3"/>
                    <rect x="100" y="35" width="10" height="20" class="svg-shape anim-slide-x" style="animation-delay: 1.2s"/>
                    <rect x="120" y="35" width="10" height="20" class="svg-shape anim-slide-x" style="animation-delay: 1.5s"/>` },
            { id: 38, num: "38", cat: "Story & Mood", name: "Break the Pattern", desc: "Establish a rhythmic pattern, then interrupt it with one anomalous element to draw the eye.", 
              img: "comp_images/img_38.jpg",
              svg: `<circle cx="30" cy="45" r="8" class="svg-shape anim-fade"/>
                    <circle cx="55" cy="45" r="8" class="svg-shape anim-fade d-1"/>
                    <rect x="72" y="37" width="16" height="16" class="svg-accent anim-scale-up d-2"/>
                    <circle cx="105" cy="45" r="8" class="svg-shape anim-fade d-3"/>
                    <circle cx="130" cy="45" r="8" class="svg-shape anim-fade" style="animation-delay: 1.2s"/>` },
            { id: 39, num: "39", cat: "Story & Mood", name: "Dynamic Tension", desc: "Elements moving in opposing directions or placed uncomfortably to create visual strain.", 
              img: "comp_images/img_39.jpg",
              svg: `<line x1="70" y1="45" x2="20" y2="20" class="svg-line-thick anim-draw"/>
                    <polygon points="20,20 30,22 24,30" class="svg-shape anim-fade d-1"/>
                    <line x1="90" y1="45" x2="140" y2="70" class="svg-line-thick anim-draw"/>
                    <polygon points="140,70 130,68 136,60" class="svg-shape anim-fade d-1"/>
                    <circle cx="80" cy="45" r="4" class="svg-accent anim-pulse d-2"/>` },
            { id: 40, num: "40", cat: "Story & Mood", name: "Juxtaposition", desc: "Placing two contrasting or unrelated elements side-by-side to highlight differences or create meaning.", 
              img: "comp_images/img_40.jpg",
              svg: `<rect x="30" y="25" width="40" height="40" class="svg-shape anim-slide-y"/>
                    <circle cx="110" cy="45" r="20" class="svg-accent-stroke anim-slide-y d-1" stroke-dasharray="4,4"/>` },
            { id: 41, num: "41", cat: "Story & Mood", name: "Storytelling", desc: "Including visual clues that prompt the viewer to ask questions about what happened or will happen.", 
              img: "comp_images/img_41.jpg",
              svg: `<circle cx="30" cy="60" r="10" class="svg-shape anim-fade"/>
                    <path d="M50 60 Q 80 40, 110 60" class="svg-grid anim-draw d-1" stroke-dasharray="2,2"/>
                    <rect x="120" y="55" width="10" height="10" fill="#dc2626" class="anim-scale-up d-2"/>` },
            { id: 42, num: "42", cat: "Story & Mood", name: "Minimalism", desc: "Extreme reduction of elements. Only the absolute essential subject remains in a vast void.", 
              img: "comp_images/img_42.jpg",
              svg: `<circle cx="80" cy="45" r="4" class="svg-shape anim-fade d-1"/>` }
        ];

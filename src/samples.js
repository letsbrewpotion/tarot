function normW(svg){return svg.replace(/stroke-width="([\d.]+)"/g,(m,w)=>`stroke-width="${sw(+w,+w)}"`);}
/* Star and Moon, ported from the approved sample (v5) so the deck matches its style exactly */
function haloRays(cx,cy,r1,rL,rS){let s='';for(let k=0;k<36;k++){const a=(k*10-90)*Math.PI/180;s+=`<line x1="${(cx+r1*Math.cos(a)).toFixed(1)}" y1="${(cy+r1*Math.sin(a)).toFixed(1)}" x2="${(cx+rL*Math.cos(a)).toFixed(1)}" y2="${(cy+rL*Math.sin(a)).toFixed(1)}" stroke="#b08a2e" stroke-width="0.7" stroke-linecap="round"/>`;const b=((k*10+5)-90)*Math.PI/180;s+=`<line x1="${(cx+r1*Math.cos(b)).toFixed(1)}" y1="${(cy+r1*Math.sin(b)).toFixed(1)}" x2="${(cx+rS*Math.cos(b)).toFixed(1)}" y2="${(cy+rS*Math.sin(b)).toFixed(1)}" stroke="#b08a2e" stroke-width="0.5" stroke-linecap="round"/>`;}return s;}
function sampleJug(t){return `<g transform="${t}"><path d="M-6 -8 C-14 -4 -14 10 -6 14 C-2 16 2 16 6 14 C14 10 14 -4 6 -8Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.5" stroke-linejoin="round"/><path d="M2 -8 C10 -6 13 6 6 14 C4.5 15 3 15.4 2 15.5Z" fill="#e6cf8a"/><path d="M-12 2 C-6 4 6 4 12 2" fill="none" stroke="#b08a2e" stroke-width="1.1"/><path d="M-4 -8 C-4 -11 -5 -13 -6 -15 L6 -15 C5 -13 4 -11 4 -8" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 -15 C9 -16 12 -18 14 -20" fill="none" stroke="#4b2a7a" stroke-width="1.4" stroke-linecap="round"/><path d="M-9 -5 C-16 -6 -15 -14 -6 -13" fill="none" stroke="#4b2a7a" stroke-width="1.3" stroke-linecap="round"/></g>`;}
const SAMPLE_STAR=()=>({bg:K.C,svg:normW(haloRays(160,136,50,104,80)+'<g transform="translate(0 2)">'+
`<circle cx="160" cy="134" r="47" fill="none" stroke="#b08a2e" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 6"/>
<circle cx="160" cy="134" r="42" fill="#fdf9f0" stroke="#b08a2e" stroke-width="1.1"/>
<path d="M160 100 Q161.9 129.4 174.1 119.9 Q164.6 132.1 194 134 Q164.6 135.9 174.1 148.1 Q161.9 138.6 160 168 Q158.1 138.6 145.9 148.1 Q155.4 135.9 126 134 Q155.4 132.1 145.9 119.9 Q158.1 129.4 160 100Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M160 100 Q161.9 129.4 160 134Z M194 134 Q164.6 135.9 160 134Z M160 168 Q158.1 138.6 160 134Z M126 134 Q155.4 132.1 160 134Z" fill="#e6cf8a"/>
<circle cx="160" cy="134" r="3.2" fill="#4b2a7a"/>
<g fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.1" stroke-linejoin="round"><path d="M160 75.5 Q161 79 164.5 80 Q161 81 160 84.5 Q159 81 155.5 80 Q159 79 160 75.5Z"/><path d="M112 93 Q113.3 98.7 119 100 Q113.3 101.3 112 107 Q110.7 101.3 105 100 Q110.7 98.7 112 93Z"/><path d="M208 93 Q209.3 98.7 215 100 Q209.3 101.3 208 107 Q206.7 101.3 201 100 Q206.7 98.7 208 93Z"/><path d="M86 139 Q87.3 144.7 93 146 Q87.3 147.3 86 153 Q84.7 147.3 79 146 Q84.7 144.7 86 139Z"/><path d="M234 139 Q235.3 144.7 241 146 Q235.3 147.3 234 153 Q232.7 147.3 227 146 Q232.7 144.7 234 139Z"/><path d="M104 207 Q105.3 212.7 111 214 Q105.3 215.3 104 221 Q102.7 215.3 97 214 Q102.7 212.7 104 207Z"/><path d="M216 207 Q217.3 212.7 223 214 Q217.3 215.3 216 221 Q214.7 215.3 209 214 Q214.7 212.7 216 207Z"/></g>
<path d="M58 194 C52 194 50 186 56 183 C55 175 64 171 70 176 C73 168 86 167 90 175 C98 172 104 180 100 186 C106 188 104 194 98 194Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.3" stroke-linejoin="round"/><path d="M64 188 C72 186 82 186 90 188" fill="none" stroke="#b08a2e" stroke-width="0.9" stroke-linecap="round"/>
<path d="M262 194 C268 194 270 186 264 183 C265 175 256 171 250 176 C247 168 234 167 230 175 C222 172 216 180 220 186 C214 188 216 194 222 194Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.3" stroke-linejoin="round"/><path d="M256 188 C248 186 238 186 230 188" fill="none" stroke="#b08a2e" stroke-width="0.9" stroke-linecap="round"/>
<path d="M42 296 C58 282 78 280 98 299" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.3" stroke-linecap="round"/>
<path d="M48 294 C60 286 72 285 82 290 C70 290 58 292 48 294Z" fill="#ece3f5"/>
<path d="M42 302 C90 296 130 300 160 300 C200 300 240 296 278 300 L278 392 L42 392Z" fill="#fdf9f0"/>
<path d="M42 302 C90 296 130 300 160 300 C200 300 240 296 278 300" fill="none" stroke="#4b2a7a" stroke-width="1.4" stroke-linecap="round"/>
<path d="M256 300 C256 284 258 270 262 258 L267 258 C267 272 266 286 268 300Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M263 262 L266 262 C266 276 266 288 267 299 L264 299 C264 288 264 276 263 262Z" fill="#ece3f5"/>
<path d="M244 262 C238 254 242 242 252 244 C254 234 268 232 274 240 C282 240 284 252 278 258 C278 266 268 268 262 264 C256 270 246 268 244 262Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M264 262 C272 264 278 260 278 254 C274 258 268 260 264 262Z" fill="#ece3f5"/>
<path d="M250 254 C253 251 256 251 258 253 M262 246 C265 243 268 243 270 245 M268 254 C270 252 273 252 275 253" fill="none" stroke="#b08a2e" stroke-width="0.9" stroke-linecap="round"/>
<path d="M252 230 C248 224 248 218 252 214" fill="none" stroke="#4b2a7a" stroke-width="1.5" stroke-linecap="round"/>
<path d="M251 211 C246 213 242 219 241 226" fill="none" stroke="#4b2a7a" stroke-width="1.3" stroke-linecap="round"/>
<circle cx="253" cy="212" r="2.8" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.3"/>
<path d="M250 234 C254 226 264 225 272 229 C268 235 258 238 250 234Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M258 234 C262 232 266 230 270 230 C266 234 262 235 258 234Z" fill="#e6cf8a"/>
<path d="M168 322 C200 312 250 312 278 318 L278 372 C246 380 206 376 186 364 C172 356 166 340 168 322Z" fill="#ece3f5"/>
<path d="M168 322 C186 316 214 313 240 313 M262 314 C268 315 274 316 278 318" fill="none" stroke="#4b2a7a" stroke-width="1.1" stroke-linecap="round"/>
<path d="M278 372 C246 380 206 376 186 364 C172 356 166 340 168 322" fill="none" stroke="#4b2a7a" stroke-width="1.6" stroke-linecap="round"/>
<path d="M216 362 C226 359 236 359 246 362 M226 372 C236 369 248 369 260 372 M262 326 C266 325 270 325 274 326 M198 330 C206 328 214 328 222 330" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<path d="M246 306 C252 316 254 328 252 339 M250 305 C256 315 258 327 256 339" fill="none" stroke="#b08a2e" stroke-width="1.2" stroke-linecap="round"/>
<path d="M241 343 C246 346 258 346 264 343 M236 349 C244 352 260 352 268 349" fill="none" stroke="#b08a2e" stroke-width="0.9" stroke-linecap="round"/>
<path d="M74 306 C68 316 66 326 68 335 M70 305 C64 315 62 325 64 335" fill="none" stroke="#b08a2e" stroke-width="1.2" stroke-linecap="round"/>
<path d="M58 338 C62 340 70 340 74 338" fill="none" stroke="#b08a2e" stroke-width="0.9" stroke-linecap="round"/>
<path d="M66 342 C60 352 54 358 48 363 M66 342 C66 352 64 362 62 372 M66 342 C72 350 80 356 88 360" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<path d="M52 378 C52 370 50 364 46 360 M56 378 C57 368 60 362 64 358 M126 376 C126 370 124 366 121 363 M130 376 C131 369 134 365 137 362 M100 378 C100 372 101 368 104 365" fill="none" stroke="#4b2a7a" stroke-width="1.1" stroke-linecap="round"/>
<circle cx="110" cy="372" r="3.4" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1"/><circle cx="110" cy="372" r="1.2" fill="#b08a2e"/>
<circle cx="84" cy="374" r="2.8" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1"/><circle cx="84" cy="374" r="1" fill="#b08a2e"/>
<path d="M150 234 C140 216 132 196 136 184 C139 176 148 178 152 192 C156 206 158 222 158 232Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M148 226 C142 212 139 196 141 188 C145 187 149 200 151 212 C152 220 152 226 148 226Z" fill="#ece3f5"/>
<path d="M164 232 C166 214 170 198 178 190 C184 184 192 186 190 192 C186 198 178 206 174 220 C172 228 172 232 172 234Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M168 226 C170 212 174 200 182 192 C180 202 176 212 172 226Z" fill="#ece3f5"/>
<path d="M146 260 C132 270 124 290 126 310 C128 330 142 340 160 340 C178 340 192 330 194 310 C196 290 188 270 174 260 C168 264 152 264 146 260Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.9" stroke-linejoin="round"/>
<path d="M186 280 C192 294 192 316 184 330 C178 336 170 338 164 339 C178 330 186 312 186 280Z" fill="#ece3f5"/>
<path d="M152 270 C154 274 157 275 160 273 C163 275 166 274 168 270" fill="none" stroke="#b08a2e" stroke-width="1.2" stroke-linecap="round"/>
<path d="M178 306 C188 304 194 314 192 326" fill="none" stroke="#4b2a7a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M140 336 C130 340 118 344 114 346 C110 350 114 354 122 353 C132 352 142 348 146 342" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M118 352 C119 350 120 349 122 348 M123 352.5 C124 350.5 125 349.5 127 348.5" fill="none" stroke="#4b2a7a" stroke-width="0.9" stroke-linecap="round"/>
<path d="M180 334 C190 338 202 342 210 344 C216 346 214 352 206 352 C196 352 184 348 176 342" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M184 357 C194 361 204 361 214 357" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<path d="M142 244 C140 232 150 224 160 224 C172 224 180 232 178 244 C178 254 172 262 160 264 C148 262 142 254 142 244Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.9" stroke-linejoin="round"/>
<path d="M148 242 C150 239 154 239 155 242 C153 244 150 244 148 242Z M165 242 C166 239 170 239 172 242 C170 244 167 244 165 242Z" fill="#4b2a7a"/>
<circle cx="152.5" cy="241" r="0.7" fill="#fdf9f0"/><circle cx="169.5" cy="241" r="0.7" fill="#fdf9f0"/>
<path d="M158 251 C159 252.5 161 252.5 162 251 C161 250 159 250 158 251Z" fill="#4b2a7a"/>
<path d="M160 252.5 L160 255.5 M160 255.5 C158.5 257.5 156.5 257.5 155.5 256.5 M160 255.5 C161.5 257.5 163.5 257.5 164.5 256.5" fill="none" stroke="#4b2a7a" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="149" cy="250" rx="3" ry="1.8" fill="#ece3f5"/><ellipse cx="171" cy="250" rx="3" ry="1.8" fill="#ece3f5"/>`+
sampleJug('translate(96 304) scale(-1 1) rotate(55)')+sampleJug('translate(224 304) rotate(55)')+
`<path d="M146 270 C134 276 122 286 112 296 C110 300 112 306 116 304 C126 298 138 292 148 288 C152 284 152 274 146 270Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M174 270 C186 276 198 286 208 296 C210 300 208 306 204 304 C194 298 182 292 172 288 C168 284 168 274 174 270Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M190 286 C198 292 204 298 206 302 C198 298 190 294 184 290Z" fill="#ece3f5"/>
<path d="M108 296 C104 298 104 306 110 307 C114 308 118 304 117 300 C116 296 112 295 108 296Z M212 296 C216 298 216 306 210 307 C206 308 202 304 203 300 C204 296 208 295 212 296Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M107 302 C109 302 110 303 110 305 M111 300.5 C113 300.5 114 301.5 114 303.5 M213 302 C211 302 210 303 210 305 M209 300.5 C207 300.5 206 301.5 206 303.5" fill="none" stroke="#4b2a7a" stroke-width="0.9" stroke-linecap="round"/>`+'</g>')});

function sampleDog(t,fill,wolf){const body=wolf?'M0 -6 C-4 -18 -2 -30 8 -42 C14 -50 16 -56 18 -62 C17 -68 16 -76 17 -82 C21 -78 24 -74 26 -72 C30 -74 34 -78 38 -84 C40 -86 42 -86 42 -84 C41 -80 38 -76 34 -72 C31 -68 30 -64 31 -60 C34 -58 33 -55 31 -54 C35 -52 35 -49 33 -47 C37 -45 37 -41 35 -39 C37 -36 36 -34 36 -32 C35 -22 36 -10 38 -3 C39 -1 42 0 44 1 C42 3 34 3 30 2 L4 2 C2 2 0 1 0 0Z':'M0 0 C-4 -14 -2 -30 8 -42 C14 -50 16 -56 18 -62 C17 -68 15 -74 18 -78 C21 -77 24 -74 26 -72 C30 -74 34 -78 38 -84 C40 -86 42 -86 42 -84 C41 -80 38 -76 34 -72 C31 -68 30 -64 32 -58 C35 -50 37 -42 36 -34 C35 -22 36 -10 38 -3 C39 -1 42 0 44 1 C42 3 34 3 30 2 L4 2 C2 2 0 1 0 0Z';
return `<g transform="${t}" stroke-linejoin="round" stroke-linecap="round"><path d="M0 -7 C-8 -6 -12 -12 -10 -18 C-9 -21 -6 -21 -5 -18" fill="none" stroke="#4b2a7a" stroke-width="1.6"/><path d="${body}" fill="${fill}" stroke="#4b2a7a" stroke-width="1.6"/><path d="M4 -6 C1 -18 4 -30 12 -40 C8 -28 6 -18 8 -6Z${wolf?' M14 -48 C16 -54 17 -58 18 -62 C18 -56 17 -52 15 -46Z':' M29 -54 C33 -46 35 -40 34 -32 C32 -40 30 -46 27 -52Z'}" fill="${wolf?'#ddd0ec':'#ece3f5'}"/><path d="M6 2 C4 -12 10 -24 20 -24 C28 -22 30 -12 26 2 M30 2 C30 -10 30 -22 31 -30 M30 -74 C31 -75.5 32.5 -75.5 33.5 -74 M40 -84 C38 -82 36 -80 34 -79" fill="none" stroke="#4b2a7a" stroke-width="1"/>${wolf?'<path d="M28 -56 C30 -55 31 -53 30 -51 M29 -49 C31 -48 32 -46 31 -44" fill="none" stroke="#b08a2e" stroke-width="0.9"/>':'<path d="M17 -62 C22 -58 28 -58 32 -61" fill="none" stroke="#b08a2e" stroke-width="2"/><circle cx="24.5" cy="-56.6" r="1.9" fill="#b08a2e"/>'}</g>`;}
const SAMPLE_MOON=()=>({bg:K.C,svg:normW(haloRays(160,136,50,104,80)+
`<g transform="translate(0 -14)"><circle cx="160" cy="150" r="46" fill="#fdf9f0" stroke="#b08a2e" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 6"/>
<circle cx="160" cy="150" r="40" fill="#ece3f5" stroke="#4b2a7a" stroke-width="1.8"/>
<path d="M174 132 Q174.6 135.4 178 136 Q174.6 136.6 174 140 Q173.4 136.6 170 136 Q173.4 135.4 174 132Z M182 157 Q182.5 159.5 185 160 Q182.5 160.5 182 163 Q181.5 160.5 179 160 Q181.5 159.5 182 157Z" fill="#b08a2e"/>
<path d="M160 116 C141 116 126 131 126 150 C126 169 141 184 160 184 C152 182 147 178 146 174 C145 171 147 169 145 167 C143 166 143 164 145 163 C143 161 142 159 144 158 C142 156 137 154 138 151 C139 149 143 147 144 143 C144 137 147 130 152 123 C155 119 158 117 160 116Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M160 116 C145 118 131 132 130 150 C130 168 144 182 160 184 C146 178 136 166 136 150 C136 134 146 122 160 116Z" fill="#e6cf8a"/>
<path d="M131 139 C133 141.5 136 141.5 138 139" fill="none" stroke="#4b2a7a" stroke-width="1.3" stroke-linecap="round"/>
<path d="M132.5 140.6 L131.6 142.6 M134.6 141.3 L134.4 143.5 M136.8 140.9 L137.6 142.8" fill="none" stroke="#4b2a7a" stroke-width="0.8" stroke-linecap="round"/>
<ellipse cx="135" cy="157" rx="3" ry="1.8" fill="#ece3f5"/>
<g fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.1" stroke-linejoin="round"><path d="M96 93 Q97.3 98.7 103 100 Q97.3 101.3 96 107 Q94.7 101.3 89 100 Q94.7 98.7 96 93Z"/><path d="M224 93 Q225.3 98.7 231 100 Q225.3 101.3 224 107 Q222.7 101.3 217 100 Q222.7 98.7 224 93Z"/><path d="M66 154 Q67.3 158.7 72 160 Q67.3 161.3 66 166 Q64.7 161.3 60 160 Q64.7 158.7 66 154Z"/><path d="M254 154 Q255.3 158.7 260 160 Q255.3 161.3 254 166 Q252.7 161.3 248 160 Q252.7 158.7 254 154Z"/><path d="M160 74 Q161 78 165 79 Q161 80 160 84 Q159 80 155 79 Q159 78 160 74Z"/></g>
<g fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.1"><path d="M112 200 C116 206 117 210 112 212 C107 210 108 206 112 200Z"/><path d="M134 210 C138 216 139 220 134 222 C129 220 130 216 134 210Z"/><path d="M160 214 C164 220 165 224 160 226 C155 224 156 220 160 214Z"/><path d="M186 210 C190 216 191 220 186 222 C181 220 182 216 186 210Z"/><path d="M208 200 C212 206 213 210 208 212 C203 210 204 206 208 200Z"/></g>
</g><path d="M73 292 C88 280 104 264 116 258 C126 262 134 268 141 266 C149 254 155 244 161 240 C169 248 179 260 189 266 C199 262 210 256 222 256 C232 266 240 280 247 292 L247 318 L73 318Z" fill="#fdf9f0"/>
<path d="M161 240 C169 248 179 260 189 266 C180 266 172 258 164 248Z M116 258 C126 262 134 268 141 266 C132 270 124 266 118 262Z M222 256 C232 266 240 280 247 292 C238 284 230 272 224 262Z" fill="#ece3f5"/>
<path d="M73 292 C88 280 104 264 116 258 C126 262 134 268 141 266 C149 254 155 244 161 240 C169 248 179 260 189 266 C199 262 210 256 222 256 C232 266 240 280 247 292" fill="none" stroke="#4b2a7a" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42 318 L278 318 L278 392 L42 392Z" fill="#fdf9f0"/>
<path d="M42 318 C70 317 110 318 148 318 C152 310 155 300 158 288 M172 318 C168 310 165 300 162 288 M172 318 C210 318 250 317 278 318" fill="none" stroke="#4b2a7a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M48 332 C49 304 50 272 50 244 L48 244 L48 232 L54 232 L54 238 L59 238 L59 232 L65 232 L65 238 L70 238 L70 232 L76 232 L76 244 L74 244 C74 272 75 304 76 332Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M68 246 L74 246 C74 272 75 304 76 330 L70 330 C70 304 69 272 68 246Z" fill="#ece3f5"/>
<path d="M57 280 L57 268 C57 262 65 262 65 268 L65 280Z" fill="#4b2a7a"/>
<path d="M50 252 L74 252 M50 300 C56 299 62 299 68 300" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<path d="M244 332 C245 304 246 272 246 244 L244 244 L244 232 L250 232 L250 238 L255 238 L255 232 L261 232 L261 238 L266 238 L266 232 L272 232 L272 244 L270 244 C270 272 271 304 272 332Z" fill="#fdf9f0" stroke="#4b2a7a" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M264 246 L270 246 C270 272 271 304 272 330 L266 330 C266 304 265 272 264 246Z" fill="#ece3f5"/>
<path d="M253 280 L253 268 C253 262 261 262 261 268 L261 280Z" fill="#4b2a7a"/>
<path d="M246 252 L270 252 M246 300 C252 299 258 299 264 300" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="112" cy="340" rx="28" ry="3" fill="#e3d8ef"/><ellipse cx="208" cy="340" rx="28" ry="3" fill="#e3d8ef"/>`+
sampleDog('translate(88 338) scale(1.1)','#fdf9f0',false)+sampleDog('translate(232 338) scale(-1.12 1.12)','#ece3f5',true)+
`<path d="M50 346 C50 340 48 336 45 333 M54 346 C55 339 58 335 61 332 M270 346 C270 340 272 336 275 333 M266 346 C265 339 262 335 259 332" fill="none" stroke="#4b2a7a" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="160" cy="364" rx="100" ry="18" fill="#ece3f5" stroke="#4b2a7a" stroke-width="1.6"/>
<path d="M76 364 C90 360 104 360 118 364 C126 366 134 366 140 364 M180 364 C186 366 194 366 202 364 C216 360 230 360 244 364" fill="none" stroke="#b08a2e" stroke-width="1" stroke-linecap="round"/>
<g transform="translate(160 344) scale(0.85) translate(-160 -350)" stroke-linejoin="round" stroke-linecap="round">
<path d="M155 359 C154 366 156 372 158 376 L162 376 C164 372 166 366 165 359Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.5"/>
<path d="M157 375 C153 378 152 382 154 383 C157 384 163 384 166 383 C168 382 167 378 163 375Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.5"/>
<path d="M155.5 364 C158 365.5 162 365.5 164.5 364 M156.5 370 C158.5 371.3 161.5 371.3 163.5 370" fill="none" stroke="#b08a2e" stroke-width="1"/>
<path d="M154 356 C150 357 148 359 147 362 M154 360 C150 362 149 364 148 367 M166 356 C170 357 172 359 173 362 M166 360 C170 362 171 364 172 367 M155 346 C150 342 147 338 147 332 M165 346 C170 342 173 338 173 332 M158 348 C157 342 155 336 155 330 M162 348 C163 342 165 336 165 330" fill="none" stroke="#4b2a7a" stroke-width="1.4"/>
<path d="M147 333 C141 330 139 322 143 318 C145 321 147 324 148 326 C148 322 150 319 153 318 C155 324 152 330 147 333Z M173 333 C179 330 181 322 177 318 C175 321 173 324 172 326 C172 322 170 319 167 318 C165 324 168 330 173 333Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.5"/>
<path d="M154 356 C152 348 156 342 160 342 C164 342 168 348 166 356 C165 360 155 360 154 356Z" fill="#f2e3b3" stroke="#4b2a7a" stroke-width="1.7"/>
<path d="M162 344 C165 347 166 352 165 356 C163 358 161 359 160 359 C163 354 163 348 162 344Z" fill="#e6cf8a"/>
<circle cx="157.5" cy="347" r="1.1" fill="#4b2a7a"/><circle cx="162.5" cy="347" r="1.1" fill="#4b2a7a"/></g>`)});

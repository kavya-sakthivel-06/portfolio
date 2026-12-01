// A small illustrated portrait keeps the hero personal without turning it into a photo.
export default function HeroArt() {
  return (
    <figure aria-label="Illustrated portrait of Kavya" className="hero-portrait-wrap">
      <div className="portrait-backdrop" />
      <div className="hero-portrait">
        <div className="portrait-tape portrait-tape-left" />
        <div className="portrait-tape portrait-tape-right" />

        <svg
          viewBox="0 0 360 430"
          role="img"
          aria-labelledby="portrait-title"
          className="portrait-svg"
        >
          <title id="portrait-title">Minimal hand-drawn portrait illustration</title>

          <path
            d="M54 334 C43 275 51 172 89 104 C121 48 184 25 244 49 C306 74 328 138 309 215 C298 260 281 294 278 337 Z"
            fill="#3B2929"
            opacity=".96"
          />
          <path
            d="M89 153 C86 111 111 79 153 67 C198 54 248 69 271 109 C285 133 288 163 282 190
               C271 150 244 125 207 119 C165 112 129 127 89 153 Z"
            fill="#4A3334"
          />
          <path
            d="M111 153 C118 120 143 103 178 101 C218 98 249 116 263 149
               C274 176 268 222 252 260 C237 294 214 314 180 314 C143 314 119 287 106 253
               C94 221 99 181 111 153 Z"
            fill="#E9BFAF"
          />
          <path
            d="M105 177 C117 153 126 137 149 127 C176 116 212 119 237 135
               C255 147 267 167 270 189 C252 171 237 161 217 155 C183 144 148 150 105 177 Z"
            fill="#4A3334"
          />

          <path d="M133 190 Q148 181 162 190" fill="none" stroke="#3A2928" strokeWidth="4" strokeLinecap="round"/>
          <path d="M206 190 Q220 181 234 190" fill="none" stroke="#3A2928" strokeWidth="4" strokeLinecap="round"/>
          <ellipse cx="149" cy="198" rx="4" ry="5" fill="#3A2928"/>
          <ellipse cx="221" cy="198" rx="4" ry="5" fill="#3A2928"/>
          <path d="M181 197 Q176 220 183 228" fill="none" stroke="#B77F73" strokeWidth="3" strokeLinecap="round"/>
          <path d="M163 247 Q181 259 201 247" fill="none" stroke="#9B5F5A" strokeWidth="4" strokeLinecap="round"/>

          <path d="M107 232 Q91 225 88 243 Q86 260 104 261" fill="#E1AFA1"/>
          <path d="M254 232 Q271 225 274 243 Q275 259 257 261" fill="#E1AFA1"/>

          <path
            d="M101 327 C116 291 142 278 181 278 C220 278 246 292 263 327
               L286 386 L75 386 Z"
            fill="#F3E7E3"
          />
          <path
            d="M141 290 Q181 320 221 290 L237 386 L124 386 Z"
            fill="#E9D3CD"
            opacity=".8"
          />
          <path d="M112 328 Q181 365 252 328" fill="none" stroke="#6B1E2E" strokeWidth="2" opacity=".55"/>

          <circle cx="72" cy="112" r="7" fill="#C98D92" opacity=".65"/>
          <circle cx="289" cy="86" r="5" fill="#6B705C" opacity=".55"/>
          <path d="M290 295 q13 -13 26 0 q-13 16 -26 0" fill="#E9D3CD" opacity=".9"/>
        </svg>

        <span className="portrait-caption">kavya · building with curiosity</span>
      </div>
    </figure>
  );
}

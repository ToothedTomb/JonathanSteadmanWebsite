/* ==========================================================
   Jonathan OS — tiny window manager
   ========================================================== */

/* ---------- App definitions ---------- */
const APPS = {
  home: {
    title: 'Home — Who am I?',
    icon: '🏠',
    body: `
      <h1>Who am I?</h1>
      <p>My name is Jonathan Steadman, and I am not merely a user of Linux and open-source software—I am a passionate advocate, a developer, and a firm believer in the philosophy of freedom, transparency, and community that underpins the entire open-source movement. My journey into the world of free operating systems began when I was just 16 years old, a curious teenager with a modest laptop and a desire to truly understand the technology I was using every day.</p>
      <p>Now, at 23 years old, I have spent seven formative years immersed in the Linux ecosystem—seven years of learning, building, failing, troubleshooting, and ultimately thriving in an environment that rewards curiosity and punishes complacency. Today, I run Linux Mint as my primary and only operating system.</p>
      <p>I have actively contributed to the open-source community through projects like <strong>NemoS</strong>, a text-based editor for the terminal, and through videos and writings about alternative operating systems.</p>
      <p>My name is Jonathan Steadman, and I am proud to be part of this movement. The best is yet to come.</p>
      <p>
        <a class="btn" href="https://jonathan-linux.itch.io/" target="_blank" rel="noopener">Check out my projects</a>
        <a class="btn" href="https://github.com/ToothedTomb" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" href="https://www.youtube.com/@JonathanSteadman2003" target="_blank" rel="noopener">YouTube</a>
        <a class="btn" href="https://www.linkedin.com/in/jonathan-steadman-b4846a19b/" target="_blank" rel="noopener">LinkedIn</a>
      </p>
      <h2>Watch one of my videos</h2>
      <iframe src="https://www.youtube-nocookie.com/embed/IFP6yDm2F5U?si=-VaGFxvYss3hvInm"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  sysinfo: {
    title: 'My System Information',
    icon: '🖥️',
    body: `
      <h1>My System Information — 25/03/26</h1>
      <pre>System:
  Kernel: 6.17.0-19-generic arch: x86_64 bits: 64 compiler: gcc v: 13.3.0 clocksource: tsc
  Desktop: Cinnamon v: 6.6.7 tk: GTK v: 3.24.41 wm: Muffin v: 6.6.3 vt: 7 dm: LightDM v: 1.30.0
  Distro: Linux Mint 22.3 Zena base: Ubuntu 24.04 noble

Machine:
  Type: Desktop Mobo: INTEL model: B75 serial: &lt;superuser required&gt; uuid: &lt;superuser required&gt;
  UEFI: American Megatrends v: 4.6.5 date: 08/17/2022

CPU:
  Info: dual core model: Intel Core i3-3240 bits: 64 type: MT MCP smt: enabled arch: Ivy Bridge
  rev: 9 cache: L1: 128 KiB L2: 512 KiB L3: 3 MiB
  Speed (MHz): avg: 3392 min/max: 1600/3400 cores: 1: 3392 2: 3392 3: 3392 4: 3392
  bogomips: 27137
  Flags: avx ht lm nx pae sse sse2 sse3 sse4_1 sse4_2 ssse3 vmx

Graphics:
  Device-1: NVIDIA GM107 [GeForce GTX 750] driver: nvidia v: 535.288.01 arch: Maxwell pcie:
  speed: 5 GT/s lanes: 8 ports: active: none off: HDMI-A-1 empty: DVI-D-1,VGA-1 bus-ID: 01:00.0
  chip-ID: 10de:1381 class-ID: 0300
  Display: x11 server: X.Org v: 21.1.11 with: Xwayland v: 23.2.6 driver: X: loaded: nvidia
  unloaded: fbdev,modesetting,nouveau,vesa gpu: nvidia,nvidia-nvswitch display-ID: :0 screens: 1
  Screen-1: 0 s-res: 1920x1080 s-dpi: 93 s-size: 524x312mm (20.63x12.28") s-diag: 610mm (24.01")
  Monitor-1: HDMI-0 res: 1920x1080 hz: 60 dpi: 93 size: 527x296mm (20.75x11.65")
  diag: 604mm (23.8") modes: N/A
  API: OpenGL v: 4.6.0 vendor: nvidia v: 535.288.01 glx-v: 1.4 direct-render: yes renderer: NVIDIA
  GeForce GTX 750/PCIe/SSE2

Audio:
  Device-1: Intel 7 Series/C216 Family High Definition Audio driver: snd_hda_intel v: kernel
  bus-ID: 00:1b.0 chip-ID: 8086:1e20 class-ID: 0403
  Device-2: NVIDIA GM107 High Definition Audio [GeForce 940MX] driver: snd_hda_intel v: kernel
  pcie: speed: 5 GT/s lanes: 8 bus-ID: 01:00.1 chip-ID: 10de:0fbc class-ID: 0403
  API: ALSA v: k6.17.0-19-generic status: kernel-api
  Server-1: PipeWire v: 1.0.5 status: active

Network:
  Device-1: Realtek RTL8111/8168/8211/8411 PCI Express Gigabit Ethernet driver: r8169 v: kernel
  pcie: speed: 2.5 GT/s lanes: 1 port: d000 bus-ID: 03:00.0 chip-ID: 10ec:8168 class-ID: 0200
  IF: enp3s0 state: up speed: 100 Mbps duplex: full mac: &lt;filter&gt;
  Device-2: TP-Link Archer T2U PLUS [RTL8821AU] driver: rtw88_8821au type: USB rev: 2.1
  speed: 480 Mb/s lanes: 1 bus-ID: 2-1.6:3 chip-ID: 2357:0120 class-ID: 0000
  IF: wlx0cef156c2d08 state: up mac: &lt;filter&gt;

Drives:
  Local Storage: total: 1.86 TiB used: 604.29 GiB (31.7%)
  ID-1: /dev/sda vendor: Fanxiang model: S101 1TB MX size: 953.87 GiB speed: 6.0 Gb/s tech: SSD
  scheme: GPT
  ID-2: /dev/sdb vendor: Addlink model: SATA SSD size: 953.87 GiB type: USB tech: SSD

Partition:
  ID-1: / size: 937.33 GiB used: 572.85 GiB (61.1%) fs: ext4 dev: /dev/sda2
  ID-2: /boot/efi size: 511 MiB used: 6.1 MiB (1.2%) fs: vfat dev: /dev/sda1

Swap:
  ID-1: swap-1 type: file size: 2 GiB used: 8 KiB (0.0%) priority: -2 file: /swapfile

Sensors:
  System Temperatures: cpu: 41.0°C mobo: N/A gpu: nvidia temp: 29°C
  Fan Speeds: gpu: nvidia fan: 40%

Info:
  Memory: total: 8 GiB available: 7.71 GiB used: 4.15 GiB (53.8%)
  Processes: 280 Uptime: 4h 30m
  Packages: dpkg: 2793
  Init: systemd v: 255 target: graphical (5)
  Compilers: gcc: 13.3.0</pre>

      <h2>Fastfetch</h2>
      <pre>Welcome to fish, the friendly interactive shell
jonathansteadman@jonathansteadman-desktop ~&gt; fastfetch
             ...-:::::-...                  jonathansteadman@jonathansteadman-desktop
          .-MMMMMMMMMMMMMMM-.               -----------------------------------------
      .-MMMM\`..-:::::::-..\`MMMM-.           OS: Linux Mint 22.3 x86_64
    .:MMMM.:MMMMMMMMMMMMMMM:.MMMM:.         Kernel: Linux 6.17.0-19-generic
   -MMM-M---MMMMMMMMMMMMMMMMMMM.MMM-        Uptime: 4 hours, 51 mins
 \`:MMM:MM\`  :MMMM:....::-...-MMMM:MMM:\`     Packages: 2792 (dpkg)
 :MMM:MMM\`  :MM:\`  \`\`    \`\`  \`:MMM:MMM:     Shell: fish 3.7.0
.MMM.MMMM\`  :MM.  -MM.  .MM-  \`MMMM.MMM.    Display (H238): 1920x1080 in 24", 60 Hz [External]
:MMM:MMMM\`  :MM.  -MM-  .MM:  \`MMMM-MMM:    DE: Cinnamon 6.6.7
:MMM:MMMM\`  :MM.  -MM-  .MM:  \`MMMM:MMM:    WM: Muffin (X11)
.MMM.MMMM\`  :MM:--:MM:--:MM:  \`MMMM.MMM.    WM Theme: Mint-Y-Dark-Pink (Mint-Y)
 :MMM:MMM-  \`-MMMMMMMMMMMM-\`  -MMM-MMM:     Theme: Mint-Y-Dark-Pink [GTK2/3/4]
  :MMM:MMM:\`                \`:MMM:MMM:      Icons: Mint-Y-Pink [GTK2/3/4]
   .MMM.MMMM:--------------:MMMM.MMM.       Font: Ubuntu (10pt) [GTK2/3/4]
     '-MMMM.-MMMMMMMMMMMMMMM-.MMMM-'        Cursor: breeze (24px)
       '.-MMMM\`\`--:::::--\`\`MMMM-.'          Terminal: GNOME Terminal 3.52.0
            '-MMMMMMMMMMMMM-'               Terminal Font: DejaVu Sans Mono (10pt)
               \`\`-:::::-\`\`                  CPU: Intel(R) Core(TM) i3-3240 (4) @ 3.40 GHz
                                            GPU: NVIDIA GeForce GTX 750 [Discrete]
                                            Memory: 4.56 GiB / 7.71 GiB (59%)
                                            Swap: 76.00 MiB / 2.00 GiB (4%)
                                            Disk (/): 572.84 GiB / 937.33 GiB (61%) - ext4
                                            Local IP (enp3s0): 192.168.0.106/24
                                            Locale: en_US.UTF-8</pre>

      <h2>My future upgrade plans</h2>
      <ul>
        <li>Memory: DDR 3 8GB → DDR 3 16GB</li>
        <li>CPU: Intel i3-3240 → Intel i5-3570</li>
      </ul>
    `
  },

  education: {
    title: 'My Education',
    icon: '🎓',
    body: `
      <h1>My Education</h1>
      <p>The computing education I have gained prepares me to work as a qualified IT professional.</p>

      <h2>It Academy — Belarus</h2>
      <p>I have successfully completed the Development of web applications in Python course. In the future, I want to pursue Linux System Administration.</p>
      <p><a class="btn" href="https://www.it-academy.by/course/python-developer/pt-python-developer/" target="_blank" rel="noopener">Development of web applications in Python</a></p>
      <img src="Assets/Pythondegree.png" alt="Python Degree from IT Academy" class="cert-image">

      <h2>Bath College — England</h2>

      <h3>PEARSON BTEC LEVEL 3 NATIONAL EXTENDED DIPLOMA in INFORMATION TECHNOLOGY (July 2023)</h3>
      <table class="grades-table">
        <thead><tr><th>Subject</th><th>Credits</th><th>Grade</th></tr></thead>
        <tbody>
          <tr><td>Information Technology Systems</td><td>12.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Creating Systems to Manage Information</td><td>9.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Using Social Media in Business</td><td>9.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Programming</td><td>9.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Website Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Mobile Apps Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>IT Project Management</td><td>9.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Cyber Security and Incident Management</td><td>12.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>IT Service Delivery</td><td>12.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Data Modelling</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Computer Games Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Customising and Integrating Applications</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Enterprise in IT</td><td>6.0</td><td class="grade-merit">MERIT</td></tr>
        </tbody>
      </table>
      <p class="overall">🏅 Overall: DISTINCTION - DISTINCTION - DISTINCTION</p>

      <h3>PEARSON BTEC LEVEL 1 INTRODUCTORY DIPLOMA in INFORMATION TECHNOLOGY (August 2020)</h3>
      <table class="grades-table">
        <thead><tr><th>Subject</th><th>Hours</th><th>Grade</th></tr></thead>
        <tbody>
          <tr><td>Being Organised</td><td>30.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Developing a Personal Progression Plan</td><td>30.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Working with Others</td><td>30.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Researching a Topic</td><td>30.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Using Digital Communication Technologies</td><td>40.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Solving Technical IT Problems</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Creating a Spreadsheet to Solve Problems</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Creating a Computer Program</td><td>40.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Creating a Digital Animated Graphic</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
        </tbody>
      </table>

      <h3>BTEC FIRST EXTENDED CERTIFICATE in INFORMATION AND CREATIVE TECHNOLOGY — LEVEL 2 (June 2021)</h3>
      <p class="overall">Double Grade: DISTINCTION - DISTINCTION</p>

      <p><a class="btn" href="https://www.linkedin.com/posts/jonathan-steadman-b4846a19b_ict-certificate-at-bath-college-ugcPost-7283423312163049472-RUpd?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC7gT-gBncfXOLJC7qwRNbWsNQpXe_96DZs" target="_blank" rel="noopener">My Bath College certificates</a></p>
    `
  },

  game: {
    title: 'Vibe Coded 3D Car Game',
    icon: '🏎️',
    body: `
      <div class="game-app">
        <header class="game-header">
          <div>
            <h1 class="game-title">Neon Traffic Dodger</h1>
            <p class="game-tagline">Outrun the night. Chain near-misses. Grab power-ups.</p>
          </div>
          <div class="game-header-actions">
            <button type="button" id="game-sound-btn" class="game-chip" aria-pressed="true" title="Toggle sound">🔊 <span>Sound</span></button>
            <button type="button" id="game-pause-btn" class="game-chip" title="Pause (P)">⏸ <span>Pause</span></button>
          </div>
        </header>

        <div class="game-garage">
          <span class="garage-label">Garage</span>
          <div class="garage-cars" role="group" aria-label="Choose your car">
            <button type="button" class="car-card is-selected" data-car="interceptor" aria-pressed="true" style="--car-color:#00ffff;">
              <span class="car-dot"></span>
              <span class="car-card-text"><strong>Interceptor</strong><small>Balanced all-rounder</small></span>
            </button>
            <button type="button" class="car-card" data-car="roadblock" aria-pressed="false" style="--car-color:#ffb340;">
              <span class="car-dot"></span>
              <span class="car-card-text"><strong>Roadblock</strong><small>Armoured van · starts shielded</small></span>
            </button>
            <button type="button" class="car-card" data-car="phantom" aria-pressed="false" style="--car-color:#ff3df5;">
              <span class="car-dot"></span>
              <span class="car-card-text"><strong>Phantom</strong><small>Fast · twitchy · +12% score</small></span>
            </button>
          </div>
        </div>

        <div id="game-container" class="game-stage">
          <canvas id="game-canvas"></canvas>

          <div id="game-ui" class="game-hud">
            <div class="hud-item"><span class="hud-label">Score</span><strong id="game-score">0</strong></div>
            <div class="hud-item"><span class="hud-label">Best</span><strong id="game-best">0</strong></div>
            <div class="hud-item hud-combo" id="game-combo-box"><span class="hud-label">Combo</span><strong id="game-combo">x1</strong></div>
            <div class="hud-item hud-shield" id="game-shield"><span class="hud-label">Shield</span><strong id="game-shield-count">–</strong></div>
          </div>

          <div id="game-touch" class="game-touch">
            <button type="button" id="touch-left" class="touch-btn" aria-label="Steer left">◀</button>
            <span class="touch-hint">swipe to steer</span>
            <button type="button" id="touch-right" class="touch-btn" aria-label="Steer right">▶</button>
          </div>

          <div id="game-start" class="game-overlay">
            <span class="overlay-kicker">Arcade Mode</span>
            <h2>Ready to burn rubber?</h2>
            <p>Dodge traffic, grab shields and shave past cars to build your combo multiplier.</p>
            <div class="overlay-controls">
              <span><kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> steer</span>
              <span>Swipe or hold the pedals on touch</span>
              <span><kbd>P</kbd> pause</span>
            </div>
            <button id="start-game-btn" class="btn game-btn" type="button">▶ Start Engine</button>
            <p class="overlay-car">Selected ride: <strong id="selected-car-name">Interceptor</strong></p>
          </div>

          <div id="game-paused" class="game-overlay" style="display:none;">
            <span class="overlay-kicker">Pit Stop</span>
            <h2>Paused</h2>
            <p>Take a breath. The traffic will wait.</p>
            <button id="resume-game-btn" class="btn game-btn" type="button">▶ Resume</button>
          </div>

          <div id="game-over" class="game-overlay" style="display:none;">
            <span class="overlay-kicker">Run Ended</span>
            <h2 class="crash-title">CRASHED!</h2>
            <p class="final-line">Score <strong id="final-score">0</strong> · Best <strong id="final-best">0</strong></p>
            <p class="final-combo">Top combo <strong id="final-combo">x1</strong></p>
            <button id="restart-btn" class="btn game-btn" type="button">↻ Play Again</button>
          </div>
        </div>
      </div>
    `
  },

  experience: {
    title: 'My Experience',
    icon: '💼',
    body: `
      <h1>Work &amp; Project Experience</h1>
      <p>Hands-on experience across full-stack Python development, plus real-world work history.</p>

      <h2>Backend Developer — Final Course Project</h2>
      <h3>IT-Academy · Gomel (Remote) · June 2026 – September 2026</h3>
      <p>Designed and built a full-stack web application as the capstone project of the Python Web Application Development course. The application provides user authentication, a RESTful API, and a PostgreSQL-backed data layer.</p>
      <ul>
        <li>Architected the application using Django and Django REST Framework, with clean separation between models, views, and serializers.</li>
        <li>Implemented JWT-based authentication for secure, stateless API access.</li>
        <li>Designed the database schema in PostgreSQL and managed all changes through Django migrations.</li>
        <li>Containerized the application with Docker and Docker Compose for consistent dev/prod environments.</li>
        <li>Wrote unit tests to validate business logic and protect against regressions.</li>
        <li>Documented the API with Swagger / OpenAPI for ease of integration and review.</li>
      </ul>
      <p><strong>Stack:</strong> Python, Django, DRF, PostgreSQL, Docker, JWT, Swagger</p>
      <p>
        <a class="btn" href="https://github.com/ToothedTomb/final_project" target="_blank" rel="noopener">View on GitHub</a>
      </p>

      <h2>Farm Worker</h2>
      <h3>Mokroe Farm — Brest Region, Belarus · Jan 2025 – Present</h3>
      <ul>
        <li>Provide daily care for young cattle, including feeding, health monitoring, and maintaining clean, hygienic housing.</li>
        <li>Work outdoors in all weather conditions, demonstrating physical stamina, reliability, and consistency.</li>
        <li>Follow strict animal welfare standards and coordinate with a small team to complete daily routines on schedule.</li>
      </ul>

      <h2>Kitchen Porter</h2>
      <h3>The Redan Inn — United Kingdom · Aug 2020 – Aug 2024</h3>
      <ul>
        <li>Maintained cleanliness and hygiene standards in a fast-paced commercial kitchen during peak service hours.</li>
        <li>Worked as part of a team to meet tight deadlines and keep service running smoothly.</li>
        <li>Balanced part-time work with full-time college studies, developing strong time management and resilience.</li>
      </ul>

      <h2>Professional Interests</h2>
      <p>Backend development, API design, cloud technologies, and building scalable web applications.</p>

      <h2>Summary</h2>
      <p>Junior Python Developer with hands-on experience building full-stack web applications using Django, Django REST Framework, and FastAPI. Recently completed the professional <strong>Python Web Application Development</strong> course at IT-Academy, where I designed and delivered a containerized REST API with JWT authentication, PostgreSQL, and automated testing. Comfortable across the backend stack — from data modelling and API design to Docker-based deployment and CI/CD. Seeking a junior backend or full-stack role where I can contribute to production code and continue growing under experienced engineers.</p>
    `
  },

  cv: {
    title: 'JonathanSteadmanCV.docx — LibreOffice Writer',
    icon: '📄',
    body: `
      <div class="cv-editor">
        <div class="cv-toolbar">
          <div class="tb-group">
            <select id="cv-style">
              <option value="p">Paragraph</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
          </div>
          <div class="tb-group">
            <button data-cmd="bold" title="Bold"><b>B</b></button>
            <button data-cmd="italic" title="Italic"><i>I</i></button>
            <button data-cmd="underline" title="Underline"><u>U</u></button>
          </div>
          <div class="tb-group">
            <button data-cmd="insertUnorderedList" title="Bullet list">• List</button>
            <button data-cmd="insertOrderedList" title="Numbered list">1. List</button>
          </div>
          <div class="tb-group">
            <button id="cv-print" title="Print / Export PDF">🖨️ Print</button>
          </div>
          <div class="tb-group" style="border:none;">
            <span style="font-size:11px;opacity:0.6;">A4 · 12pt · Click in the page to edit</span>
          </div>
        </div>
        <div class="cv-page-area">
          <div class="cv-page" id="cv-page" contenteditable="true" spellcheck="true">
            <div class="cv-page-header">
              <h1>Jonathan Ryan Steadman</h1>
              <div class="subtitle">Python Web Developer</div>
              <div class="contact">
                Brest, Belarus · +375 44 591 7586 · steadmanjon31@gmail.com<br>
                <a href="https://linkedin.com/in/jonathan-steadman-b4846a19b">linkedin.com/in/jonathan-steadman-b4846a19b</a>
                · <a href="https://github.com/ToothedTomb">github.com/ToothedTomb</a>
              </div>
            </div>

            <h2>Professional Summary</h2>
            <p>Junior Python Developer with hands-on experience building full-stack web applications using Django, Django REST Framework, and FastAPI. Recently completed the professional <b>Python Web Application Development</b> course at IT-Academy, where I designed and delivered a containerized REST API with JWT authentication, PostgreSQL, and automated testing. Comfortable across the backend stack — from data modelling and API design to Docker-based deployment and CI/CD. Seeking a junior backend or full-stack role where I can contribute to production code and continue growing under experienced engineers.</p>

            <h2>Technical Skills</h2>
            <ul>
              <li><b>Languages:</b> Python</li>
              <li><b>Frameworks:</b> Django, Django REST Framework, FastAPI</li>
              <li><b>Databases:</b> PostgreSQL, SQL, Django ORM, migrations</li>
              <li><b>Tools &amp; DevOps:</b> Git, Docker, Docker Compose, GitHub Actions (CI/CD), Celery, Postman</li>
              <li><b>Concepts:</b> RESTful API design, JWT authentication, OOP, asyncio, threading, multiprocessing, unit testing</li>
              <li><b>Documentation:</b> Swagger / OpenAPI</li>
            </ul>

            <h2>Project Experience</h2>
            <h3>Backend Developer — Final Course Project</h3>
            <div class="meta">IT-Academy, Gomel (Remote) · June 2026 – September 2026</div>
            <p>Designed and built a full-stack web application as the capstone project of the Python Web Application Development course. The application provides user authentication, a RESTful API, and a PostgreSQL-backed data layer.</p>
            <ul>
              <li>Architected the application using Django and Django REST Framework, with a clean separation between models, views, and serializers.</li>
              <li>Implemented JWT-based authentication for secure, stateless API access.</li>
              <li>Designed the database schema in PostgreSQL and managed all changes through Django migrations.</li>
              <li>Containerized the application with Docker and Docker Compose to guarantee consistent development and deployment environments.</li>
              <li>Wrote unit tests to validate business logic and protect against regressions.</li>
              <li>Documented the API with Swagger / OpenAPI for ease of integration and review.</li>
            </ul>
            <p><b>Stack:</b> Python, Django, DRF, PostgreSQL, Docker, JWT, Swagger<br>
            <b>Repository:</b> <a href="https://github.com/ToothedTomb/final_project">github.com/ToothedTomb/final_project</a></p>

            <h2>Work Experience</h2>
            <h3>Farm Worker</h3>
            <div class="meta">Mokroe Farm — Brest Region, Belarus · January 2025 – Present</div>
            <ul>
              <li>Provide daily care for young cattle, including feeding, health monitoring, and maintaining clean, hygienic housing.</li>
              <li>Work outdoors in all weather conditions, demonstrating physical stamina, reliability, and consistency.</li>
              <li>Follow strict animal welfare standards and coordinate with a small team to complete daily routines on schedule.</li>
            </ul>
            <h3>Kitchen Porter</h3>
            <div class="meta">The Redan Inn — United Kingdom · August 2020 – August 2024</div>
            <ul>
              <li>Maintained cleanliness and hygiene standards in a fast-paced commercial kitchen during peak service hours.</li>
              <li>Worked as part of a team to meet tight deadlines and keep service running smoothly.</li>
              <li>Balanced part-time work with full-time college studies, developing strong time management and resilience.</li>
            </ul>

            <h2>Education</h2>
            <h3>Educational Center for Programming and High Tech (IT-Academy)</h3>
            <div class="meta">Gomel, Belarus (Remote) · June 2026 – September 2026</div>
            <p><b>Course: Python Web Application Development</b> — a comprehensive professional course covering Python Core, OOP, Django, DRF, database design (SQL, ORM, migrations), Docker, CI/CD, asynchronous and parallel programming, FastAPI, WebSockets, and cloud services. The course culminated in a project-based capstone delivered as a production-style Django application.</p>
            <h3>Bath College</h3>
            <div class="meta">Bath, United Kingdom · August 2023 – August 2024</div>
            <p><b>Pearson BTEC Level 3 National Extended Diploma in Information Technology</b><br>
            Grade: <b>Triple Distinction (DDD)</b> — highest achievable grade.<br>
            IT Student of the Year Award.</p>

            <h2>Languages</h2>
            <ul>
              <li><b>English:</b> Native</li>
              <li><b>Russian:</b> Basic</li>
            </ul>

            <h2>Professional Interests</h2>
            <p>Backend development, API design, cloud technologies, and building scalable web applications.</p>
          </div>
        </div>
      </div>
    `
  },

  terminal: {
    title: 'Terminal',
    icon: '💻',
    body: `
      <div class="terminal" id="terminal">
        <div class="terminal-bar">
          <span class="terminal-bar-title"><span class="terminal-bar-icon">&gt;_</span> jonathan@jonathan-os: <span id="terminal-bar-path">~</span></span>
          <span class="terminal-bar-hint">bash 5.2.26</span>
        </div>
        <div class="terminal-output" id="terminal-output" role="log" aria-live="polite" aria-label="Terminal output"></div>
        <div class="terminal-input-line">
          <span class="terminal-prompt" aria-hidden="true"><span class="term-user">jonathan</span><span class="term-dim">@</span><span class="term-host">jonathan-os</span><span class="term-dim">:</span><span class="term-path" id="terminal-path">~</span><span class="term-dim">$</span></span>
          <input class="terminal-input" id="terminal-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Terminal command input">
        </div>
      </div>
    `
  },

  settings: {
    title: 'Settings',
    icon: '⚙️',
    body: `
      <h1>Settings</h1>
      <p class="settings-intro">Make Jonathan OS feel like home. Everything here is saved automatically in this browser.</p>

      <div class="settings-group">
        <h3>🖼️ Wallpaper</h3>
        <p class="settings-note">Pick a preset, choose a custom colour, or upload your own image.</p>
        <div class="swatch-grid" id="wallpaper-grid"></div>
        <div class="settings-row">
          <span>Custom colour</span>
          <input type="color" id="wallpaper-color" class="settings-color" value="#1a1030" title="Choose a wallpaper colour">
        </div>
        <div class="settings-row">
          <span>Your own image</span>
          <label class="settings-file" for="wallpaper-upload">📁 Choose image<input type="file" id="wallpaper-upload" accept="image/*"></label>
        </div>
        <div class="settings-actions">
          <button type="button" class="btn btn-secondary" id="wallpaper-reset">Reset wallpaper</button>
        </div>
      </div>

      <div class="settings-group">
        <h3>🖱️ Cursor</h3>
        <p class="settings-note">Swap the pointer style and size, or turn on a neon cursor trail.</p>
        <div class="cursor-grid" id="cursor-grid"></div>
        <div class="settings-row">
          <label for="cursor-size">Cursor size</label>
          <select id="cursor-size" class="settings-select">
            <option value="24">Normal</option>
            <option value="32">Large</option>
            <option value="40">Extra large</option>
          </select>
        </div>
        <label class="settings-toggle" for="cursor-trail">
          <input type="checkbox" id="cursor-trail">
          <span>Neon cursor trail</span>
        </label>
        <div class="settings-actions">
          <button type="button" class="btn btn-secondary" id="cursor-reset">Reset cursor</button>
        </div>
      </div>

      <div class="settings-group">
        <h3>⚡ Startup</h3>
        <p class="settings-note">Jonathan OS takes 20 seconds to boot. You can skip it at any time with Esc or by clicking the screen.</p>
        <div class="settings-actions">
          <button type="button" class="btn" id="replay-boot">Replay boot animation</button>
        </div>
      </div>

      <div class="settings-status" id="settings-status" aria-live="polite"></div>
    `
  }
};

/* ---------- Window manager ---------- */
const layer = document.getElementById('window-layer');
const taskbarApps = document.getElementById('taskbar-apps');
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');
const clockEl = document.getElementById('taskbar-clock');

let zTop = 100;
let winCount = 0;
const openWindows = new Map(); // appId -> { el, taskBtn, minimized, maximized }
let gameLoopId = null;
let activeGame = null;
let gameLoadToken = 0;

function focusWindow(win) {
  win.style.zIndex = ++zTop;
  openWindows.forEach((info) => {
    info.taskBtn.classList.toggle('focused', info.el === win && !info.minimized);
  });
}

function focusTerminalInput(win) {
  if (!win || win.dataset.appId !== 'terminal') return;
  const input = win.querySelector('#terminal-input');
  if (input) input.focus();
}

function openApp(appId) {
  if (openWindows.has(appId)) {
    const info = openWindows.get(appId);
    if (info.minimized) {
      info.el.classList.remove('minimized');
      info.minimized = false;
    }
    focusWindow(info.el);
    focusTerminalInput(info.el);
    closeStartMenu();
    return;
  }

  const app = APPS[appId];
  if (!app) return;

  const win = document.createElement('div');
  win.className = 'window';
  win.dataset.appId = appId;

  const offset = (winCount++ % 6) * 28;
  win.style.left = (140 + offset) + 'px';
  win.style.top  = (80  + offset) + 'px';

  if (appId === 'education') {
    win.style.width = '900px';
    win.style.height = '700px';
  }

  if (appId === 'game') {
    win.style.width = '800px';
    win.style.height = '650px';
  }

  if (appId === 'experience') {
    win.style.width = '820px';
    win.style.height = '680px';
  }

  if (appId === 'cv') {
    win.style.width = '960px';
    win.style.height = '720px';
  }

  if (appId === 'terminal') {
    win.style.width = '840px';
    win.style.height = '560px';
  }

  win.innerHTML = `
    <div class="window-bar">
      <span class="window-title">${app.icon} ${app.title}</span>
      <div class="window-controls">
        <button class="minimize" title="Minimize">—</button>
        <button class="maximize" title="Maximize" aria-label="Maximize window">□</button>
        <button class="close" title="Close">✕</button>
      </div>
    </div>
    <div class="window-body">${app.body}</div>
  `;

  layer.appendChild(win);

  const taskBtn = document.createElement('div');
  taskBtn.className = 'taskbar-app';
  taskBtn.textContent = `${app.icon} ${app.title}`;
  taskbarApps.appendChild(taskBtn);

  const info = { el: win, taskBtn, minimized: false, maximized: false };
  openWindows.set(appId, info);

  // Arcade mode is best played full-screen on phones/tablets.
  if (appId === 'game' && window.matchMedia &&
      window.matchMedia('(max-width: 768px)').matches) {
    setWindowMaximized(info, true);
  }

  focusWindow(win);

  win.querySelector('.close').addEventListener('click', () => closeApp(appId));
  win.querySelector('.minimize').addEventListener('click', () => toggleMinimize(appId));
  win.querySelector('.maximize').addEventListener('click', () => toggleMaximize(appId));
  win.querySelector('.window-bar').addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    toggleMaximize(appId);
  });

  taskBtn.addEventListener('click', () => {
    const inf = openWindows.get(appId);
    if (!inf) return;
    if (inf.minimized) {
      inf.el.classList.remove('minimized');
      inf.minimized = false;
      focusWindow(inf.el);
      focusTerminalInput(inf.el);
    } else if (Number(inf.el.style.zIndex) === zTop) {
      toggleMinimize(appId);
    } else {
      focusWindow(inf.el);
      focusTerminalInput(inf.el);
    }
  });

  win.addEventListener('mousedown', () => focusWindow(win));

  makeWindowDraggable(win);

  // Initialize specific apps
  if (appId === 'game') {
    initGame();
  }
  if (appId === 'cv') {
    initCVEditor();
  }
  if (appId === 'settings') {
    initSettings();
  }
  if (appId === 'terminal') {
    initTerminal();
  }

  closeStartMenu();
}

function closeApp(appId) {
  const info = openWindows.get(appId);
  if (!info) return;

  // Tear down the game loop, listeners and WebGL context if closing the game.
  if (appId === 'game') stopGame();

  info.el.remove();
  info.taskBtn.remove();
  openWindows.delete(appId);
}

function toggleMinimize(appId) {
  const info = openWindows.get(appId);
  if (!info) return;
  info.minimized = !info.minimized;
  info.el.classList.toggle('minimized', info.minimized);
  if (!info.minimized) {
    focusWindow(info.el);
    focusTerminalInput(info.el);
  } else {
    info.taskBtn.classList.remove('focused');
    if (appId === 'game' && activeGame && activeGame.pause) activeGame.pause();
  }
}

function setWindowMaximized(info, maximized) {
  info.maximized = maximized;
  info.el.classList.toggle('maximized', maximized);

  const button = info.el.querySelector('.maximize');
  if (button) {
    button.textContent = maximized ? '❐' : '□';
    button.title = maximized ? 'Restore' : 'Maximize';
    button.setAttribute('aria-label', maximized ? 'Restore window' : 'Maximize window');
  }
}

function toggleMaximize(appId) {
  const info = openWindows.get(appId);
  if (!info) return;

  setWindowMaximized(info, !info.maximized);

  focusWindow(info.el);
  focusTerminalInput(info.el);
}


/* ---------- Drag support (Windows) ---------- */
function makeWindowDraggable(win) {
  const bar = win.querySelector('.window-bar');
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  const startDrag = (clientX, clientY) => {
    if (win.classList.contains('maximized')) return;
    dragging = true;
    startX = clientX;
    startY = clientY;
    startLeft = win.offsetLeft;
    startTop = win.offsetTop;
    focusWindow(win);
  };

  const doDrag = (clientX, clientY) => {
    if (!dragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    let newLeft = startLeft + dx;
    let newTop  = startTop  + dy;
    const maxLeft = window.innerWidth - 100;
    const maxTop  = window.innerHeight - 100;
    newLeft = Math.max(-win.offsetWidth + 100, Math.min(newLeft, maxLeft));
    newTop  = Math.max(0, Math.min(newTop, maxTop));
    win.style.left = newLeft + 'px';
    win.style.top  = newTop  + 'px';
  };

  // Mouse events
  bar.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    startDrag(e.clientX, e.clientY);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => doDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', () => { dragging = false; });

  // Touch events
  bar.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    const touch = e.touches[0];
    doDrag(touch.clientX, touch.clientY);
    e.preventDefault(); // Prevent scrolling while dragging
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });
}

/* ---------- Drag support (Desktop Icons) ---------- */
function makeIconDraggable(icon) {
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  const startDrag = (clientX, clientY) => {
    dragging = true;
    startX = clientX;
    startY = clientY;
    startLeft = icon.offsetLeft;
    startTop = icon.offsetTop;
  };

  const doDrag = (clientX, clientY) => {
    if (!dragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    let newLeft = startLeft + dx;
    let newTop  = startTop  + dy;
    newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - 100));
    newTop  = Math.max(0, Math.min(newTop, window.innerHeight - 150));
    icon.style.left = newLeft + 'px';
    icon.style.top  = newTop  + 'px';
  };

  // Mouse events
  icon.addEventListener('mousedown', (e) => {
    startDrag(e.clientX, e.clientY);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => doDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', () => { dragging = false; });

  // Touch events
  icon.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    const touch = e.touches[0];
    doDrag(touch.clientX, touch.clientY);
    e.preventDefault(); // Prevent page scrolling while dragging an icon
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });
}
/* ---------- Start menu ---------- */
function toggleStartMenu() {
  startMenu.classList.toggle('hidden');
}
function closeStartMenu() {
  startMenu.classList.add('hidden');
}
startBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleStartMenu();
});
document.addEventListener('click', (e) => {
  if (!startMenu.classList.contains('hidden') &&
      !startMenu.contains(e.target) &&
      e.target !== startBtn) {
    closeStartMenu();
  }
});

/* ---------- Clock ---------- */
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
  clockEl.innerHTML = `<div class="clock-time">${time}</div><div class="clock-date">${date}</div>`;
}
setInterval(updateClock, 1000);
updateClock();

clockEl.title = 'Open clock and calendar';
clockEl.addEventListener('click', toggleClockWidget);

/* ---------- Launch Triggers ---------- */
function launchFromTrigger(el) {
  const app = el.dataset.app;
  const url = el.dataset.url;
  if (app) { openApp(app); return; }
  if (url) { window.open(url, '_blank', 'noopener'); return; }
}

/* ---------- CV editor helpers ---------- */
function initCVEditor() {
  const page = document.getElementById('cv-page');
  if (!page) return;

  // Toolbar commands
  document.querySelectorAll('.cv-toolbar button[data-cmd]').forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      document.execCommand(btn.dataset.cmd, false, null);
      page.focus();
    });
  });

  // Block-style select
  const styleSelect = document.getElementById('cv-style');
  if (styleSelect) {
    styleSelect.addEventListener('change', () => {
      document.execCommand('formatBlock', false, styleSelect.value);
      page.focus();
    });
  }

  // Print button
  const printBtn = document.getElementById('cv-print');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      const printWin = window.open('', '_blank');
      if (!printWin) return;
      printWin.document.write(`
        <html><head><title>Jonathan Steadman — CV</title>
        <style>
          body { margin: 0; background: #fff; }
          .cv-page { width: 794px; padding: 72px; font-family: 'Liberation Serif','Times New Roman',serif; font-size: 12pt; line-height: 1.35; color: #1a1a1a; margin: 0 auto; }
          .cv-page h1 { font-family: Arial, sans-serif; font-size: 22pt; }
          .cv-page h2 { font-family: Arial, sans-serif; font-size: 14pt; border-bottom: 1px solid #999; padding-bottom: 2pt; }
          .cv-page h3 { font-family: Arial, sans-serif; font-size: 12pt; }
          .cv-page .meta { color: #555; font-style: italic; }
          .cv-page-header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10pt; }
          .cv-page a { color: #1a4b8c; }
          @media print { .cv-page { width: auto; padding: 0.75in; } }
        </style></head><body>
          ${page.outerHTML}
        </body></html>
      `);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => { printWin.print(); }, 300);
    });
  }
}

/* ==========================================================
   Settings, wallpapers & cursors
   ========================================================== */
const SETTINGS_KEY = 'jonathanOS.settings.v1';
const DEFAULT_WALLPAPER_PREVIEW = 'radial-gradient(circle at 25% 30%, #2a163b 0%, transparent 55%), radial-gradient(circle at 75% 70%, #10223a 0%, transparent 50%), linear-gradient(160deg, #0d0a15 0%, #05040a 100%)';

const WALLPAPERS = [
  {
    id: 'aurora',
    name: 'Aurora',
    css: null
  },
  {
    id: 'nebula',
    name: 'Nebula',
    css: 'radial-gradient(circle at 18% 22%, #ff4fa3 0%, transparent 42%), radial-gradient(circle at 82% 28%, #6a5cff 0%, transparent 46%), radial-gradient(circle at 50% 92%, #00d4c8 0%, transparent 44%), linear-gradient(160deg, #12082a 0%, #04030b 100%)'
  },
  {
    id: 'ocean',
    name: 'Ocean',
    css: 'radial-gradient(circle at 20% 15%, #0e4d92 0%, transparent 50%), radial-gradient(circle at 80% 80%, #00a8b5 0%, transparent 50%), linear-gradient(160deg, #04121f 0%, #01060c 100%)'
  },
  {
    id: 'sunset',
    name: 'Sunset',
    css: 'radial-gradient(circle at 22% 75%, #ff6b6b 0%, transparent 48%), radial-gradient(circle at 78% 22%, #ffb35c 0%, transparent 46%), radial-gradient(circle at 60% 60%, #8f3f8f 0%, transparent 55%), linear-gradient(160deg, #1b0a18 0%, #07030a 100%)'
  },
  {
    id: 'emerald',
    name: 'Emerald',
    css: 'radial-gradient(circle at 25% 20%, #1a6b4e 0%, transparent 52%), radial-gradient(circle at 78% 75%, #0f4c5c 0%, transparent 52%), linear-gradient(160deg, #04120d 0%, #020604 100%)'
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    css: 'repeating-linear-gradient(0deg, transparent 0 38px, rgba(255,110,199,0.08) 38px 39px), repeating-linear-gradient(90deg, transparent 0 38px, rgba(110,243,255,0.07) 38px 39px), radial-gradient(circle at 50% 115%, #ff4fa3 0%, transparent 55%), linear-gradient(160deg, #1a0b28 0%, #07030f 100%)'
  },
  {
    id: 'carbon',
    name: 'Carbon',
    css: 'radial-gradient(circle at 30% 20%, #2c2c36 0%, transparent 60%), linear-gradient(160deg, #111116 0%, #050506 100%)'
  },
  {
    id: 'mint',
    name: 'Mint',
    css: 'radial-gradient(circle at 25% 25%, #0f5947 0%, transparent 55%), radial-gradient(circle at 80% 70%, #1c3d35 0%, transparent 55%), linear-gradient(160deg, #06130f 0%, #020605 100%)'
  }
];

const CURSOR_THEMES = {
  default: null,
  neon:   { accent: '#59f2ff', fill: '#071016' },
  mint:   { accent: '#6ef3c0', fill: '#061410' },
  amber:  { accent: '#ffc857', fill: '#1a1204' },
  sunset: { accent: '#ff7a9c', fill: '#1a0710' },
  pixel:  { accent: '#c8a2ff', fill: '#c8a2ff', sharp: true }
};

const CURSOR_OPTIONS = [
  ['default', 'Default'],
  ['neon', 'Neon'],
  ['mint', 'Mint'],
  ['amber', 'Amber'],
  ['sunset', 'Sunset'],
  ['pixel', 'Pixel']
];

function loadSettings() {
  let parsed = null;
  try {
    parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
  } catch (err) {
    parsed = null;
  }

  const saved = parsed && typeof parsed === 'object' ? parsed : {};
  const wallpaper = saved.wallpaper && typeof saved.wallpaper === 'object' ? saved.wallpaper : {};
  const cursor = saved.cursor && typeof saved.cursor === 'object' ? saved.cursor : {};

  const wallpaperType = ['preset', 'color', 'image'].includes(wallpaper.type) ? wallpaper.type : 'preset';
  const cursorSize = Number(cursor.size);
  const cursorStyle = typeof cursor.style === 'string' &&
    Object.prototype.hasOwnProperty.call(CURSOR_THEMES, cursor.style) ? cursor.style : 'default';

  return {
    wallpaper: {
      type: wallpaperType,
      id: typeof wallpaper.id === 'string' ? wallpaper.id : 'aurora',
      color: /^#[0-9a-f]{6}$/i.test(wallpaper.color) ? wallpaper.color : '#1a1030',
      src: typeof wallpaper.src === 'string' ? wallpaper.src : ''
    },
    cursor: {
      style: cursorStyle,
      size: [24, 32, 40].includes(cursorSize) ? cursorSize : 24,
      trail: !!cursor.trail
    }
  };
}

let osSettings = loadSettings();

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(osSettings));
    return true;
  } catch (err) {
    console.warn('Jonathan OS: settings could not be saved.', err);
    return false;
  }
}

function getWallpaperPreset(id) {
  return WALLPAPERS.find((wallpaper) => wallpaper.id === id) || WALLPAPERS[0];
}

function wallpaperCssValue(wallpaper) {
  if (wallpaper.type === 'preset') {
    return getWallpaperPreset(wallpaper.id).css || '';
  }
  if (wallpaper.type === 'color') {
    return `linear-gradient(160deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.58) 100%), ${wallpaper.color}`;
  }
  if (wallpaper.type === 'image' && wallpaper.src) {
    return `url("${wallpaper.src}")`;
  }
  return '';
}

function applyWallpaperSettings() {
  const desktop = document.querySelector('.desktop');
  if (!desktop) return;

  const css = wallpaperCssValue(osSettings.wallpaper);
  if (css) {
    desktop.style.setProperty('--custom-bg', css);
    desktop.classList.add('custom-bg');
  } else {
    desktop.style.removeProperty('--custom-bg');
    desktop.classList.remove('custom-bg');
  }
}

function buildCursorArrow(theme, size) {
  const glow = theme.sharp ? '' : '<defs><filter id="cglow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="' + theme.accent + '" flood-opacity="0.9"/></filter></defs>';
  const filter = theme.sharp ? '' : ' filter="url(#cglow)"';
  const strokeWidth = theme.sharp ? 2 : 1.7;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"${theme.sharp ? ' shape-rendering="crispEdges"' : ''}>${glow}<path d="M5 2.5 L5 25.5 L10.7 20.2 L15 29.6 L19.1 27.7 L14.9 18.4 L24.6 18.4 Z" fill="${theme.fill}" stroke="${theme.accent}" stroke-width="${strokeWidth}" stroke-linejoin="round"${filter}/></svg>`;
}

function buildCursorPointer(theme, size) {
  if (theme.sharp) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges"><rect x="7" y="7" width="18" height="18" fill="none" stroke="${theme.accent}" stroke-width="2.6"/><rect x="14" y="14" width="4" height="4" fill="${theme.accent}"/></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><defs><filter id="cglow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="${theme.accent}" flood-opacity="0.9"/></filter></defs><circle cx="16" cy="16" r="9.3" fill="rgba(4,10,14,0.25)" stroke="${theme.accent}" stroke-width="2.2" filter="url(#cglow)"/><circle cx="16" cy="16" r="2.3" fill="${theme.accent}"/></svg>`;
}

function svgToCursorUrl(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function buildCursorStyleCss(styleId, size) {
  const theme = CURSOR_THEMES[styleId];
  if (!theme) return '';

  const arrowUrl = svgToCursorUrl(buildCursorArrow(theme, size));
  const ringUrl = svgToCursorUrl(buildCursorPointer(theme, size));
  const hotspotX = Math.round(5 * size / 32);
  const hotspotY = Math.round(2.5 * size / 32);
  const center = Math.round(size / 2);

  return `
    html, body, body * { cursor: ${arrowUrl} ${hotspotX} ${hotspotY}, auto !important; }
    a, a *, button, button *, [role="button"], label, select,
    .desktop-icon, .desktop-icon *, .start-item, .taskbar-app, .swatch,
    .wallpaper-option, .cursor-option, .settings-file, .boot-screen, .boot-skip,
    input[type="range"], input[type="color"], input[type="file"],
    input[type="checkbox"] { cursor: ${ringUrl} ${center} ${center}, pointer !important; }
    input[type="text"], input[type="search"], input[type="email"], input[type="url"],
    input[type="password"], textarea, [contenteditable="true"], [contenteditable="true"] * {
      cursor: text !important;
    }
  `;
}

let trailListenerAttached = false;
let trailLastSpawn = 0;

function handleCursorTrail(event) {
  const now = performance.now();
  if (now - trailLastSpawn < 22) return;
  trailLastSpawn = now;

  const dot = document.createElement('div');
  dot.className = 'cursor-trail-dot';
  dot.style.left = event.clientX + 'px';
  dot.style.top = event.clientY + 'px';
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 700);
}

function applyCursorTrail(enabled) {
  if (enabled && !trailListenerAttached) {
    window.addEventListener('pointermove', handleCursorTrail, { passive: true });
    trailListenerAttached = true;
  } else if (!enabled && trailListenerAttached) {
    window.removeEventListener('pointermove', handleCursorTrail);
    trailListenerAttached = false;
  }
  document.body.classList.toggle('cursor-trail-on', !!enabled);
}

function applyCursorSettings() {
  const styleId = osSettings.cursor.style;
  const size = osSettings.cursor.size;
  const css = buildCursorStyleCss(styleId, size);
  let styleEl = document.getElementById('os-cursor-style');

  if (!css) {
    if (styleEl) styleEl.textContent = '';
  } else {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'os-cursor-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = css;
  }

  const theme = CURSOR_THEMES[styleId];
  document.documentElement.style.setProperty('--trail-color', theme ? theme.accent : '#8ef7ff');
  applyCursorTrail(osSettings.cursor.trail);
}

let settingsStatusTimer = null;

function showSettingsStatus(message, isError) {
  const statusEl = document.getElementById('settings-status');
  if (!statusEl) return;
  clearTimeout(settingsStatusTimer);
  statusEl.textContent = message;
  statusEl.classList.toggle('error', !!isError);
  settingsStatusTimer = setTimeout(() => { statusEl.textContent = ''; }, 3200);
}

function processWallpaperFile(file, done) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    done(null, 'Please choose an image file.');
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => done(null, 'That image could not be read.');
  reader.onload = () => {
    const img = new Image();
    img.onerror = () => done(null, 'That image could not be loaded.');
    img.onload = () => {
      const maxSize = 1920;
      const needsResize = img.width > maxSize || img.height > maxSize || file.size > 750 * 1024;
      if (!needsResize) {
        done(reader.result, null);
        return;
      }

      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        done(null, 'That image could not be processed.');
        return;
      }

      try {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        done(canvas.toDataURL('image/jpeg', 0.85), null);
      } catch (err) {
        done(null, 'That image could not be processed.');
      }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function initSettings() {
  const wallpaperGrid = document.getElementById('wallpaper-grid');
  const cursorGrid = document.getElementById('cursor-grid');
  const colorInput = document.getElementById('wallpaper-color');
  const uploadInput = document.getElementById('wallpaper-upload');
  const sizeSelect = document.getElementById('cursor-size');
  const trailToggle = document.getElementById('cursor-trail');
  if (!wallpaperGrid || !cursorGrid) return;

  clearTimeout(settingsStatusTimer);

  const refreshWallpaperUI = () => {
    const activeId = osSettings.wallpaper.type === 'preset' ? osSettings.wallpaper.id : null;
    wallpaperGrid.querySelectorAll('.wallpaper-option').forEach((button) => {
      const active = button.dataset.wallpaper === activeId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      const swatch = button.querySelector('.swatch');
      if (swatch) swatch.classList.toggle('active', active);
    });
  };

  const refreshCursorUI = () => {
    cursorGrid.querySelectorAll('.cursor-option').forEach((button) => {
      const active = button.dataset.cursor === osSettings.cursor.style;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (sizeSelect) sizeSelect.value = String(osSettings.cursor.size);
    if (trailToggle) trailToggle.checked = !!osSettings.cursor.trail;
  };

  wallpaperGrid.innerHTML = '';
  WALLPAPERS.forEach((wallpaper) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wallpaper-option';
    button.dataset.wallpaper = wallpaper.id;
    button.title = wallpaper.name + ' wallpaper';

    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.background = wallpaper.css || DEFAULT_WALLPAPER_PREVIEW;

    const name = document.createElement('span');
    name.className = 'wallpaper-name';
    name.textContent = wallpaper.name;

    button.append(swatch, name);
    button.addEventListener('click', () => {
      osSettings.wallpaper = { type: 'preset', id: wallpaper.id, color: osSettings.wallpaper.color, src: '' };
      applyWallpaperSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save your wallpaper.', true);
      } else {
        showSettingsStatus(wallpaper.name + ' wallpaper applied.');
      }
      refreshWallpaperUI();
    });

    wallpaperGrid.appendChild(button);
  });

  if (colorInput) {
    if (osSettings.wallpaper.type === 'color') {
      colorInput.value = osSettings.wallpaper.color;
    }
    colorInput.addEventListener('input', () => {
      osSettings.wallpaper = { type: 'color', color: colorInput.value, id: 'aurora', src: '' };
      applyWallpaperSettings();
      refreshWallpaperUI();
    });
    colorInput.addEventListener('change', () => {
      if (!saveSettings()) {
        showSettingsStatus('Could not save your wallpaper colour.', true);
      } else {
        showSettingsStatus('Custom colour wallpaper applied.');
      }
    });
  }

  if (uploadInput) {
    uploadInput.addEventListener('change', () => {
      const file = uploadInput.files && uploadInput.files[0];
      if (!file) return;
      showSettingsStatus('Preparing your wallpaper…');
      processWallpaperFile(file, (src, error) => {
        uploadInput.value = '';
        if (error) {
          showSettingsStatus(error, true);
          return;
        }

        const previous = osSettings.wallpaper;
        osSettings.wallpaper = { type: 'image', src };
        applyWallpaperSettings();
        if (!saveSettings()) {
          osSettings.wallpaper = previous;
          applyWallpaperSettings();
          showSettingsStatus('That image is too large to save. Try a smaller image.', true);
          return;
        }
        refreshWallpaperUI();
        showSettingsStatus('Custom wallpaper applied.');
      });
    });
  }

  const resetWallpaperBtn = document.getElementById('wallpaper-reset');
  if (resetWallpaperBtn) {
    resetWallpaperBtn.addEventListener('click', () => {
      osSettings.wallpaper = { type: 'preset', id: 'aurora', color: '#1a1030', src: '' };
      applyWallpaperSettings();
      saveSettings();
      refreshWallpaperUI();
      showSettingsStatus('Wallpaper reset to Aurora.');
    });
  }

  cursorGrid.innerHTML = '';
  CURSOR_OPTIONS.forEach(([id, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cursor-option';
    button.dataset.cursor = id;
    button.title = label + ' cursor';

    const preview = document.createElement('span');
    preview.className = 'cursor-preview';
    preview.innerHTML = buildCursorArrow(CURSOR_THEMES[id] || { accent: '#d8d8e8', fill: '#15151f' }, 30);

    const name = document.createElement('span');
    name.textContent = label;

    button.append(preview, name);
    button.addEventListener('click', () => {
      osSettings.cursor.style = id;
      applyCursorSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save cursor settings.', true);
      } else {
        showSettingsStatus(label + ' cursor applied.');
      }
      refreshCursorUI();
    });

    cursorGrid.appendChild(button);
  });

  if (sizeSelect) {
    sizeSelect.value = String(osSettings.cursor.size);
    sizeSelect.addEventListener('change', () => {
      const size = Number(sizeSelect.value);
      osSettings.cursor.size = [24, 32, 40].includes(size) ? size : 24;
      applyCursorSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save cursor size.', true);
      } else {
        showSettingsStatus('Cursor size updated.');
      }
    });
  }

  if (trailToggle) {
    trailToggle.checked = !!osSettings.cursor.trail;
    trailToggle.addEventListener('change', () => {
      osSettings.cursor.trail = trailToggle.checked;
      applyCursorSettings();
      saveSettings();
      showSettingsStatus(trailToggle.checked ? 'Neon cursor trail enabled.' : 'Cursor trail disabled.');
    });
  }

  const resetCursorBtn = document.getElementById('cursor-reset');
  if (resetCursorBtn) {
    resetCursorBtn.addEventListener('click', () => {
      osSettings.cursor = { style: 'default', size: 24, trail: false };
      applyCursorSettings();
      saveSettings();
      refreshCursorUI();
      showSettingsStatus('Cursor reset to system default.');
    });
  }

  const replayBtn = document.getElementById('replay-boot');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      closeStartMenu();
      runBootSequence();
    });
  }

  refreshWallpaperUI();
  refreshCursorUI();
}

/* ==========================================================
   Terminal — a tiny simulated bash
   ========================================================== */
const TERM_USER = 'jonathan';
const TERM_HOST = 'jonathan-os';
const TERM_KERNEL = '6.17.0-19-generic';
const TERM_SESSION_START = Date.now();

const TERM_COMMANDS = [
  'help', 'fastfetch', 'neofetch', 'cowsay', 'cowthink',
  'ls', 'cd', 'pwd', 'cat', 'echo', 'date', 'uptime',
  'uname', 'whoami', 'hostname', 'id', 'history', 'clear', 'exit'
];

const TERM_FS = {
  '~': {
    'about.txt': {
      type: 'file',
      content: `Jonathan Steadman — Linux user, developer, and open-source advocate.

I have used Linux since I was 16 and currently run Linux Mint as my
primary operating system. I enjoy building tools, editing videos, and
exploring alternative operating systems.`
    },
    'skills.txt': {
      type: 'file',
      content: `Linux administration & troubleshooting
Bash / shell scripting
HTML, CSS & JavaScript
Python basics
Git & GitHub
Video editing & technical writing`
    },
    'contact.txt': {
      type: 'file',
      content: `GitHub:   https://github.com/ToothedTomb
YouTube:  https://www.youtube.com/@JonathanSteadman2003
LinkedIn: https://www.linkedin.com/in/jonathan-steadman-b4846a19b/
itch.io:  https://jonathan-linux.itch.io/`
    },
    'README.md': {
      type: 'file',
      content: `# Jonathan OS

A small desktop environment built with HTML, CSS and JavaScript.

Try these commands:
  fastfetch      show system information
  cowsay hello   make an ASCII cow say hello
  help           list every command`
    },
    'projects': { type: 'dir' }
  },
  '~/projects': {
    'neon-dodge.txt': {
      type: 'file',
      content: `Neon Dodge — a Vibe Coded Car Game
==================================
A small Three.js driving game built for Jonathan OS. Dodge the traffic,
collect points, and try to beat your best score.

Open it from the Start menu: 🏎️ Vibe Coded Car Game`
    },
    'nemos.txt': {
      type: 'file',
      content: `NemoS — a text-based editor for the terminal
=============================================
A lightweight editor project created for people who prefer to work in
the terminal. Simple, focused, and keyboard-driven.`
    }
  }
};

const TERM_FF_LOGO = [
  '      ██╗   ██████╗   ███████╗',
  '      ██║  ██╔═══██╗  ██╔════╝',
  '      ██║  ██║   ██║  ███████╗',
  ' ██   ██║  ██║   ██║  ╚════██║',
  ' ╚█████╔╝  ╚██████╔╝  ███████║',
  '  ╚════╝    ╚═════╝   ╚══════╝'
];

const TERM_COW = String.raw`        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||`;

const TERM_COW_THINK = String.raw`        o   ^__^
         o  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||`;

function terminalUptime() {
  const totalMinutes = 4 * 60 + 51 + Math.floor((Date.now() - TERM_SESSION_START) / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} hour${hours === 1 ? '' : 's'}, ${minutes} min${minutes === 1 ? '' : 's'}`;
}

function terminalPwd(cwd) {
  return cwd === '~' ? `/home/${TERM_USER}` : `/home/${TERM_USER}${cwd.slice(1)}`;
}

function termWrapText(text, maxLength) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (!words.length) return [''];

  const lines = [];
  let line = '';
  words.forEach((word) => {
    if (!line) {
      line = word;
    } else if ((line + ' ' + word).length <= maxLength) {
      line += ' ' + word;
    } else {
      lines.push(line);
      line = word;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function initTerminal() {
  const term = document.getElementById('terminal');
  const output = document.getElementById('terminal-output');
  const input = document.getElementById('terminal-input');
  const pathEl = document.getElementById('terminal-path');
  const barPathEl = document.getElementById('terminal-bar-path');
  if (!term || !output || !input || !pathEl) return;

  let cwd = '~';
  const history = [];
  let historyIndex = 0;

  const scrollToBottom = () => { output.scrollTop = output.scrollHeight; };

  const append = (node) => {
    output.appendChild(node);
    scrollToBottom();
  };

  const printLine = (text = '', className = '') => {
    const line = document.createElement('div');
    line.className = 'term-line' + (className ? ' ' + className : '');
    line.textContent = text;
    append(line);
  };

  const printPre = (text, className = '') => {
    const pre = document.createElement('pre');
    pre.className = 'term-pre' + (className ? ' ' + className : '');
    pre.textContent = text;
    append(pre);
  };

  const promptText = () => `${TERM_USER}@${TERM_HOST}:${cwd}$ `;

  const printCommand = (command) => {
    const line = document.createElement('div');
    line.className = 'term-line term-line--cmd';

    const prompt = document.createElement('span');
    prompt.className = 'term-echo-prompt';
    prompt.textContent = promptText();

    const cmd = document.createElement('span');
    cmd.textContent = command;

    line.append(prompt, cmd);
    append(line);
  };

  const updatePrompt = () => {
    pathEl.textContent = cwd;
    if (barPathEl) barPathEl.textContent = cwd;
  };

  const resolvePath = (target) => {
    if (!target) return cwd;

    let value = target.trim();
    let parts;

    if (value === '~') return '~';

    if (value.startsWith('~/')) {
      value = value.slice(2);
      parts = [];
    } else if (value === '/home/jonathan' || value === '/home/jonathan/') {
      return '~';
    } else if (value.startsWith('/home/jonathan/')) {
      value = value.slice('/home/jonathan/'.length);
      parts = [];
    } else if (value.startsWith('/')) {
      return null;
    } else {
      parts = cwd === '~' ? [] : cwd.slice(2).split('/');
    }

    value.split('/').forEach((part) => {
      if (!part || part === '.') return;
      if (part === '..') {
        parts.pop();
        return;
      }
      parts.push(part);
    });

    return parts.length ? '~/' + parts.join('/') : '~';
  };

  const resolveEntry = (path) => {
    if (!path) return null;
    if (path === '~') return { type: 'dir', path: '~' };

    const slash = path.lastIndexOf('/');
    const dir = slash === -1 ? '~' : path.slice(0, slash);
    const name = path.slice(slash + 1);
    const entries = TERM_FS[dir];
    const node = entries && entries[name];
    return node ? { ...node, path } : null;
  };

  const listEntries = (dir) => {
    const entries = TERM_FS[dir];
    if (!entries) return [];

    return Object.keys(entries).map((name) => ({
      name,
      type: entries[name].type
    })).sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  };

  const printEntries = (entries) => {
    const line = document.createElement('div');
    line.className = 'term-line term-ls';

    entries.forEach((entry, index) => {
      if (index) line.appendChild(document.createTextNode('   '));
      const item = document.createElement('span');
      item.className = entry.type === 'dir' ? 'term-dir' : 'term-file';
      item.textContent = entry.name + (entry.type === 'dir' ? '/' : '');
      line.appendChild(item);
    });

    append(line);
  };

  const printFastfetch = () => {
    const block = document.createElement('div');
    block.className = 'term-fastfetch';

    const logo = document.createElement('div');
    logo.className = 'term-ff-logo';
    logo.textContent = TERM_FF_LOGO.join('\n');

    const info = document.createElement('div');
    info.className = 'term-ff-info';
    info.textContent = [
      `${TERM_USER}@${TERM_HOST}`,
      '-'.repeat(TERM_USER.length + TERM_HOST.length + 1),
      'OS: Jonathan OS 22.3 "Zena" x86_64',
      'Host: INTEL B75 Desktop',
      `Kernel: ${TERM_KERNEL}`,
      `Uptime: ${terminalUptime()}`,
      'Packages: 2792 (dpkg)',
      'Shell: bash 5.2.26',
      'DE: Cinnamon 6.6.7',
      'WM: Muffin (X11)',
      'Terminal: Jonathan Terminal',
      'CPU: Intel Core i3-3240 (4) @ 3.40 GHz',
      'GPU: NVIDIA GeForce GTX 750',
      'Memory: 4.15 GiB / 7.71 GiB (54%)',
      'Disk (/): 572.85 GiB / 937.33 GiB (61%)',
      'Locale: en_US.UTF-8'
    ].join('\n');

    block.append(logo, info);
    append(block);
  };

  const printCowsay = (message, thinking) => {
    const lines = termWrapText(message || (thinking ? 'Hmm...' : 'Moo!'), 38);
    const width = Math.max(...lines.map((line) => line.length));
    const bubble = [];

    if (lines.length === 1) {
      bubble.push(' ' + '_'.repeat(width + 3));
      bubble.push(`${thinking ? '(' : '<'} ${lines[0].padEnd(width)} ${thinking ? ')' : '>'}`);
      bubble.push(' ' + '-'.repeat(width + 3));
    } else {
      bubble.push(' ' + '_'.repeat(width + 3));
      lines.forEach((line, index) => {
        if (index === 0) bubble.push('/ ' + line.padEnd(width) + ' \\');
        else if (index === lines.length - 1) bubble.push('\\ ' + line.padEnd(width) + ' /');
        else bubble.push('| ' + line.padEnd(width) + ' |');
      });
      bubble.push(' ' + '-'.repeat(width + 3));
    }

    bubble.push(thinking ? TERM_COW_THINK : TERM_COW);
    printPre(bubble.join('\n'), 'term-cow');
  };

  const printHelp = () => {
    printPre([
      'Jonathan OS Terminal — available commands',
      '',
      '  help                 show this help',
      '  fastfetch, neofetch  display system information',
      '  cowsay <message>     an ASCII cow says your message',
      '  cowthink <message>   an ASCII cow thinks your message',
      '  ls [directory]       list files',
      '  cd <directory>       change directory',
      '  pwd                  print working directory',
      '  cat <file>           print a file',
      '  echo <text>          print text',
      '  date                 show the current date and time',
      '  uptime               show system uptime',
      '  uname [-a]           show system information',
      '  whoami               show the current user',
      '  hostname             show the machine name',
      '  id                   show user and group IDs',
      '  history              show command history',
      '  clear                clear the terminal',
      '  exit                 close the terminal'
    ].join('\n'));
  };

  const printHistory = () => {
    if (!history.length) {
      printLine('No commands in history.', 'term-line--muted');
      return;
    }
    printPre(history.map((command, index) => `${String(index + 1).padStart(4, ' ')}  ${command}`).join('\n'));
  };

  const runCommand = (raw) => {
    const command = raw.trim();
    if (!command) return;

    history.push(command);
    historyIndex = history.length;
    printCommand(command);

    const match = command.match(/^(\S+)(?:\s+([\s\S]*))?$/);
    const verb = match[1].toLowerCase();
    const args = (match[2] || '').trim();

    switch (verb) {
      case 'help':
        printHelp();
        break;

      case 'fastfetch':
      case 'neofetch':
        printFastfetch();
        break;

      case 'cowsay':
      case 'cowthink':
        printCowsay(args, verb === 'cowthink');
        break;

      case 'ls': {
        const target = args ? resolvePath(args.split(/\s+/)[0]) : cwd;
        const entry = target ? resolveEntry(target) : null;
        if (!entry || entry.type !== 'dir') {
          printLine(`ls: cannot access '${args.split(/\s+/)[0] || cwd}': No such file or directory`, 'term-line--error');
        } else {
          printEntries(listEntries(entry.path));
        }
        break;
      }

      case 'cd': {
        const target = resolvePath(args || '~');
        const entry = target ? resolveEntry(target) : null;
        if (!entry || entry.type !== 'dir') {
          printLine(`cd: no such file or directory: ${args || '~'}`, 'term-line--error');
        } else {
          cwd = entry.path;
          updatePrompt();
        }
        break;
      }

      case 'pwd':
        printLine(terminalPwd(cwd));
        break;

      case 'cat': {
        const target = args ? resolvePath(args.split(/\s+/)[0]) : null;
        const entry = target ? resolveEntry(target) : null;
        if (!args) {
          printLine('cat: missing operand', 'term-line--error');
        } else if (!entry) {
          printLine(`cat: ${args.split(/\s+/)[0]}: No such file or directory`, 'term-line--error');
        } else if (entry.type === 'dir') {
          printLine(`cat: ${args.split(/\s+/)[0]}: Is a directory`, 'term-line--error');
        } else {
          printPre(entry.content);
        }
        break;
      }

      case 'echo':
        printLine(args, 'term-line--success');
        break;

      case 'date':
        printLine(new Date().toLocaleString([], {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit'
        }));
        break;

      case 'uptime': {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        printLine(` ${time} up ${terminalUptime()}, 1 user, load average: 0.42, 0.35, 0.29`);
        break;
      }

      case 'uname':
        if (!args) printLine('Linux');
        else if (args === '-a') printLine(`Linux ${TERM_HOST} ${TERM_KERNEL} #19-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`);
        else if (args === '-r') printLine(TERM_KERNEL);
        else if (args === '-n') printLine(TERM_HOST);
        else if (args === '-m') printLine('x86_64');
        else printLine(`uname: invalid option -- '${args}'`, 'term-line--error');
        break;

      case 'whoami':
        printLine(TERM_USER);
        break;

      case 'hostname':
        printLine(TERM_HOST);
        break;

      case 'id':
        printLine(`uid=1000(${TERM_USER}) gid=1000(${TERM_USER}) groups=1000(${TERM_USER}),4(adm),24(cdrom),27(sudo),30(dip),46(plugdev),100(users)`);
        break;

      case 'history':
        printHistory();
        break;

      case 'clear':
        output.innerHTML = '';
        break;

      case 'exit':
        printLine('logout', 'term-line--muted');
        setTimeout(() => closeApp('terminal'), 250);
        break;

      case 'sudo':
        printLine(`[sudo] password for ${TERM_USER}:`, 'term-line--muted');
        printLine('Sorry, try again.', 'term-line--error');
        printLine('sudo: 1 incorrect password attempt', 'term-line--error');
        break;

      default:
        printLine(`bash: ${verb}: command not found`, 'term-line--error');
        printLine("Type 'help' for a list of commands.", 'term-line--muted');
    }
  };

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const value = input.value;
      input.value = '';
      runCommand(value);
      historyIndex = history.length;
      input.focus();
      scrollToBottom();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || '';
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex >= history.length) return;
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = historyIndex === history.length ? '' : history[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const value = input.value;
      if (!value || value.includes(' ')) return;
      const matches = TERM_COMMANDS.filter((command) => command.startsWith(value));
      if (matches.length === 1) {
        input.value = matches[0];
      } else if (matches.length > 1) {
        printLine(matches.join('   '), 'term-line--muted');
      }
    }
  });

  term.addEventListener('click', (event) => {
    if (event.target === input) return;
    const selection = window.getSelection();
    if (selection && selection.toString()) return;
    input.focus();
  });

  updatePrompt();
  printLine('Jonathan OS 22.3 "Zena" — bash 5.2.26', 'term-line--success');
  printLine(`Welcome, ${TERM_USER}. This is a simulated Linux terminal running in your browser.`, 'term-line--muted');
  printLine("Type 'help' for a list of commands, or try 'fastfetch' and 'cowsay hello'.", 'term-line--muted');
  printLine('');
  scrollToBottom();
  setTimeout(() => input.focus(), 80);
}

/* ==========================================================
   Clock widget & calendar
   ========================================================== */
let clockIntervalId = null;
let calendarCursor = null;
let clockWidget = null;
let clockWidgetOpen = false;

const CLOCK_WIDGET_MARKUP = `
  <div class="clock-widget-head">
    <span class="clock-widget-title">Clock</span>
    <button type="button" class="clock-widget-close" id="clock-widget-close" title="Close clock" aria-label="Close clock">✕</button>
  </div>
  <div class="clock-widget-body">
    <div class="clock-face" aria-hidden="true">
      <div class="clock-numerals" id="clock-numerals"></div>
      <div class="clock-hand clock-hand--hour" id="clock-hour-hand"></div>
      <div class="clock-hand clock-hand--minute" id="clock-minute-hand"></div>
      <div class="clock-hand clock-hand--second" id="clock-second-hand"></div>
      <div class="clock-center"></div>
    </div>
    <div class="clock-digital" id="clock-digital">--:--:--</div>
    <div class="clock-full-date" id="clock-full-date">Loading date…</div>
    <div class="clock-timezone" id="clock-timezone">Local time</div>
    <div class="clock-calendar">
      <div class="calendar-head">
        <button type="button" class="calendar-nav" id="calendar-prev" title="Previous month" aria-label="Previous month">‹</button>
        <span class="calendar-title" id="calendar-title">Month</span>
        <button type="button" class="calendar-nav" id="calendar-next" title="Next month" aria-label="Next month">›</button>
      </div>
      <div class="calendar-grid" id="calendar-grid"></div>
    </div>
  </div>
`;

function updateClockWidget() {
  const now = new Date();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const hourHand = document.getElementById('clock-hour-hand');
  const minuteHand = document.getElementById('clock-minute-hand');
  const secondHand = document.getElementById('clock-second-hand');
  const digital = document.getElementById('clock-digital');
  const fullDate = document.getElementById('clock-full-date');
  const timezone = document.getElementById('clock-timezone');

  if (hourHand) hourHand.style.transform = `rotate(${hours * 30}deg)`;
  if (minuteHand) minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
  if (secondHand) secondHand.style.transform = `rotate(${seconds * 6}deg)`;

  if (digital) {
    digital.textContent = now.toLocaleTimeString([], {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }
  if (fullDate) {
    fullDate.textContent = now.toLocaleDateString([], {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }
  if (timezone) {
    let zoneName = 'Local time';
    try {
      zoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time';
    } catch (err) {
      zoneName = 'Local time';
    }
    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? '+' : '-';
    const offsetHours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
    const offsetMinutes = String(Math.abs(offset) % 60).padStart(2, '0');
    timezone.textContent = `${zoneName} · UTC${sign}${offsetHours}:${offsetMinutes}`;
  }
}

function renderClockCalendar() {
  const grid = document.getElementById('calendar-grid');
  const title = document.getElementById('calendar-title');
  if (!grid || !title || !calendarCursor) return;

  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  title.textContent = calendarCursor.toLocaleDateString([], { month: 'long', year: 'numeric' });

  const today = new Date();
  const startOffset = new Date(year, month, 1).getDay();
  const gridStart = new Date(year, month, 1 - startOffset);

  grid.innerHTML = '';
  ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach((day) => {
    const cell = document.createElement('span');
    cell.className = 'calendar-dow';
    cell.textContent = day;
    grid.appendChild(cell);
  });

  for (let i = 0; i < 42; i++) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const cell = document.createElement('span');
    cell.className = 'calendar-day';
    if (date.getMonth() !== month) cell.classList.add('other');
    if (date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate()) {
      cell.classList.add('today');
    }
    cell.textContent = String(date.getDate());
    grid.appendChild(cell);
  }
}

function openClockWidget() {
  if (!clockWidget) return;
  clockWidgetOpen = true;
  clockWidget.classList.add('open');
  clockWidget.setAttribute('aria-hidden', 'false');
  clockEl.setAttribute('aria-expanded', 'true');

  const now = new Date();
  calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
  renderClockCalendar();
  updateClockWidget();
}

function closeClockWidget() {
  if (!clockWidget) return;
  clockWidgetOpen = false;
  clockWidget.classList.remove('open');
  clockWidget.setAttribute('aria-hidden', 'true');
  clockEl.setAttribute('aria-expanded', 'false');
}

function toggleClockWidget() {
  if (clockWidgetOpen) {
    closeClockWidget();
  } else {
    openClockWidget();
  }
}

function initClockWidget() {
  if (!clockEl) return;

  clockWidget = document.createElement('div');
  clockWidget.className = 'clock-widget';
  clockWidget.id = 'clock-widget';
  clockWidget.setAttribute('role', 'dialog');
  clockWidget.setAttribute('aria-label', 'Clock and calendar');
  clockWidget.setAttribute('aria-hidden', 'true');
  clockWidget.innerHTML = CLOCK_WIDGET_MARKUP;
  document.body.appendChild(clockWidget);

  clockEl.setAttribute('aria-haspopup', 'dialog');
  clockEl.setAttribute('aria-expanded', 'false');

  const numerals = document.getElementById('clock-numerals');
  if (numerals) {
    numerals.innerHTML = '';
    for (let i = 1; i <= 12; i++) {
      const angle = i * 30;
      const wrapper = document.createElement('span');
      wrapper.className = 'clock-numeral';
      wrapper.style.setProperty('--angle', angle + 'deg');
      wrapper.style.setProperty('--counter', (-angle) + 'deg');

      const label = document.createElement('span');
      label.textContent = String(i);
      wrapper.appendChild(label);
      numerals.appendChild(wrapper);
    }
  }

  const now = new Date();
  calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
  renderClockCalendar();
  updateClockWidget();

  if (clockIntervalId) clearInterval(clockIntervalId);
  clockIntervalId = setInterval(updateClockWidget, 1000);

  const closeButton = document.getElementById('clock-widget-close');
  const prevButton = document.getElementById('calendar-prev');
  const nextButton = document.getElementById('calendar-next');

  if (closeButton) closeButton.addEventListener('click', closeClockWidget);

  if (prevButton) {
    prevButton.addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderClockCalendar();
    });
  }
  if (nextButton) {
    nextButton.addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderClockCalendar();
    });
  }

  document.addEventListener('click', (e) => {
    if (!clockWidgetOpen) return;
    if (clockWidget.contains(e.target) || clockEl.contains(e.target)) return;
    closeClockWidget();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && clockWidgetOpen) {
      closeClockWidget();
      clockEl.focus();
    }
  });
}

initClockWidget();

/* ==========================================================
   Boot sequence — 20 seconds, skippable
   ========================================================== */
const BOOT_DURATION = 20000;

const BOOT_LOG_ENTRIES = [
  [400, 'Started Journal Service.'],
  [1500, 'Started Load Kernel Modules.'],
  [2600, 'Mounted Kernel File System.'],
  [3800, 'Reached target Basic System.'],
  [5000, 'Started D-Bus System Message Bus.'],
  [6300, 'Started Network Manager.'],
  [7600, 'Initialised NVIDIA GeForce GTX 750.'],
  [8900, 'Started Bluetooth Service.'],
  [10200, 'Started CUPS Scheduler.'],
  [11500, 'Started Power Profiles daemon.'],
  [12800, 'Mounted /home — 572.8 GiB used.'],
  [14100, 'Started Light Display Manager.'],
  [15400, 'Loaded user preferences — wallpaper · cursor.'],
  [16700, 'Started Cinnamon Session.'],
  [18000, 'Started Jonathan OS Desktop.'],
  [19300, 'Reached target Graphical Interface.']
];

let bootComplete = true;
let bootRafId = null;
let bootTimers = [];
const bootWaiters = [];

function bootStatusFor(percent) {
  if (percent < 10) return 'Loading kernel modules…';
  if (percent < 25) return 'Mounting file systems…';
  if (percent < 45) return 'Starting system services…';
  if (percent < 62) return 'Detecting hardware…';
  if (percent < 78) return 'Starting display manager…';
  if (percent < 92) return 'Launching desktop environment…';
  if (percent < 100) return 'Almost ready…';
  return 'Desktop ready';
}

function appendBootLog(message, kind) {
  const log = document.getElementById('boot-log');
  if (!log) return;

  const line = document.createElement('div');
  line.className = 'boot-log-line';

  const badge = document.createElement('span');
  badge.className = kind === 'skip' ? 'skip' : 'ok';
  badge.textContent = kind === 'skip' ? '[ SKIP ]' : '[  OK  ]';

  const msg = document.createElement('span');
  msg.className = 'msg';
  msg.textContent = message;

  line.append(badge, msg);
  log.appendChild(line);
}

function clearBootTimers() {
  if (bootRafId) {
    cancelAnimationFrame(bootRafId);
    bootRafId = null;
  }
  bootTimers.forEach((timer) => clearTimeout(timer));
  bootTimers = [];
}

function bootKeyHandler(event) {
  if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    event.stopPropagation();
    finishBootSequence(true);
  }
}

function bootClickHandler() {
  finishBootSequence(true);
}

function finishBootSequence(skipped) {
  const screen = document.getElementById('boot-screen');
  if (!screen || screen.classList.contains('boot-exit')) return;

  clearBootTimers();
  window.removeEventListener('keydown', bootKeyHandler, true);
  screen.removeEventListener('click', bootClickHandler);

  const fill = document.getElementById('boot-progress-fill');
  const percent = document.getElementById('boot-percent');
  const status = document.getElementById('boot-status-text');
  const progress = document.getElementById('boot-progress');

  if (fill) fill.style.width = '100%';
  if (percent) percent.textContent = '100%';
  if (status) status.textContent = 'Desktop ready';
  if (progress) progress.setAttribute('aria-valuenow', '100');
  if (skipped) appendBootLog('Boot skipped — starting desktop.', 'skip');

  screen.classList.add('boot-exit');
  document.body.classList.add('booted');

  bootComplete = true;
  bootWaiters.splice(0).forEach((callback) => {
    try {
      callback();
    } catch (err) {
      console.error(err);
    }
  });

  bootTimers.push(setTimeout(() => screen.classList.add('boot-hidden'), 900));
}

function runBootSequence() {
  const screen = document.getElementById('boot-screen');
  if (!screen) return;

  clearBootTimers();
  window.removeEventListener('keydown', bootKeyHandler, true);
  screen.removeEventListener('click', bootClickHandler);
  screen.classList.remove('boot-exit', 'boot-hidden');

  const log = document.getElementById('boot-log');
  const fill = document.getElementById('boot-progress-fill');
  const percent = document.getElementById('boot-percent');
  const status = document.getElementById('boot-status-text');
  const progress = document.getElementById('boot-progress');

  if (log) log.innerHTML = '';
  if (fill) fill.style.width = '0%';
  if (percent) percent.textContent = '0%';
  if (status) status.textContent = 'Starting system…';
  if (progress) progress.setAttribute('aria-valuenow', '0');

  const startedAt = performance.now();
  let lastPercent = -1;
  let lastStatus = '';

  const frame = (now) => {
    const ratio = Math.min((now - startedAt) / BOOT_DURATION, 1);
    const pct = Math.floor(ratio * 100);

    if (pct !== lastPercent) {
      lastPercent = pct;
      if (fill) fill.style.width = (ratio * 100) + '%';
      if (percent) percent.textContent = pct + '%';
      if (progress) progress.setAttribute('aria-valuenow', String(pct));
    }

    const statusText = bootStatusFor(pct);
    if (status && statusText !== lastStatus) {
      status.textContent = statusText;
      lastStatus = statusText;
    }

    if (ratio < 1) {
      bootRafId = requestAnimationFrame(frame);
    } else {
      finishBootSequence(false);
    }
  };

  bootRafId = requestAnimationFrame(frame);

  BOOT_LOG_ENTRIES.forEach(([time, message]) => {
    bootTimers.push(setTimeout(() => appendBootLog(message), time));
  });

  window.addEventListener('keydown', bootKeyHandler, true);
  screen.addEventListener('click', bootClickHandler);
}

function whenBootReady(callback) {
  if (bootComplete) {
    callback();
  } else {
    bootWaiters.push(callback);
  }
}

applyWallpaperSettings();
applyCursorSettings();

(function initBootSequence() {
  const screen = document.getElementById('boot-screen');
  if (!screen) return;
  bootComplete = false;
  runBootSequence();
})();

/* ---------- Initialization & Setup ---------- */
window.addEventListener('load', () => {
  // 1. Setup Desktop Icons
  const iconStep = 104;
  const iconRows = Math.max(3, Math.floor((window.innerHeight - 100) / iconStep));
  document.querySelectorAll('.desktop-icon').forEach((el, index) => {
    el.style.top = (24 + (index % iconRows) * iconStep) + 'px';
    el.style.left = (24 + Math.floor(index / iconRows) * 100) + 'px';

    makeIconDraggable(el);

    let wasDragged = false;
    el.addEventListener('mousedown', () => { wasDragged = false; });
    el.addEventListener('mousemove', () => { wasDragged = true; });

    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (!wasDragged) {
        launchFromTrigger(el);
      }
    });
  });

  // 2. Setup Start Menu Items
  document.querySelectorAll('.start-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      launchFromTrigger(el);
    });
  });

  // 3. Auto-open (prefers <body data-auto-open="...">, then falls back to URL)
  const autoOpenAttr = document.body.dataset.autoOpen;
  let autoOpen = autoOpenAttr || 'home';
  if (!autoOpenAttr) {
    const path = window.location.pathname;
    if (path.includes('education')) autoOpen = 'education';
    if (path.includes('MySystemInfo')) autoOpen = 'sysinfo';
  }
  whenBootReady(() => openApp(autoOpen));
});

/* ---------- 3D Car Game Logic (Vibe Coded) ---------- */
const GAME_CARS = {
  interceptor: {
    id: 'interceptor', name: 'Interceptor', style: 'sedan',
    color: 0x00ffff, emissive: 0x003c3c,
    bodyWidth: 1.2, bodyHeight: 0.6, bodyLength: 2.5,
    handling: 1, scoreRate: 1, startShields: 0
  },
  roadblock: {
    id: 'roadblock', name: 'Roadblock', style: 'van',
    color: 0xffb340, emissive: 0x4a2a00,
    bodyWidth: 1.45, bodyHeight: 0.95, bodyLength: 2.9,
    handling: 0.82, scoreRate: 0.95, startShields: 1
  },
  phantom: {
    id: 'phantom', name: 'Phantom', style: 'racer',
    color: 0xff3df5, emissive: 0x4a0044,
    bodyWidth: 1.1, bodyHeight: 0.45, bodyLength: 2.65,
    handling: 1.28, scoreRate: 1.12, startShields: 0
  }
};

const GAME_BEST_KEY = 'neon_dodge_best';
const GAME_CAR_KEY = 'neon_dodge_car';
const GAME_SOUND_KEY = 'neon_dodge_sound';
const GAME_LANES = [-6, -3, 0, 3, 6];

function getSavedCarId() {
  try {
    const saved = localStorage.getItem(GAME_CAR_KEY);
    if (saved && GAME_CARS[saved]) return saved;
  } catch (err) { /* storage may be unavailable */ }
  return 'interceptor';
}

function getBestScore() {
  try {
    const value = parseInt(localStorage.getItem(GAME_BEST_KEY) || '0', 10);
    return Number.isFinite(value) ? value : 0;
  } catch (err) {
    return 0;
  }
}

function stopGame() {
  gameLoadToken++;
  if (gameLoopId) {
    cancelAnimationFrame(gameLoopId);
    gameLoopId = null;
  }
  if (activeGame) {
    try { activeGame.destroy(); } catch (err) { /* ignore teardown errors */ }
    activeGame = null;
  }
}

function initGame() {
  stopGame();

  const container = document.getElementById('game-container');
  const canvas = document.getElementById('game-canvas');
  if (!container || !canvas) return;

  const root = container.closest('.window') || document;
  const scoreEl = root.querySelector('#game-score');
  const bestEl = root.querySelector('#game-best');
  const comboEl = root.querySelector('#game-combo');
  const comboBox = root.querySelector('#game-combo-box');
  const shieldEl = root.querySelector('#game-shield');
  const shieldCountEl = root.querySelector('#game-shield-count');
  const startEl = root.querySelector('#game-start');
  const pausedEl = root.querySelector('#game-paused');
  const gameOverEl = root.querySelector('#game-over');
  const finalScoreEl = root.querySelector('#final-score');
  const finalBestEl = root.querySelector('#final-best');
  const finalComboEl = root.querySelector('#final-combo');
  const startBtn = root.querySelector('#start-game-btn');
  const restartBtn = root.querySelector('#restart-btn');
  const resumeBtn = root.querySelector('#resume-game-btn');
  const pauseBtn = root.querySelector('#game-pause-btn');
  const soundBtn = root.querySelector('#game-sound-btn');
  const touchLeft = root.querySelector('#touch-left');
  const touchRight = root.querySelector('#touch-right');
  const carNameEl = root.querySelector('#selected-car-name');
  const carCards = root.querySelectorAll('.car-card');

  bestEl.textContent = String(getBestScore());
  if (finalBestEl) finalBestEl.textContent = String(getBestScore());

  function syncGarage() {
    const selected = getSavedCarId();
    carCards.forEach((card) => {
      const isSelected = card.dataset.car === selected;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });
    if (carNameEl) carNameEl.textContent = GAME_CARS[selected].name;
  }

  carCards.forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.car;
      if (!GAME_CARS[id]) return;
      try { localStorage.setItem(GAME_CAR_KEY, id); } catch (err) { /* storage may be unavailable */ }
      syncGarage();
      if (activeGame && activeGame.selectCar) activeGame.selectCar(id);
    });
  });

  syncGarage();

  const token = gameLoadToken;

  const bootGame = () => {
    if (token !== gameLoadToken || !document.body.contains(canvas)) return;
    try {
      activeGame = startThreeJSGame({
        canvas, container, scoreEl, bestEl, comboEl, comboBox, shieldEl, shieldCountEl,
        startEl, pausedEl, gameOverEl, finalScoreEl, finalBestEl, finalComboEl,
        startBtn, restartBtn, resumeBtn, pauseBtn, soundBtn, touchLeft, touchRight
      });
    } catch (err) {
      console.error('Unable to start the 3D game:', err);
      container.innerHTML = '<div class="game-error"><strong>WebGL unavailable</strong><p>This arcade game needs WebGL. Try a different browser or enable hardware acceleration.</p></div>';
    }
  };

  if (window.THREE) {
    bootGame();
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.onload = bootGame;
  script.onerror = () => {
    if (token !== gameLoadToken) return;
    container.innerHTML = '<div class="game-error"><strong>Could not load Three.js</strong><p>Check your internet connection and reopen the game.</p></div>';
  };
  document.head.appendChild(script);
}

function startThreeJSGame(refs) {
  const {
    canvas, container, scoreEl, bestEl, comboEl, comboBox, shieldEl, shieldCountEl,
    startEl, pausedEl, gameOverEl, finalScoreEl, finalBestEl, finalComboEl,
    startBtn, restartBtn, resumeBtn, pauseBtn, soundBtn, touchLeft, touchRight
  } = refs;

  const gameWin = container.closest('.window');
  let destroyed = false;
  let state = 'menu'; // menu | playing | paused | over
  let selectedSpec = GAME_CARS[getSavedCarId()];

  // --- Renderer / Scene ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05030b);
  scene.fog = new THREE.Fog(0x0b0912, 18, 62);

  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 300);
  camera.position.set(0, 5.4, 10.5);
  camera.lookAt(0, 0.8, -8);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 170),
    new THREE.MeshBasicMaterial({ color: 0x080512 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.z = -55;
  scene.add(road);

  const gridHelper = new THREE.GridHelper(20, 20, 0xff00ff, 0x00ffff);
  gridHelper.position.y = 0.012;
  scene.add(gridHelper);

  const pillarGeo = new THREE.BoxGeometry(0.45, 2.6, 0.45);
  const leftPillarMat = new THREE.MeshBasicMaterial({ color: 0xff00ff });
  const rightPillarMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
  const pillars = [];
  for (let i = 0; i < 7; i++) {
    const z = 7 - i * 8;
    const left = new THREE.Mesh(pillarGeo, leftPillarMat);
    const right = new THREE.Mesh(pillarGeo, rightPillarMat);
    left.position.set(-10.6, 1.3, z);
    right.position.set(10.6, 1.3, z);
    scene.add(left, right);
    pillars.push(left, right);
  }

  scene.add(new THREE.AmbientLight(0x8899ff, 0.5));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.75);
  dirLight.position.set(4, 20, 10);
  scene.add(dirLight);

  // --- Player Car ---
  let carX = 0;
  let targetX = 0;
  let carGroup = buildPlayerCar(selectedSpec);
  carGroup.position.set(0, 0, 0);
  scene.add(carGroup);

  const carGlow = new THREE.PointLight(selectedSpec.color, 0.9, 9);
  carGlow.position.set(0, 0.8, 0);
  carGroup.add(carGlow);

  // --- Game State ---
  let speed = 0.3;
  let score = 0;
  let combo = 1;
  let comboTimer = 0;
  let topCombo = 1;
  let isGameOver = false;
  let shieldCharges = selectedSpec.startShields;
  let invulnTimer = 0;
  const keys = { left: false, right: false };
  const enemies = [];
  const pickups = [];
  let enemySpawnTimer = 0;
  let pickupTimer = 4;
  let lastFrame = 0;
  let dragPointer = null;

  // --- Sound (small synth, no assets) ---
  let audioCtx = null;
  let soundEnabled = true;
  try { soundEnabled = localStorage.getItem(GAME_SOUND_KEY) !== 'off'; } catch (err) { /* default on */ }

  function updateSoundButton() {
    if (!soundBtn) return;
    soundBtn.innerHTML = soundEnabled ? '🔊 <span>Sound</span>' : '🔇 <span>Muted</span>';
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  }
  updateSoundButton();

  function ensureAudio() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (err) { /* audio is optional */ }
  }

  function tone(freq, duration, type, gain, slideTo) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      amp.gain.setValueAtTime(gain || 0.03, now);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(amp).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (err) { /* audio is optional */ }
  }

  // --- Helpers ---
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function makeWheel(x, z, radius) {
    const geo = new THREE.CylinderGeometry(radius, radius, 0.24, 16);
    geo.rotateZ(Math.PI / 2);
    const wheel = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ color: 0x101018, shininess: 35 }));
    wheel.position.set(x, radius, z);
    return wheel;
  }

  function buildPlayerCar(spec) {
    const group = new THREE.Group();
    const width = spec.bodyWidth;
    const height = spec.bodyHeight;
    const length = spec.bodyLength;
    const bodyMat = new THREE.MeshPhongMaterial({
      color: spec.color,
      emissive: spec.emissive,
      emissiveIntensity: 0.75,
      shininess: 120
    });
    const darkMat = new THREE.MeshPhongMaterial({ color: 0x15151f, shininess: 55 });
    const glassMat = new THREE.MeshPhongMaterial({ color: 0x0b2330, emissive: 0x06202a, shininess: 130 });

    if (spec.style === 'van') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, length), bodyMat);
      body.position.y = height / 2 + 0.18;
      group.add(body);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.88, height * 0.54, length * 0.4), glassMat);
      cabin.position.set(0, height + 0.11, -0.42);
      group.add(cabin);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(width * 0.96, 0.12, length * 0.94), new THREE.MeshPhongMaterial({ color: 0x2a2018, shininess: 40 }));
      roof.position.set(0, height + 0.42, 0.08);
      group.add(roof);

      const bumper = new THREE.Mesh(new THREE.BoxGeometry(width * 1.05, 0.2, 0.18), darkMat);
      bumper.position.set(0, 0.28, -length / 2 - 0.04);
      group.add(bumper);
    } else if (spec.style === 'racer') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, length), bodyMat);
      body.position.y = height / 2 + 0.18;
      group.add(body);

      const nose = new THREE.Mesh(new THREE.BoxGeometry(width * 0.68, height * 0.45, length * 0.3), bodyMat);
      nose.position.set(0, height / 2 + 0.16, -length / 2 - 0.2);
      group.add(nose);

      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(width * 0.68, height * 0.62, length * 0.38), glassMat);
      cockpit.position.set(0, height + 0.13, 0.05);
      group.add(cockpit);

      const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(width * 1.15, 0.08, 0.34), darkMat);
      spoilerWing.position.set(0, height + 0.35, length / 2 - 0.05);
      group.add(spoilerWing);
      [-1, 1].forEach((side) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.07), darkMat);
        post.position.set(side * width * 0.4, height + 0.18, length / 2 - 0.05);
        group.add(post);
      });
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, length), bodyMat);
      body.position.y = height / 2 + 0.18;
      group.add(body);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.76, height * 0.62, length * 0.46), glassMat);
      cabin.position.set(0, height + 0.1, -0.08);
      group.add(cabin);

      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, length * 0.7), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      hoodStripe.position.set(0, height + 0.2, -0.12);
      group.add(hoodStripe);
    }

    const wheelRadius = spec.style === 'van' ? 0.34 : 0.3;
    const wheelX = width / 2 + 0.02;
    const wheelZ = length * 0.31;
    group.add(makeWheel(-wheelX, wheelZ, wheelRadius));
    group.add(makeWheel(wheelX, wheelZ, wheelRadius));
    group.add(makeWheel(-wheelX, -wheelZ, wheelRadius));
    group.add(makeWheel(wheelX, -wheelZ, wheelRadius));

    const lightGeo = new THREE.BoxGeometry(0.28, 0.1, 0.08);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff6c8 });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
    [-1, 1].forEach((side) => {
      const head = new THREE.Mesh(lightGeo, headMat);
      head.position.set(side * width * 0.32, 0.5, -length / 2 - 0.04);
      group.add(head);
      const tail = new THREE.Mesh(lightGeo, tailMat);
      tail.position.set(side * width * 0.32, 0.48, length / 2 + 0.04);
      group.add(tail);
    });

    const underglow = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 1.7, length * 1.25),
      new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.025;
    group.add(underglow);

    return group;
  }

  const ENEMY_KINDS = [
    { width: 1.15, height: 0.55, length: 2.4, style: 'sedan' },
    { width: 1.4, height: 0.82, length: 2.75, style: 'van' },
    { width: 1.05, height: 0.42, length: 2.15, style: 'racer' }
  ];
  const ENEMY_COLORS = [0xff0055, 0xffaa00, 0xff00ff, 0x8cff00];

  function buildTrafficCar(kind, color) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshPhongMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.32,
      shininess: 80
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(kind.width, kind.height, kind.length), bodyMat);
    body.position.y = kind.height / 2 + 0.22;
    group.add(body);

    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(kind.width * 0.72, kind.height * 0.55, kind.length * 0.46),
      new THREE.MeshPhongMaterial({ color: 0x090b14, shininess: 90 })
    );
    cabin.position.set(0, kind.height + 0.2, 0.1);
    group.add(cabin);

    const wheelX = kind.width / 2 + 0.01;
    const wheelZ = kind.length * 0.3;
    group.add(makeWheel(-wheelX, wheelZ, 0.29));
    group.add(makeWheel(wheelX, wheelZ, 0.29));
    group.add(makeWheel(-wheelX, -wheelZ, 0.29));
    group.add(makeWheel(wheelX, -wheelZ, 0.29));

    const lightGeo = new THREE.BoxGeometry(0.26, 0.09, 0.07);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff0b0 });
    [-1, 1].forEach((side) => {
      const light = new THREE.Mesh(lightGeo, headMat);
      light.position.set(side * kind.width * 0.3, 0.48, kind.length / 2 + 0.04);
      group.add(light);
    });

    group.userData = {
      width: kind.width,
      length: kind.length,
      lane: 0,
      resolved: false
    };
    return group;
  }

  // --- HUD ---
  function updateScoreHud() {
    scoreEl.textContent = String(Math.floor(score));
  }

  function updateComboHud() {
    comboEl.textContent = 'x' + combo;
    comboBox.classList.toggle('combo-hot', combo > 1);
    topCombo = Math.max(topCombo, combo);
  }

  function updateShieldHud() {
    shieldCountEl.textContent = shieldCharges > 0 ? String(shieldCharges) : '–';
    shieldEl.classList.toggle('armed', shieldCharges > 0);
  }

  function updatePauseButton() {
    if (!pauseBtn) return;
    const active = state === 'playing' || state === 'paused';
    pauseBtn.disabled = !active;
    pauseBtn.innerHTML = state === 'paused' ? '▶ <span>Resume</span>' : '⏸ <span>Pause</span>';
  }

  function showToast(text, toneClass) {
    const toast = document.createElement('div');
    toast.className = 'game-toast' + (toneClass ? ' ' + toneClass : '');
    toast.textContent = text;
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 1400);
  }

  function showOverlay(el, visible) {
    if (el) el.style.display = visible ? 'flex' : 'none';
  }

  function renderIdleFrame() {
    if (destroyed) return;
    renderer.render(scene, camera);
  }

  // --- Spawning ---
  function spawnEnemy() {
    const freeLanes = GAME_LANES.filter((lane) => !enemies.some((enemy) =>
      enemy.userData.lane === lane && enemy.position.z < -38
    ));
    if (!freeLanes.length) return;

    const lane = freeLanes[Math.floor(Math.random() * freeLanes.length)];
    const kind = ENEMY_KINDS[Math.floor(Math.random() * ENEMY_KINDS.length)];
    const color = ENEMY_COLORS[Math.floor(Math.random() * ENEMY_COLORS.length)];
    const enemy = buildTrafficCar(kind, color);
    enemy.position.set(lane, 0, -58 - Math.random() * 10);
    enemy.userData.lane = lane;
    scene.add(enemy);
    enemies.push(enemy);
  }

  function spawnPickup() {
    const type = Math.random() < 0.55 ? 'shield' : 'gem';
    const lane = GAME_LANES[Math.floor(Math.random() * GAME_LANES.length)];
    const group = new THREE.Group();

    if (type === 'shield') {
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.38, 0),
        new THREE.MeshBasicMaterial({ color: 0x72f9ff })
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.045, 8, 26),
        new THREE.MeshBasicMaterial({ color: 0xb8ffff })
      );
      ring.rotation.x = Math.PI / 2;
      group.add(core, ring);
    } else {
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 0),
        new THREE.MeshPhongMaterial({ color: 0xffd166, emissive: 0xaa6b00, emissiveIntensity: 0.8, shininess: 120 })
      );
      gem.scale.y = 1.35;
      group.add(gem);
    }

    group.position.set(lane, 1.1, -52);
    scene.add(group);
    pickups.push({ mesh: group, type, baseY: 1.1, phase: Math.random() * Math.PI * 2 });
  }

  // --- Run lifecycle ---
  function clearObjects(list) {
    for (let i = list.length - 1; i >= 0; i--) {
      scene.remove(list[i]);
      disposeObject(list[i]);
      list.splice(i, 1);
    }
  }

  function clearPickups() {
    for (let i = pickups.length - 1; i >= 0; i--) {
      scene.remove(pickups[i].mesh);
      disposeObject(pickups[i].mesh);
      pickups.splice(i, 1);
    }
  }

  function resetRun() {
    clearObjects(enemies);
    clearPickups();

    speed = 0.3;
    score = 0;
    combo = 1;
    comboTimer = 0;
    topCombo = 1;
    isGameOver = false;
    invulnTimer = 0;
    enemySpawnTimer = 0;
    pickupTimer = 4;
    carX = 0;
    targetX = 0;
    dragPointer = null;
    keys.left = false;
    keys.right = false;
    shieldCharges = selectedSpec.startShields;

    carGroup.position.set(0, 0, 0);
    carGroup.rotation.set(0, 0, 0);
    gridHelper.position.z = 0;
    pillars.forEach((pillar) => {
      const isLeft = pillar.position.x < 0;
      const index = pillars.indexOf(pillar);
      const pairIndex = Math.floor(index / 2);
      pillar.position.z = 7 - pairIndex * 8;
      pillar.position.x = isLeft ? -10.6 : 10.6;
    });

    updateScoreHud();
    updateComboHud();
    updateShieldHud();
    bestEl.textContent = String(getBestScore());
  }

  function startRun() {
    if (destroyed) return;
    ensureAudio();
    if (state === 'playing') return;
    resetRun();
    state = 'playing';
    showOverlay(startEl, false);
    showOverlay(pausedEl, false);
    showOverlay(gameOverEl, false);
    updatePauseButton();
    lastFrame = 0;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = requestAnimationFrame(animate);
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    keys.left = false;
    keys.right = false;
    dragPointer = null;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = null;
    showOverlay(pausedEl, true);
    updatePauseButton();
  }

  function resumeGame() {
    if (state !== 'paused') return;
    ensureAudio();
    state = 'playing';
    showOverlay(pausedEl, false);
    updatePauseButton();
    lastFrame = 0;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = requestAnimationFrame(animate);
  }

  function crash() {
    if (state === 'over') return;
    state = 'over';
    isGameOver = true;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = null;
    keys.left = false;
    keys.right = false;
    dragPointer = null;

    const finalScore = Math.floor(score);
    const best = getBestScore();
    if (finalScore > best) {
      try { localStorage.setItem(GAME_BEST_KEY, String(finalScore)); } catch (err) { /* storage may be unavailable */ }
    }
    const shownBest = Math.max(best, finalScore);
    bestEl.textContent = String(shownBest);
    finalScoreEl.textContent = String(finalScore);
    finalBestEl.textContent = String(shownBest);
    finalComboEl.textContent = 'x' + topCombo;

    container.classList.remove('is-hit');
    void container.offsetWidth;
    container.classList.add('is-hit');
    tone(170, 0.45, 'sawtooth', 0.055, 48);
    showOverlay(gameOverEl, true);
    updatePauseButton();
  }

  function registerNearMiss() {
    combo = Math.min(5, combo + 1);
    comboTimer = 3.6;
    score += 20 * combo;
    updateComboHud();
    tone(620 + combo * 45, 0.09, 'triangle', 0.022, 920);
  }

  // --- Input ---
  function gameIsFocused() {
    if (!gameWin) return true;
    return !gameWin.classList.contains('minimized') && Number(gameWin.style.zIndex) === zTop;
  }

  const onKeyDown = (event) => {
    const targetTag = event.target && event.target.tagName;
    const typing = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT' ||
      (event.target && event.target.isContentEditable);

    if ((event.key === 'p' || event.key === 'P') && !typing && gameIsFocused()) {
      if (state === 'playing' || state === 'paused') {
        event.preventDefault();
        if (state === 'playing') pauseGame(); else resumeGame();
      }
      return;
    }

    if (!typing && gameIsFocused()) {
      if ((event.key === 'Enter' || event.key === ' ') && (state === 'menu' || state === 'over')) {
        if (event.target && event.target.closest && event.target.closest('button, a')) return;
        event.preventDefault();
        startRun();
        return;
      }
    }

    if (state !== 'playing' || !gameIsFocused() || typing) return;
    if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
      keys.left = true;
      event.preventDefault();
    }
    if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
      keys.right = true;
      event.preventDefault();
    }
  };

  const onKeyUp = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') keys.left = false;
    if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') keys.right = false;
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  const onVisibilityChange = () => {
    if (document.hidden) pauseGame();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const onOutsidePointerDown = (event) => {
    if (state !== 'playing') return;
    if (gameWin && gameWin.contains(event.target)) return;
    pauseGame();
  };
  document.addEventListener('pointerdown', onOutsidePointerDown, true);

  function setTargetFromPointer(event) {
    const rect = container.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    targetX = (ratio * 2 - 1) * 7.2;
  }

  const onPointerDown = (event) => {
    if (state !== 'playing') return;
    if (event.target && event.target.closest && event.target.closest('button')) return;
    dragPointer = event.pointerId;
    setTargetFromPointer(event);
    if (container.setPointerCapture) {
      try { container.setPointerCapture(event.pointerId); } catch (err) { /* not fatal */ }
    }
    event.preventDefault();
  };

  const onPointerMove = (event) => {
    if (dragPointer !== event.pointerId || state !== 'playing') return;
    setTargetFromPointer(event);
    event.preventDefault();
  };

  const onPointerEnd = (event) => {
    if (dragPointer === event.pointerId) dragPointer = null;
  };

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', onPointerEnd);
  container.addEventListener('pointercancel', onPointerEnd);

  const holdPointer = (button, side) => {
    let pressed = false;
    const press = (event) => {
      if (state !== 'playing') return;
      event.preventDefault();
      event.stopPropagation();
      pressed = true;
      keys[side] = true;
      ensureAudio();
      if (button.setPointerCapture) {
        try { button.setPointerCapture(event.pointerId); } catch (err) { /* not fatal */ }
      }
    };
    const release = () => {
      if (!pressed) return;
      pressed = false;
      keys[side] = false;
    };
    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('pointerleave', release);
  };

  if (touchLeft) holdPointer(touchLeft, 'left');
  if (touchRight) holdPointer(touchRight, 'right');

  // --- UI buttons ---
  startBtn.addEventListener('click', startRun);
  restartBtn.addEventListener('click', startRun);
  resumeBtn.addEventListener('click', resumeGame);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') pauseGame();
    else if (state === 'paused') resumeGame();
  });
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(GAME_SOUND_KEY, soundEnabled ? 'on' : 'off'); } catch (err) { /* storage may be unavailable */ }
    if (soundEnabled) {
      ensureAudio();
      tone(760, 0.1, 'sine', 0.03, 980);
    }
    updateSoundButton();
  });

  // --- Car swapping ---
  function selectCar(id) {
    const spec = GAME_CARS[id];
    if (!spec || destroyed) return;
    selectedSpec = spec;

    const previousPosition = carGroup.position.clone();
    scene.remove(carGroup);
    disposeObject(carGroup);
    carGroup = buildPlayerCar(spec);
    carGroup.position.copy(previousPosition);
    carGroup.add(new THREE.PointLight(spec.color, 0.9, 9).translateY(0.8));
    scene.add(carGroup);

    // Start-of-run armour only applies to a fresh run (or the menu preview).
    if (state === 'menu' || state === 'over') {
      shieldCharges = spec.startShields;
      updateShieldHud();
    }
    if (state === 'menu') renderIdleFrame();
    showToast('RIDE: ' + spec.name.toUpperCase(), 'toast-info');
  }

  // --- Main loop ---
  function animate(now) {
    if (destroyed || state !== 'playing') return;
    gameLoopId = requestAnimationFrame(animate);

    const dtSec = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 1 / 60;
    const dt = dtSec * 60;
    lastFrame = now;

    speed = Math.min(2.3, speed + 0.00016 * dt);
    score += speed * 10 * dt * selectedSpec.scoreRate * combo;
    updateScoreHud();

    if (combo > 1) {
      comboTimer -= dtSec;
      if (comboTimer <= 0) {
        combo = 1;
        updateComboHud();
      }
    }
    if (invulnTimer > 0) invulnTimer -= dtSec;

    // Steering
    if (keys.left) targetX -= 0.26 * selectedSpec.handling * dt;
    if (keys.right) targetX += 0.26 * selectedSpec.handling * dt;
    targetX = clamp(targetX, -7.4, 7.4);
    const ease = 1 - Math.pow(0.84, dt);
    carX += (targetX - carX) * ease;
    carGroup.position.x = carX;
    carGroup.rotation.z = (targetX - carX) * -0.32;
    carGroup.rotation.y = (targetX - carX) * 0.18;

    // Road motion
    gridHelper.position.z = (gridHelper.position.z + speed * dt) % 1;
    pillars.forEach((pillar) => {
      pillar.position.z += speed * dt;
      if (pillar.position.z > 15) pillar.position.z -= 56;
    });

    // Traffic
    enemySpawnTimer += dtSec;
    const spawnEvery = Math.max(0.72, 0.75 / Math.max(speed, 0.1));
    if (enemySpawnTimer > spawnEvery) {
      spawnEnemy();
      enemySpawnTimer = 0;
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      enemy.position.z += speed * 1.5 * dt;

      const dx = Math.abs(enemy.position.x - carGroup.position.x);
      const dz = Math.abs(enemy.position.z - carGroup.position.z);
      const hitDistance = selectedSpec.bodyWidth * 0.5 + enemy.userData.width * 0.5 - 0.04;

      if (!enemy.userData.resolved && dz < 2.1) {
        if (dx < hitDistance) {
          if (invulnTimer > 0) {
            enemy.userData.resolved = true;
          } else if (shieldCharges > 0) {
            shieldCharges--;
            invulnTimer = 1.3;
            updateShieldHud();
            scene.remove(enemy);
            disposeObject(enemy);
            enemies.splice(i, 1);
            combo = 1;
            updateComboHud();
            showToast('SHIELD ABSORBED THE HIT', 'toast-shield');
            tone(320, 0.3, 'square', 0.045, 110);
            continue;
          } else {
            crash();
            return;
          }
        } else if (dx < hitDistance + 1.9) {
          registerNearMiss();
        }
        enemy.userData.resolved = true;
      }

      if (enemy.position.z > 15) {
        scene.remove(enemy);
        disposeObject(enemy);
        enemies.splice(i, 1);
      }
    }

    // Power-ups
    pickupTimer -= dtSec;
    if (pickupTimer <= 0) {
      spawnPickup();
      pickupTimer = 7 + Math.random() * 4;
    }

    for (let i = pickups.length - 1; i >= 0; i--) {
      const pickup = pickups[i];
      pickup.mesh.position.z += speed * 1.05 * dt;
      pickup.mesh.rotation.y += dtSec * 2.2;
      pickup.mesh.position.y = pickup.baseY + Math.sin((now / 1000) * 3 + pickup.phase) * 0.18;

      const dx = Math.abs(pickup.mesh.position.x - carGroup.position.x);
      const dz = Math.abs(pickup.mesh.position.z - carGroup.position.z);
      if (dx < 1.45 && dz < 2.2) {
        if (pickup.type === 'shield') {
          if (shieldCharges < 2) {
            shieldCharges++;
            updateShieldHud();
            showToast('SHIELD ONLINE', 'toast-shield');
          } else {
            score += 120 * combo;
            showToast('+' + (120 * combo) + ' BONUS', 'toast-gold');
          }
          tone(440, 0.2, 'sine', 0.04, 880);
        } else {
          const bonus = 100 * combo;
          score += bonus;
          showToast('+' + bonus + ' ENERGY', 'toast-gold');
          tone(880, 0.12, 'sine', 0.03, 1320);
        }
        scene.remove(pickup.mesh);
        disposeObject(pickup.mesh);
        pickups.splice(i, 1);
        continue;
      }

      if (pickup.mesh.position.z > 15) {
        scene.remove(pickup.mesh);
        disposeObject(pickup.mesh);
        pickups.splice(i, 1);
      }
    }

    // Camera follow
    camera.position.x += (carGroup.position.x * 0.35 - camera.position.x) * Math.min(1, dtSec * 7);
    camera.lookAt(carGroup.position.x * 0.22, 1, -10);

    renderer.render(scene, camera);
  }

  // --- Resize ---
  const resize = () => {
    if (destroyed) return;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (state !== 'playing') renderIdleFrame();
  };

  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (resizeObserver) resizeObserver.observe(container);
  window.addEventListener('resize', resize);

  function disposeObject(object) {
    if (!object) return;
    object.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      const materials = Array.isArray(child.material) ? child.material : (child.material ? [child.material] : []);
      materials.forEach((material) => {
        if (material.map) material.map.dispose();
        material.dispose();
      });
    });
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    state = 'over';
    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId);
      gameLoopId = null;
    }
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    document.removeEventListener('pointerdown', onOutsidePointerDown, true);
    container.removeEventListener('pointerdown', onPointerDown);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerup', onPointerEnd);
    container.removeEventListener('pointercancel', onPointerEnd);
    if (resizeObserver) resizeObserver.disconnect();
    if (audioCtx) {
      try { audioCtx.close(); } catch (err) { /* already closed */ }
      audioCtx = null;
    }
    disposeObject(scene);
    try {
      renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
    } catch (err) { /* renderer may already be gone */ }
  }

  // --- Initial state ---
  updateScoreHud();
  updateComboHud();
  updateShieldHud();
  updatePauseButton();
  showOverlay(startEl, true);
  showOverlay(pausedEl, false);
  showOverlay(gameOverEl, false);
  resize();

  return { destroy, selectCar, pause: pauseGame };
}

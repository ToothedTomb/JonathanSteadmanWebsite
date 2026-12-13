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
      <h1>3D Neon Traffic Dodger</h1>
      <p>Dodge the incoming traffic! The game gets faster the longer you survive. How high can you score?</p>
      <div style="display: flex; gap: 10px; margin-bottom: 10px; align-items: center;">
        <p style="margin:0;">Controls:</p>
        <span style="background:#333; padding: 2px 8px; border-radius:4px; font-family:monospace;">A / Left Arrow</span>
        <span style="background:#333; padding: 2px 8px; border-radius:4px; font-family:monospace;">D / Right Arrow</span>
      </div>
      <div id="game-container" style="width:100%; height:450px; border-radius: 10px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); background: #000; position: relative;">
        <canvas id="game-canvas" style="display:block; width:100%; height:100%;"></canvas>
        <!-- UI Overlays -->
        <div id="game-ui" style="position:absolute; top:10px; left:15px; color:#fff; font-family:monospace; font-size:18px; text-shadow: 0 0 5px #0ff, 0 0 10px #0ff; pointer-events:none;">
          Score: <span id="game-score">0</span><br>
          Best: <span id="game-best">0</span>
        </div>
        <div id="game-over" style="display:none; position:absolute; inset:0; background:rgba(0,0,0,0.8); flex-direction:column; justify-content:center; align-items:center; color:#fff; font-family:sans-serif;">
          <h2 style="color:#ff0055; font-size:32px; margin-bottom:10px; text-shadow: 0 0 10px #ff0055;">CRASHED!</h2>
          <p style="font-size:20px; margin-bottom:20px;">Score: <span id="final-score" style="color:#0ff; font-weight:bold;">0</span></p>
          <button id="restart-btn" class="btn" style="font-size:16px; padding:10px 20px;">Play Again</button>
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
const openWindows = new Map(); // appId -> { el, taskBtn, minimized }
let gameAnimationId = null; // To stop the game loop when closed

function focusWindow(win) {
  win.style.zIndex = ++zTop;
  openWindows.forEach((info) => {
    info.taskBtn.classList.toggle('focused', info.el === win && !info.minimized);
  });
}

function openApp(appId) {
  if (openWindows.has(appId)) {
    const info = openWindows.get(appId);
    if (info.minimized) {
      info.el.classList.remove('minimized');
      info.minimized = false;
    }
    focusWindow(info.el);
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

  win.innerHTML = `
    <div class="window-bar">
      <span class="window-title">${app.icon} ${app.title}</span>
      <div class="window-controls">
        <button class="minimize" title="Minimize">—</button>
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

  const info = { el: win, taskBtn, minimized: false };
  openWindows.set(appId, info);

  focusWindow(win);

  win.querySelector('.close').addEventListener('click', () => closeApp(appId));
  win.querySelector('.minimize').addEventListener('click', () => toggleMinimize(appId));

  taskBtn.addEventListener('click', () => {
    const inf = openWindows.get(appId);
    if (!inf) return;
    if (inf.minimized) {
      inf.el.classList.remove('minimized');
      inf.minimized = false;
      focusWindow(inf.el);
    } else if (Number(inf.el.style.zIndex) === zTop) {
      toggleMinimize(appId);
    } else {
      focusWindow(inf.el);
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

  closeStartMenu();
}

function closeApp(appId) {
  const info = openWindows.get(appId);
  if (!info) return;

  // Stop game loop if closing the game
  if (appId === 'game' && gameAnimationId) {
    cancelAnimationFrame(gameAnimationId);
    gameAnimationId = null;
  }

  info.el.remove();
  info.taskBtn.remove();
  openWindows.delete(appId);
}

function toggleMinimize(appId) {
  const info = openWindows.get(appId);
  if (!info) return;
  info.minimized = !info.minimized;
  info.el.classList.toggle('minimized', info.minimized);
  if (!info.minimized) focusWindow(info.el);
  else info.taskBtn.classList.remove('focused');
}


/* ---------- Drag support (Windows) ---------- */
function makeWindowDraggable(win) {
  const bar = win.querySelector('.window-bar');
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  const startDrag = (clientX, clientY) => {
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
  document.querySelectorAll('.desktop-icon').forEach((el, index) => {
    el.style.top = (24 + (index * 104)) + 'px';
    el.style.left = '24px';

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
let gameLoopId = null;

function initGame() {
  const container = document.getElementById('game-container');
  const canvas = document.getElementById('game-canvas');
  if (!container || !canvas) return;

  // Setup UI
  const scoreEl = document.getElementById('game-score');
  const bestEl = document.getElementById('game-best');
  const gameOverEl = document.getElementById('game-over');
  const finalScoreEl = document.getElementById('final-score');
  const restartBtn = document.getElementById('restart-btn');
  
  bestEl.textContent = localStorage.getItem('neon_dodge_best') || '0';

  // If Three.js is already loaded, start immediately
  if (window.THREE) {
    startThreeJSGame(canvas, container, scoreEl, bestEl, gameOverEl, finalScoreEl, restartBtn);
    return;
  }

  // Load Three.js dynamically
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.onload = () => {
    startThreeJSGame(canvas, container, scoreEl, bestEl, gameOverEl, finalScoreEl, restartBtn);
  };
  script.onerror = () => {
    container.innerHTML = '<p style="padding:20px;color:#f88;">Could not load Three.js — check your internet connection.</p>';
  };
  document.head.appendChild(script);
}

function startThreeJSGame(canvas, container, scoreEl, bestEl, gameOverEl, finalScoreEl, restartBtn) {
  if (gameLoopId) cancelAnimationFrame(gameLoopId);

  // --- Scene Setup ---
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0912, 15, 60);

  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.set(0, 6, 12);
  camera.lookAt(0, 0, -5);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
  dirLight.position.set(0, 20, 10);
  scene.add(dirLight);

  // The Road (Neon Grid)
  const gridHelper = new THREE.GridHelper(20, 20, 0xff00ff, 0x00ffff);
  gridHelper.position.y = 0;
  scene.add(gridHelper);

  // Side Walls (Neon Pillars)
  const pillarGeo = new THREE.BoxGeometry(1, 2, 1);
  const pillarMat = new THREE.MeshBasicMaterial({ color: 0xff00ff });
  const leftPillar = new THREE.Mesh(pillarGeo, pillarMat);
  const rightPillar = new THREE.Mesh(pillarGeo, pillarMat);
  leftPillar.position.set(-10.5, 1, 0);
  rightPillar.position.set(10.5, 1, 0);
  scene.add(leftPillar, rightPillar);

  // --- Player Car ---
  const carGroup = new THREE.Group();
  
  // Body
  const carBodyGeo = new THREE.BoxGeometry(1.2, 0.6, 2.5);
  const carBodyMat = new THREE.MeshPhongMaterial({ color: 0x00ffff, emissive: 0x003333, shininess: 100 });
  const carBody = new THREE.Mesh(carBodyGeo, carBodyMat);
  carBody.position.y = 0.4;
  carGroup.add(carBody);

  // Roof
  const roofGeo = new THREE.BoxGeometry(0.9, 0.4, 1.2);
  const roofMat = new THREE.MeshPhongMaterial({ color: 0x222222 });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.set(0, 0.9, -0.2);
  carGroup.add(roof);

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshPhongMaterial({ color: 0x111111 });
  const wheelPositions = [[-0.7, 0.3, 0.8], [0.7, 0.3, 0.8], [-0.7, 0.3, -0.8], [0.7, 0.3, -0.8]];
  wheelPositions.forEach(pos => {
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.position.set(...pos);
    carGroup.add(wheel);
  });

  // Headlights
  const lightGeo = new THREE.BoxGeometry(0.3, 0.1, 0.1);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffaa });
  const leftLight = new THREE.Mesh(lightGeo, lightMat);
  leftLight.position.set(-0.4, 0.4, -1.26);
  const rightLight = new THREE.Mesh(lightGeo, lightMat);
  rightLight.position.set(0.4, 0.4, -1.26);
  carGroup.add(leftLight, rightLight);

  carGroup.position.set(0, 0, 0);
  scene.add(carGroup);

  // --- Game State ---
  let speed = 0.3;
  let score = 0;
  let isGameOver = false;
  let carX = 0;
  let targetX = 0;
  const keys = { left: false, right: false };
  const enemies = [];
  let enemySpawnTimer = 0;

  gameOverEl.style.display = 'none';
  scoreEl.textContent = '0';

  // --- Controls ---
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
  };
  const onKeyUp = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // --- Enemy Spawner ---
  function spawnEnemy() {
    const enemyGroup = new THREE.Group();
    const colors = [0xff0055, 0xffaa00, 0xff00ff];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const bodyGeo = new THREE.BoxGeometry(1.2, 0.6, 2.5);
    const bodyMat = new THREE.MeshPhongMaterial({ color: color, emissive: color, emissiveIntensity: 0.3 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.4;
    enemyGroup.add(body);

    // Random lane (-6, -3, 0, 3, 6) -> we'll use 3 lanes for simplicity: -3, 0, 3
    const lanes = [-3, 0, 3];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    
    enemyGroup.position.set(lane, 0, -60); // Spawn far away
    scene.add(enemyGroup);
    enemies.push(enemyGroup);
  }

  // --- Reset Game ---
  function resetGame() {
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    
    // Clear enemies
    enemies.forEach(e => scene.remove(e));
    enemies.length = 0;
    
    // Reset stats
    speed = 0.3;
    score = 0;
    carX = 0;
    targetX = 0;
    isGameOver = false;
    enemySpawnTimer = 0;
    carGroup.position.x = 0;
    carGroup.rotation.z = 0;
    gridHelper.position.z = 0;
    
    scoreEl.textContent = '0';
    gameOverEl.style.display = 'none';
    
    // Restart loop
    animate();
  }

  restartBtn.addEventListener('click', resetGame);

  // --- Animation Loop ---
  function animate() {
    if (isGameOver) return;

    gameLoopId = requestAnimationFrame(animate);

    // Increase difficulty over time
    speed += 0.0001;
    score += Math.floor(speed * 10);
    scoreEl.textContent = score;

    // Player movement
    if (keys.left) targetX -= 0.2;
    if (keys.right) targetX += 0.2;
    targetX = Math.max(-7, Math.min(7, targetX)); // Keep within walls
    
    // Smooth lerp
    carX += (targetX - carX) * 0.15;
    carGroup.position.x = carX;
    
    // Tilt car when steering
    carGroup.rotation.z = (targetX - carX) * -0.3;
    carGroup.rotation.y = (targetX - carX) * 0.2;

    // Move Grid (simulating speed)
    gridHelper.position.z += speed;
    if (gridHelper.position.z > 1) { // Grid size is 20, spacing is 1
      gridHelper.position.z -= 1;
    }

    // Move Pillars
    leftPillar.position.z += speed;
    rightPillar.position.z += speed;
    if (leftPillar.position.z > 10) {
      leftPillar.position.z = -10;
      rightPillar.position.z = -10;
    }

    // Enemy Logic
    enemySpawnTimer += speed;
    // Spawn a new enemy every ~60 frames (adjust for difficulty)
    if (enemySpawnTimer > 45) {
      spawnEnemy();
      enemySpawnTimer = 0;
    }

    // Move and check enemies
    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      enemy.position.z += speed * 1.5; // Enemies move towards player

      // Check collision (simple bounding box)
      const dx = Math.abs(enemy.position.x - carGroup.position.x);
      const dz = Math.abs(enemy.position.z - carGroup.position.z);
      
      if (dx < 1.2 && dz < 2.0) { // Collision threshold
        isGameOver = true;
        finalScoreEl.textContent = score;
        
        // Save best score
        const currentBest = parseInt(localStorage.getItem('neon_dodge_best') || '0');
        if (score > currentBest) {
          localStorage.setItem('neon_dodge_best', score);
          bestEl.textContent = score;
        }
        
        gameOverEl.style.display = 'flex';
        cancelAnimationFrame(gameLoopId);
        break;
      }

      // Remove enemies that passed the player
      if (enemy.position.z > 15) {
        scene.remove(enemy);
        enemies.splice(i, 1);
      }
    }

    // Camera follow (subtle sway)
    camera.position.x += (carGroup.position.x * 0.5 - camera.position.x) * 0.1;
    camera.lookAt(carGroup.position.x * 0.3, 1, -10);

    renderer.render(scene, camera);
  }

  // Handle Resize
  const resizeObserver = new ResizeObserver(() => {
    if (!container.clientWidth || !container.clientHeight) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
  resizeObserver.observe(container);

  // Start!
  animate();
}

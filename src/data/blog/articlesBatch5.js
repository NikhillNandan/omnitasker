/**
 * Blog Batch 5 (Articles 17–20):
 * 17. resize-images-for-instagram-youtube-linkedin
 * 18. dpi-vs-pixels-vs-cm-for-indian-exam-forms
 * 19. pan-card-and-indian-passport-photo-size-guide
 * 20. document-checklist-for-online-govt-job-forms-india
 */

export const BLOG_BATCH_5 = [
  {
    slug: 'resize-images-for-instagram-youtube-linkedin',
    title: 'Image Sizes Cheat Sheet for Instagram, YouTube & LinkedIn',
    metaDescription:
      'Quick reference guide to pixel dimensions and aspect ratios for Instagram posts, Reels, YouTube thumbnails, LinkedIn banners, and WhatsApp DPs—plus tips for sharp WebP/JPG exports.',
    category: 'Image Guides',
    publishedDate: '2026-12-03',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Stop letting social apps chop off your headlines or blur your thumbnails. Keep these reliable pixel dimensions handy and resize cleanly in seconds.',
    relatedTools: [
      { title: 'Custom Image Resizer', path: '/image-resizer', desc: 'Resize exact pixels and export crisp JPG, PNG, or WebP.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Shrink heavy banners without smudging headlines.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Create clean transparent logo overlays and cutouts.' },
    ],
    sections: [
      {
        heading: 'Why sizing before uploading keeps your posts sharper',
        paragraphs: [
          'Every social platform automatically crops and re-compresses whatever image you upload. When you send a giant 4000 × 3000 pixel file or an odd aspect ratio, the platform’s automated resizer guesses where to crop (often slicing off headlines or chins) and crushes sharpness aggressively.',
          'Exporting directly at the platform’s natural pixel dimensions gives you full control over framing, text safety margins, and crispness—especially helpful for YouTube creators, student club pages, and small Indian brands managing social handles on a phone.',
        ],
      },
      {
        heading: 'Handy pixel dimensions & aspect ratios',
        table: {
          headers: ['Platform / Placement', 'Recommended Size (px)', 'Aspect Ratio', 'Framing Tip'],
          rows: [
            ['Instagram Square Post', '1080 × 1080', '1:1', 'Keep text away from outer 60 px margin.'],
            ['Instagram Portrait Post', '1080 × 1350', '4:5', 'Uses maximum vertical feed height nicely.'],
            ['Instagram Story / Reel Cover', '1080 × 1920', '9:16', 'Keep key text centered inside middle 4:5 safe zone.'],
            ['YouTube Thumbnail', '1280 × 720', '16:9', 'Stay under 2 MB; use bold high-contrast text.'],
            ['YouTube Channel Banner', '2560 × 1440', '16:9', 'Keep logo/title inside centered 1546 × 423 safe strip.'],
            ['LinkedIn Feed Image', '1200 × 627', '1.91:1', 'Avoid tiny paragraphs—stick to clear charts or titles.'],
            ['LinkedIn Cover Banner', '1584 × 396', '4:1', 'Avoid putting text behind the bottom-left profile circle.'],
            ['Profile / WhatsApp DP', '500 × 500 or 1080 × 1080', '1:1', 'Center face clearly because apps crop to a circle.'],
          ],
        },
      },
      {
        heading: 'Step-by-step: resizing cleanly without stretching',
        steps: [
          {
            title: 'Open OmniTasker’s Custom Image Resizer',
            desc: 'Drop your design, photo, or logo straight into the browser tool.',
          },
          {
            title: 'Keep Aspect Ratio Lock enabled first',
            desc: 'Match your rough ratio before locking in exact width × height so faces and brand logos never look stretched sideways or squashed.',
          },
          {
            title: 'Pick the right format',
            desc: 'Use JPG (80–90% quality) for camera photos, PNG for crisp text graphics and transparent overlays, and WebP for your own website or blog.',
          },
          {
            title: 'Check file size caps',
            desc: 'YouTube thumbnails cap at 2 MB—if your export runs over, pass it gently through OmniTasker’s Image Compressor.',
          },
        ],
      },
      {
        heading: 'Why headlines look fuzzy on uploaded posters',
        paragraphs: [
          'Two things cause fuzzy text on social media: exporting text-heavy graphics as low-quality JPGs, and using thin delicate fonts on busy coloured backgrounds. Stick to sturdy fonts, generous contrast, and crisp export dimensions so thumbnails stay readable even at tiny phone preview sizes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which Instagram feed ratio performs best visually?',
        a: 'Portrait 1080 × 1350 px (4:5) occupies more vertical space on mobile screens than a square 1:1 image, making details and headlines easier to read without zooming.',
      },
      {
        q: 'What is the maximum file size for a YouTube thumbnail?',
        a: 'YouTube caps custom thumbnails at 2 MB (JPG, PNG, or GIF). Resize to 1280 × 720 px and compress lightly if needed.',
      },
      {
        q: 'Why does my LinkedIn banner hide part of my name on mobile?',
        a: 'The circular profile picture overlaps the bottom-left side of the banner differently on desktop and mobile. Place headlines and taglines slightly toward the center-right.',
      },
      {
        q: 'Should I use WebP for my own website blog posts?',
        a: 'Yes. WebP keeps strong visual sharpness at much smaller file sizes than JPG or PNG, improving mobile load speed and Core Web Vitals.',
      },
      {
        q: 'Can I resize images privately without watermarks?',
        a: 'Yes. OmniTasker resizes images locally inside your browser with zero uploads and zero branding.',
      },
    ],
  },

  {
    slug: 'dpi-vs-pixels-vs-cm-for-indian-exam-forms',
    title: 'DPI vs Pixels vs CM Explained for Indian Exam & Passport Forms',
    metaDescription:
      'Stop getting confused when a notification says "3.5 × 4.5 cm at 200 DPI" while another says "200 × 230 px". Clear explanation with real pixel conversion table.',
    category: 'Image Guides',
    publishedDate: '2026-12-06',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'The simple math linking centimetres, DPI, and pixels—so you can convert any exam notification requirement accurately in seconds.',
    relatedTools: [
      { title: 'Custom Image Resizer', path: '/image-resizer', desc: 'Switch smoothly between px, cm, mm, and inches.' },
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Use ready presets aligned with Indian exam ratios.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Keep pixel dimensions accurate while fitting KB limits.' },
    ],
    sections: [
      {
        heading: 'Why exam notifications mix centimetres, DPI, and pixels',
        paragraphs: [
          'If you have ever read "3.5 cm × 4.5 cm scanned at 200 DPI" on one government form and "200 × 230 pixels" on another, it can feel like two completely different languages. In reality, they describe the exact same image size using physical paper units versus digital screen units.',
          'Centimetres (cm) and inches (in) tell a printer how big the photo should be on physical paper. Pixels (px) tell a computer screen how many tiny coloured dots wide and tall the file is. DPI (Dots Per Inch — strictly speaking PPI on screens) is simply the bridge between the two.',
        ],
      },
      {
        heading: 'The one simple formula you will ever need',
        paragraphs: [
          'Because 1 inch equals 2.54 centimetres, converting any notification measurement into exact pixels takes ten seconds on your phone calculator:',
          'Pixels = (Centimetres ÷ 2.54) × DPI. For example, 3.5 cm at 200 DPI = (3.5 ÷ 2.54) × 200 ≈ 276 pixels wide, and 4.5 cm at 200 DPI ≈ 354 pixels tall.',
        ],
        table: {
          headers: ['Physical Size', 'At 100 DPI', 'At 200 DPI', 'At 300 DPI'],
          rows: [
            ['3.5 × 4.5 cm (Passport / Exam Photo)', '138 × 177 px', '276 × 354 px', '413 × 531 px'],
            ['4.0 × 2.0 cm (Common Signature Box)', '157 × 79 px', '315 × 157 px', '472 × 236 px'],
            ['2.5 × 3.5 cm (PAN Card Photo)', '98 × 138 px', '197 × 276 px', '295 × 413 px'],
            ['5.1 × 5.1 cm (2"×2" Square Passport)', '200 × 200 px', '400 × 400 px', '600 × 600 px'],
            ['10.16 × 15.24 cm (4"×6" Postcard)', '400 × 600 px', '800 × 1200 px', '1200 × 1800 px'],
          ],
        },
      },
      {
        heading: 'Common misconception: changing only the DPI number improves quality',
        paragraphs: [
          'Changing a tiny 140 × 60 pixel image’s metadata tag from "72 DPI" to "300 DPI" without adding real pixel detail does NOT make the image sharper—it still holds only 140 × 60 dots. Most modern web portals care far more about actual pixel dimensions and aspect ratio plus KB size, whereas legacy portals (like older PAN or scanner tools) specifically check the DPI tag inside the JPEG header.',
        ],
      },
      {
        heading: 'Practical rule for choosing DPI when a notice does not specify it',
        bullets: [
          'If the notice gives exact pixel dimensions (for example 200 × 230 px), match those exact pixels directly—do not worry about DPI metadata.',
          'If the notice gives only centimetres and asks for clear print quality, 200 DPI hits the sweet spot between crisp faces and small 20–50 KB file sizes.',
          'Always verify the final downloaded KB size after resizing, because jumping from 200 DPI to 300 DPI more than doubles total pixel count (and therefore file weight).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does 200 DPI mean in simple terms?',
        a: 'It means 200 pixels fit inside every 1 inch (2.54 cm) of printed width and height. Higher DPI puts more pixels per inch, making prints sharper but file sizes larger.',
      },
      {
        q: 'My portal asks for 3.5 × 4.5 cm under 50 KB—why does 300 DPI look blocky under 50 KB?',
        a: 'At 300 DPI, 3.5 × 4.5 cm equals 413 × 531 pixels—slightly heavy for tiny KB caps on busy photos. Using roughly 150–200 DPI keeps pixels leaner so JPEG compression stays cleaner under 50 KB.',
      },
      {
        q: 'Can OmniTasker’s Image Resizer accept centimetres and inches directly?',
        a: 'Yes. Switch the unit selector between px, cm, mm, and inches inside the Custom Image Resizer to calculate dimensions automatically.',
      },
      {
        q: 'Is DPI the same as PPI?',
        a: 'Strictly speaking, PPI (Pixels Per Inch) describes digital images while DPI (Dots Per Inch) describes printer ink dots. Indian recruitment forms almost always use "DPI" casually to mean PPI.',
      },
      {
        q: 'Should I always trust a fixed pixel chart over my exam PDF?',
        a: 'Never—always check the exact numbers published in the current year’s official notification PDF first.',
      },
    ],
  },

  {
    slug: 'pan-card-and-indian-passport-photo-size-guide',
    title: 'PAN Card & Indian Passport Photo Size Guide (NSDL, UTIITSL & Passport Seva)',
    metaDescription:
      'Clear guide to preparing PAN card photos/signatures (Protean/NSDL & UTIITSL) and Passport Seva photos cleanly—plus links to official portals to verify current upload rules.',
    category: 'Govt Exams',
    publishedDate: '2026-12-09',
    updatedDate: '2026-12-14',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why NSDL, UTIITSL, and Passport Seva have completely different pixel and DPI limits—and how to verify the exact upload box requirement before submitting.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Includes PAN Card and Passport/Visa starting presets.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Get a clean plain white backdrop without shadows.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Hit tight under-20 KB and under-50 KB limits privately.' },
    ],
    sections: [
      {
        heading: 'Why PAN uploads fail so often (Protean/NSDL vs UTIITSL)',
        paragraphs: [
          'In India, online PAN card applications and corrections run primarily through two authorised service providers: Protean (formerly NSDL e-Gov) and UTIITSL. Although both issue the exact same Income Tax Department PAN card, their web upload validators use slightly different pixel, DPI, and KB ceilings—which catches many applicants off guard.',
          'Before resizing, check directly beside the Upload button on the exact portal you are using (onlineservices.nsdl.com or pan.utiitsl.com) to confirm current pixel, DPI, and KB rules, as portals occasionally update limits during upgrades.',
        ],
      },
      {
        heading: 'General overview of PAN & Passport photo expectations',
        table: {
          headers: ['Service', 'Document', 'Common Spec (Verify Portal)', 'Notes'],
          rows: [
            ['Protean / NSDL PAN', 'Photo & Signature', 'Photo: 3.5×2.5 cm (~197×276 px @200 DPI) | Sign: 4.5×2 cm (~354×157 px @200 DPI)', 'Typically max 20–50 KB depending on submission mode (eSign/e-KYC up to 50 KB).'],
            ['UTIITSL PAN', 'Photo & Signature', 'Photo: 213×213 px @300 DPI | Sign: ~400×200 to 531×236 px (600 DPI B&W)', 'Photo typically under 30 KB; signature typically under 60 KB.'],
            ['Passport Seva (India — ICAO)', 'Passport Photo', '35 × 45 mm (630 × 810 px)', 'Typically 10 KB – 250 KB JPEG. White background, face 80–85%, NO spectacles.'],
          ],
        },
      },
      {
        heading: 'Tips for a clean PAN or Passport photo at home',
        steps: [
          {
            title: 'Shoot straight against a plain white wall',
            desc: 'Make sure both ears, forehead, and shoulders are visible clearly. Keep a neutral closed-mouth expression.',
          },
          {
            title: 'Clean uneven background shadows',
            desc: 'Pass your photo through OmniTasker’s Background Remover and pick pure white (#FFFFFF) if your wall appears grey or cream.',
          },
          {
            title: 'Resize accurately for the exact portal',
            desc: 'Verify the exact pixel/DPI/KB text shown on NSDL, UTIITSL, or Passport Seva, then resize cleanly with OmniTasker’s Govt Exam Photo Resizer or Custom Image Resizer.',
          },
          {
            title: 'Keep supporting PDFs legible and under the cap',
            desc: 'Address/identity proof PDFs (such as Aadhaar, Voter ID, or Electricity Bill) often carry tight KB limits—use our PDF Compressor while confirming all printed numbers remain sharp.',
          },
        ],
      },
      {
        heading: 'Signature clarity tips for PAN cards',
        paragraphs: [
          'Remember: the signature you upload on Form 49A gets laser-printed right across the front of your physical PAN card—the same card banks inspect during KYC for years. Use a fresh black ink pen, sign boldly and neatly inside a blank white box, avoid shaky tiny strokes, and scan/photograph straight-on under bright daylight.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I reuse the exact same image size on both NSDL and UTIITSL?',
        a: 'Often no—always read the exact dimensions, DPI, and KB limit printed directly beside the upload field on whichever portal you chose before uploading.',
      },
      {
        q: 'Where do I check official Indian Passport photo rules?',
        a: 'Check https://www.passportindia.gov.in/ directly for the latest Passport Seva requirements (and your destination country’s official embassy/VFS page for visa photos).',
      },
      {
        q: 'Can I sign in blue ink for my PAN card?',
        a: 'Black ink on plain white paper scans with highest contrast and prints clearest on the physical PAN card.',
      },
      {
        q: 'Are eyeglasses allowed in Indian passport/PAN photos?',
        a: 'To prevent glare or reflection rejection, it is safest to remove spectacles during capture—or verify the latest rule directly on the official portal.',
      },
      {
        q: 'Is my PAN photo and signature kept private on OmniTasker?',
        a: 'Yes. Every resize, background cleanup, and compression executes strictly in your browser with zero uploads.',
      },
    ],
  },

  {
    slug: 'document-checklist-for-online-govt-job-forms-india',
    title: 'Complete Document Preparation Checklist for Indian Govt Job Forms',
    metaDescription:
      'Stop scrambling at cyber cafés before the deadline. Reusable digital folder checklist for Indian government job applications covering photo, signature, certificates, and privacy.',
    category: 'Govt Exams',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-16',
    author: 'OmniTasker',
    readTime: '7 min read',
    excerpt:
      'Build one clean, well-organised master folder of scans once—and finish every UPSC, SSC, Banking, Railway, or State PSC form calmly from home.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Adapt master images cleanly to any exam board.' },
      { title: 'Images to PDF Maker', path: '/pdf-maker', desc: 'Convert phone scans of certificates into crisp A4 PDFs.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Trim supporting PDFs under strict portal KB limits.' },
    ],
    sections: [
      {
        heading: 'Why preparing a single "Master Folder" saves hours every exam season',
        paragraphs: [
          'Every serious aspirant fills five to fifteen online forms in a year—SSC, UPSC, Banking, Railways, State PSCs, or university entrances. Doing everything in a panic three hours before the portal closes leads to typos, blurred cyber café scans, wrong KB sizes, and last-minute server crashes.',
          'Spending forty minutes once to build a clean, high-resolution digital Master Folder on your laptop or private cloud drive lets you generate exam-specific resized copies in minutes whenever a new notification drops.',
        ],
      },
      {
        heading: 'What belongs inside your digital Master Folder',
        table: {
          headers: ['File Name', 'Format', 'Quality / Setup Tip'],
          rows: [
            ['01_Photo_Original.jpg', 'JPG', 'High-res daylight portrait on plain white wall, no filters.'],
            ['02_Signature_Original.jpg', 'JPG', 'Bold black ink on blank unruled white paper, running handwriting.'],
            ['03_LeftThumb_Original.jpg', 'JPG', 'Lightly inked clear ridges (needed for IBPS/SBI and several boards).'],
            ['04_Class10_Certificate.pdf', 'PDF', 'Clear upright A4 scan (date-of-birth & name reference).'],
            ['05_Class12_Marksheet.pdf', 'PDF', 'Full corners visible, crisp roll number & marks.'],
            ['06_Degree_or_Provisional.pdf', 'PDF', 'Semester marksheets plus provisional/degree certificate.'],
            ['07_Category_EWS_PwD.pdf', 'PDF', 'Ensure validity date meets the active notification’s financial year.'],
            ['08_Photo_ID_Card.pdf', 'PDF', 'Aadhaar/PAN/Passport/Voter ID (keep exact number ready).'],
          ],
        },
      },
      {
        heading: 'Always match exact details to your Class 10 certificate',
        paragraphs: [
          'Across almost all Indian recruitment boards, your name, father’s/mother’s name, and date of birth on the application form must match your Class 10 (Matriculation) certificate character-for-character—even if a later document dropped a middle name or used initials. Keep a plain text note in your folder recording exact spellings, percentage/CGPA conversion formula, roll numbers, and passing dates.',
        ],
      },
      {
        heading: 'Adapting master files safely for each new notification',
        steps: [
          {
            title: 'Never overwrite your Master originals',
            desc: 'Create a dedicated subfolder per exam (e.g., SSC-CGL-2026/, IBPS-PO-2026/) so original crisp scans stay untouched.',
          },
          {
            title: 'Read the active notification PDF first',
            desc: 'Double-check photo age rules (e.g., taken within 10 days or 3 months), live-photo capture requirements, and exact KB/pixel bounds.',
          },
          {
            title: 'Resize locally inside your browser',
            desc: 'Use OmniTasker’s Govt Exam Photo Resizer, Image Compressor, Images to PDF Maker, and PDF Compressor—keeping every personal ID strictly on your device.',
          },
          {
            title: 'Save the submitted application PDF & fee receipt',
            desc: 'Download the final confirmation PDF immediately after payment and store it inside that exam’s subfolder.',
          },
        ],
      },
      {
        heading: 'Cyber café safety rule if you ever use a shared computer',
        bullets: [
          'Always use an Incognito / Private browser window and log out of email, WhatsApp Web, and DigiLocker before leaving.',
          'Never save passwords or autofill ID numbers in the café browser.',
          'Delete any copied photo, signature, or Aadhaar PDF from Downloads/Desktop and empty the Recycle Bin afterwards.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I take one set of photos at the start of the year and reuse them everywhere?',
        a: 'No—several boards (such as UPSC and certain SSC/NTA notices) specify that photos must be recent, sometimes taken within the last 10 days to 3 months. Keep your signature and marksheet scans reusable, and refresh your passport photo whenever a notice requires it.',
      },
      {
        q: 'How should I store my Master Folder securely?',
        a: 'Keep a local copy on your personal phone/laptop and an encrypted backup in your own private Google Drive or DigiLocker with 2-step verification enabled.',
      },
      {
        q: 'Why do filenames matter on exam portals?',
        a: 'Some older portals reject filenames with spaces, brackets, or dots (like "photo (1).final.jpg"). Stick to short letters, digits, and hyphens like photo.jpg and signature.jpg.',
      },
      {
        q: 'What if my certificate scan is 3 MB and the portal allows only 500 KB?',
        a: 'Run the PDF through OmniTasker’s PDF Compressor at Recommended compression, then zoom into roll numbers and round stamps to confirm clarity before uploading.',
      },
      {
        q: 'Does OmniTasker upload or retain any documents from my Master Folder?',
        a: 'No. Every tool on OmniTasker runs 100% client-side in your browser memory.',
      },
    ],
  },
]


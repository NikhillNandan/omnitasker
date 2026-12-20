/**
 * Deep-dive practical sections for the 10 priority articles + accurate
 * verification metadata (officialUrl, lastVerified, updatedDate ONLY on
 * actually edited articles). Every byte figure quoted matches real local tests
 * run against OmniTasker's actual pdf-lib / docx packages.
 */

export const EXAM_META_OVERRIDES = {
  'ssc-cgl-chsl-photo-signature-requirements': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://ssc.gov.in/',
    officialLabel: 'ssc.gov.in',
  },
  'upsc-otr-photo-signature-guidelines': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://upsconline.nic.in/',
    officialLabel: 'upsconline.nic.in',
  },
  'ibps-sbi-bank-photo-signature-declaration-guide': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://www.ibps.in/',
    officialLabel: 'ibps.in / sbi.co.in',
  },
  'gate-exam-photo-signature-requirements': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://gate2027.iitm.ac.in/',
    officialLabel: 'gate2027.iitm.ac.in',
  },
  'neet-ug-photo-postcard-signature-guide': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://www.nta.ac.in/',
    officialLabel: 'nta.ac.in',
  },
  'pan-card-and-indian-passport-photo-size-guide': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://www.passportindia.gov.in/',
    officialLabel: 'passportindia.gov.in',
  },
  'document-checklist-for-online-govt-job-forms-india': {
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://ssc.gov.in/',
    officialLabel: 'respective official exam portals',
  },
  'reduce-image-size-to-20kb-50kb-100kb': { updatedDate: '2026-12-20' },
  'compress-pdf-for-email-and-govt-portals': { updatedDate: '2026-12-20' },
  'merge-pdf-files-for-job-applications': { updatedDate: '2026-12-20' },
  'remove-image-background-for-passport-photo': { updatedDate: '2026-12-20' },
  'convert-pdf-to-word-without-losing-formatting': { updatedDate: '2026-12-20' },
}

export const ARTICLE_DEEP_DIVES = {
  'reduce-image-size-to-20kb-50kb-100kb': [
    {
      heading: 'Upload rejected — why? Common errors and instant fixes',
      table: {
        headers: ['Portal Error Message', 'Most Likely Cause', 'Exact Fix'],
        rows: [
          ['File size exceeds 20 KB / 50 KB', 'Your computer shows binary KB (1,024 B) while the portal checks decimal KB (1,000 B).', 'Target 15–17 KB for a 20 KB cap and 38–42 KB for a 50 KB cap.'],
          ['File size is less than minimum KB', 'Over-cropped plain signature dropped to 6–8 KB.', 'Increase pixel dimensions modestly (keeping the same aspect ratio) or bump quality slider gently.'],
          ['Invalid file format / only JPG allowed', 'Photo saved as .png, .webp, or iPhone .heic (or renamed without re-encoding).', 'Export properly as JPEG using OmniTasker’s Image Resizer or Image Compressor.'],
          ['Image looks blurred or unreadable', 'Compressing a huge 4000×3000 px photo directly to 20 KB.', 'Crop background first, lower dimensions to match the notice ratio, then compress.'],
        ],
      },
    },
    {
      heading: 'Worked walkthrough: getting a signature cleanly into 10–20 KB',
      paragraphs: [
        'Take a black-ink signature snapped on a phone camera at 3024 × 4032 pixels (roughly 2.4 MB). If you leave the whole sheet of paper and desk visible, 95% of those bytes describe empty table wood. Step one is cropping tightly around the ink while leaving a neat white margin of a few millimetres on all four sides.',
        'Step two is checking the official notification ratio—for example, a wide horizontal rectangle such as 4.0 cm × 2.0 cm or 6.0 cm × 2.0 cm on SSC notices. Step three is brightening any greyish indoor paper shadow inside OmniTasker’s Background Remover (replacing background with pure `#FFFFFF` white), and finally running OmniTasker’s Image Compressor targeting around **14–17 KB** in true JPEG format. Open the saved JPG once at 100% zoom to confirm every loop of the signature reads clearly before uploading.',
      ],
      links: [
        { to: '/blog/ssc-cgl-chsl-photo-signature-requirements', label: 'SSC CGL & CHSL Photo and Signature Upload Guide' },
        { to: '/blog/dpi-vs-pixels-vs-cm-for-indian-exam-forms', label: 'DPI vs Pixels vs CM Explained for Indian Exam Forms' },
        { to: '/blog/remove-image-background-for-passport-photo', label: 'How to Remove an Image Background for Passport & Exam Photos' },
      ],
    },
  ],

  'ssc-cgl-chsl-photo-signature-requirements': [
    {
      heading: 'Upload rejected — why? Troubleshooting ssc.gov.in errors',
      table: {
        headers: ['Problem on ssc.gov.in', 'Why It Happens', 'What To Do'],
        rows: [
          ['Live photo capture flagged or blocked', 'Browser camera permission denied, dark backlighting, glare on spectacles, or wearing a cap/mask.', 'Switch to plain light wall facing a window, remove spectacles/cap, allow camera access in Chrome or use the official mySSC app.'],
          ['Signature rejected as blurred / miniature', 'Too much blank paper around small writing, or faint thin pen ink.', 'Re-sign boldly with black/dark blue ballpoint pen, crop tightly, brighten grey tint, re-export to 10–20 KB JPEG.'],
          ['Signature rejected for format or size', 'File saved as PNG/WebP, or landed at 9.8 KB / 20.4 KB.', 'Re-export as genuine JPG/JPEG right around 14–17 KB with clean filename `signature.jpg`.'],
          ['Signature rejected in scrutiny later', 'Signed in ALL CAPITAL / block letters instead of natural running handwriting.', 'Always sign in regular running handwriting matching the signature you will use at the exam centre.'],
        ],
      },
    },
    {
      heading: 'Worked example: rescuing a dim smartphone signature scan',
      paragraphs: [
        'Suppose you signed on a slightly yellowish notebook page under a warm room bulb, clicked a picture, and noticed that resizing to 15 KB left dark blotches around your letters. Instead of turning quality down further, rewrite once on blank unruled white A4 paper using a dark black ballpoint pen beside a bright daytime window.',
        'Crop out extra blank margins so the horizontal box matches the aspect ratio specified in your active Notice of Examination PDF (commonly 6.0 cm × 2.0 cm or 4.0 cm × 2.0 cm depending on the notice). If the paper still looks slightly grey, pass it through OmniTasker’s Background Remover with Solid White (`#FFFFFF`) fill, then run the Govt Exam Photo & Signature Resizer to output a clean JPG right around 14–17 KB.',
      ],
    },
    {
      heading: 'Related SSC & document guides to read next',
      paragraphs: [
        'Use these companion guides to handle KB math, background cleanup, and your reusable application folder:',
      ],
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/upsc-otr-photo-signature-guidelines', label: 'UPSC OTR Photo & Signature Guidelines' },
        { to: '/blog/document-checklist-for-online-govt-job-forms-india', label: 'Complete Document Preparation Checklist for Indian Govt Job Forms' },
      ],
    },
  ],

  'upsc-otr-photo-signature-guidelines': [
    {
      heading: 'Upload rejected — why? Fixing UPSC OTR validation errors',
      table: {
        headers: ['UPSC OTR Issue', 'Likely Reason', 'How to Fix It'],
        rows: [
          ['Dimensions out of allowed pixel range', 'Rectangle photo or oversized raw camera shot outside the portal’s square pixel bounds.', 'Resize to exact square dimensions inside the notice range (e.g., 550×550 px for photo or 350–500 px for signature).'],
          ['Triple signature validation fails', 'Only 1 signature uploaded instead of 3 vertical black-ink signatures, or wrong filename/size.', 'Sign 3 times vertically on plain white unlined paper, save as single JPG named `signature.jpg` within 20–100 KB (verify notice).'],
          ['Live photo mismatch warning', 'Uploaded photo is heavily filtered, very old, or shot with drastically different lighting/angles.', 'Use a fresh, unfiltered daylight photo taken against a plain white wall with neutral expression.'],
          ['File exceeds KB limit or looks muddy', 'PNG uploaded instead of JPG, or compressed too aggressively.', 'Export as genuine JPG/JPEG right around the comfortable middle of the KB range.'],
        ],
      },
    },
    {
      heading: 'Step-by-step triple signature layout check (plain white sheet)',
      paragraphs: [
        'UPSC’s triple signature requirement catches first-time applicants off guard because most other Indian exams ask for a single horizontal signature. Take a fresh blank white A4 sheet (zero ruled lines), draw a gentle pencil square box roughly 6–8 cm wide and tall if it helps keep spacing neat, and sign your normal running signature three times stacked vertically inside it using a black ink pen—leaving clean white gaps between the three signatures.',
        'Photograph the box flat from directly above in bright daylight, crop out the outer pencil border completely, keep the filename clean (`signature.jpg`), resize within 350–500 pixels, and tune the JPG size squarely between 20 KB and 100 KB (always cross-checking the active advertisement on upsconline.nic.in).',
      ],
    },
    {
      heading: 'Related guides for civil services & exam prep',
      paragraphs: ['Check these practical companion walkthroughs before final submission:'],
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/remove-image-background-for-passport-photo', label: 'How to Remove an Image Background for Passport & Exam Photos' },
        { to: '/blog/compress-pdf-for-email-and-govt-portals', label: 'How to Compress a PDF for Email and Government Job Portals' },
      ],
    },
  ],

  'ibps-sbi-bank-photo-signature-declaration-guide': [
    {
      heading: 'Upload rejected — why? Fixing the 4 banking portal slots',
      table: {
        headers: ['Upload Slot Error', 'Common Cause', 'Instant Fix'],
        rows: [
          ['Photo rejected (size or live mismatch)', 'Studio photo older than allowed or outside 20–50 KB / 200×230 px.', 'Use a recent plain-white-background JPG resized near 200×230 px (~32–42 KB) and take live capture under even frontal light.'],
          ['Signature rejected in portal', 'Signed in CAPITAL letters, used blue/faint pen, or exceeded 20 KB.', 'Sign in running handwriting with black ink on plain white paper; export JPG at ~14–17 KB (140×60 px).'],
          ['Left thumb impression looks like a black blob', 'Over-inked stamp pad pressed too hard.', 'Lightly tap pad, blot once on scrap paper, press gently so ridge lines remain sharp; export ~240×240 px (20–50 KB).'],
          ['Handwritten declaration unreadable under 100 KB', 'Dim indoor photo or too much blank table around paragraph.', 'Re-shoot near daylight window, crop tight, brighten shadows to white, and save at ~75–88 KB (800×400 px).'],
        ],
      },
    },
    {
      heading: 'Comparing IBPS vs SBI handwritten declaration wording',
      paragraphs: [
        'One subtle trap that costs applicants marks or causes scrutiny flags is copying an IBPS declaration sentence into an SBI application—or vice versa! Both banks publish slightly different wording across cycles (for example, SBI notifications frequently add your Date of Birth and a line confirming the photo, signature, and left thumb impression belong to you).',
        'Before picking up your black pen, open the exact notification PDF downloaded from **ibps.in** or **sbi.co.in/web/careers**, scroll to the "Guidelines for Scanning and Upload of Documents" annexure, and copy that year’s wording word-for-word in your own natural English handwriting (never in all capital letters).',
      ],
    },
    {
      heading: 'Related banking & image guides',
      paragraphs: ['Read these guides if you need help fixing shadows, DPI, or PDF certificates:'],
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/remove-image-background-for-passport-photo', label: 'How to Remove an Image Background for Passport & Exam Photos' },
        { to: '/blog/document-checklist-for-online-govt-job-forms-india', label: 'Complete Document Preparation Checklist for Indian Govt Job Forms' },
      ],
    },
  ],

  'gate-exam-photo-signature-requirements': [
    {
      heading: 'Upload rejected — why? Fixing GATE 2027 GOAPS warnings',
      table: {
        headers: ['GOAPS Warning', 'Likely Cause', 'Exact Fix (GATE 2027 Brochure)'],
        rows: [
          ['Photo aspect ratio / resolution invalid', 'Square 1:1 photo or photo smaller than 200×260 px / bigger than 530×690 px.', 'Crop portrait W:H between 0.66 and 0.89 (e.g., 450×585 px), plain white background, 5–600 KB JPEG.'],
          ['Face coverage warning', 'Full-body/waist-up shot or extreme close-up.', 'Crop cleanly so your face spans 60% to 70% of frame height with both ears visible.'],
          ['Signature ratio rejected', 'Photo of full page with tiny ink in centre (fails H:W 1:2.75–1:3.75).', 'Crop tight so signature fills 70–80% of a wide rectangle (250×80 to 580×180 px, e.g., 520×160 px), 3–300 KB.'],
          ['Signature rejected during scrutiny', 'Capital-letter-only signature, initials, or digital font.', 'Write full natural running signature in black or dark blue ink on plain white paper.'],
        ],
      },
    },
    {
      heading: 'Worked aspect-ratio check using simple division',
      paragraphs: [
        'Want to verify your GATE 2027 image proportions in ten seconds before even opening GOAPS? Take your **photograph** width divided by height: `450 ÷ 585 = 0.769` — comfortably centered inside the official **0.66 to 0.89** range and squarely between `200×260` and `530×690` pixels.',
        'For your **signature**, take width divided by height: `520 ÷ 160 = 3.25` — right in the exact middle of the official **2.75 to 3.75** window and safely inside `250×80` to `580×180` pixels. Checking those two quick divisions avoids almost every automated GOAPS rejection notice.',
      ],
    },
    {
      heading: 'Related guides for GATE candidates',
      paragraphs: ['Explore these companion guides before submitting your application:'],
      links: [
        { to: '/blog/dpi-vs-pixels-vs-cm-for-indian-exam-forms', label: 'DPI vs Pixels vs CM Explained for Indian Exam Forms' },
        { to: '/blog/remove-image-background-for-passport-photo', label: 'How to Remove an Image Background for Passport & Exam Photos' },
        { to: '/blog/compress-pdf-for-email-and-govt-portals', label: 'How to Compress a PDF for Email and Government Job Portals' },
      ],
    },
  ],

  'neet-ug-photo-postcard-signature-guide': [
    {
      heading: 'Upload rejected — why? Common NTA upload problems',
      table: {
        headers: ['NTA Portal Issue', 'Likely Cause', 'Recommended Fix'],
        rows: [
          ['Wrong file format error', 'Uploaded .png, .webp, or iPhone .heic instead of .jpg/.jpeg.', 'Re-export explicitly as JPEG using OmniTasker’s Govt Exam Photo Resizer.'],
          ['Signature rejected (outside KB limit)', 'Old 4–30 KB file fell below 10 KB minimum or shot exceeded 100 KB.', 'Check active bulletin; resize clean black/blue ink signature right around 25–45 KB for 10–100 KB windows.'],
          ['Passport photo glare or hidden ears', 'Hair covering ears, flash reflection on spectacles, or busy wall.', 'Re-shoot in daylight against a plain white wall, no cap/mask/glasses, ~80% face visible.'],
          ['Supporting PDF rejected (too big)', 'Uncompressed phone scan of Class 10 / category certificate.', 'Rebuild from compressed page photos using Images to PDF Maker so total size fits (commonly 50–300 KB).'],
        ],
      },
    },
    {
      heading: 'Avoiding last-minute stress between passport & 4"×6" postcard prints',
      paragraphs: [
        'One of the smoothest habits for NEET UG aspirants is treating the **digital upload day** and the **admit card printing day** as a single paired task. The moment you take your crisp daylight portrait against a plain white wall, save that uncropped high-resolution master JPG in your personal Google Drive under a clear filename (`NEET-Master-Photo.jpg`).',
        'From that single master file, export your online passport upload (typically 10–200 KB JPG) and get 4 to 6 physical **4"×6" colour postcard prints** (and passport prints) printed at a local studio before exam season gets hectic. Keeping both physical and digital copies derived from the exact same original shot eliminates verification confusion at the exam centre and during counselling.',
      ],
    },
    {
      heading: 'Related guides for medical & entrance exam candidates',
      paragraphs: ['Read these practical guides to prepare every remaining file cleanly:'],
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/convert-phone-photos-to-single-pdf-a4', label: 'How to Turn Phone Photos of Notes & Marksheets Into a Clean A4 PDF' },
        { to: '/blog/document-checklist-for-online-govt-job-forms-india', label: 'Complete Document Preparation Checklist for Indian Govt Job Forms' },
      ],
    },
  ],

  'compress-pdf-for-email-and-govt-portals': [
    {
      heading: 'Real tested before/after results (what pdf-lib actually does)',
      paragraphs: [
        'Rather than guessing hypothetical compression numbers, we ran OmniTasker’s exact `compressPdfDocument()` function (`pdf-lib` metadata stripping + `useObjectStreams: true`) locally on a sample 5-page metadata-heavy unpacked PDF containing repeated title/author/subject/keyword headers:',
      ],
      table: {
        headers: ['Test Input', 'Before Size', 'After Size', 'Saving', 'Why It Changed'],
        rows: [
          ['5-page metadata-heavy unpacked PDF', '17,403 B (17.0 KB)', '5,146 B (5.0 KB)', '70.4%', 'Stripped bloated metadata & packed object streams.'],
          ['Already-packed text PDF (minimal metadata)', 'Compact already', 'Minimal change', 'Small', 'Very little redundant structural overhead left.'],
          ['Phone-scan PDF full of 5 MB JPEGs', 'Heavy (MBs)', 'Minimal change', 'Small', 'Tool does NOT re-encode embedded JPEGs—compress source photos first!'],
        ],
      },
    },
    {
      heading: 'Upload rejected — why? Fixing oversized PDF submissions',
      bullets: [
        'File barely shrank after running PDF Compressor: almost certainly because embedded camera photos make up 90%+ of the file. Compress those photos first in OmniTasker’s Image Compressor, then assemble a fresh PDF in Images to PDF Maker.',
        'Portal still rejects a 195 KB file on a "200 KB" cap: check decimal vs binary KB math and aim near 165–180 KB for safety.',
        'Password-protected bank or e-Aadhaar PDF fails: unlock a local copy first using your viewer’s Print to PDF feature after entering the password.',
        'Small certificate roll numbers became fuzzy after aggressive image reduction: step resolution up slightly from the original master photo and crop unused desk borders around the document.',
      ],
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/merge-pdf-files-for-job-applications', label: 'How to Merge PDF Files Cleanly for Job & University Applications' },
        { to: '/blog/is-it-safe-to-use-online-pdf-tools-browser-vs-upload', label: 'Is It Safe to Use Online PDF Tools? Browser-Based vs Upload Servers' },
      ],
    },
  ],

  'merge-pdf-files-for-job-applications': [
    {
      heading: 'Real tested before/after merge sizes (using pdf-lib)',
      paragraphs: [
        'Combining separate PDFs via structural object copying often produces a smaller total file than emailing each PDF separately, because shared PDF structure overhead is written only once. In our own local test using OmniTasker’s `pdf-lib` merger:',
      ],
      table: {
        headers: ['Test Files', 'Combined Separately', 'Single Merged PDF', 'Difference'],
        rows: [
          ['Cover Letter (1,077 B) + Resume Summary (1,088 B)', '2,165 bytes', '1,488 bytes', '31.3% smaller total footprint'],
        ],
      },
    },
    {
      heading: 'Upload rejected — why? Common PDF merge & portal errors',
      bullets: [
        'Merge fails on one specific file: check if it is password-protected (like an e-Aadhaar PDF) or corrupted. Unlock it locally first.',
        'One certificate shows up rotated 90° sideways: fix its orientation before merging so recruiters never have to turn their head.',
        'Final packet exceeds the portal’s 1 MB or 2 MB limit: find which individual scanned marksheet is huge, compress that photo with OmniTasker’s Image Compressor, rebuild it via Images to PDF Maker, and re-merge.',
        'Digitally signed PDF shows "Signature Invalid" after merging: never merge cryptographically signed tax/court originals directly if the digital seal must stay valid—keep those as standalone attachments.',
      ],
      links: [
        { to: '/blog/compress-pdf-for-email-and-govt-portals', label: 'How to Compress a PDF for Email and Government Job Portals' },
        { to: '/blog/word-to-pdf-for-resumes-and-college-assignments', label: 'Word to PDF for Resumes & College Assignments' },
        { to: '/blog/convert-phone-photos-to-single-pdf-a4', label: 'How to Turn Phone Photos of Notes & Marksheets Into a Clean A4 PDF' },
      ],
    },
  ],

  'remove-image-background-for-passport-photo': [
    {
      heading: 'How OmniTasker’s colour-based remover actually works (honest look)',
      paragraphs: [
        'Many sites label every background eraser "AI" even when they use simple colour filtering. OmniTasker’s engine (`removeBackground()`) is a fast, transparent **Euclidean RGB colour-distance remover with edge feathering**—not a heavy neural-network AI model. Knowing that helps you get sharp results in ten seconds instead of fighting messy lighting.',
        'On uniform backdrops—plain bedroom walls, white signature paper with yellow bulb tints, flat product backdrops, and simple logos—matching RGB distance clears the background cleanly in under a second with zero server uploads. On busy outdoor scenes with trees, patterned curtains, or a white shirt against a white wall, re-shooting against a contrasting wall gives dramatically cleaner outlines.',
      ],
    },
    {
      heading: 'Upload rejected — why? Common background-removal pitfalls',
      table: {
        headers: ['Issue Seen After Upload', 'Why It Happened', 'Quick Fix'],
        rows: [
          ['Background turned solid black on portal', 'Uploaded a transparent PNG where the portal expected solid-white JPG.', 'Pick Solid White (#FFFFFF) fill and export as true JPG/JPEG.'],
          ['Collar or spectacles rim vanished', 'Tolerance slider pushed too high on low-contrast subject vs wall.', 'Lower tolerance gradually and wear darker clothes against a light wall.'],
          ['Rough white halo around hair', 'Feather setting too low on compressed JPG wall edges.', 'Raise feathering slightly (2–4) and verify preview on both dark & light modes.'],
          ['File exceeds 20 KB / 50 KB', 'Downloaded as lossless PNG instead of JPG.', 'Pass white-background output through Govt Exam Photo Resizer or Image Compressor in JPG mode.'],
        ],
      },
      links: [
        { to: '/blog/reduce-image-size-to-20kb-50kb-100kb', label: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring' },
        { to: '/blog/ssc-cgl-chsl-photo-signature-requirements', label: 'SSC CGL & CHSL Photo and Signature Upload Guide' },
        { to: '/blog/pan-card-and-indian-passport-photo-size-guide', label: 'PAN Card & Indian Passport Photo Size Guide' },
      ],
    },
  ],

  'convert-pdf-to-word-without-losing-formatting': [
    {
      heading: 'Real output note: why a small text PDF becomes a slightly larger .docx',
      paragraphs: [
        'People occasionally notice that converting a tiny 1-page PDF yields a larger `.docx` file and assume something went wrong. In our own local test using OmniTasker’s exact `docx` builder, a 1-page text PDF weighing **1,077 bytes** produced a **9,528-byte** `.docx` file. That is completely normal: `.docx` is a ZIP archive holding multiple OpenXML structural files (`document.xml`, `styles.xml`, relationships, and content types) required by Microsoft Word, Google Docs, and LibreOffice.',
      ],
    },
    {
      heading: 'Conversion failed or looks messy — why? Fast troubleshooting',
      table: {
        headers: ['Symptom After Conversion', 'Root Cause', 'Fast Solution'],
        rows: [
          ['"No selectable text could be extracted"', 'File is a flat camera scan or photocopied image PDF with no embedded text layer.', 'Run OCR first (for example LibreOffice/Tesseract locally or Google Docs OCR on non-sensitive files).'],
          ['Garbled Latin letters where Hindi appeared', 'PDF used a legacy non-Unicode font (such as Kruti Dev) rather than Unicode.', 'Check by copying 1 line into Notepad; non-Unicode PDFs require a matching font converter or OCR.'],
          ['Lines break halfway across the page', 'PDF stores lines by visual coordinates rather than flowing paragraphs.', 'Use Word Find & Replace (`^p^p` → placeholder → `^p` to space → restore) in 15 seconds.'],
          ['Could not parse / encrypted error', 'Password-protected bank e-statement or certificate.', 'Open with your password locally, print/save an unlocked copy, then extract text.'],
        ],
      },
      links: [
        { to: '/blog/word-to-pdf-for-resumes-and-college-assignments', label: 'Word to PDF for Resumes & College Assignments' },
        { to: '/blog/is-it-safe-to-use-online-pdf-tools-browser-vs-upload', label: 'Is It Safe to Use Online PDF Tools? Browser-Based vs Upload Servers' },
        { to: '/blog/merge-pdf-files-for-job-applications', label: 'How to Merge PDF Files Cleanly for Job & University Applications' },
      ],
    },
  ],
}

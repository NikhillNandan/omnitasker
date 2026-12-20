/**
 * Blog Batch 2 (Articles 5–8):
 * 5. gate-exam-photo-signature-requirements
 * 6. neet-ug-photo-postcard-signature-guide
 * 7. convert-pdf-to-word-without-losing-formatting
 * 8. word-to-pdf-for-resumes-and-college-assignments
 */

export const BLOG_BATCH_2 = [
  {
    slug: 'gate-exam-photo-signature-requirements',
    title: 'GATE Exam Photo & Signature Requirements: Aspect Ratio, KB & Quality Tips',
    metaDescription:
      'How to prepare a compliant GATE photograph and signature for GOAPS—understanding face coverage, aspect ratio rules, KB caps, and why checking the organising IIT brochure matters.',
    category: 'Govt Exams',
    publishedDate: '2026-10-29',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'GATE focuses heavily on aspect ratio and face coverage rather than just KB size. Here is how to prepare both files cleanly on the first attempt.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Use GATE photo and signature presets right in your browser.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Replace uneven walls with plain studio white.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Adjust final JPEG file weight safely within GOAPS bounds.' },
    ],
    sections: [
      {
        heading: 'Why GOAPS rejects GATE photos even when the KB size looks right',
        paragraphs: [
          'Every year a different IIT (or IISc Bengaluru) organises the Graduate Aptitude Test in Engineering (GATE) and runs the GOAPS registration portal. Unlike some portals that only check a narrow 20–50 KB ceiling, GATE places strict emphasis on pixel dimensions, aspect ratio, face coverage inside the frame, and clean white backgrounds.',
          'Because each organising institute can adjust the exact min–max KB limits and pixel thresholds in its Information Brochure, always download and verify the current year’s official GATE brochure before final upload. Do not assume last year’s numbers stayed identical.',
        ],
      },
      {
        heading: 'GATE 2027 photograph guidelines (IIT Madras): exact range & lighting',
        paragraphs: [
          'For GATE 2027 (organised by IIT Madras at gate2027.iitm.ac.in), the official photograph requirements specify a JPEG/JPG passport-style photo (3.5 cm × 4.5 cm) between **5 KB and 600 KB**, with pixel resolution from **200 × 260 px (min) to 530 × 690 px (max)** and width-to-height aspect ratio between **0.66 and 0.89**. The face must cover roughly **60% to 70%** of the image area on a plain white background.',
        ],
        bullets: [
          'Face straight forward toward the lens with both eyes open and neutral expression; no tilted heads or selfies.',
          'Avoid wearing sunglasses, tinted glasses, caps, or heavy scarves that cover your forehead or ears.',
          'If you wear clear prescription glasses, tilt your head a tiny fraction or step away from bright lamps to remove flash reflection.',
          'Ensure no mobile app filters, beauty smoothing, or heavy colour tints distort your natural appearance.',
        ],
      },
      {
        heading: 'GATE 2027 signature guidelines: exact range & aspect ratio',
        paragraphs: [
          'GATE 2027 specifies a JPEG/JPG signature between **3 KB and 300 KB**, with resolution from **250 × 80 px (min) to 580 × 180 px (max)**. The height-to-width aspect ratio must be **1 : R where R is between 2.75 and 3.75**, and after cropping the signature should cover **70% to 80%** of the frame. Capital-letter-only signatures, digital/typed signatures, or initials are rejected.',
          'Sign in black or dark blue ink inside a neat rectangular box drawn gently with a pencil on blank white paper (keep your ink well inside the drawn border so you can crop out the pencil lines completely). Write naturally in running handwriting.',
        ],
      },
      {
        heading: 'Step-by-step preparation on your phone or laptop',
        steps: [
          {
            title: 'Verify the organising IIT’s current Information Brochure',
            desc: 'Note the exact min/max pixels, aspect ratio, and min/max KB for both photograph and signature on the current GATE website.',
          },
          {
            title: 'Capture a clean daylight portrait against a white wall',
            desc: 'Ask someone else to click using the rear camera (better sharpness and zero mirror reversal than front selfie cameras).',
          },
          {
            title: 'Switch background to white if needed',
            desc: 'Use OmniTasker’s Background Remover if your wall has a dull grey or cream cast, placing your cutout cleanly on #FFFFFF white.',
          },
          {
            title: 'Crop & resize using the GATE preset',
            desc: 'In the Govt Exam Photo & Signature Resizer, select GATE Photo or GATE Signature, adjust crop carefully so your face occupies ~60–70% of the frame, and verify the downloaded JPG size.',
          },
          {
            title: 'Keep supporting category/PwD PDFs compact',
            desc: 'If uploading SC/ST, OBC-NCL, EWS, or PwD certificates as PDFs, run them through our PDF Compressor so they fit the brochure’s KB cap while keeping seals readable.',
          },
        ],
      },
      {
        heading: 'Avoiding the GOAPS "Defective Application" email',
        paragraphs: [
          'Receiving a rectification notice slows down verification and can risk missing the correction window if you stop checking email. Before clicking final submit, inspect the GOAPS preview pane on a laptop screen (or zoom carefully on mobile). Confirm your face is not stretched vertically, your chin is not cropped off, the signature is right-side up, and there are zero dark shadows cutting across your forehead or ink strokes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I upload a selfie for GATE?',
        a: 'It is strongly discouraged. Front selfie cameras distort facial proportions at close range and often mirror text or background details. Ask a friend or family member to take a straight-on rear-camera shot from 1.5–2 metres away.',
      },
      {
        q: 'What does 60–70% face coverage mean practically?',
        a: 'From the top of your hair down to the bottom of your chin should span about two-thirds of the vertical photo height, with a small comfortable margin above your head and shoulders visible at the bottom.',
      },
      {
        q: 'Should I put my Name and Date on my GATE photo?',
        a: 'Only if the current year’s official GATE Information Brochure specifically instructs you to. Historically, GATE expects a clean photograph without extra text overlays.',
      },
      {
        q: 'Why does GATE reject signatures drawn on ruled notebook paper?',
        a: 'Ruled lines interfere with automated verification and print poorly on admit cards. Always sign on blank, unruled white A4 paper with black or dark blue ink.',
      },
      {
        q: 'Where do I confirm the current year’s official GATE specifications?',
        a: 'Check the official website of the IIT/IISc organising GATE for your exam year and download the official Information Brochure PDF before uploading.',
      },
    ],
  },

  {
    slug: 'neet-ug-photo-postcard-signature-guide',
    title: 'NEET UG Photo, Postcard Size & Signature Upload Guide (NTA)',
    metaDescription:
      'How to prepare NEET UG passport photo, 4×6 postcard photo, signature, and thumb/finger impressions cleanly for NTA registration while checking the latest bulletin.',
    category: 'Govt Exams',
    publishedDate: '2026-11-02',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why NEET UG asks for both a passport photo and a 4"×6" postcard photo—and how to prepare every NTA file without rushing at the last minute.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Includes NEET passport, postcard, and signature presets.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Get a clean plain white background without going to a studio.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Keep Class 10/category certificates under NTA PDF size limits.' },
    ],
    sections: [
      {
        heading: 'What makes NEET UG uploads different from other NTA exams',
        paragraphs: [
          'The National Testing Agency (NTA) conducts NEET UG, JEE Main, and CUET through exams.nta.ac.in. While all NTA exams share similar image clarity principles, NEET UG famously asks candidates to upload both a standard passport-size photograph and a larger 4" × 6" postcard-size photograph—which is also pasted onto the admit card on exam day.',
          'NTA releases a fresh Information Bulletin every session and occasionally adjusts rules around Name & Date of Photo, live capture, thumb/finger impressions, and exact KB limits. Always read the latest official bulletin on exams.nta.ac.in before uploading your files.',
        ],
      },
      {
        heading: 'Passport photo vs 4" × 6" postcard photo',
        paragraphs: [
          'Both images should be generated from the exact same original high-resolution photograph—do not click two different outfits or use an old photo for one and a new photo for the other. Keeping both identical prevents verification confusion at the exam centre.',
        ],
        table: {
          headers: ['Document', 'Common Aspect / Size', 'Common File Size', 'Practical Tip'],
          rows: [
            ['Passport Photo', '3.5 cm × 4.5 cm (verify bulletin)', 'Typically 10 KB – 200 KB', 'JPG/JPEG, white background, roughly 80% face with both ears visible.'],
            ['Postcard Photo', '4" × 6" physical colour print (10.16×15.24 cm)', 'High-res print for Admit Card proforma', 'Verify active bulletin whether online upload is also requested in your session.'],
            ['Signature', 'Horizontal landscape box', 'Typically 10 KB – 100 KB (verify bulletin)', 'Black or blue ink on plain white paper, running handwriting.'],
            ['Left-Hand Thumb Impression', 'Check active session bulletin', 'Typically 50 KB – 200 KB (verify bulletin)', 'Lightly inked on white paper so ridges stay clear, never smudged.'],
          ],
        },
      },
      {
        heading: 'Step-by-step preparation for NEET UG image uploads',
        steps: [
          {
            title: 'Take one high-resolution master photo',
            desc: 'Shoot in bright daylight against a plain white wall, showing roughly 80% face coverage with both ears clearly visible and zero shadows or masks.',
          },
          {
            title: 'Save a backup of the uncropped original',
            desc: 'You will need this exact file later to print physical passport copies and 4"×6" postcard prints for your admit card and counselling rounds.',
          },
          {
            title: 'Export passport size and postcard size separately',
            desc: 'Use OmniTasker’s Govt Exam Photo & Signature Resizer to create your passport JPG and 4"×6" postcard JPG cleanly inside the bulletin’s KB limits.',
          },
          {
            title: 'Prepare signature and supporting PDFs',
            desc: 'Resize your signature carefully (typically 10–100 KB in recent NTA bulletins—always verify the active PDF) and compress Class 10/category certificates under the PDF limit (commonly 50–300 KB for JEE Main Class 10 certificates) using our PDF Compressor if needed.',
          },
        ],
      },
      {
        heading: 'Common mistakes NEET UG applicants should avoid',
        bullets: [
          'Using a low-resolution cropped thumbnail for the 4"×6" postcard upload—it prints blocky on exam day admit cards.',
          'Submitting different photos for passport and postcard slots instead of keeping the same recent portrait.',
          'Applying beauty filters, Snapchat lenses, or tinted sunglasses that obscure your natural facial features.',
          'Leaving the file saved as .png or .heic from an iPhone instead of exporting a standard .jpg/.jpeg.',
        ],
      },
      {
        heading: 'Verify every requirement on the official NTA portal',
        paragraphs: [
          'Because rules such as showing the candidate’s Name and Date of Photo (DoP) below the portrait or submitting left and right hand fingers/thumb impressions can change across cycles, always double-check the exact checklist inside the official Information Bulletin on exams.nta.ac.in before final submission and fee payment.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I upload the exact same JPG file for both passport and postcard slots?',
        a: 'No—keep the same photograph pose/shot, but resize them separately to the passport aspect ratio and the 4"×6" postcard ratio requested in the bulletin.',
      },
      {
        q: 'Why does NTA insist on visible ears in NEET UG photos?',
        a: 'Showing roughly 80% of your face including both ears helps exam-day invigilators match your face quickly against your admit card and biometric records.',
      },
      {
        q: 'How do I check if a 4"×6" postcard photo looks crisp enough for printing?',
        a: 'Keep dimensions generous (for example 600 × 900 px or higher if within the KB limit) and inspect at 100% zoom after compression so eyes and hair stay sharp.',
      },
      {
        q: 'What if my photo shows slight grey wall tint?',
        a: 'Run it through OmniTasker’s Background Remover first and pick pure white (#FFFFFF), then resize in the Govt Exam Photo Resizer.',
      },
      {
        q: 'Where can I confirm the active NEET UG bulletin rules?',
        a: 'Download the official Information Bulletin directly from https://exams.nta.ac.in/ before filling out your application.',
      },
    ],
  },

  {
    slug: 'convert-pdf-to-word-without-losing-formatting',
    title: 'How to Convert PDF to Word Without Losing Formatting (Practical Tips)',
    metaDescription:
      'Why PDF to Word conversions sometimes scramble paragraphs and tables—and practical steps to extract clean, editable .docx files using browser tools and smart cleanup.',
    category: 'PDF Guides',
    publishedDate: '2026-11-05',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Understand why PDFs behave differently from Word documents, how to convert text-based PDFs cleanly in your browser, and quick Word cleanup tricks that fix messy line breaks.',
    relatedTools: [
      { title: 'PDF to Word Converter', path: '/pdf-to-word', desc: 'Extract editable text to .docx directly inside your browser.' },
      { title: 'Word to PDF Converter', path: '/word-to-pdf', desc: 'Export your edited Word file back to a clean A4 PDF.' },
      { title: 'Merge PDF Documents', path: '/merge-pdf', desc: 'Combine separate PDFs before or after editing.' },
    ],
    sections: [
      {
        heading: 'Why converting PDF to Word is never quite like "Save As"',
        paragraphs: [
          'A Microsoft Word document (.docx) thinks in flowing paragraphs, headings, margins, and styles: if you add one sentence on Page 1, everything below slides down gracefully. A PDF thinks like a printed poster: it stores each word or line at an exact X/Y coordinate on the page without always knowing whether two lines belong to the same paragraph.',
          'That is why converting a PDF back into Word sometimes produces hard line breaks at the end of every line, repeated page headers inside the body, or shifted columns. Once you know what type of PDF you have, converting cleanly becomes much faster.',
        ],
      },
      {
        heading: 'First check: text-based PDF vs scanned image PDF',
        paragraphs: [
          'Open your PDF in Chrome, Edge, or Adobe Reader and try dragging your mouse across one sentence. If the words highlight blue and you can copy and paste them into Notepad, you have a text-based (digital) PDF—perfect for fast, private extraction inside OmniTasker’s PDF to Word Converter.',
          'If dragging your mouse draws a box over the whole page and nothing highlights, your PDF is a flat scan or photograph. No standard text extractor can read pixels directly; you will need OCR (Optical Character Recognition) software—or Google Drive’s built-in "Open with Google Docs" OCR on non-sensitive documents—to convert scanned shapes back into typed text.',
        ],
      },
      {
        heading: 'Step-by-step: extracting clean editable Word text privately',
        steps: [
          {
            title: 'Drop your text-based PDF into the PDF to Word tool',
            desc: 'OmniTasker reads the PDF text layer locally inside your browser using Mozilla PDF.js with zero cloud uploads.',
          },
          {
            title: 'Tidy the text inside the live preview editor',
            desc: 'Before clicking Download, delete repeated headers/footers (like "Page 2 of 8" or website URLs) and merge awkward mid-sentence line breaks.',
          },
          {
            title: 'Download the .docx file',
            desc: 'Save the official OpenXML (.docx) file and open it in Microsoft Word, LibreOffice Writer, WPS Office, or Google Docs.',
          },
          {
            title: 'Apply one clean base style',
            desc: 'Press Ctrl+A, set one readable font (Calibri, Arial, or Noto Sans at 10.5–11 pt), and apply Heading 1 / Heading 2 styles to section titles.',
          },
        ],
      },
      {
        heading: 'Two quick Microsoft Word tricks to fix leftover PDF line breaks',
        paragraphs: [
          'When extracted PDF lines stop halfway across the page, deleting Enters one by one takes ages. Use Find & Replace inside Word (Ctrl+H) to clean dozens of pages in seconds:',
        ],
        bullets: [
          'Replace double paragraph breaks (^p^p) with a temporary marker like ### so real paragraph breaks stay protected.',
          'Replace single paragraph breaks (^p) with a single space to join wrapped sentence lines smoothly.',
          'Finally replace ### back with ^p^p to restore clean paragraph spacing across the whole document.',
          'Turn on the ¶ (Show/Hide formatting marks) button on the Home tab briefly so stray spaces and empty breaks become visible immediately.',
        ],
      },
      {
        heading: 'Checking Hindi/Devanagari, tables, and numerical figures',
        paragraphs: [
          'Always proofread critical details—dates, rupee amounts, roll numbers, email addresses, and Hindi/regional-language conjuncts—after any PDF to Word conversion. Certain older PDFs created with legacy non-Unicode fonts (such as Kruti Dev) map letters to ASCII characters that look right inside the PDF viewer but extract as scrambled Latin letters. Verify copied text quickly before spending time formatting.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why did my PDF convert into scrambled characters?',
        a: 'Some older PDFs use legacy non-Unicode fonts or custom glyph encodings. Test by copying one line from Chrome/Adobe Reader into Notepad—if it pastes scrambled there too, the PDF itself lacks standard Unicode text mapping.',
      },
      {
        q: 'Can I keep complex magazine layouts and floating graphics intact?',
        a: 'OmniTasker’s browser extractor focuses on clean, editable paragraphs and headings rather than fragile overlapping text boxes, which makes subsequent editing in Word or Google Docs much easier.',
      },
      {
        q: 'Is it safe to convert a legal draft or offer letter with OmniTasker?',
        a: 'Yes. All extraction and .docx building run locally in your device RAM without uploading the PDF to any server.',
      },
      {
        q: 'Which app gives the best result when opening the downloaded .docx?',
        a: 'Microsoft Word (2007–365), Google Docs, and LibreOffice Writer all open standard OpenXML .docx files cleanly.',
      },
      {
        q: 'Why should I unlock a password-protected PDF first?',
        a: 'Encrypted PDFs prevent JavaScript parsers from reading text streams. Open it with the password on your computer, print/save an unlocked copy locally, and then convert.',
      },
    ],
  },

  {
    slug: 'word-to-pdf-for-resumes-and-college-assignments',
    title: 'Word to PDF for Resumes & College Assignments: Formatting Checklist',
    metaDescription:
      'Stop losing marks or interview callbacks over broken Word layouts. Practical formatting checklist for converting .docx resumes and college assignments to crisp A4 PDFs.',
    category: 'PDF Guides',
    publishedDate: '2026-11-08',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why sending a .docx resume risks broken spacing on a recruiter’s laptop—and how to prepare clean, ATS-friendly, print-ready A4 PDFs.',
    relatedTools: [
      { title: 'Word to PDF Converter', path: '/word-to-pdf', desc: 'Convert .docx files into clean A4 PDFs with zero uploads.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Shrink assignment and resume PDFs for email or portals.' },
      { title: 'Merge PDF Documents', path: '/merge-pdf', desc: 'Combine your cover letter, resume, and certificates cleanly.' },
    ],
    sections: [
      {
        heading: 'Why recruiters and faculty prefer PDF over raw .docx',
        paragraphs: [
          'Imagine spending four hours perfecting a neat one-page resume in Microsoft Word, only for a recruiter on a Mac or Linux laptop—or an automated portal viewer—to open it and see your Education section bumped onto Page 2. Missing fonts, different Word versions, and default margin settings shift .docx layouts constantly.',
          'Converting your finished Word document into a PDF freezes the exact typography, margins, and line breaks so your resume or college lab report looks identical whether viewed on an Android phone, an HR dashboard, or a local print shop’s desktop.',
        ],
      },
      {
        heading: 'Resume formatting habits that convert cleanly to PDF',
        bullets: [
          'Stick to universally readable fonts like Calibri, Arial, Roboto, Inter, or Noto Sans at 10–11 pt body size and 12–14 pt section headings.',
          'Use clean single-column hierarchy or simple bordered tables instead of overlapping floating text boxes (which also trip up Applicant Tracking Systems / ATS).',
          'Keep margins balanced around 0.5 to 0.75 inches so text breathes without wasting vertical space.',
          'Save a professional filename such as Priya-Nair-Software-Intern-Resume.pdf instead of Resume_new_final_v2.pdf.',
        ],
      },
      {
        heading: 'Checklist for Indian college assignments & project reports',
        paragraphs: [
          'University submissions in India almost universally print on A4 paper (210 × 297 mm) rather than US Letter (215.9 × 279.4 mm). Exporting directly to A4 prevents bottom footers or page numbers from slipping onto the next sheet when printed at a campus photocopy centre.',
        ],
        steps: [
          {
            title: 'Set paper size to A4 inside Word before finishing',
            desc: 'Make sure page breaks, diagrams, and table captions fit comfortably inside A4 margins while editing.',
          },
          {
            title: 'Convert .docx to PDF locally',
            desc: 'Upload your .docx to OmniTasker’s Word to PDF Converter to generate a clean, private A4 PDF right inside your browser.',
          },
          {
            title: 'Check file size for LMS portals',
            desc: 'Many college LMS portals (like Moodle or Google Classroom) enforce compact size limits. If heavy screenshots pushed the PDF past 2 MB, pass it through our PDF Compressor.',
          },
          {
            title: 'Inspect every page at 100% zoom',
            desc: 'Scroll through page transitions to ensure no single orphaned heading sits alone at the bottom of a page.',
          },
        ],
      },
      {
        heading: 'Handling older .doc files cleanly',
        paragraphs: [
          'If a college department or old desktop computer still gave you a binary .doc file from Word 97–2003, open it once in Microsoft Word, Google Docs, or free LibreOffice Writer and save a modern .docx copy. The .docx format is XML-based, smaller, less error-prone, and converts smoothly inside modern browsers.',
        ],
      },
      {
        heading: 'Keeping your editable master copy safe',
        paragraphs: [
          'Treat PDF as your final "send" copy and .docx as your editable "master" copy. Every time you update an internship, semester GPA, or project link, edit the .docx master and regenerate a fresh PDF. That keeps formatting crisp instead of stacking messy PDF-to-Word-to-PDF edits on top of each other.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I always submit a resume as PDF instead of .docx?',
        a: 'Unless a recruiter or job form explicitly requests .docx, PDF is almost always safer because it preserves exact layout across every device and operating system.',
      },
      {
        q: 'Are simple text-based PDFs readable by ATS systems?',
        a: 'Yes. Modern ATS parsers read standard text-based PDFs reliably—avoid putting your name or work experience inside image graphics.',
      },
      {
        q: 'Can I convert a resume privately without uploading my phone number and address?',
        a: 'Yes. OmniTasker’s Word to PDF Converter processes your .docx completely inside your browser memory with zero network uploads.',
      },
      {
        q: 'What if my resume has heavy multi-column Canva-style graphics?',
        a: 'OmniTasker handles text, headings, lists, and standard tables cleanly. For graphic-heavy custom templates with floating shapes, use your editor’s native Export to PDF and then compress it on OmniTasker if needed.',
      },
      {
        q: 'What page size does OmniTasker’s Word to PDF output?',
        a: 'It outputs standard A4 pages (210 × 297 mm), matching printers and academic formats across India.',
      },
    ],
  },
]


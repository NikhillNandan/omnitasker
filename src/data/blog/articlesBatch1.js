/**
 * Blog Batch 1 (Articles 1–4):
 * 1. reduce-image-size-to-20kb-50kb-100kb
 * 2. ssc-cgl-chsl-photo-signature-requirements
 * 3. upsc-otr-photo-signature-guidelines
 * 4. ibps-sbi-bank-photo-signature-declaration-guide
 */

export const BLOG_BATCH_1 = [
  {
    slug: 'reduce-image-size-to-20kb-50kb-100kb',
    title: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring',
    metaDescription:
      'Step-by-step guide to compressing passport photos, signatures, and scanned certificates under 20KB, 50KB, or 100KB for Indian govt exams and job portals without making them unreadable.',
    category: 'Govt Exams',
    publishedDate: '2026-10-12',
    updatedDate: '2026-12-05',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why shrinking a 4 MB phone photo straight to 20 KB ruins sharpness—and the exact crop-resize-compress sequence that keeps faces and signatures crisp.',
    relatedTools: [
      { title: 'Image Compressor', path: '/compress-image', desc: 'Target 20 KB, 50 KB, 100 KB or 200 KB in-browser.' },
      { title: 'Custom Image Resizer', path: '/image-resizer', desc: 'Adjust pixel width and height before compressing.' },
      { title: 'Govt Exam Photo Resizer', path: '/govt-exam-photo-resizer', desc: 'Combine exam presets with KB limits in one step.' },
    ],
    sections: [
      {
        heading: 'Why online portals are so strict about 20KB, 50KB, and 100KB limits',
        paragraphs: [
          'If you have ever filled an Indian recruitment form, university admission application, or scholarship portal at midnight, you have probably hit the familiar red error message: "File size must be between 20 KB and 50 KB." Modern smartphone cameras shoot 12-megapixel or 50-megapixel photos that easily weigh 3 MB to 8 MB each—roughly sixty to two hundred times larger than what a portal allows.',
          'Government recruitment servers receive lakhs of applications during peak weeks. Capping photos at 20–50 KB and signatures at 10–20 KB keeps server storage manageable, speeds up admit card generation, and makes thumbnails render fast inside exam centre attendance sheets. Understanding how file size actually works helps you meet those limits cleanly instead of submitting a muddy, unreadable square.',
        ],
      },
      {
        heading: 'The golden 3-step sequence: Crop → Resize → Compress',
        paragraphs: [
          'The single biggest mistake applicants make is throwing a raw 4000 × 3000 pixel photo straight into a compressor and dragging the quality slider down to 5%. At that extreme setting, JPEG blocks wipe out facial features and turn signature strokes into faint grey dust. Follow this three-step sequence instead:',
        ],
        steps: [
          {
            title: 'Crop away wasted background first',
            desc: 'Remove extra wall, desk, sky, or shoulder margin around your face or signature. Every unused pixel consumes file weight that should go toward preserving your face or ink strokes.',
          },
          {
            title: 'Resize pixel dimensions to a sensible target',
            desc: 'For a 20 KB signature, dimensions around 140 × 60 px to 300 × 120 px hold plenty of detail. For a 20–50 KB passport photo, aim near 200 × 230 px up to 350 × 450 px (unless the official notification specifies an exact pixel range).',
          },
          {
            title: 'Compress gently to the middle of the KB window',
            desc: 'Instead of landing right on 49.9 KB or 19.9 KB, aim slightly below the ceiling—around 16–18 KB for a 20 KB cap, 35–42 KB for a 50 KB cap, and 75–88 KB for a 100 KB cap. That gives room for decimal vs binary KB rounding.',
          },
        ],
      },
      {
        heading: '1000 bytes vs 1024 bytes: why a "19.8 KB" file sometimes gets rejected',
        paragraphs: [
          'Windows File Explorer, Android Gallery, macOS Finder, and web upload validators do not always agree on what "1 KB" means. Some count decimal kilobytes (1 KB = 1,000 bytes), while others count binary kibibytes (1 KB = 1,024 bytes). A file that displays as 19.5 KB on your computer might measure 20,050 bytes on a strict portal validator that rejects anything above 20,000 bytes.',
          'Leaving a small safety buffer solves this completely. If the allowed range is 10 KB to 20 KB, target 14 KB to 17 KB. If the allowed range is 20 KB to 50 KB, target 30 KB to 42 KB. You stay comfortably clear of both the floor and the ceiling.',
        ],
        table: {
          headers: ['Portal Limit', 'Safe Target Window', 'Suggested Format', 'Practical Pixel Range'],
          rows: [
            ['10 KB – 20 KB (Signatures)', '14 KB – 17 KB', 'JPG / JPEG', 'Check notice (often ~140×60 to 300×120 px)'],
            ['20 KB – 50 KB (Passport Photos)', '32 KB – 42 KB', 'JPG / JPEG', 'Check notice (often ~200×230 to 350×450 px)'],
            ['50 KB – 100 KB (Declarations / IDs)', '70 KB – 88 KB', 'JPG / JPEG', 'Check notice (often ~600×300 to 800×400 px)'],
            ['100 KB – 200 KB (Postcard / Scans)', '130 KB – 175 KB', 'JPG / JPEG', 'Check notice (often ~600×900 px or A4 scan)'],
          ],
        },
      },
      {
        heading: 'Choosing the right file format: JPG vs PNG vs WebP',
        paragraphs: [
          'File format has a massive impact on KB size. PNG uses lossless compression, which is brilliant for crisp UI screenshots and transparent logos—but terrible for camera photographs. A passport photo saved as PNG at 350 × 450 pixels can easily hit 250 KB, whereas the exact same photo saved as JPG looks virtually identical at 35 KB.',
          'For almost every Indian government exam form and job portal, JPG/JPEG is mandatory anyway. WebP is ideal for blogs and websites where you want fast loading speed, though older recruitment portals still reject .webp uploads. Always confirm the accepted file extensions right next to the upload button.',
        ],
      },
      {
        heading: 'How to reduce signature photos without losing ink clarity',
        paragraphs: [
          'Phone cameras often capture paper shadows, warm yellow bulb tints, and soft out-of-focus edges. Those noisy grey pixels consume half of your tiny 10–20 KB budget. Before compressing a signature, place the sheet flat near a bright daytime window (no direct flash), use a bold black gel or ballpoint pen on blank unruled white paper, and shoot straight down from above.',
          'Once you have a clean shot, crop tightly leaving a tiny white border around the letters, run it through the Background Remover if the paper looks dull grey, and finally compress inside the Image Compressor using the Under 20 KB preset.',
        ],
      },
      {
        heading: 'Doing it safely on your own phone or laptop',
        paragraphs: [
          'Because passport photos, scanned signatures, and Aadhaar/PAN copies are sensitive identity files, avoid uploading them to random websites that run server-side conversion or store files in temporary cloud buckets. On OmniTasker, the Image Compressor, Image Resizer, and Govt Exam Photo Resizer run strictly inside your browser using HTML5 Canvas and client-side JavaScript—zero bytes leave your device.',
          'Also note that re-encoding a photo through browser Canvas strips hidden EXIF metadata such as GPS location and camera serial info, reducing file weight slightly while protecting your privacy.',
        ],
      },
      {
        heading: 'Quick troubleshooting checklist if your compressed file still fails',
        paragraphs: [
          'When a portal rejects your resized file, run through these four fast checks before starting over:',
        ],
        bullets: [
          'Check the actual file extension: some phones save photos as .heic or .png, and merely renaming .png to .jpg without re-encoding will fail portal validators.',
          'Confirm both minimum and maximum limits: an overly clean signature can drop to 7 KB, which triggers rejection on a 10–20 KB upload field.',
          'Remove spaces or special characters from the filename: use photo.jpg or signature.jpg instead of "WhatsApp Image 2026-10-12 at 11.42.01 (1).jpeg".',
          'Check pixel aspect ratio: a vertical signature box cannot fit a wide horizontal signature properly unless re-cropped to match the requested proportions.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my file look blurry when I compress it under 20 KB?',
        a: 'Because you likely kept the original high pixel dimensions (for example 2000×2500 px) while crushing JPEG quality. Crop excess background first and resize pixel dimensions down to match the portal’s guidance before compressing to 20 KB.',
      },
      {
        q: 'What if my compressed signature is 8 KB when the portal needs 10–20 KB?',
        a: 'Increase dimensions slightly (for example from 140×60 px to 280×120 px with the same aspect ratio) or raise the quality slider inside the Image Compressor so the byte size rises neatly into the 13–17 KB range.',
      },
      {
        q: 'Does changing the file extension from .png to .jpg reduce file size?',
        a: 'No. Renaming does not re-encode the file and breaks upload validators that check real file headers. Always export properly as JPEG using an image converter or resizer.',
      },
      {
        q: 'Is it safe to compress my Aadhaar scan or signature in a browser tool?',
        a: 'Yes, when the tool processes files strictly client-side. On OmniTasker, compression happens locally in your browser memory without uploading anything to a server.',
      },
      {
        q: 'How do I check exact file size in bytes on Windows or Android?',
        a: 'On Windows, right-click the file and open Properties to view "Size" in bytes. On Android, open your Files app, tap the three-dot menu beside the image, and choose File Info or Details.',
      },
    ],
  },

  {
    slug: 'ssc-cgl-chsl-photo-signature-requirements',
    title: 'SSC CGL & CHSL Photo and Signature Requirements: Practical Upload Guide',
    metaDescription:
      'Practical guide to SSC CGL, CHSL, MTS, and GD photo and signature rules on ssc.gov.in—covering live photo capture, signature ink rules, KB limits, and how to avoid rejection.',
    category: 'Govt Exams',
    publishedDate: '2026-10-16',
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://ssc.gov.in/',
    officialLabel: 'ssc.gov.in',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Navigating ssc.gov.in live photo capture, clean running-hand signatures, and the exact checks that save SSC candidates from application rejection.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Prepare clean SSC signatures within KB limits.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Clean dull paper shadows behind scanned signatures.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Fine-tune JPG files strictly between 10 KB and 20 KB.' },
    ],
    sections: [
      {
        heading: 'How SSC application uploads changed on the new ssc.gov.in portal',
        paragraphs: [
          'The Staff Selection Commission (SSC) conducts some of India’s largest recruitment drives—CGL, CHSL, MTS, CPO, GD Constable, and Junior Engineer. After migrating applications to the redesigned ssc.gov.in portal, SSC introduced live photograph capture via webcam or the official mySSC mobile app for many recruitment notices, instead of letting candidates upload studio JPGs.',
          'Because SSC updates upload procedures notice by notice, your first step for any exam should always be downloading the official Notification PDF from ssc.gov.in and reading the "Application Form / Photograph & Signature" annexure. Treat any blog table or preset (including ours) as a helpful starting point, not a substitute for the live notice.',
        ],
      },
      {
        heading: 'Live photograph capture tips (when required on ssc.gov.in)',
        paragraphs: [
          'Live capture fails most often because of poor room lighting, tilted phone angles, or cluttered backgrounds. Candidates wearing spectacles also hit sudden rejection warnings due to glare bouncing off lenses.',
          'Set up cleanly before opening the capture box:',
        ],
        bullets: [
          'Stand directly in front of a plain white or very light-coloured wall with light hitting your face evenly from the front (avoid sitting with a bright window behind you).',
          'Remove spectacles, caps, masks, and earphones so both ears and your full face remain clearly visible.',
          'Hold the phone camera at eye level (or place it steady on a stack of books) and look straight into the lens with a neutral expression.',
          'Ensure both shoulders sit inside the preview frame and the image is not blurred by shaky hands or low-light noise.',
        ],
      },
      {
        heading: 'Signature rules: the most common reason SSC forms fail',
        paragraphs: [
          'Unlike live photos, signatures are still uploaded as scanned JPEG files—and they remain one of the biggest stumbling blocks for SSC applicants. Always verify the exact dimension and KB rule printed in your exam notification; in recent SSC cycles, signatures have typically been requested in JPG/JPEG format, around 10 KB to 20 KB, with horizontal landscape proportions (commonly 4.0 cm × 2.0 cm or 6.0 cm × 2.0 cm depending on the specific notice).',
          'Equally important are the visual rules enforced during scrutiny:',
        ],
        bullets: [
          'Sign in natural running handwriting using black or dark blue ink on plain, unruled white A4 paper.',
          'Never write your signature in all CAPITAL / BLOCK letters—SSC explicitly warns that block-letter signatures or tiny illegible scribbles can be rejected.',
          'Photograph the signature in even daylight directly from above so the box is not skewed like a trapezoid.',
          'Keep a small white margin around the letters; do not crop through the tall loops of your signature.',
        ],
      },
      {
        heading: 'Step-by-step: preparing your SSC signature cleanly',
        steps: [
          {
            title: 'Write 3–4 clean copies on plain white paper',
            desc: 'Pick the neatest, boldest signature written with a smooth black pen. Avoid thin ball pens that turn invisible once resized.',
          },
          {
            title: 'Capture straight-on without flash',
            desc: 'Stand near a window during daytime so your phone shadow does not fall across the ink. Turn off camera flash to avoid shiny white hotspots.',
          },
          {
            title: 'Clean grey paper tint if needed',
            desc: 'If the paper looks yellowish or dull grey, pass it through OmniTasker’s Background Remover to brighten the background to crisp white before resizing.',
          },
          {
            title: 'Resize and target the middle of the KB range',
            desc: 'Use the Govt Exam Photo & Signature Resizer to match the horizontal aspect ratio listed in your official SSC notification and target roughly 14–17 KB if the cap is 10–20 KB.',
          },
          {
            title: 'Preview at normal zoom before submitting',
            desc: 'Open the downloaded JPG and check every stroke. If it looks jagged or broken, adjust slightly from the original scan rather than re-compressing twice.',
          },
        ],
      },
      {
        heading: 'What to do if a notice still asks for an uploaded passport photo',
        paragraphs: [
          'Certain regional, departmental, or special SSC notices occasionally allow standard scanned passport uploads. Where permitted, check the exact pixel/cm and KB specifications in that specific PDF (historically 3.5 cm × 4.5 cm, 20 KB to 50 KB, JPG format, plain light background, taken within the last three months). Also verify whether the notice asks for a plain photo or a dated photo—never add extra text overlays unless explicitly instructed.',
        ],
      },
      {
        heading: 'Before clicking Final Submit: 3-minute verification habit',
        paragraphs: [
          'Always download the preview PDF of your submitted SSC application and zoom into your photo and signature boxes. Confirm the signature is right-side up (not rotated 90 degrees sideways), clearly legible, and matches the signature style you will actually use on the exam hall attendance sheet. Keep a copy of that exact JPG file saved in your Google Drive or email drafts so you can reuse it cleanly for future SSC cycles.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I wear spectacles during SSC live photo capture?',
        a: 'No—SSC advises removing spectacles, caps, and masks during live photo capture because lens glare and covered ears are common reasons for rejection.',
      },
      {
        q: 'What if my SSC signature is rejected for being "blurred" or "miniature"?',
        a: 'Write the signature slightly larger and darker with a black pen on blank white paper, crop out excess blank space around it, and re-export inside the required landscape aspect ratio and KB window.',
      },
      {
        q: 'Are capital-letter signatures allowed in SSC CGL or CHSL?',
        a: 'No. SSC notices specifically warn against signatures written entirely in capital/block letters. Use your regular running handwriting.',
      },
      {
        q: 'Where can I confirm the exact current SSC specification?',
        a: 'Always download the latest official Notification PDF from https://ssc.gov.in/ and read the photograph and signature instructions section for that specific exam year.',
      },
      {
        q: 'Why does ssc.gov.in reject my signature even at 15 KB?',
        a: 'Double-check that the file is a real JPG/JPEG (not PNG renamed to .jpg), that the width-to-height ratio matches the notice instructions, and that the filename contains no special characters.',
      },
    ],
  },

  {
    slug: 'upsc-otr-photo-signature-guidelines',
    title: 'UPSC OTR Photo & Signature Guidelines: Avoiding Common Upload Errors',
    metaDescription:
      'Clear checklist for UPSC Civil Services, NDA, CDS, and OTR photo and signature uploads—white background, clarity tips, Name & Date rules, and verifying the official notice.',
    category: 'Govt Exams',
    publishedDate: '2026-10-20',
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://upsconline.nic.in/',
    officialLabel: 'upsconline.nic.in',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'How to prepare a crisp square UPSC photograph and signature without getting stuck in OTR validation loops or risking rejection over Name & Date rules.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Square framing, optional Name & Date strip, and KB tuning.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Switch off-white wall shots to clean plain white.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Compress supporting ID/certificate PDFs for UPSC uploads.' },
    ],
    sections: [
      {
        heading: 'Why UPSC updated its photograph and signature rules',
        paragraphs: [
          'The Union Public Service Commission (UPSC) handles Civil Services (IAS/IPS/IFS), NDA, CDS, CAPF, Engineering Services, and several other national examinations through its One Time Registration (OTR) portal at upsconline.nic.in. In recent exam cycles, UPSC tightened visual standards so candidate identity can be verified unambiguously from online form submission all the way to the personality test.',
          'Because UPSC periodically updates exact wording around Name & Date stamps, triple vertical signatures, photo age (for example taken within the last 10 days), and live-photo capture, always read the latest official notification PDF published on upsc.gov.in or upsconline.nic.in before final submission.',
        ],
      },
      {
        heading: 'Typical UPSC photo checklist (always verify your cycle’s PDF)',
        paragraphs: [
          'Across recent UPSC notifications, the portal has typically expected clear square JPG photographs—commonly between 350 × 350 pixels and 1000 × 1000 pixels, and 20 KB to 200 KB (some exam windows note up to 300 KB; always verify your active notice), alongside a live webcam/QR photograph capture cross-check on upsconline.nic.in. Keep these fundamentals right regardless of small pixel updates:',
        ],
        bullets: [
          'Plain white background with no patterned curtains, studio gradients, or harsh shadows behind your ears.',
          'Face occupying roughly three-quarters of the photograph height, looking straight at the camera with natural expression.',
          'Wear normal clothes matching your usual appearance; avoid sunglasses, tinted glasses, caps, or heavy filters/beauty smoothing.',
          'Check whether your cycle requires your Name and the Date on which the photograph was taken printed clearly at the bottom.',
        ],
      },
      {
        heading: 'Should you include Name and Date of Photo (DoP) on a UPSC photo?',
        paragraphs: [
          'Recent UPSC Civil Services notices introduced the requirement to show the candidate’s name and the exact date the photograph was taken on a clean strip below the portrait, confirming the photo was recent. However, always check whether the specific notification you are applying under asks for that strip—and verify the spelling of your name matches your Class 10 matriculation certificate exactly.',
          'On OmniTasker’s Govt Exam Photo & Signature Resizer, the Name & Date strip is completely optional: toggle it on only when required, use a neat DD-MM-YYYY date matching the day you took the photo, and keep the font crisp black on a pure white strip.',
        ],
      },
      {
        heading: 'Preparing your UPSC signature (and triple-signature rule if applicable)',
        paragraphs: [
          'Under UPSC’s triple signature rule on upsconline.nic.in, sign your name three times vertically (one below the other, with clear spacing) on plain white unlined paper using a black ink pen, scan all three into one JPG/JPEG file named signature.jpg, and keep it between 20 KB and 100 KB at 350 to 500 pixels. Always verify the exact active instruction box on upsconline.nic.in before uploading.',
          'Do not rush this step with a fading blue pen or ruled notebook page. A clean, dark black ink scan resized cleanly within the portal’s pixel and KB bounds stays sharp even when printed on admit cards and attendance sheets.',
        ],
      },
      {
        heading: 'Step-by-step preparation workflow',
        steps: [
          {
            title: 'Take a fresh daytime portrait against a white wall',
            desc: 'Use normal rear camera mode (no portrait blur filters) and keep the camera slightly above chin level at eye height.',
          },
          {
            title: 'Clean background if the wall looks grey',
            desc: 'If shadows give your wall a cream or grey tint, use the Background Remover tool to place your cutout on pure #FFFFFF white.',
          },
          {
            title: 'Resize into a square JPG with optional Name & Date strip',
            desc: 'Open OmniTasker’s Govt Exam Photo & Signature Resizer, pick the UPSC preset, check whether Name & Date is requested in your notice, and export cleanly.',
          },
          {
            title: 'Prepare supporting ID PDF neatly',
            desc: 'Keep your chosen photo ID card (Aadhaar, PAN, Passport, Voter ID, or Driving Licence) clear, straight, and under the portal’s PDF KB limit using our PDF Compressor if needed.',
          },
        ],
      },
      {
        heading: 'Keep an original backup folder for the entire exam year',
        paragraphs: [
          'UPSC processes span Prelims, Mains (DAF), and Interview—often over twelve months. Save a dated folder containing your original uncropped portrait, the final uploaded JPG photo, the final uploaded signature JPG, and the exact PDF copy of your Photo ID card. That prevents mismatches during later verification stages.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I reuse a two-year-old passport photo for UPSC?',
        a: 'No—UPSC notifications strictly require a recent photograph (often specifying taken within 10 days before the start of the application window). Always check the exact photo age requirement in the official notice.',
      },
      {
        q: 'What if I normally wear prescription spectacles?',
        a: 'Read the active notification PDF carefully. If spectacles are allowed, make sure there is zero flash glare hiding your eyes and that frames are not tinted. When in doubt, capture the photo clearly without glare or glasses.',
      },
      {
        q: 'Why does the portal say "image dimensions out of range"?',
        a: 'Check both width and height in pixels (for example, UPSC commonly expects square dimensions inside a min–max range like 350×350 to 1000×1000 px). Use exact pixel dimensions inside OmniTasker’s resizer rather than relying only on KB size.',
      },
      {
        q: 'Is my Name & Date photo processed privately?',
        a: 'Yes. OmniTasker adds the Name and Date strip and compresses the JPG locally inside your browser using HTML5 Canvas. No photo or personal detail is uploaded to any server.',
      },
      {
        q: 'Where do I verify the latest official UPSC instructions?',
        a: 'Always check the official notification PDF on https://upsc.gov.in/ and the live upload instructions on https://upsconline.nic.in/.',
      },
    ],
  },

  {
    slug: 'ibps-sbi-bank-photo-signature-declaration-guide',
    title: 'IBPS & SBI Bank Exam Upload Guide: Photo, Signature, Thumb & Declaration',
    metaDescription:
      'Complete preparation guide for IBPS PO, Clerk, RRB, and SBI application uploads—photo, signature, left thumb impression, and handwritten declaration rules with official links.',
    category: 'Govt Exams',
    publishedDate: '2026-10-25',
    updatedDate: '2026-12-20',
    lastVerified: 'December 2026',
    officialUrl: 'https://www.ibps.in/',
    officialLabel: 'ibps.in / sbi.co.in',
    author: 'OmniTasker',
    readTime: '7 min read',
    excerpt:
      'Banking forms require four separate image uploads with different sizes and strict ink rules. Here is how to prepare every single one accurately.',
    relatedTools: [
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Presets for IBPS photo, signature, thumb impression & declaration.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Dial in 10–20 KB, 20–50 KB, and 50–100 KB targets cleanly.' },
      { title: 'Background Remover', path: '/background-remover', desc: 'Brighten paper backgrounds on declarations and signatures.' },
    ],
    sections: [
      {
        heading: 'Why banking exam forms feel trickier than other exams',
        paragraphs: [
          'Unlike exams that ask only for a photo and signature, IBPS (PO, Clerk, RRB, SO) and SBI recruitment portals typically require four distinct image uploads in one sitting: a passport photograph, a running-hand signature, a left thumb impression, and a handwritten declaration in English. Each file has its own preferred dimensions, KB window, and ink/paper instructions.',
          'Always verify the current year’s official notification PDF on ibps.in or sbi.co.in/careers before uploading—especially the exact sentence wording for the handwritten declaration, because even a single skipped line or wrong phrase can create problems during document verification.',
        ],
      },
      {
        heading: 'Overview of the 4 standard banking upload slots',
        paragraphs: [
          'Here are the commonly published specifications across recent IBPS and SBI notifications. Always confirm against the active notification PDF for your exam:',
        ],
        table: {
          headers: ['Upload Slot', 'Common Dimensions', 'Common File Size', 'Key Rules'],
          rows: [
            ['Photograph', '200 × 230 px (4.5 × 3.5 cm)', '20 KB – 50 KB', 'JPG/JPEG, recent colour photo, plain light/white background.'],
            ['Signature', '140 × 60 px', '10 KB – 20 KB', 'Black ink on white paper. No CAPITAL letters.'],
            ['Left Thumb Impression', '240 × 240 px (3 × 3 cm)', '20 KB – 50 KB', 'Black or blue ink on clean white paper, not smudged.'],
            ['Handwritten Declaration', '800 × 400 px (10 × 5 cm)', '50 KB – 100 KB', 'Black ink in candidate’s own English handwriting (no all caps).'],
          ],
        },
      },
      {
        heading: 'Getting the Left Thumb Impression clean (without smudging)',
        paragraphs: [
          'Candidates often press their thumb too hard into an over-inked stamp pad, creating a solid black oval where ridges disappear completely. Instead, tap your left thumb lightly on the ink pad once, blot off excess ink on a spare piece of scrap paper, and then roll/press gently onto clean white A4 paper.',
          'Make 4–5 impressions side by side and photograph only the sharpest one where swirl lines are clearly visible. If your notification specifies an exception for candidates who do not have a left thumb, follow the exact alternative instruction stated in that PDF.',
        ],
      },
      {
        heading: 'How to write and scan the Handwritten Declaration',
        paragraphs: [
          'Copy the exact declaration wording directly from the current year’s official IBPS or SBI notification PDF—do not rely on memory or an old coaching WhatsApp forward. Write it neatly on plain unruled white paper in your own handwriting using black ink, in normal sentence case (never all capital letters).',
          'Because the declaration contains a full paragraph, squeezing it carelessly into 800 × 400 pixels from a dim phone photo makes words fuzzy. Use bright natural daylight, keep the camera flat and parallel to the paper, crop tightly around the paragraph margins, and compress to roughly 70–88 KB so text stays sharp under the 100 KB ceiling.',
        ],
      },
      {
        heading: 'Step-by-step workflow for stress-free IBPS/SBI submission',
        steps: [
          {
            title: 'Check the exact wording & specs in the notification PDF',
            desc: 'Confirm the active exam’s declaration text, KB limits, and whether live webcam capture is also active for your cycle.',
          },
          {
            title: 'Prepare all four files in one folder first',
            desc: 'Name them clearly: ibps-photo.jpg, ibps-signature.jpg, ibps-thumb.jpg, and ibps-declaration.jpg.',
          },
          {
            title: 'Resize each item using matching presets',
            desc: 'Run each file through OmniTasker’s Govt Exam Photo & Signature Resizer under the IBPS & SBI Bank category, keeping each file comfortably in the middle of its KB range.',
          },
          {
            title: 'Inspect every upload box inside the portal preview',
            desc: 'Before paying the exam fee, double-check that you did not accidentally swap the signature and thumb files or upload the declaration sideways.',
          },
        ],
      },
      {
        heading: 'Common mistakes that cost candidates precious time',
        bullets: [
          'Uploading the declaration written by a friend or family member—it must be strictly in the candidate’s own handwriting.',
          'Signing in capital letters or writing the declaration in all capital letters.',
          'Taking the declaration photo on lined notebook paper, which lowers readability and looks untidy.',
          'Using a dark mobile photo where the page background looks brown, eating up KB budget and hurting contrast.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I use blue ink for the IBPS signature or handwritten declaration?',
        a: 'Recent IBPS and SBI notifications specify black ink on white paper for both the signature and handwritten declaration. Follow black ink unless your active notification explicitly permits blue ink.',
      },
      {
        q: 'Should I use a different photo for IBPS Prelims and Mains?',
        a: 'Use the same recent photograph you uploaded in your application for your call letters, and keep extra printed copies of that exact photo ready for exam day and interviews.',
      },
      {
        q: 'My handwritten declaration is readable only at 110 KB—how do I bring it under 100 KB?',
        a: 'Crop out excess blank white paper around the paragraph, brighten the background slightly so shadows turn pure white, and compress gently to 80–90 KB in the Image Compressor.',
      },
      {
        q: 'Where do I verify the exact handwritten declaration sentence?',
        a: 'Always copy it word-for-word from the official notification PDF on https://www.ibps.in/ or https://sbi.co.in/web/careers.',
      },
      {
        q: 'Does OmniTasker save my thumb impression or signature?',
        a: 'No. Every crop, resize, and compression runs locally inside your browser tab with zero server uploads.',
      },
    ],
  },
]


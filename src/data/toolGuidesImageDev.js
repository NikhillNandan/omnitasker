/**
 * Rich, original en-IN editorial content for the 6 Image, Govt Exam & Developer tools.
 * Note on exam specifications: we never invent unverified specs; where official boards
 * update rules between cycles (such as live photo capture or revised dimensions),
 * we explicitly advise checking the latest official notification and link directly
 * to the official website.
 */

export const TOOL_GUIDES_IMAGE_DEV = {
  'govt-exam-photo-resizer': {
    id: 'govt-exam-photo-resizer',
    path: '/govt-exam-photo-resizer',
    title: 'Govt Exam Photo & Signature Resizer – UPSC, SSC, GATE, IBPS, NEET | OmniTasker',
    description:
      'Resize passport photo and signature for UPSC, SSC, GATE, IBPS, SBI, NEET, PAN & Indian Passport forms. Auto-fits KB limits right in your browser with zero uploads.',
    keywords:
      'govt exam photo resizer, upsc photo resizer, ssc signature resizer, gate photo signature resize, ibps photo size, neet postcard photo resizer, india exam photo kb reducer',
    overviewHeading: 'Get exam photos and signatures accepted on the first try',
    overviewParagraphs: [
      'Every year, thousands of Indian students and job applicants lose hours at cyber cafés—or worse, face application rejection—because a scanned photo was 54 KB instead of under 50 KB, or a signature image had the wrong width-to-height ratio. Each recruitment board enforces its own rules for file format, pixel dimensions, background colour, and KB size.',
      'OmniTasker’s Govt Exam Photo & Signature Resizer combines cropping, exact pixel resizing, optional candidate Name & Date of Photo (DoP) stamping, and target-KB JPEG compression inside one browser tab. You choose a preset for your exam or enter custom numbers straight from the notification PDF, preview the result, and download a ready-to-upload JPG.',
      'Everything happens locally on your phone or laptop—your photograph, signature, and thumb impression never upload to an external server.',
    ],
    whoIsItFor: [
      'UPSC, SSC, State PSC, and Railways candidates preparing OTR or application uploads.',
      'Engineering and medical aspirants registering for GATE, JEE Main, NEET UG, and CAT.',
      'Banking candidates uploading photo, signature, left thumb impression, and handwritten declaration for IBPS/SBI.',
      'Citizens applying online for PAN card corrections or Passport Seva appointments.',
    ],
    stepsHeading: 'How to resize your photo or signature for an exam form',
    steps: [
      {
        title: 'Pick your exam preset (or double-check the notification)',
        desc: 'Select a board category and preset such as UPSC, SSC, GATE, IBPS, NEET, or PAN. Always confirm the exact KB and pixel numbers in the latest official notification PDF for your exam cycle.',
      },
      {
        title: 'Upload a clear, well-lit photo or signature',
        desc: 'Drop a front-facing passport photo against a plain light/white wall, or a clean black-ink signature photographed straight-on on unruled white paper.',
      },
      {
        title: 'Adjust framing and optional Name/Date strip',
        desc: 'Center your face neatly (avoid cutting off the top of the head or ears). Only add the Name and Date of Photo (DoP) strip when your official exam notification specifically requests it.',
      },
      {
        title: 'Download and inspect the final JPG',
        desc: 'Save the resized JPG, check its file size in KB, and zoom in to verify your face or ink strokes stay crisp and free from heavy compression blocks.',
      },
    ],
    examSections: [
      {
        name: 'UPSC (Civil Services, NDA, CDS, OTR)',
        officialLabel: 'upsc.gov.in / upsconline.nic.in',
        officialUrl: 'https://upsconline.nic.in/',
        lastVerified: 'December 2026',
        summary:
          'UPSC uses One Time Registration (OTR) at upsconline.nic.in and enforces strict photo clarity rules, a live photo capture cross-check on newer applications, and a triple-vertical signature upload. Exact pixel/KB ceilings and Name & Date instructions can vary by exam advertisement, so always check the official notification before uploading.',
        rows: [
          {
            doc: 'Photograph',
            dimensions: 'Typically 350×350 to 1000×1000 px (verify active notice)',
            size: 'Typically 20 KB – 200 KB (some windows up to 300 KB)',
            notes: 'JPG/JPEG. Plain white background, face ~75% of frame, plus live webcam/QR photo capture when prompted. Add Name & Date strip only when the notice requires it.',
          },
          {
            doc: 'Signature (Triple Signature Rule)',
            dimensions: 'Typically 350 to 500 px (named signature.jpg)',
            size: 'Typically 20 KB – 100 KB (verify active notice)',
            notes: 'JPG/JPEG. Sign 3 times vertically in black ink on plain white unlined paper in one clear image.',
          },
        ],
      },
      {
        name: 'SSC (CGL, CHSL, MTS, GD, CPO)',
        officialLabel: 'ssc.gov.in',
        officialUrl: 'https://ssc.gov.in/',
        lastVerified: 'December 2026',
        summary:
          'On ssc.gov.in, SSC uses live photograph capture via webcam or mobile app (no studio JPG upload for standard notices). Signatures are still uploaded as JPG/JPEG files. Always verify the specific Notice of Examination PDF for your exam cycle.',
        rows: [
          {
            doc: 'Photograph',
            dimensions: 'Live capture via webcam/mobile on ssc.gov.in (no pre-saved photo upload)',
            size: 'Captured directly in portal',
            notes: 'Plain light background, frontal lighting, no cap, mask, or dark glasses/spectacles.',
          },
          {
            doc: 'Signature',
            dimensions: 'Typically 6.0 × 2.0 cm or 4.0 × 2.0 cm depending on notice PDF',
            size: 'Typically 10 KB – 20 KB (strictly enforced)',
            notes: 'JPG/JPEG. Black or dark blue ballpoint ink on unruled white paper; running handwriting only (capital-letter signatures rejected).',
          },
        ],
      },
      {
        name: 'GATE 2027 (IIT Madras)',
        officialLabel: 'gate2027.iitm.ac.in',
        officialUrl: 'https://gate2027.iitm.ac.in/',
        lastVerified: 'December 2026',
        summary:
          'GATE 2027 is organised by IIT Madras (gate2027.iitm.ac.in). Unlike portals focused purely on tiny KB limits, GATE enforces strict pixel ranges, aspect ratios, and face/signature frame coverage. Always check the current year’s official brochure.',
        rows: [
          {
            doc: 'Photograph',
            dimensions: '200×260 px min to 530×690 px max (W:H ratio 0.66–0.89; 3.5×4.5 cm)',
            size: '5 KB – 600 KB',
            notes: 'JPEG/JPG. Plain white background, face covering 60–70% of frame; no sunglasses or caps (clear prescription glasses allowed only without glare).',
          },
          {
            doc: 'Signature',
            dimensions: '250×80 px min to 580×180 px max (H:W 1:R, R = 2.75–3.75)',
            size: '3 KB – 300 KB',
            notes: 'JPEG/JPG. Black or dark blue ink on plain white background; signature fills 70–80% of cropped frame. No all-caps or initials.',
          },
        ],
      },
      {
        name: 'IBPS & SBI Bank Exams (PO, Clerk, RRB, SO)',
        officialLabel: 'ibps.in / sbi.co.in',
        officialUrl: 'https://www.ibps.in/',
        lastVerified: 'December 2026',
        summary:
          'IBPS and SBI notifications require four separate scanned uploads (photograph, signature, left thumb impression, and English handwritten declaration) plus live photo capture on online portals. Always copy the exact handwritten declaration sentence from the active year’s PDF on ibps.in or sbi.co.in/web/careers.',
        rows: [
          {
            doc: 'Photograph',
            dimensions: 'Preferred 200 × 230 px (4.5 × 3.5 cm)',
            size: 'Typically 20 KB – 50 KB',
            notes: 'JPG/JPEG. Light/white background, recent colour photo (plus live capture during online registration).',
          },
          {
            doc: 'Signature',
            dimensions: 'Preferred 140 × 60 px',
            size: 'Typically 10 KB – 20 KB',
            notes: 'JPG/JPEG. Black ink on white paper; capital-letter signatures rejected.',
          },
          {
            doc: 'Left Thumb Impression',
            dimensions: 'Preferred 240 × 240 px (3 × 3 cm @ 200 DPI)',
            size: 'Typically 20 KB – 50 KB',
            notes: 'JPG/JPEG. Black or blue stamp pad on white paper, no smudges.',
          },
          {
            doc: 'Handwritten Declaration',
            dimensions: 'Preferred 800 × 400 px (10 × 5 cm @ 200 DPI)',
            size: 'Typically 50 KB – 100 KB',
            notes: 'JPG/JPEG. English, candidate’s own handwriting in black ink (not all caps). Copy exact wording from active IBPS/SBI notice.',
          },
        ],
      },
      {
        name: 'NEET UG & JEE Main (NTA)',
        officialLabel: 'nta.ac.in',
        officialUrl: 'https://www.nta.ac.in/',
        lastVerified: 'December 2026',
        summary:
          'NTA releases fresh Information Bulletins for each NEET UG and JEE Main session. Note that recent bulletins list signatures at 10–100 KB (up from older 4–30 KB cycles), and NEET UG requires physical 4"×6" postcard prints pasted onto the Admit Card proforma—always verify the active session bulletin.',
        rows: [
          {
            doc: 'Passport Photograph',
            dimensions: 'Check active bulletin (white background, ~80% face with ears visible)',
            size: 'Typically 10 KB – 200 KB',
            notes: 'JPG/JPEG. Colour or B&W (colour recommended), no masks or tinted glasses.',
          },
          {
            doc: 'Postcard Photo (NEET UG)',
            dimensions: '4" × 6" physical colour print (10.16 × 15.24 cm)',
            size: 'Keep print-ready high-res copy',
            notes: 'Check bulletin for admit card proforma pasting rules (and whether digital upload is requested in your cycle).',
          },
          {
            doc: 'Signature',
            dimensions: 'Check active bulletin',
            size: 'Typically 10 KB – 100 KB (verify active bulletin)',
            notes: 'JPG/JPEG. Black or blue ink on plain white paper.',
          },
          {
            doc: 'Left-Hand Thumb (NEET UG)',
            dimensions: 'Check active bulletin',
            size: 'Typically 50 KB – 200 KB (verify active bulletin)',
            notes: 'JPG/JPEG. Check active NTA bulletin for fingers/thumb requirements.',
          },
        ],
      },
      {
        name: 'PAN Card (NSDL Protean / UTIITSL) & Indian Passport',
        officialLabel: 'passportindia.gov.in',
        officialUrl: 'https://www.passportindia.gov.in/',
        lastVerified: 'December 2026',
        summary:
          'Protean (NSDL) and UTIITSL use different PAN upload dimensions and DPI targets. For Indian passports, Passport Seva adopted ICAO-aligned 35 × 45 mm (630 × 810 px) guidelines replacing the older 2"×2" square format. Always verify the exact text printed beside the upload button.',
        rows: [
          {
            doc: 'PAN Photo (NSDL / UTIITSL)',
            dimensions: 'NSDL: 3.5×2.5 cm (~197×276 px @200 DPI) | UTIITSL: 213×213 px @300 DPI',
            size: 'NSDL: up to 50 KB | UTIITSL: under 30 KB (check mode)',
            notes: 'JPEG/JPG. Plain white background; verify exact portal prompt.',
          },
          {
            doc: 'PAN Signature (NSDL / UTIITSL)',
            dimensions: 'NSDL: 4.5×2 cm (~354×157 px @200 DPI) | UTIITSL: ~400×200 to 531×236 px',
            size: 'NSDL: up to 50 KB | UTIITSL: under 60 KB (600 DPI B&W)',
            notes: 'JPEG/JPG. Black ink on white paper.',
          },
          {
            doc: 'Indian Passport Photo (ICAO)',
            dimensions: '35 × 45 mm (630 × 810 px)',
            size: 'Typically 10 KB – 250 KB',
            notes: 'JPEG. Plain white background, face 80–85%, neutral expression, NO spectacles.',
          },
        ],
      },
    ],
    tips: [
      'Always read the exact upload specification inside the current year’s official notification PDF before clicking final submit.',
      'Stand facing a window during daytime when clicking a photo against a plain white wall—natural light prevents harsh shadows behind your ears.',
      'Sign with a thick black gel or ballpoint pen on blank unruled A4 paper, crop tightly around the ink, and keep straight horizontal framing.',
      'Check file size in KB after downloading using your phone or computer’s File Info panel to confirm it sits comfortably inside the min–max window.',
    ],
    mistakes: [
      'Using an old photo with a coloured studio background when the portal specifically asks for plain white.',
      'Uploading a signature written in all CAPITAL / BLOCK letters (rejected by SSC, IBPS, and several boards).',
      'Applying a Name & Date stamp on exams that do not allow extra text inside the photo frame.',
      'Taking a photo of your signature on ruled notebook paper where horizontal lines confuse automated validators.',
    ],
    privacyText:
      'Your passport photo, personal signature, and thumb impression are sensitive identity items. OmniTasker processes every crop, pixel resize, text stamp, and KB compression entirely inside your browser using HTML5 Canvas. Nothing is uploaded, stored, or shared with any remote server.',
    faqHeading: 'Frequently asked questions about exam photo & signature resizing',
    faqs: [
      {
        q: 'Are these exam presets guaranteed to match the latest notification?',
        a: 'Recruitment boards update rules frequently (for example, SSC moving to live photo capture and UPSC updating OTR dimensions). Our presets reflect commonly published standards, but you should always verify the exact dimensions and KB bounds against the latest official notification PDF for your exam.',
      },
      {
        q: 'Why does my signature still get rejected even when the KB size matches?',
        a: 'Check three common causes: the image might have the wrong width-to-height ratio, the file extension might be PNG instead of JPG, or the signature may be written in block capital letters or photographed on dark/ruled paper.',
      },
      {
        q: 'How do I make sure my photo file falls between 20 KB and 50 KB?',
        a: 'Enter your min and max KB targets (or choose a preset). OmniTasker iteratively adjusts JPEG compression quality locally until the byte size sits neatly between the lower and upper bounds.',
      },
      {
        q: 'Should I add my Name and Date of Photo to every exam photo?',
        a: 'No. Add the Name and Date strip only when the official notification for that specific exam instructs you to do so. Some portals ask for a clean photo with zero text overlay.',
      },
      {
        q: 'Can I turn a grey wall background white before resizing?',
        a: 'Yes. First run your photo through OmniTasker’s Background Remover to replace the wall with clean white (#FFFFFF), then bring the output back here to resize to exact pixels and KB.',
      },
      {
        q: 'Is it safe to upload my signature and passport photo here?',
        a: 'Yes. Everything executes 100% locally in your browser memory using Canvas APIs; zero bytes are transmitted to our servers.',
      },
    ],
    relatedTools: [
      {
        title: 'Background Remover',
        desc: 'Change dull or coloured photo backgrounds to plain white',
        path: '/background-remover',
      },
      {
        title: 'Image Compressor',
        desc: 'Hit exact KB caps like under 20 KB, 50 KB, or 100 KB',
        path: '/compress-image',
      },
      {
        title: 'Custom Image Resizer',
        desc: 'Resize any image using exact pixels, cm, mm, or inches',
        path: '/image-resizer',
      },
    ],
    relatedPosts: [
      {
        slug: 'ssc-cgl-chsl-photo-signature-requirements',
        title: 'SSC CGL & CHSL Photo and Signature Upload Guide',
        desc: 'How to handle live capture, clean signatures, and KB limits.',
      },
      {
        slug: 'upsc-otr-photo-signature-guidelines',
        title: 'UPSC OTR Photo & Signature Guidelines Explained',
        desc: 'Checklist for white backgrounds, clarity, and checking the latest notice.',
      },
    ],
  },

  'image-resizer': {
    id: 'image-resizer',
    path: '/image-resizer',
    title: 'Image Resizer Online Free – Resize by Pixels, CM, Inches | OmniTasker',
    description:
      'Resize JPG, PNG, and WebP images to exact pixels, cm, mm, or inches with aspect ratio lock and format conversion. Free, fast, 100% browser-based.',
    keywords:
      'image resizer online free, resize photo to pixels, resize image in cm, convert jpg png webp, custom image dimensions no upload',
    overviewHeading: 'Precision image resizing in pixels, cm, mm, and inches',
    overviewParagraphs: [
      'Whether a website asks for a 1200 × 630 px blog banner, an online admission form wants a 3.5 × 4.5 cm photo, or your college project needs smaller diagrams that fit cleanly inside a Word file, resizing without distorting proportions saves a lot of frustration. Stretching an image unevenly makes faces look wide and logos look warped.',
      'OmniTasker’s Custom Image Resizer lets you set target dimensions in pixels (px), centimetres (cm), millimetres (mm), or inches (in), toggle aspect ratio lock on or off, pick output formats (JPG, PNG, or WebP), and adjust quality directly inside your browser.',
    ],
    whoIsItFor: [
      'Students and job applicants sizing documents in cm or pixels for university and job portals.',
      'Social media creators preparing Instagram posts (1080×1080), Stories (1080×1920), and YouTube thumbnails (1280×720).',
      'Small e-commerce sellers resizing product shots uniformly for Shopify, Amazon, or Flipkart listings.',
      'Bloggers and developers converting heavy PNG screenshots into lighter WebP files for faster loading.',
    ],
    stepsHeading: 'How to resize an image to exact dimensions',
    steps: [
      {
        title: 'Upload your image file',
        desc: 'Drop a JPG, PNG, WebP, or GIF image into the workspace or browse from your device.',
      },
      {
        title: 'Choose units and dimensions',
        desc: 'Switch between px, cm, mm, or inches and type your target width or height. Keep the aspect ratio lock active to preserve natural proportions.',
      },
      {
        title: 'Select output format and quality',
        desc: 'Pick JPG for smaller photographs, PNG when you need lossless crisp graphics or transparency, or WebP for modern websites.',
      },
      {
        title: 'Preview and download',
        desc: 'Check the preview dimensions and resulting file size, then download your resized image immediately.',
      },
    ],
    tips: [
      'Downscaling (making a big photo smaller) keeps sharpness well; drastically enlarging a tiny image will always look softer.',
      'Use WebP for website images to cut page weight while keeping crisp edges, and JPG for forms that ask strictly for .jpg/.jpeg.',
      'If a portal specifies centimetres plus DPI (for example 3.5 × 4.5 cm at 200 or 300 DPI), double-check the calculated pixel size before saving.',
      'Save a copy with a descriptive filename like product-banner-1200x630.webp so you do not overwrite the high-res original.',
    ],
    mistakes: [
      'Unlocking aspect ratio on a portrait photo and accidentally squeezing or stretching someone’s face.',
      'Exporting screenshots with lots of sharp text as low-quality JPGs instead of PNG or WebP (creating blurry halos around letters).',
      'Uploading a transparent PNG and converting to JPG without noticing that transparent regions become solid black or white.',
      'Resizing an already tiny thumbnail up to 1920×1080 and expecting crisp print resolution.',
    ],
    privacyText:
      'Every resize and format conversion uses your browser’s built-in HTML5 Canvas engine. Your photos never leave your phone or laptop, and OmniTasker receives zero copies or metadata from your files.',
    faqHeading: 'Frequently asked questions about the Image Resizer',
    faqs: [
      {
        q: 'What is the difference between resizing in pixels vs centimetres?',
        a: 'Pixels describe digital screen dots (for websites, apps, and portals). Centimetres and inches describe physical print size and map to pixels using DPI (Dots Per Inch), commonly 200 or 300 DPI for printing.',
      },
      {
        q: 'Does resizing keep transparency for PNG logos?',
        a: 'Yes, as long as you keep the output format set to PNG or WebP. Switching output format to JPG removes transparency because JPEG does not support an alpha channel.',
      },
      {
        q: 'Why does locking the aspect ratio matter?',
        a: 'Aspect ratio lock adjusts height automatically whenever you change width (and vice versa) so circles stay round and faces keep natural proportions.',
      },
      {
        q: 'Which format should I choose for faster websites?',
        a: 'WebP offers noticeably smaller file sizes than JPG or PNG at comparable visual quality, which improves mobile loading speed and Core Web Vitals.',
      },
      {
        q: 'Can I convert JPG to WebP or PNG to JPG right here?',
        a: 'Yes. Leave the dimensions untouched and simply choose your desired output format before downloading.',
      },
      {
        q: 'Is there any watermark or limit on how many photos I can resize?',
        a: 'None. The tool is completely free with unlimited local resizing.',
      },
    ],
    relatedTools: [
      {
        title: 'Govt Exam Photo & Signature Resizer',
        desc: 'Dedicated presets for Indian exams with KB bounds',
        path: '/govt-exam-photo-resizer',
      },
      {
        title: 'Image Compressor',
        desc: 'Shrink resized photos under 20 KB, 50 KB, or 100 KB',
        path: '/compress-image',
      },
      {
        title: 'Background Remover',
        desc: 'Erase clutter or switch to a clean white background',
        path: '/background-remover',
      },
    ],
    relatedPosts: [
      {
        slug: 'resize-images-for-instagram-youtube-linkedin',
        title: 'Image Sizes Cheat Sheet for Instagram, YouTube & LinkedIn',
        desc: 'Quick dimension reference so posts never crop awkwardly.',
      },
      {
        slug: 'dpi-vs-pixels-vs-cm-for-indian-exam-forms',
        title: 'DPI vs Pixels vs CM Explained for Indian Exam & Passport Forms',
        desc: 'Stop getting confused by 200 DPI, 3.5×4.5 cm, and pixel numbers.',
      },
    ],
  },

  'background-remover': {
    id: 'background-remover',
    path: '/background-remover',
    title: 'Background Remover Online Free – Transparent PNG & White Background | OmniTasker',
    description:
      'Remove photo backgrounds locally in your browser. Export transparent PNG cutouts or switch to plain white / passport blue backgrounds with zero file uploads.',
    keywords:
      'background remover online free, remove background transparent png, passport photo white background, erase signature background, browser background remover',
    overviewHeading: 'Clean up backgrounds for passport photos, logos, and signatures',
    overviewParagraphs: [
      'A cluttered bedroom wall behind a passport photo, a yellowish tint around a scanned signature, or a flat white box around a brand logo can ruin an otherwise clean upload. OmniTasker’s Background Remover works inside your browser to isolate and erase uniform background colours so you can export a transparent PNG or replace the backdrop with crisp studio white or light blue.',
      'Unlike cloud background-removal tools that upload portraits to external servers and charge credits for full-resolution downloads, our client-side tool runs instantly in memory with adjustable colour tolerance and edge controls—completely free and private.',
      'For honest expectations: this tool uses Euclidean RGB colour-distance matching with adjustable edge feathering — it is **not** a neural-network AI segmentation model. That makes it fast and private on signatures, logos, product shots on plain paper, and passport photos shot against a uniform wall. Busy multi-coloured outdoor scenes or flyaway hair against patterned curtains will need studio lighting or manual touch-up.',
    ],
    whoIsItFor: [
      'Exam candidates turning grey or cream wall passport photos into clean white backgrounds.',
      'Anyone cleaning up dark grey phone shadows on scanned signatures before resizing to 10–20 KB.',
      'Small business owners creating transparent PNG logos for invoices, websites, and Canva posters.',
      'E-commerce sellers isolating simple product photos on crisp white backgrounds.',
    ],
    stepsHeading: 'How to remove or replace an image background',
    steps: [
      {
        title: 'Upload your photo, logo, or signature',
        desc: 'Drop a JPG, PNG, or WebP file directly onto the canvas. Good contrast between the subject and background gives the cleanest cutout.',
      },
      {
        title: 'Click the background colour or pick a mode',
        desc: 'Target the uniform backdrop tone and dial the tolerance slider up or down until unwanted shadows vanish without eating into your subject’s edges.',
      },
      {
        title: 'Choose Transparent or a Solid Colour',
        desc: 'Select Transparent for PNG logos and overlays, White (#FFFFFF) for Indian exam photos and e-commerce, or Passport Blue when specifically requested.',
      },
      {
        title: 'Download your cutout',
        desc: 'Save as transparent PNG (or export JPG after placing on a solid white fill if an exam portal asks for JPG).',
      },
    ],
    tips: [
      'When photographing yourself for a passport photo, stand a few feet away from a plain wall so shadows fall out of frame.',
      'Increase tolerance slowly in small steps rather than jumping straight to maximum, which can erase bright shirt collars or whites of eyes.',
      'After creating a white-background signature or portrait, pass it through our Govt Exam Photo Resizer to save as a compliant JPG within KB limits.',
      'Preview your transparent PNG on both dark and light preview backgrounds to spot stray specks before downloading.',
    ],
    mistakes: [
      'Downloading a transparent PNG and uploading it straight to a govt portal that strictly expects a JPG with a white background.',
      'Setting tolerance too high when wearing a white shirt against a white wall (which cuts away parts of the collar).',
      'Trying to clean a heavily shadowed signature taken at night under warm yellow lighting instead of snapping a crisp daylight photo.',
      'Uploading private portrait photos to credit-gated servers that lock HD downloads behind subscriptions.',
    ],
    privacyText:
      'Your portraits, logos, and handwritten signatures are processed pixel-by-pixel inside your browser using HTML5 Canvas image data arrays. No photo is transmitted to an AI server, no face data is stored or analysed remotely, and closing the tab discards all working memory.',
    faqHeading: 'Frequently asked questions about the Background Remover',
    faqs: [
      {
        q: 'Is this tool good for changing a passport photo background to white?',
        a: 'Yes, especially when the original wall is reasonably plain and evenly lit. Remove the original wall tone, choose Solid White (#FFFFFF), and save your clean portrait.',
      },
      {
        q: 'Can I remove the dark paper shadow behind my scanned signature?',
        a: 'Yes. Select the greyish paper background and raise tolerance gently until only crisp dark ink remains on a pure white or transparent background.',
      },
      {
        q: 'Which file format preserves transparency?',
        a: 'Always download as PNG when you want a transparent background. JPG cannot store transparency and fills empty areas with a solid colour.',
      },
      {
        q: 'Why are parts of my white shirt disappearing when I remove a white wall?',
        a: 'Because the remover compares pixel colours. If your clothing matches the wall colour closely, lower the tolerance slightly so edges remain intact.',
      },
      {
        q: 'Does OmniTasker watermark my downloads or restrict resolution?',
        a: 'No. Every cutout downloads at clean quality with no watermark and no daily credit limit.',
      },
      {
        q: 'Are my photos uploaded to an external AI API?',
        a: 'Never. All pixel processing runs locally inside your browser tab.',
      },
    ],
    relatedTools: [
      {
        title: 'Govt Exam Photo & Signature Resizer',
        desc: 'Resize your white-background photo to exact exam specs',
        path: '/govt-exam-photo-resizer',
      },
      {
        title: 'Image Compressor',
        desc: 'Reduce your finished photo or PNG file weight in KB',
        path: '/compress-image',
      },
      {
        title: 'Custom Image Resizer',
        desc: 'Adjust pixel dimensions and switch PNG to JPG',
        path: '/image-resizer',
      },
    ],
    relatedPosts: [
      {
        slug: 'remove-image-background-for-passport-photo',
        title: 'How to Remove a Photo Background for Passport & Exam Forms (Free)',
        desc: 'Lighting tips, clean edge settings, and exporting white-background JPGs.',
      },
      {
        slug: 'pan-card-and-indian-passport-photo-size-guide',
        title: 'PAN Card & Indian Passport Photo Size Guide',
        desc: 'Clean backgrounds, pixel tips, and verifying portal specs.',
      },
    ],
  },

  'compress-image': {
    id: 'compress-image',
    path: '/compress-image',
    title: 'Image Compressor Online Free – Reduce JPG, PNG & WebP Under 20KB, 50KB, 100KB | OmniTasker',
    description:
      'Compress JPG, PNG, and WebP images to target KB sizes (20KB, 50KB, 100KB, 200KB) in your browser. Zero uploads, instant results, ideal for portals and websites.',
    keywords:
      'image compressor online free, reduce image size to 20kb, compress jpg under 50kb, compress image to 100kb, tinypng alternative browser',
    overviewHeading: 'Shrink image file size in KB without ruining clarity',
    overviewParagraphs: [
      'A single smartphone photo today easily weighs 3 MB to 8 MB—far too heavy for government exam uploads capped at 20 KB or 50 KB, job portals capped at 100 KB, or mobile web pages that need to load quickly on patchy 4G connections. OmniTasker’s Image Compressor shrinks JPG, PNG, and WebP files straight inside your browser to a target KB limit or custom quality slider.',
      'Instead of guessing quality percentages through trial and error, pick quick target presets such as Under 20 KB, Under 50 KB, Under 100 KB, or Under 200 KB and compare the original and compressed previews side by side before downloading.',
    ],
    whoIsItFor: [
      'Students and job applicants reducing photos and signatures under 20 KB, 50 KB, or 100 KB.',
      'Website owners and bloggers shrinking hero banners and product images to speed up Core Web Vitals.',
      'Parents and office users compressing ID scans before emailing or submitting online applications.',
      'E-commerce sellers keeping catalogue images crisp yet quick to load on mobile.',
    ],
    stepsHeading: 'How to compress an image to a specific KB size',
    steps: [
      {
        title: 'Upload your JPG, PNG, or WebP',
        desc: 'Select any image from your phone gallery or laptop folder. Its current resolution and file size appear right away.',
      },
      {
        title: 'Choose a KB target or quality slider',
        desc: 'Tap a quick preset (20 KB, 50 KB, 100 KB, 200 KB) or drag the manual slider for fine control over visual sharpness vs file size.',
      },
      {
        title: 'Compare side by side',
        desc: 'Inspect the original and compressed previews along with the exact KB savings percentage to make sure text, faces, or stamps remain sharp.',
      },
      {
        title: 'Download your optimised image',
        desc: 'Save the smaller file straight to your device and verify its exact KB size in your file manager before uploading to a portal.',
      },
    ],
    tips: [
      'For photographs, JPG or WebP achieves dramatically smaller sizes than PNG at the same visual sharpness.',
      'If hitting 20 KB on a huge 4000×3000 px photo looks blocky, resize pixel dimensions slightly first (for example 400×500 px) before compressing.',
      'Remove excess background wall or empty table space around a scanned signature before compressing—every extra pixel costs KB.',
      'Double-check whether a portal asks for 20 KB decimal (20,000 bytes) or binary (20,480 bytes); aiming for 17–18 KB safely stays under both.',
    ],
    mistakes: [
      'Trying to keep a 3000-pixel-wide raw camera photo under 20 KB without reducing dimensions.',
      'Compressing crisp text screenshots repeatedly as low-quality JPGs instead of testing PNG or WebP.',
      'Forgetting to keep the original full-resolution photo backed up for future print use.',
      'Uploading scanned ID cards to unknown server-side compressors that keep temporary caches.',
    ],
    privacyText:
      'Compression happens strictly inside your browser tab via browser-image-compression and HTML5 Canvas APIs. Your photos, marksheets, and signatures never leave your device, and nothing is recorded on our servers.',
    faqHeading: 'Frequently asked questions about Image Compression',
    faqs: [
      {
        q: 'How can I compress a photo to exactly under 20 KB or 50 KB?',
        a: 'Pick the Under 20 KB or Under 50 KB preset. The local optimizer iteratively lowers dimensions/quality until the output lands neatly under your selected limit.',
      },
      {
        q: 'Why does my PNG not shrink as much as a JPG?',
        a: 'PNG uses lossless compression, which preserves every exact pixel—great for crisp text and logos, but heavy for photographs. Converting a photo from PNG to JPG or WebP yields much smaller KB sizes.',
      },
      {
        q: 'Does compression strip hidden camera metadata like GPS location?',
        a: 'Re-encoding images through Canvas typically removes EXIF camera metadata (such as GPS coordinates and phone model), which is also great for privacy when sharing photos online.',
      },
      {
        q: 'How do I avoid blurry text on compressed document scans?',
        a: 'Crop tightly to the document, increase brightness/contrast slightly so backgrounds are clean white, and avoid dropping below the resolution needed for small digits to stay legible.',
      },
      {
        q: 'Will compressed photos still look sharp on websites?',
        a: 'Yes. Modern WebP and well-tuned JPG files commonly drop 60–85% in file weight with almost no noticeable difference on phone or laptop screens.',
      },
      {
        q: 'Is my image uploaded anywhere to compress it?',
        a: 'No. Every byte stays in your own browser memory.',
      },
    ],
    relatedTools: [
      {
        title: 'Govt Exam Photo & Signature Resizer',
        desc: 'Resize dimensions and KB targets together for Indian exams',
        path: '/govt-exam-photo-resizer',
      },
      {
        title: 'Custom Image Resizer',
        desc: 'Lower pixel width/height before compressing to tiny KB limits',
        path: '/image-resizer',
      },
      {
        title: 'PDF Compressor',
        desc: 'Shrink PDF documents using the same zero-upload privacy',
        path: '/pdf-compressor',
      },
    ],
    relatedPosts: [
      {
        slug: 'reduce-image-size-to-20kb-50kb-100kb',
        title: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring',
        desc: 'Step-by-step recipe combining crop, pixel resize, and target KB.',
      },
      {
        slug: 'dpi-vs-pixels-vs-cm-for-indian-exam-forms',
        title: 'DPI vs Pixels vs CM Explained for Indian Exam & Passport Forms',
        desc: 'Understand how dimensions interact with KB limits on job portals.',
      },
    ],
  },

  'qr-generator': {
    id: 'qr-generator',
    path: '/qr-generator',
    title: 'QR Code Generator Free Online – URL, UPI Payment, WiFi (PNG & SVG) | OmniTasker',
    description:
      'Create permanent, non-expiring QR codes for websites, Indian UPI payments, WiFi logins, and plain text. Custom colours, PNG and vector SVG downloads, zero signup.',
    keywords:
      'qr code generator free, upi qr code generator, wifi qr code maker, custom colored qr code svg, permanent static qr code',
    overviewHeading: 'Create permanent QR codes for links, UPI payments, and WiFi',
    overviewParagraphs: [
      'A lot of free QR code websites quietly create “dynamic” redirect codes that stop working after a 14-day trial unless you pay a monthly subscription—leaving printed flyers, menus, and shop standees dead. OmniTasker generates permanent static QR codes directly in your browser: the text, URL, WiFi password, or UPI payment string lives right inside the square pattern itself, so it never expires and never routes through a tracker.',
      'You can customise foreground and background colours to match your brand, choose error-correction levels, and export either high-resolution PNG images for WhatsApp and slides or infinite-resolution vector SVG files for crisp flex banners, visiting cards, and product packaging.',
    ],
    whoIsItFor: [
      'Shopkeepers, tutors, and freelancers creating simple UPI payment QR codes for counters or invoices.',
      'Cafés, offices, and hosts sharing guest WiFi access without spelling out long passwords.',
      'Event organisers, teachers, and students linking posters directly to Google Forms, portfolios, or YouTube videos.',
      'Small brands printing crisp vector SVG QR codes on labels, menus, and visiting cards.',
    ],
    stepsHeading: 'How to generate a custom QR code',
    steps: [
      {
        title: 'Select your QR content type',
        desc: 'Pick Website URL, Plain Text, UPI Payment (using your UPI ID like name@okicici), or WiFi Network credentials.',
      },
      {
        title: 'Enter details carefully',
        desc: 'Include https:// on web links, double-check every character of your UPI ID and payee name, and confirm exact WiFi network spelling and password case.',
      },
      {
        title: 'Customise colours and resolution',
        desc: 'Keep high contrast—dark foreground squares on a light white/cream background scan fastest on all Android and iPhone cameras.',
      },
      {
        title: 'Scan-test and download',
        desc: 'Test your QR code on a second phone camera right off your screen before printing, then download PNG for digital sharing or SVG for print shops.',
      },
    ],
    tips: [
      'Always test a UPI QR code with a tiny ₹1 transfer before printing 500 standees or stickers.',
      'Keep a quiet white margin (border) around the QR code so camera apps detect the four corners reliably.',
      'Choose SVG format whenever sending files to a designer or printing press—it scales cleanly to poster size with razor-sharp edges.',
      'Avoid inverted palettes (light code on a dark background); older Android QR scanners struggle with them.',
    ],
    mistakes: [
      'Making low-contrast pastel QR codes (such as yellow on white) that refuse to scan under dim shop lighting.',
      'Typing a typo in a UPI ID (pa=) or omitting https:// from a portfolio link.',
      'Printing a QR code smaller than about 2 × 2 cm on a visiting card, making it hard for budget phone cameras to focus.',
      'Assuming a static QR code can be edited after printing—double-check your destination URL before going to print.',
    ],
    privacyText:
      'Your WiFi password, phone number, text notes, and UPI ID are encoded directly inside your browser tab using the local qrcode library. Nothing is sent to OmniTasker servers, no analytics record what you encoded, and your generated QR codes contain zero third-party redirect URLs.',
    faqHeading: 'Frequently asked questions about the QR Code Generator',
    faqs: [
      {
        q: 'Do QR codes created on OmniTasker ever expire?',
        a: 'No. Every QR code generated here is a permanent static code containing your direct data with no redirect server in between, so it works indefinitely.',
      },
      {
        q: 'How do I make a UPI payment QR code that works in GPay, PhonePe, and Paytm?',
        a: 'Choose the UPI option, enter your valid UPI ID (VPA), payee name, and optionally a fixed amount. Standard upi://pay links scan cleanly across major BHIM/UPI apps—always verify with a test scan before printing.',
      },
      {
        q: 'Should I download PNG or SVG?',
        a: 'Use PNG for websites, WhatsApp, emails, and PowerPoint slides. Use SVG for visiting cards, menus, packaging, or large posters because vector graphics never pixelate.',
      },
      {
        q: 'Can I change the link inside a printed QR code later?',
        a: 'No. Static QR codes lock the exact text into the pattern. If you expect to update a document later, link the QR code to a stable page URL (like your own website or shared folder link) that you control.',
      },
      {
        q: 'Is it safe to generate a WiFi QR code here?',
        a: 'Yes. Your WiFi network name and password stay strictly inside your browser memory and are never transmitted over the network.',
      },
      {
        q: 'Why does a scanner fail to read my coloured QR code?',
        a: 'Almost always because foreground and background colours are too close in brightness or because the quiet white margin was cropped away. Switch to a dark foreground on pure white.',
      },
    ],
    relatedTools: [
      {
        title: 'Custom Image Resizer',
        desc: 'Resize exported PNG QR codes for flyers or social posts',
        path: '/image-resizer',
      },
      {
        title: 'Images to PDF Maker',
        desc: 'Place your QR poster inside an A4 printable PDF',
        path: '/pdf-maker',
      },
      {
        title: 'JSON Formatter',
        desc: 'Format structured JSON payloads before encoding them',
        path: '/json-formatter',
      },
    ],
    relatedPosts: [
      {
        slug: 'create-upi-payment-qr-code-for-shop',
        title: 'How to Create a Permanent UPI Payment QR Code for Your Shop or Freelance Work',
        desc: 'Understand upi://pay format, fixed vs open amounts, and safe print testing.',
      },
      {
        slug: 'is-it-safe-to-use-online-pdf-tools-browser-vs-upload',
        title: 'Why Client-Side Browser Tools Protect Your Everyday Data',
        desc: 'How local processing differs from cloud services for sensitive inputs.',
      },
    ],
  },

  'json-formatter': {
    id: 'json-formatter',
    path: '/json-formatter',
    title: 'JSON Formatter & Validator Online Free – Beautify, Minify & Debug | OmniTasker',
    description:
      'Format, beautify, minify, sort keys, and validate JSON right in your browser with line-accurate error messages. 100% client-side—safe for API payloads and configs.',
    keywords:
      'json formatter online free, json validator, beautify json, minify json, format json locally no upload, sort json keys',
    overviewHeading: 'Clean, validate, and debug JSON without leaking payloads',
    overviewParagraphs: [
      'Raw API responses, webhook logs, and minified configuration files often arrive as a single unreadable wall of text. One missing comma or stray trailing bracket can break an entire frontend build or mobile app screen. OmniTasker’s JSON Formatter & Validator parses your input straight inside your browser, formats it cleanly with 2-space or 4-space indentation, flags syntax errors with clear line feedback, and lets you minify or alphabetically sort keys in one click.',
      'Developers frequently paste staging API outputs, config snippets, or database documents into web formatters without realising some sites log input payloads. Running everything strictly client-side means your JSON never leaves your browser tab.',
    ],
    whoIsItFor: [
      'Backend and frontend developers debugging REST API responses and webhook payloads.',
      'QA engineers comparing two JSON outputs cleanly using alphabetical key sorting.',
      'Students learning JavaScript, Python, Node.js, or database schemas (MongoDB / Firestore).',
      'DevOps engineers validating configuration files before deploying updates.',
    ],
    stepsHeading: 'How to format and validate JSON data',
    steps: [
      {
        title: 'Paste or load your raw JSON',
        desc: 'Drop a .json file, paste raw text from your terminal or Postman, or click sample data to test quickly.',
      },
      {
        title: 'Run format, minify, or key sorting',
        desc: 'Choose 2-space or 4-space indentation for human reading, Minify to strip whitespace for production payloads, or Sort Keys for easier diffing.',
      },
      {
        title: 'Read exact syntax error hints',
        desc: 'If the JSON is invalid, inspect the reported error position to catch unquoted keys, single quotes, or trailing commas immediately.',
      },
      {
        title: 'Copy or download the clean file',
        desc: 'Copy the validated output straight to your clipboard or download it as a neatly formatted .json file.',
      },
    ],
    tips: [
      'Always use double quotes (") around both keys and string values—single quotes are valid in JavaScript objects, not in strict JSON.',
      'Remove trailing commas after the last item in an array or object, which is the most frequent error in hand-edited configs.',
      'Even though processing is local, still avoid pasting live production passwords, API secret keys, or customer PII whenever you can redact them.',
      'Use Sort Keys before pasting two API responses into a diff checker so field order differences do not create false alarms.',
    ],
    mistakes: [
      'Leaving JavaScript comments (// or /* */) inside JSON files—standard JSON does not allow comments.',
      'Pasting Python dicts using True, False, or None instead of JSON lowercase true, false, and null.',
      'Forgetting to escape double quotes inside string values (for example writing "height": "5"10"" instead of "5\\"10\\"").',
      'Submitting large human-indented JSON inside tight webhook or localStorage budgets when minification cuts payload size.',
    ],
    privacyText:
      'Every parse, beautify, sort, and minify step executes using your browser’s built-in JavaScript JSON engine (`JSON.parse` / `JSON.stringify`). Zero text is sent over the network, nothing is logged to analytics, and reloading or clearing the editor removes your payload from RAM.',
    faqHeading: 'Frequently asked questions about the JSON Formatter',
    faqs: [
      {
        q: 'Is it safe to paste internal API responses or config files here?',
        a: 'Yes—parsing runs 100% locally in your browser with zero network requests. Still, as general security hygiene, avoid leaving live production secrets in any browser tab on shared computers.',
      },
      {
        q: 'Why does JSON reject trailing commas and single quotes?',
        a: 'Strict JSON follows RFC 8259, which requires double quotes for keys and strings, forbids comments, and forbids trailing commas after the final array element or object property.',
      },
      {
        q: 'What is the difference between Beautify and Minify?',
        a: 'Beautify adds line breaks and indentation (2 or 4 spaces) so humans can read nested data easily. Minify removes all optional whitespace to shrink byte size for network transmission.',
      },
      {
        q: 'Does sorting keys change the meaning of JSON?',
        a: 'No. In standard JSON, object key order does not affect meaning—sorting simply orders keys alphabetically so two responses are easier to compare side by side. Array element order is always preserved.',
      },
      {
        q: 'Why did my Python dictionary fail validation?',
        a: 'Python uses single quotes and capitalised True/False/None. Replace them with double quotes and lowercase true/false/null (or export with Python’s json.dumps()).',
      },
      {
        q: 'Can it handle nested arrays and large API payloads?',
        a: 'Yes. Because it runs natively on your browser’s JS engine, even multi-megabyte JSON files format in fractions of a second on modern laptops.',
      },
    ],
    relatedTools: [
      {
        title: 'QR Code Generator',
        desc: 'Encode short JSON or text payloads into a scannable QR',
        path: '/qr-generator',
      },
      {
        title: 'Excel to PDF Converter',
        desc: 'Export CSV/Excel tables to clean readable PDFs',
        path: '/excel-to-pdf',
      },
      {
        title: 'PDF to Word Converter',
        desc: 'Extract editable text from API docs or technical PDFs',
        path: '/pdf-to-word',
      },
    ],
    relatedPosts: [
      {
        slug: 'format-validate-debug-json-errors',
        title: 'How to Format, Validate & Fix Common JSON Syntax Errors',
        desc: 'Trailing commas, quotes, Unicode escapes, and debugging nested payloads.',
      },
      {
        slug: 'is-it-safe-to-use-online-pdf-tools-browser-vs-upload',
        title: 'Is It Safe to Use Online Tools? Browser Processing vs Cloud Uploads',
        desc: 'Understand when client-side execution keeps your data off external servers.',
      },
    ],
  },
}


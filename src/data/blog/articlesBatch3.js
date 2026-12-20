/**
 * Blog Batch 3 (Articles 9–12):
 * 9. excel-to-pdf-printing-fit-all-columns
 * 10. merge-pdf-files-for-job-applications
 * 11. compress-pdf-for-email-and-govt-portals
 * 12. convert-phone-photos-to-single-pdf-a4
 */

export const BLOG_BATCH_3 = [
  {
    slug: 'excel-to-pdf-printing-fit-all-columns',
    title: 'Excel to PDF: How to Fit All Columns Cleanly Without Awkward Page Splits',
    metaDescription:
      'Stop spilling the last 2 columns of an Excel or CSV sheet onto a separate blank PDF page. Practical tips for landscape layout, clean headers, and private browser conversion.',
    category: 'PDF Guides',
    publishedDate: '2026-11-11',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why spreadsheets break awkwardly across pages when converted to PDF—and how to prepare clean, readable GST, marklist, and report PDFs.',
    relatedTools: [
      { title: 'Excel to PDF Converter', path: '/excel-to-pdf', desc: 'Convert .xlsx, .xls, and .csv workbooks privately in browser.' },
      { title: 'Merge PDF Documents', path: '/merge-pdf', desc: 'Attach your PDF table directly onto a cover letter or invoice.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Keep large multi-page report PDFs small for email.' },
    ],
    sections: [
      {
        heading: 'The most annoying Excel-to-PDF problem: two orphan columns',
        paragraphs: [
          'Almost everyone has experienced it: you convert a neat 9-column expense tracker, GST register, or student attendance sheet to PDF, and columns 1–7 print cleanly on Page 1 while columns 8–9 ("Remarks" and "Total") float awkwardly alone on Page 2. Anyone reading that report on WhatsApp has to scroll sideways and back just to match a row number to its total.',
          'Fixing it takes only two minutes of prep inside your workbook before running the conversion. Clean source tables always yield sharp, executive-ready PDFs.',
        ],
      },
      {
        heading: 'Prep checklist inside Excel or Google Sheets before exporting',
        steps: [
          {
            title: 'Trim blank trailing rows and hidden helper columns',
            desc: 'Delete stray blank rows or formatting cells sitting down at row 500 that force extra empty PDF pages.',
          },
          {
            title: 'Shorten overly wordy column headers',
            desc: 'Changing "Total Amount Payable Including GST (in INR)" to "Total (INR)" saves huge horizontal space and keeps auto-table columns balanced.',
          },
          {
            title: 'Widen narrow date and number columns',
            desc: 'If Excel displays ### in a column before exporting, widen that column slightly so values render cleanly instead of hash symbols.',
          },
          {
            title: 'Format long reference numbers as Text',
            desc: '12-digit invoice numbers, Aadhaar-like IDs, or bank references can accidentally display as scientific notation (1.23E+11) unless formatted explicitly as Text.',
          },
        ],
      },
      {
        heading: 'Portrait vs Landscape: a simple rule of thumb',
        table: {
          headers: ['Number of Columns', 'Recommended Orientation', 'Best Use Case'],
          rows: [
            ['2 to 5 columns', 'Portrait (A4)', 'Simple fee receipts, mini price lists, attendance summaries'],
            ['6 to 10 columns', 'Landscape (A4)', 'GST sales logs, project trackers, internal marklists'],
            ['11+ columns', 'Landscape + hide non-essential columns (or split summary)', 'Large payroll registers or wide analytics CSV exports'],
          ],
        },
      },
      {
        heading: 'Converting Excel or CSV privately inside your browser',
        paragraphs: [
          'Financial workbooks, client invoices, employee salaries, and supplier rates rarely belong on random public cloud servers. OmniTasker’s Excel to PDF Converter reads .xlsx, .xls, and .csv files right in your browser memory via SheetJS and draws structured PDF tables with alternating row shading and repeating headers using jsPDF-AutoTable.',
          'Because values are cached directly inside the workbook when you save in Excel, always press Save once inside Excel after editing formulas so the PDF reflects the latest calculated totals.',
        ],
      },
      {
        heading: 'CSV pitfalls to watch out for',
        bullets: [
          'Make sure Row 1 contains column headings rather than jumping straight into data—otherwise converters style your first record as a table header.',
          'Watch out for leading zeros in PIN codes (e.g., 011001) or employee IDs (0042) getting stripped if Excel re-saves a CSV carelessly.',
          'If Hindi or special symbols appear garbled in a CSV, re-save it as UTF-8 CSV or .xlsx before converting.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does OmniTasker’s Excel to PDF tool handle multi-sheet workbooks?',
        a: 'Yes. It parses all workbook tabs locally so you can preview and export structured PDF tables without uploading the spreadsheet.',
      },
      {
        q: 'Will Excel formulas still recalculate inside the exported PDF?',
        a: 'No—PDF is a fixed final snapshot. Formulas export as their last saved calculated values, so always save your file in Excel first.',
      },
      {
        q: 'How do I stop scientific notation like 9.87E+09 on phone numbers?',
        a: 'Format that column as Number (0 decimal places) or Text inside Excel before saving and converting to PDF.',
      },
      {
        q: 'Is converting GST reports and payroll sheets here safe?',
        a: 'Yes. Parsing and PDF generation happen 100% client-side inside your browser tab; zero spreadsheet data leaves your device.',
      },
      {
        q: 'Why does a 20-column dashboard look cramped in a table PDF?',
        a: 'Very wide sheets with small fonts lose readability on A4 paper. Either remove optional columns for the PDF view or export a concise summary sheet dedicated to printing.',
      },
    ],
  },

  {
    slug: 'merge-pdf-files-for-job-applications',
    title: 'How to Merge PDF Files Cleanly for Job & University Applications',
    metaDescription:
      'Step-by-step guide to combining your cover letter, resume, marksheets, and experience letters into one clean, ordered PDF packet with zero uploads.',
    category: 'PDF Guides',
    publishedDate: '2026-11-14',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Recruiters dislike opening six loose attachments. Learn the ideal document order, naming conventions, and quick size checks before sending a merged PDF.',
    relatedTools: [
      { title: 'Merge PDF Documents', path: '/merge-pdf', desc: 'Reorder and merge PDFs locally without losing quality.' },
      { title: 'Images to PDF Maker', path: '/pdf-maker', desc: 'Turn scanned JPG marksheets into PDF pages first.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Shrink your final combined packet under portal limits.' },
    ],
    sections: [
      {
        heading: 'When a single merged PDF beats multiple email attachments',
        paragraphs: [
          'When applying for off-campus jobs, internships, scholarships, or postgraduate admissions, applicants frequently collect separate files: a cover letter, a resume, semester marksheets, a degree or provisional certificate, internship letters, and a government ID copy. Sending five or six loose attachments forces reviewers to download and guess which file to open first.',
          'Combining everything into one logically ordered PDF creates a neat, professional dossier—and keeps you compliant with application portals that provide only a single "Upload Supporting Documents (PDF)" field.',
        ],
      },
      {
        heading: 'Recommended page order for Indian job & admission packets',
        steps: [
          {
            title: 'Page 1: Cover Letter (if applicable)',
            desc: 'A short, targeted note explaining the role or programme you are applying for.',
          },
          {
            title: 'Next: Updated Resume / CV',
            desc: 'Keep your most relevant education, projects, and experience crisp at the front where reviewers look first.',
          },
          {
            title: 'Next: Highest Qualification & Recent Marksheets',
            desc: 'Place your degree/provisional certificate followed by marksheets in reverse chronological order (latest first, down to Class 10 unless the portal requests ascending order).',
          },
          {
            title: 'Finally: Work Experience, Internships & Certificates',
            desc: 'Include only certificates directly relevant to the job or admission criteria—quality beats a bloated 40-page packet.',
          },
        ],
      },
      {
        heading: 'Step-by-step: merging without losing quality or privacy',
        paragraphs: [
          'Some online mergers secretly rasterize every PDF page into a low-res image, turning crisp clickable links inside your resume into blurry static pictures. OmniTasker’s Merge PDF tool joins files at the structural PDF object level using pdf-lib right inside your browser—preserving original vector fonts and clickable LinkedIn/GitHub links.',
        ],
        steps: [
          {
            title: 'Convert any loose JPG/PNG scans to PDF first',
            desc: 'If your marksheet is a phone photo, turn it into a clean A4 page using our Images to PDF Maker.',
          },
          {
            title: 'Prefix source filenames with numbers',
            desc: 'Naming files 01-Cover.pdf, 02-Resume.pdf, 03-Degree.pdf makes sorting effortless.',
          },
          {
            title: 'Reorder inside Merge PDF and download',
            desc: 'Drop all PDFs onto OmniTasker’s Merge PDF tool, fine-tune the sequence with the arrow buttons, merge, and save.',
          },
          {
            title: 'Check final size and orientation',
            desc: 'Scroll through every page transition once. If scanned pages pushed total size above your portal cap, run the combined file through the PDF Compressor.',
          },
        ],
      },
      {
        heading: 'Handling password-protected PDFs and mixed orientations',
        paragraphs: [
          'Two things frequently trip up applicants during merging: password-protected e-Aadhaar/bank PDFs and sideways landscape certificates. Encrypted PDFs cannot be merged directly by browser tools; unlock a copy locally first (by entering the password in your browser PDF viewer and printing to PDF). Similarly, rotate sideways scans upright before merging so HR reviewers never have to tilt their monitors.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will hyperlinks in my resume keep working after merging?',
        a: 'Yes, in standard PDFs merged via pdf-lib, pages are copied structurally without rasterization, preserving crisp text and hyperlinks.',
      },
      {
        q: 'How should I name my final merged PDF?',
        a: 'Use a clean, searchable name like Rohan-Kulkarni-Application-2026.pdf—avoid spaces, emojis, or generic labels like merged_final.pdf.',
      },
      {
        q: 'Can I merge PDFs containing sensitive ID cards safely?',
        a: 'Yes. Merging executes completely inside your browser tab; zero bytes are transmitted to OmniTasker servers.',
      },
      {
        q: 'What if the merged PDF exceeds a 2 MB or 5 MB upload cap?',
        a: 'Pass the downloaded merged PDF through OmniTasker’s PDF Compressor using Recommended compression to shrink embedded scans cleanly.',
      },
      {
        q: 'Is there a page limit or watermark?',
        a: 'No. OmniTasker adds zero cover pages, watermarks, or paywall caps.',
      },
    ],
  },

  {
    slug: 'compress-pdf-for-email-and-govt-portals',
    title: 'How to Compress a PDF for Email and Government Job Portals',
    metaDescription:
      'Practical guide to shrinking oversized PDFs down to 200KB, 500KB, 1MB, or under Gmail’s 25MB attachment limit while keeping certificates and serial numbers legible.',
    category: 'PDF Guides',
    publishedDate: '2026-11-17',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Why a 3-page scanned PDF can suddenly weigh 14 MB—and how to bring it down to portal-ready KB sizes without blurring important seals or digits.',
    relatedTools: [
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Compress PDFs locally with adjustable strength levels.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Optimize individual scan photos before building a PDF.' },
      { title: 'Images to PDF Maker', path: '/pdf-maker', desc: 'Recreate a cleaner A4 PDF from compressed scans.' },
    ],
    sections: [
      {
        heading: 'Why some PDFs are tiny while others are enormous',
        paragraphs: [
          'A 10-page text-only resume or typed report exported from Word usually weighs just 100 KB to 300 KB because text letters take almost zero storage. By contrast, a 2-page PDF made from smartphone photos of a degree certificate can easily hit 12 MB because each page stores millions of raw camera pixels.',
          'Knowing that difference saves time: PDF compressors achieve huge reductions on image-heavy and scanned documents, while already-compact pure-text PDFs have very little extra fat to trim.',
        ],
      },
      {
        heading: 'Common PDF size caps you encounter in India',
        table: {
          headers: ['Platform / Purpose', 'Typical Limit', 'Best Strategy'],
          rows: [
            ['Gmail attachment', '25 MB total message size', 'Use Light/Recommended compression; keep visuals sharp.'],
            ['Corporate / University email', 'Often 5 MB – 10 MB', 'Recommended compression keeps multi-page decks clear.'],
            ['Govt job & scholarship portals', 'Often 100 KB – 1 MB per PDF', 'Optimize scans tightly before merging; verify small serial numbers.'],
            ['WhatsApp document share', 'Large allowed, but slow on mobile data', 'Compress to 1–3 MB so recipients open it instantly on 4G/5G.'],
          ],
        },
      },
      {
        heading: 'Step-by-step: compressing a PDF without ruining legibility',
        steps: [
          {
            title: 'Keep a backup of the original file',
            desc: 'Never overwrite your high-resolution master scan—always save the compressed output with a suffix like -compressed.pdf.',
          },
          {
            title: 'Start with Recommended (balanced) compression',
            desc: 'Drop the PDF into OmniTasker’s PDF Compressor to strip unneeded metadata and pack object streams via pdf-lib. For image-heavy camera scans, compress the page photos first in our Image Compressor and rebuild via Images to PDF Maker.',
          },
          {
            title: 'Step up strength only if needed',
            desc: 'If a portal strictly requires under 200 KB or 500 KB, rerun compression directly from the original master file at a stronger level rather than compressing the already-compressed copy twice.',
          },
          {
            title: 'Zoom to 100% and check key digits',
            desc: 'Verify certificate numbers, issue dates, signatures, official round stamps, and QR codes remain readable before uploading.',
          },
        ],
      },
      {
        heading: 'When rebuilding from clean scans beats re-compressing',
        paragraphs: [
          'If a 4-page PDF still feels blurry when squeezed under 300 KB, check the original photos. Did you capture a dark wooden table around the paper? Cropping tightly, brightening shadows into clean white, compressing each page individually with OmniTasker’s Image Compressor, and then assembling via Images to PDF Maker often produces a sharper AND smaller PDF than brute-force compression.',
        ],
      },
      {
        heading: 'Why local browser compression matters for certificates',
        paragraphs: [
          'Marksheets, caste/income certificates, PAN copies, and bank statements carry personal identifiers you do not want lingering on unknown third-party servers. Because OmniTasker compresses files entirely in browser memory, zero copies leave your device.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why did my 80 KB text-only PDF barely shrink at all?',
        a: 'Text-only PDFs contain lightweight font instructions rather than heavy photographs, so there is very little redundant image data left to compress.',
      },
      {
        q: 'Does compressing twice in a row make a PDF even smaller cleanly?',
        a: 'No—multiple lossy passes quickly degrade text edges and cause blocky artefacts. Always adjust settings once starting from the original uncompressed PDF.',
      },
      {
        q: 'Can I compress a password-protected PDF?',
        a: 'Unlock a local copy first using your PDF viewer’s Print to PDF feature after entering the password, then run the unlocked file through the compressor.',
      },
      {
        q: 'Are compressed certificate PDFs accepted during document verification?',
        a: 'Yes, provided every number, stamp, signature, and QR code remains clearly legible and you still carry original physical documents when summoned for verification.',
      },
      {
        q: 'Is OmniTasker’s PDF Compressor free with no daily limit?',
        a: 'Yes. There are no sign-up walls, watermarks, or hourly conversion caps.',
      },
    ],
  },

  {
    slug: 'convert-phone-photos-to-single-pdf-a4',
    title: 'How to Turn Phone Photos of Notes & Marksheets Into a Clean A4 PDF',
    metaDescription:
      'Learn how to photograph handwritten notes, assignments, and marksheets with your phone, fix rotation, and combine them into one crisp, lightweight A4 PDF locally.',
    category: 'PDF Guides',
    publishedDate: '2026-11-20',
    updatedDate: '2026-12-08',
    author: 'OmniTasker',
    readTime: '6 min read',
    excerpt:
      'Simple daylight shooting habits, page ordering tricks, and browser-based conversion to turn messy gallery photos into neat printable A4 PDFs.',
    relatedTools: [
      { title: 'Images to PDF Maker', path: '/pdf-maker', desc: 'Arrange JPG/PNG/WebP photos into a clean A4 PDF.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Reduce multi-page scan PDFs to fit portal caps.' },
      { title: 'Image Compressor', path: '/compress-image', desc: 'Trim photo MB size before building the PDF.' },
    ],
    sections: [
      {
        heading: 'Why good phone photos look almost as clean as a flatbed scanner',
        paragraphs: [
          'You do not need to walk to a cyber café every time you need to scan a 5-page handwritten assignment, a rent receipt, or a marksheet. With a modern smartphone camera and two minutes of smart framing, you can create a sharp, flat A4 PDF directly in your browser—completely free and without installing ad-heavy scanner apps that stamp watermarks at the bottom of every page.',
        ],
      },
      {
        heading: '4 quick shooting habits before you open the PDF Maker',
        bullets: [
          'Use natural daylight near a window or balcony instead of standing directly under a ceiling bulb (which casts a dark phone shadow across the page).',
          'Hold the phone completely parallel to the paper, straight overhead—shooting at a slant makes the top of the page narrower than the bottom.',
          'Lay the sheet on a contrasting flat surface (such as a dark table) so cropping the exact paper edges takes two seconds.',
          'Turn off camera flash on glossy laminated marksheets or Aadhaar cards; flash causes glaring white blotches that hide dates and roll numbers.',
        ],
      },
      {
        heading: 'Step-by-step: turning photos into an ordered A4 PDF',
        steps: [
          {
            title: 'Crop and rotate photos upright in your Gallery',
            desc: 'Trim away desk edges and rotate any sideways shots upright so every page reads naturally without tilting the screen.',
          },
          {
            title: 'Optional: trim oversized raw photos first',
            desc: 'If you have 15+ photos at 5 MB each, run them lightly through the Image Compressor so your phone handles PDF assembly quickly.',
          },
          {
            title: 'Open OmniTasker’s Images to PDF Maker',
            desc: 'Select all your photos at once (JPG, PNG, and WebP can be mixed cleanly), reorder pages with the up/down controls, and choose A4 Portrait.',
          },
          {
            title: 'Download and check total file size',
            desc: 'Open the resulting PDF once to verify page sequence and readability. Pass it through our PDF Compressor if an upload portal sets a tight KB/MB cap.',
          },
        ],
      },
      {
        heading: 'Choosing margins and orientation cleanly',
        paragraphs: [
          'Select A4 Portrait for standard notebooks, letters, and vertical marksheets. Use Landscape when scanning wide certificates, horizontal diplomas, or spreadsheets. Adding a small clean white margin ensures printers never slice off edge text or page numbers if a teacher prints your PDF out for grading.',
        ],
      },
      {
        heading: 'Zero watermarks and zero cloud exposure',
        paragraphs: [
          'Many free phone scanner apps quietly upload your documents to external accounts or stamp "Scanned with..." across the bottom footer—which looks unprofessional on job applications and official declarations. OmniTasker builds the PDF straight inside your mobile or desktop browser with zero watermarks and zero uploads.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I mix JPG and PNG screenshots inside the same PDF?',
        a: 'Yes. You can add JPG, PNG, and WebP images together in any order and export one unified A4 PDF.',
      },
      {
        q: 'My phone shoots HEIC photos—will they work?',
        a: 'Convert iPhone HEIC files to JPG in your device share/export settings first, or change your camera format to "Most Compatible" (JPEG) for widest browser and portal support.',
      },
      {
        q: 'Why does my 10-page photo PDF take up 18 MB?',
        a: 'Uncompressed smartphone camera photos contain huge pixel dimensions. Compress the finished PDF with our PDF Compressor or resize photos lightly before assembling.',
      },
      {
        q: 'Will OmniTasker add a footer watermark to my assignment pages?',
        a: 'Never. Only your images appear inside the final PDF.',
      },
      {
        q: 'Is it safe for scanning identity cards and medical receipts?',
        a: 'Yes. Every step happens locally in your browser memory with zero network uploads.',
      },
    ],
  },
]


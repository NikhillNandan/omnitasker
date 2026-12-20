/**
 * Rich, original en-IN editorial content for the 6 PDF & document tools on OmniTasker.
 * Each guide includes overview, audience, step-by-step instructions, practical tips,
 * common mistakes, privacy explanation, 6 FAQs, 3 related tools, and 2 related blog posts.
 */

export const TOOL_GUIDES_PDF = {
  'pdf-to-word': {
    id: 'pdf-to-word',
    path: '/pdf-to-word',
    title: 'PDF to Word Converter Free Online – Convert PDF to Editable .docx | OmniTasker',
    description:
      'Convert PDF to editable Word (.docx) online for free. Runs 100% in your browser with no file upload, no signup, and no watermarks. Ideal for resumes, forms, and study notes.',
    keywords:
      'pdf to word converter free, convert pdf to docx online, editable word from pdf, pdf to word no upload, omnitasker pdf to word',
    overviewHeading: 'What the PDF to Word Converter does (and who it helps)',
    overviewParagraphs: [
      'A PDF is great for sharing a final document that should look the same on every phone and laptop, but it is frustrating when you need to edit a single paragraph, fix a spelling mistake in your CV, or reuse text from a college syllabus. OmniTasker’s PDF to Word Converter reads the text layer inside your PDF right inside your web browser and packages it into a standard, editable Microsoft Word (.docx) file.',
      'Unlike cloud converters that ask you to upload your file to a remote server and wait in a queue, the entire extraction happens locally in your device memory using Mozilla PDF.js (`pdfjs-dist`, with `getTextContent()` grouping lines by vertical coordinate and de-hyphenating broken line wraps) and the OpenXML (.docx) builder. You can also review and tidy up the extracted text in the built-in editor before you download the final Word file, which saves time when you want to trim headers, page numbers, or stray line breaks.',
      'Keep in mind one honest limitation of any browser-based converter: it works best on text-based PDFs (files exported from Word, Google Docs, LibreOffice, or websites). If a PDF is actually a flat camera scan of paper with no selectable text layer, there are no embedded characters to extract without OCR software.',
    ],
    whoIsItFor: [
      'Students copying class notes, question papers, or syllabus outlines into Word for revision.',
      'Job seekers updating an old PDF resume when the original .docx file is lost.',
      'Office teams extracting clauses, letters, or draft notices from received PDF circulars.',
      'Anyone handling bank statements, offer letters, or legal drafts who prefers zero cloud uploads.',
    ],
    stepsHeading: 'How to convert a PDF to Word (.docx)',
    steps: [
      {
        title: 'Choose your PDF document',
        desc: 'Click the upload box or drag a text-based PDF file onto the tool. Processing starts immediately inside your browser tab with no network upload.',
      },
      {
        title: 'Inspect the extracted text preview',
        desc: 'Once extraction finishes, read through the editable preview panel. Fix any awkward line wraps, remove repeated page footers, or add missing headings.',
      },
      {
        title: 'Check paragraph breaks and spacing',
        desc: 'PDFs store lines by coordinates rather than true paragraphs. Glance through lists and bullet points to make sure headings sit cleanly on their own lines.',
      },
      {
        title: 'Download your editable .docx file',
        desc: 'Click the Download button to save a genuine OpenXML .docx file. Open it in Microsoft Word, Google Docs, WPS Office, or LibreOffice Writer to apply final styling.',
      },
    ],
    tips: [
      'Test whether your PDF has selectable text first: open it and try highlighting one word with your mouse. If you can copy it, this converter can extract it cleanly.',
      'For multi-column notices or academic papers, review reading order inside the editor before downloading so column text stays together.',
      'After opening the .docx in Word or Google Docs, select all text and apply your preferred font (such as Calibri, Arial, or Noto Sans) for consistent formatting.',
      'Password-protected PDFs such as bank e-statements must be unlocked locally in your PDF viewer before dropping them here.',
    ],
    mistakes: [
      'Expecting scanned photographs of printed pages (like photocopied marksheets) to become editable text without OCR.',
      'Uploading confidential contracts to unknown upload-based sites when local extraction can handle the job privately.',
      'Forgetting to re-check tables, special Hindi/Devanagari conjuncts, or mathematical symbols after conversion.',
      'Skipping a final proofread of dates, roll numbers, and decimal values when repurposing official forms.',
    ],
    privacyText:
      'Your PDF never leaves your phone or computer. OmniTasker parses the file in local RAM using JavaScript and Web APIs (PDF.js and FileReader), builds the .docx archive inside the same browser tab, and hands it straight to your Downloads folder. Zero bytes are sent to our servers, no temporary copy is stored in the cloud, and closing the tab clears everything from memory.',
    faqHeading: 'Frequently asked questions about PDF to Word',
    faqs: [
      {
        q: 'Can this tool convert scanned PDFs or photos of paper into Word?',
        a: 'No. This converter extracts existing text layers stored inside digital PDFs. If your PDF is a flat scan or smartphone photo with no selectable text, you will need an OCR (Optical Character Recognition) tool first.',
      },
      {
        q: 'Will my exact fonts, colours, and complex tables stay identical?',
        a: 'Text, headings, and paragraph order are preserved reliably, while intricate multi-column designs, floating shapes, and embedded charts may simplify into plain editable text. That keeps the Word document clean and easy to restyle without messy text boxes.',
      },
      {
        q: 'Is my resume or salary slip uploaded anywhere during conversion?',
        a: 'No. Processing runs 100% inside your browser. You can even disconnect your internet after the page finishes loading and the PDF to Word conversion will still work locally.',
      },
      {
        q: 'Which apps can open the downloaded .docx file?',
        a: 'The output uses the standard Microsoft OpenXML (.docx) format, so it opens natively in Microsoft Word (2007 through Microsoft 365), Google Docs, Apple Pages, WPS Office, and LibreOffice Writer.',
      },
      {
        q: 'Is there a daily file limit or watermark?',
        a: 'No. You can convert as many documents as you need with no sign-up, no email gate, and no watermark added to your output file.',
      },
      {
        q: 'Why does a PDF sometimes extract with odd spacing or missing words?',
        a: 'Some PDFs embed custom font encodings or store text inside vector outlines instead of real characters. If a line appears garbled, check whether copying text from Adobe Reader or Chrome produces the same issue.',
      },
    ],
    relatedTools: [
      {
        title: 'Word to PDF Converter',
        desc: 'Turn your edited .docx back into a print-ready A4 PDF',
        path: '/word-to-pdf',
      },
      {
        title: 'PDF Compressor',
        desc: 'Reduce large PDF sizes for email and job portals',
        path: '/pdf-compressor',
      },
      {
        title: 'Merge PDF Documents',
        desc: 'Combine multiple PDFs into one ordered application file',
        path: '/merge-pdf',
      },
    ],
    relatedPosts: [
      {
        slug: 'convert-pdf-to-word-without-losing-formatting',
        title: 'How to Convert PDF to Word Without Losing Formatting',
        desc: 'Practical cleanup steps, font fixes, and when to use OCR.',
      },
      {
        slug: 'is-it-safe-to-use-online-pdf-tools-browser-vs-upload',
        title: 'Is It Safe to Use Online PDF Tools?',
        desc: 'Browser-based processing vs uploading sensitive files to cloud servers.',
      },
    ],
  },

  'word-to-pdf': {
    id: 'word-to-pdf',
    path: '/word-to-pdf',
    title: 'Word to PDF Converter Free Online – Convert DOCX to A4 PDF | OmniTasker',
    description:
      'Convert Microsoft Word (.docx) files into clean, print-ready A4 PDFs directly in your browser. Free, instant, no signup, and zero file uploads.',
    keywords:
      'word to pdf converter free, docx to pdf online, convert resume to pdf, word to pdf no upload, a4 pdf from docx',
    overviewHeading: 'Why convert Word (.docx) documents to PDF?',
    overviewParagraphs: [
      'A Word document looks slightly different on almost every computer depending on which version of Microsoft Word, LibreOffice, or Google Docs is installed and whether a font is missing. Converting your .docx file to PDF locks your text, headings, and layout into a portable format that opens cleanly on Android phones, iPhones, recruiter portals, and print-shop desktops alike.',
      'OmniTasker’s Word to PDF Converter parses your .docx archive directly in your browser using Mammoth.js and wraps the extracted text cleanly onto A4 pages using `pdf-lib` right on your device. Because nothing is uploaded to a conversion queue, text-based resumes, draft letters, and simple assignments convert quickly without risking privacy.',
      'Be aware of one honest technical limitation of this client-side converter: it currently outputs clean plain-text A4 PDFs using the built-in Helvetica font (WinAnsi Latin encoding). Complex Word elements such as embedded images, shaded multi-column tables, custom fonts, and non-Latin scripts like Hindi/Devanagari are stripped or simplified to plain Latin text. For graphic-heavy or Devanagari Word documents, use Microsoft Word or LibreOffice’s built-in Save as PDF option, and use our PDF tools to merge or tidy them.',
    ],
    whoIsItFor: [
      'Final-year students and freshers submitting resumes and cover letters to campus placement portals.',
      'College students turning typed lab reports, seminar summaries, and assignments into A4 PDFs.',
      'Small business owners converting invoices, quotations, and formal letters before sending on WhatsApp.',
      'Job applicants preparing supporting declarations without installing paid PDF software.',
    ],
    stepsHeading: 'How to convert Word (.docx) to PDF',
    steps: [
      {
        title: 'Select your .docx file',
        desc: 'Drag and drop your Word document into the upload zone or click to pick a file from your phone or computer.',
      },
      {
        title: 'Wait for local parsing',
        desc: 'The browser reads your headings, paragraphs, bullet lists, and tables locally in memory and prepares a clean A4 layout preview.',
      },
      {
        title: 'Check the generated PDF layout',
        desc: 'Make sure page breaks look sensible, headings are legible, and no important contact details are clipped at the bottom margin.',
      },
      {
        title: 'Download and test before sending',
        desc: 'Save the PDF to your device and open it once on your PDF viewer to confirm file size and readability before uploading to a portal or emailing a recruiter.',
      },
    ],
    tips: [
      'Name your final file clearly before sending, for example Aarav-Sharma-Resume.pdf instead of Document1(final).pdf.',
      'Use standard headings, bold emphasis, and simple bullet lists in Word for the cleanest browser-side PDF conversion.',
      'If your resume contains complex two-column graphics, text boxes, or custom icons, export directly via Microsoft Word’s built-in Save as PDF option and then compress it here if needed.',
      'Keep your original .docx file saved safely so future updates stay effortless.',
    ],
    mistakes: [
      'Trying to upload an older .doc or .rtf file directly instead of saving it as .docx first.',
      'Sending a Word file directly for job applications where fonts shift on the recruiter’s screen.',
      'Submitting a PDF without opening it once to verify that phone numbers, email links, and tables rendered properly.',
      'Using bright neon fonts or tiny 7pt body text that becomes hard to read on printed A4 paper.',
    ],
    privacyText:
      'Your .docx file is read solely inside your browser memory. OmniTasker extracts the XML structure on your own CPU, renders the PDF with client-side JavaScript (jsPDF), and initiates a local download. We never see your resume, phone number, salary details, or confidential business letters, and nothing touches a remote server.',
    faqHeading: 'Frequently asked questions about Word to PDF',
    faqs: [
      {
        q: 'Do I need Microsoft Office installed to convert Word to PDF?',
        a: 'No. OmniTasker includes its own client-side .docx reader and PDF generator, so it works on Chrome, Edge, Firefox, and Safari on Windows, Mac, Linux, and Android without Office installed.',
      },
      {
        q: 'Does it support old .doc files from Word 97–2003?',
        a: 'It supports modern .docx files. If your file ends in .doc, open it in LibreOffice Writer, Google Docs, or Word and choose Save As / Download as .docx first.',
      },
      {
        q: 'Will my page size be suitable for Indian printers and portals?',
        a: 'Yes. The converter targets standard A4 paper (210 × 297 mm), which is the default paper size used across Indian offices, colleges, and print shops.',
      },
      {
        q: 'Why did my Word document look slightly simpler in the PDF?',
        a: 'Client-side HTML/PDF conversion prioritises crisp readable text, headings, lists, and clean margins. Proprietary Word features such as floating SmartArt, WordArt, or heavy multi-layer shapes may be simplified.',
      },
      {
        q: 'Are my files stored on OmniTasker servers?',
        a: 'Never. Conversion happens completely locally in your browser tab and is cleared as soon as you reset or close the page.',
      },
      {
        q: 'What if the final PDF is slightly too big for a job portal?',
        a: 'After converting to PDF, open OmniTasker’s PDF Compressor to shrink the file size down to fit portal upload limits like 200 KB, 500 KB, or 1 MB.',
      },
    ],
    relatedTools: [
      {
        title: 'PDF to Word Converter',
        desc: 'Extract editable text back out of any text-based PDF',
        path: '/pdf-to-word',
      },
      {
        title: 'PDF Compressor',
        desc: 'Shrink PDF file size for email and exam uploads',
        path: '/pdf-compressor',
      },
      {
        title: 'Excel to PDF Converter',
        desc: 'Convert spreadsheets and CSV files into A4/landscape tables',
        path: '/excel-to-pdf',
      },
    ],
    relatedPosts: [
      {
        slug: 'word-to-pdf-for-resumes-and-college-assignments',
        title: 'Word to PDF for Resumes & College Assignments: Formatting Tips',
        desc: 'Prevent shifting layouts, choose readable fonts, and name files properly.',
      },
      {
        slug: 'compress-pdf-for-email-and-govt-portals',
        title: 'How to Compress a PDF for Email and Government Job Portals',
        desc: 'Keep text sharp while meeting strict KB and MB upload caps.',
      },
    ],
  },

  'excel-to-pdf': {
    id: 'excel-to-pdf',
    path: '/excel-to-pdf',
    title: 'Excel to PDF Converter Free Online – Convert XLSX, XLS & CSV to PDF | OmniTasker',
    description:
      'Convert Excel (.xlsx, .xls) and CSV spreadsheets to clean, table-formatted PDFs in your browser. Multi-sheet support, zero uploads, completely free.',
    keywords:
      'excel to pdf converter free, xlsx to pdf online, csv to pdf converter, spreadsheet to pdf no upload, convert excel table to pdf',
    overviewHeading: 'Turn messy spreadsheets into clean, shareable PDF tables',
    overviewParagraphs: [
      'Sending a raw Excel workbook over WhatsApp or email often backfires: columns collapse into ### symbols, formulas break when linked files are missing, and recipients accidentally overwrite a cell. Converting your workbook into a PDF preserves your numbers as a fixed, clean report that anyone can open on mobile without installing Excel.',
      'OmniTasker’s Excel to PDF Converter handles modern .xlsx workbooks, legacy .xls spreadsheets, and universal .csv datasets entirely inside your browser. It reads your sheets with SheetJS (xlsx) and lays them out as clean, readable tables with automatic column spacing using jsPDF-AutoTable.',
      'Because financial sheets, GST summaries, payroll registers, and student mark lists frequently contain sensitive figures, running this conversion client-side ensures none of your numbers ever travel to a third-party server.',
    ],
    whoIsItFor: [
      'Accountants, freelancers, and small shopkeepers exporting GST sheets, invoices, and expense logs.',
      'Teachers and college departments turning attendance sheets and internal marklists into shareable PDFs.',
      'Analysts sharing CSV exports or monthly trackers with managers who prefer PDF summaries.',
      'Students submitting data tables inside project reports and internship presentations.',
    ],
    stepsHeading: 'How to convert Excel or CSV to PDF',
    steps: [
      {
        title: 'Upload your spreadsheet file',
        desc: 'Drop any .xlsx, .xls, or .csv file into the converter box. Large files load locally right in your browser memory.',
      },
      {
        title: 'Review sheets and preview table data',
        desc: 'Inspect the detected tabs and sample rows to verify that column headers, numbers, and dates parsed accurately.',
      },
      {
        title: 'Choose orientation and table options',
        desc: 'Select landscape orientation for wide spreadsheets with many columns so text stays comfortable to read without squeezing.',
      },
      {
        title: 'Generate and download your PDF',
        desc: 'Click export to create a neatly styled PDF with alternating row contrast and repeating table headers, ready for printing or WhatsApp sharing.',
      },
    ],
    tips: [
      'Remove completely blank trailing rows and hidden scratch columns in Excel before converting to avoid extra empty pages.',
      'Always prefer Landscape orientation once a table goes past 6 or 7 columns.',
      'Keep header names concise (for example “Invoice Date” instead of a full sentence) so auto-table column widths stay balanced.',
      'Double-check Indian currency symbols and long 12-digit ID numbers (like invoice or bank references) so Excel did not convert them into scientific notation (1.23E+11) before export.',
    ],
    mistakes: [
      'Converting raw CSV files that lack a header row and wondering why the first data row is styled in bold.',
      'Leaving wide remarks columns in Portrait mode where every word wraps to one character per line.',
      'Uploading payroll, PAN, or GST spreadsheets to public cloud converters that retain temporary copies.',
      'Assuming embedded Excel charts, pivot slicers, or VBA macros will execute during browser table export.',
    ],
    privacyText:
      'Spreadsheet files often carry your most sensitive personal or business data. OmniTasker parses every workbook inside your browser using local JavaScript (SheetJS) and builds the PDF with jsPDF right on your machine. No rows, formulas, client names, or amounts are uploaded to any server or logged anywhere.',
    faqHeading: 'Frequently asked questions about Excel to PDF',
    faqs: [
      {
        q: 'Which spreadsheet formats does the Excel to PDF tool support?',
        a: 'It supports modern Microsoft Excel (.xlsx), older Excel 97–2003 (.xls), and plain Comma Separated Values (.csv) files.',
      },
      {
        q: 'Can I convert a workbook that has multiple sheets or tabs?',
        a: 'Yes. The converter detects workbook tabs so you can include the sheets you need in a single structured PDF report.',
      },
      {
        q: 'How should I handle wide spreadsheets with 10 or more columns?',
        a: 'Pick Landscape page orientation and trim any unused columns first. The table engine automatically scales text and wraps long cell entries so columns stay aligned on the page.',
      },
      {
        q: 'Will Excel formulas still calculate inside the PDF?',
        a: 'PDFs are static documents, so formulas are converted into their last saved calculated values. Always open and save your workbook in Excel first so cached values are up to date.',
      },
      {
        q: 'Do charts and floating images from Excel appear in the output PDF?',
        a: 'This tool focuses on clean, crisp tabular data export. If you need to export a dashboard filled with floating charts, use Excel’s Print to PDF option on desktop.',
      },
      {
        q: 'Is it safe to convert GST reports, bank exports, or salary sheets here?',
        a: 'Yes. Everything runs strictly in client-side browser memory with zero network uploads.',
      },
    ],
    relatedTools: [
      {
        title: 'Word to PDF Converter',
        desc: 'Convert .docx reports and letters to print-ready A4 PDF',
        path: '/word-to-pdf',
      },
      {
        title: 'Merge PDF Documents',
        desc: 'Append your PDF spreadsheet table onto an invoice or report',
        path: '/merge-pdf',
      },
      {
        title: 'PDF Compressor',
        desc: 'Shrink multi-page PDF exports for email attachments',
        path: '/pdf-compressor',
      },
    ],
    relatedPosts: [
      {
        slug: 'excel-to-pdf-printing-fit-all-columns',
        title: 'Excel to PDF: How to Fit All Columns Cleanly on One Page',
        desc: 'Practical tips for wide tables, landscape setup, and Indian date formats.',
      },
      {
        slug: 'is-it-safe-to-use-online-pdf-tools-browser-vs-upload',
        title: 'Is It Safe to Use Online PDF Tools?',
        desc: 'Why browser-based tools are safer for GST sheets and financial records.',
      },
    ],
  },

  'pdf-maker': {
    id: 'pdf-maker',
    path: '/pdf-maker',
    title: 'Images to PDF Maker Free Online – Convert JPG, PNG & WebP to PDF | OmniTasker',
    description:
      'Combine multiple JPG, PNG, and WebP photos into a single A4 PDF right in your browser. Drag to reorder pages, adjust orientation, zero uploads, 100% free.',
    keywords:
      'images to pdf converter, jpg to pdf online free, png to pdf maker, combine photos into pdf, scan documents to pdf a4',
    overviewHeading: 'Combine phone photos and scanned documents into one PDF',
    overviewParagraphs: [
      'Most Indian university admissions, scholarship portals, KYC verifications, and job applications ask you to upload documents like your Aadhaar copy, Class 10 and 12 marksheets, or handwritten assignment pages as a single PDF rather than ten separate JPG images. OmniTasker’s Images to PDF Maker lets you select all your photos at once, put them in the right sequence, and export a neat A4 PDF in seconds.',
      'You can mix JPG, PNG, and WebP files together, reorder pages easily with move controls, choose Portrait or Landscape layout, and set clean margins so nothing gets cut off when printed. Everything runs locally in your browser memory, so personal ID scans and family documents stay strictly on your device.',
    ],
    whoIsItFor: [
      'Students compiling handwritten notes, practical files, and answer scripts into one submission PDF.',
      'Job applicants combining marksheets, degree certificates, and experience letters into a single file.',
      'Small businesses bundling paper bills, delivery challans, and expense receipts for monthly accounts.',
      'Tenants and home buyers sharing scanned ID or agreement pages cleanly over email or WhatsApp.',
    ],
    stepsHeading: 'How to convert images into a single PDF',
    steps: [
      {
        title: 'Add all your images',
        desc: 'Select or drag multiple JPG, PNG, or WebP files from your phone gallery or laptop folder into the uploader.',
      },
      {
        title: 'Arrange the exact page order',
        desc: 'Check the thumbnail strip and use the reorder controls so Page 1 is your cover or first marksheet and subsequent pages follow in logical order.',
      },
      {
        title: 'Choose page size and margins',
        desc: 'Select A4 for standard Indian printing and government portals, Letter if needed for international forms, and pick Portrait or Landscape orientation.',
      },
      {
        title: 'Build and download your PDF',
        desc: 'Click generate to compile all images into one clean PDF. If the result exceeds a portal’s KB limit, run it through the PDF Compressor right after.',
      },
    ],
    tips: [
      'Photograph paper documents in even daylight directly from above so corners stay straight and shadows do not obscure text.',
      'Rotate sideways phone photos before adding them so the final PDF reads upright without forcing reviewers to tilt their screens.',
      'If you have 10+ high-megapixel phone photos, compress them slightly first with our Image Compressor so the compiled PDF stays small and quick to upload.',
      'Keep important ID cards cropped neatly to the edges instead of including half a bedsheet or wooden table in the frame.',
    ],
    mistakes: [
      'Combining 8 raw 5 MB phone photos directly and ending up with a 40 MB PDF that fails Gmail’s 25 MB limit.',
      'Forgetting to check page sequence and accidentally putting page 4 before page 2 in an assignment submission.',
      'Uploading scanned Aadhaar, PAN, or passport copies to cloud converter websites that ask for no privacy accountability.',
      'Leaving low-contrast shadows across fine printed text on marksheets so examiners cannot read registration numbers.',
    ],
    privacyText:
      'Government ID cards, marksheets, bank cheques, and medical prescriptions should never sit on a stranger’s cloud server. OmniTasker reads your selected images via local browser APIs, embeds them into a PDF right inside your tab using jsPDF / pdf-lib, and saves the file directly back to your device. No image is ever transmitted online.',
    faqHeading: 'Frequently asked questions about Images to PDF',
    faqs: [
      {
        q: 'Can I mix JPG, PNG, and WebP images inside one PDF?',
        a: 'Yes. You can add any combination of JPG, PNG, and WebP images in a single batch and OmniTasker places each cleanly on its own PDF page.',
      },
      {
        q: 'How do I change the order of pages before creating the PDF?',
        a: 'Every image appears as a thumbnail card with up/down or move controls. Reorder them until the preview sequence matches your desired document flow.',
      },
      {
        q: 'Why is my generated PDF larger than 2 MB or 5 MB?',
        a: 'Modern smartphone cameras shoot very high-resolution photos (often 3–6 MB each). Either compress your images first or pass the finished PDF through OmniTasker’s PDF Compressor.',
      },
      {
        q: 'Does OmniTasker add a watermark to the corner of my pages?',
        a: 'Never. Your exported PDF contains only your images with zero branding, stamps, or watermarks.',
      },
      {
        q: 'Is there a limit on how many photos I can combine?',
        a: 'There is no artificial server cap. Practical limits depend only on your phone or computer’s available RAM—for very large batches of 50+ high-res photos, splitting into smaller groups keeps things snappy.',
      },
      {
        q: 'Which page size should I pick for Indian portals and printing?',
        a: 'Choose A4 (210 × 297 mm), which is standard across Indian government offices, universities, and photocopy shops.',
      },
    ],
    relatedTools: [
      {
        title: 'PDF Compressor',
        desc: 'Shrink your newly built PDF to fit portal KB/MB limits',
        path: '/pdf-compressor',
      },
      {
        title: 'Image Compressor',
        desc: 'Reduce photo file sizes before combining into a PDF',
        path: '/compress-image',
      },
      {
        title: 'Merge PDF Documents',
        desc: 'Join this image PDF together with an existing PDF file',
        path: '/merge-pdf',
      },
    ],
    relatedPosts: [
      {
        slug: 'convert-phone-photos-to-single-pdf-a4',
        title: 'How to Turn Phone Photos of Notes & Marksheets Into a Clean A4 PDF',
        desc: 'Lighting, cropping, rotation, and keeping total file size portal-friendly.',
      },
      {
        slug: 'document-checklist-for-online-govt-job-forms-india',
        title: 'Complete Document Preparation Checklist for Indian Govt Job Forms',
        desc: 'Photo, signature, certificates, and naming habits that prevent rejections.',
      },
    ],
  },

  'pdf-compressor': {
    id: 'pdf-compressor',
    path: '/pdf-compressor',
    title: 'PDF Compressor Free Online – Reduce PDF File Size Without Upload | OmniTasker',
    description:
      'Compress large PDF files to smaller KB or MB sizes right in your browser. Ideal for email attachments, WhatsApp, and Indian government job portals. Zero uploads.',
    keywords:
      'pdf compressor online free, reduce pdf size in kb, compress pdf without losing quality, shrink pdf for govt portal, pdf reducer no upload',
    overviewHeading: 'Why shrink PDF file sizes—and how browser compression works',
    overviewParagraphs: [
      'A PDF that contains scanned marksheets, identity cards, or embedded camera photos can easily balloon to 8 MB or 20 MB, even when it is only three pages long. Most recruitment portals in India enforce strict upload caps—often 100 KB, 200 KB, 500 KB, or 1 MB per PDF—and email attachments above 25 MB bounce outright.',
      'OmniTasker’s PDF Compressor loads your PDF inside your browser with `pdf-lib`, strips unneeded document metadata fields (title, author, subject, keywords), and re-saves the PDF using compressed object streams (`useObjectStreams: true`). It runs completely locally without uploading anything to a remote compression farm, so confidential PDFs like Aadhaar copies, ITR acknowledgements, and signed contracts stay private from start to finish.',
      'Here is the honest technical limitation to know upfront: this client-side tool does **not** re-encode or downsample embedded high-resolution JPEG/PNG images inside an already-built PDF. On metadata-heavy or unpacked text PDFs it delivers strong reductions (for instance, in our own local test, a 5-page metadata-heavy PDF dropped from 17.4 KB to 5.1 KB—a 70.4% saving). On phone-scan PDFs where huge camera photos account for 95% of file weight, shrinking those photos first in our Image Compressor and rebuilding the PDF via Images to PDF Maker will give dramatically smaller file sizes.',
    ],
    whoIsItFor: [
      'Job applicants fitting scanned degree certificates, caste certificates, and NOCs under portal limits.',
      'College students compressing project reports before uploading to LMS portals or emailing faculty.',
      'Working professionals reducing pitch decks and brochures so they send smoothly over WhatsApp and Gmail.',
      'Taxpayers and families shrinking KYC or loan document bundles before sharing securely.',
    ],
    stepsHeading: 'How to compress a PDF file in seconds',
    steps: [
      {
        title: 'Load your oversized PDF',
        desc: 'Drop the PDF onto the compressor tool or tap to browse from your phone or computer. You immediately see its current file size.',
      },
      {
        title: 'Select a compression level',
        desc: 'Start with Recommended (balanced) for clean everyday reduction, or choose a stronger setting when a portal asks for a very tight KB limit.',
      },
      {
        title: 'Run local compression',
        desc: 'Wait a few seconds while your browser processes the pages locally on your CPU—there is no waiting in a server queue.',
      },
      {
        title: 'Inspect readability before downloading',
        desc: 'Compare the new file size against the original, download the compressed PDF, and zoom into small numbers or stamps to confirm they remain crisp and legible.',
      },
    ],
    tips: [
      'If a document holds tiny legal text, QR codes, or official seals, always zoom to 100% after compressing to make sure every digit is still readable.',
      'Keep your original uncompressed master copy in a safe folder—compression removes detail permanently from the output file.',
      'A PDF that is already 99% plain text with no images will shrink very little; big savings always come from heavy embedded photos and scans.',
      'When scanning paper certificates on your phone, turn off raw HDR/high-MP modes so you start with a cleaner, smaller file.',
    ],
    mistakes: [
      'Compressing the same PDF three times in a row instead of adjusting strength once from the original file (repeated lossy passes blur text fast).',
      'Ignoring a portal’s exact MB vs KB wording (200 KB is 0.2 MB, not 2 MB).',
      'Submitting a blurred scan where roll numbers, issue dates, or QR codes cannot be verified during document checks.',
      'Forgetting that password-protected PDFs must be unlocked before client-side compression can read their pages.',
    ],
    privacyText:
      'All PDF optimization executes inside your browser tab using client-side libraries (PDF.js and pdf-lib / Canvas). Your file is never transferred to OmniTasker servers or any third-party cloud processor. Once you close or refresh the page, the temporary memory buffer is cleared automatically.',
    faqHeading: 'Frequently asked questions about PDF compression',
    faqs: [
      {
        q: 'How much smaller can a PDF get?',
        a: 'It depends on what makes your PDF heavy. Because our browser compressor strips metadata and packs object streams with pdf-lib (without downsampling embedded photos), unpacked or metadata-heavy text PDFs can drop sharply—our local 5-page test file fell from 17.4 KB to 5.1 KB (70.4%). Image-heavy phone scans may shrink very little unless you compress the photos first and rebuild via Images to PDF Maker.',
      },
      {
        q: 'Will compressing my PDF change embedded photo quality?',
        a: 'No. Because this tool strips metadata and packs PDF object streams without re-compressing embedded images, vector text, seals, and embedded photos keep their original sharpness.',
      },
      {
        q: 'How should I shrink a scanned PDF under 100 KB or 200 KB if object-stream packing is not enough?',
        a: 'Extract or take the original page photos, compress each photo with OmniTasker’s Image Compressor (targeting a lighter resolution/KB), and re-combine them cleanly using Images to PDF Maker.',
      },
      {
        q: 'Does it work on password-protected bank statement PDFs?',
        a: 'No browser compressor can modify an encrypted PDF without unlocking it first. Remove the password using your PDF viewer’s Print to PDF option on your device, then compress the unlocked copy.',
      },
      {
        q: 'Are compressed PDFs accepted by government portals and banks?',
        a: 'Yes, as long as the document stays clearly legible, correctly oriented, and within the portal’s stated minimum and maximum file size limits.',
      },
      {
        q: 'Does OmniTasker keep a copy of my uploaded PDF?',
        a: 'No. Zero files are uploaded to our servers; compression runs locally inside your device memory.',
      },
    ],
    relatedTools: [
      {
        title: 'Image Compressor',
        desc: 'Compress individual JPG/PNG scans under 20 KB, 50 KB, or 100 KB',
        path: '/compress-image',
      },
      {
        title: 'Merge PDF Documents',
        desc: 'Combine multiple smaller PDFs into one final dossier',
        path: '/merge-pdf',
      },
      {
        title: 'Images to PDF Maker',
        desc: 'Rebuild a cleaner PDF directly from phone photos',
        path: '/pdf-maker',
      },
    ],
    relatedPosts: [
      {
        slug: 'compress-pdf-for-email-and-govt-portals',
        title: 'How to Compress a PDF for Email and Government Job Portals',
        desc: 'Practical ways to hit 200 KB, 500 KB, and 1 MB limits cleanly.',
      },
      {
        slug: 'reduce-image-size-to-20kb-50kb-100kb',
        title: 'How to Reduce Image Size to 20KB, 50KB or 100KB Without Blurring',
        desc: 'Useful when you want to optimize scans before turning them into a PDF.',
      },
    ],
  },

  'merge-pdf': {
    id: 'merge-pdf',
    path: '/merge-pdf',
    title: 'Merge PDF Free Online – Combine Multiple PDF Files in Browser | OmniTasker',
    description:
      'Merge two or more PDF files into one neatly ordered document online for free. Reorder files before merging, no quality loss, no watermarks, zero server uploads.',
    keywords:
      'merge pdf online free, combine pdf files, join multiple pdfs no upload, pdf merger free, merge pdf for job application',
    overviewHeading: 'Combine multiple PDFs into one organized document',
    overviewParagraphs: [
      'When applying for a job, a scholarship, or a university admission, you frequently receive separate PDFs: a resume exported from Word, a semester marksheet downloaded from the university portal, a bonafide certificate, and a scanned experience letter. Most recruiters and application forms prefer a single consolidated PDF rather than five loose attachments.',
      'OmniTasker’s Merge PDF tool joins your files directly at the PDF structural level using pdf-lib inside your browser. That means it does not flatten or re-compress your pages—crisp vector text, clickable links, and original print quality stay intact from the first page to the last.',
    ],
    whoIsItFor: [
      'Job applicants bundling a cover letter, resume, and certificates into one clean PDF packet.',
      'Students merging individual assignment sections, lab outputs, and front-cover pages.',
      'Office teams combining signed approval sheets, annexures, and vendor invoices into one archive.',
      'Families collecting medical bills, prescriptions, and discharge summaries for insurance claims.',
    ],
    stepsHeading: 'How to merge multiple PDF files',
    steps: [
      {
        title: 'Select two or more PDFs',
        desc: 'Drag your PDF files into the upload box or click to choose multiple files from your computer or phone.',
      },
      {
        title: 'Put them in the right sequence',
        desc: 'Use the up and down arrow buttons beside each file name to arrange your documents—for example Cover Letter, Resume, Degree, Experience Letter.',
      },
      {
        title: 'Remove any accidental duplicates',
        desc: 'Double-check file sizes and titles, deleting any extra draft before merging.',
      },
      {
        title: 'Merge and save the combined PDF',
        desc: 'Click Merge PDF to generate one unified file locally and download it instantly without any watermark.',
      },
    ],
    tips: [
      'Rename source files with numbers (01-Cover.pdf, 02-Resume.pdf, 03-Marksheet.pdf) so ordering is effortless.',
      'If one scanned certificate is sideways or huge, fix its orientation or compress it before merging.',
      'After merging, scroll through every page transition once to confirm no page was missed or duplicated.',
      'Check the final merged file size before emailing—combine with our PDF Compressor if it crosses your portal’s limit.',
    ],
    mistakes: [
      'Trying to merge an encrypted/password-protected bank or e-Aadhaar PDF without unlocking it first.',
      'Mixing Portrait and Landscape pages unexpectedly without noticing during preview.',
      'Sending a 30 MB combined PDF full of unoptimized phone scans over a strict 2 MB upload form.',
      'Using upload-based mergers for insurance claims, property deeds, or signed tax papers.',
    ],
    privacyText:
      'Merging runs 100% locally in your web browser via pdf-lib. Your original PDF byte streams are read into memory on your device, concatenated into a new PDF file right inside the tab, and downloaded straight to your storage. Zero bytes leave your machine.',
    faqHeading: 'Frequently asked questions about Merge PDF',
    faqs: [
      {
        q: 'Does merging reduce text sharpness or print quality?',
        a: 'No. Because pdf-lib copies original PDF page objects without rasterizing them into images, vector text and graphics retain their exact original quality.',
      },
      {
        q: 'Can I merge password-protected PDFs?',
        a: 'Not directly. You must unlock password-protected PDFs first on your own device (for instance using your browser’s Print to PDF option after entering the password), then add the unlocked file.',
      },
      {
        q: 'Is there a cap on how many PDFs or pages I can join?',
        a: 'There is no server-imposed limit or paywall. The only practical limit is your device’s available memory (RAM).',
      },
      {
        q: 'Will links inside my resume PDF still work after merging?',
        a: 'In most standard PDFs, embedded hyperlinks and text remain intact because pages are copied directly rather than turned into flat images.',
      },
      {
        q: 'Do you add a cover page or watermark to merged PDFs?',
        a: 'No. Your output contains only the pages from the files you added, in the exact order you selected.',
      },
      {
        q: 'What should I do if the merged PDF is too big to upload?',
        a: 'Run the downloaded merged PDF through OmniTasker’s PDF Compressor to trim embedded scan sizes while keeping text legible.',
      },
    ],
    relatedTools: [
      {
        title: 'PDF Compressor',
        desc: 'Shrink the size of your newly combined PDF',
        path: '/pdf-compressor',
      },
      {
        title: 'Images to PDF Maker',
        desc: 'Convert JPG or PNG scans into PDFs first before merging',
        path: '/pdf-maker',
      },
      {
        title: 'Word to PDF Converter',
        desc: 'Turn your Word cover letter or resume into a PDF to merge',
        path: '/word-to-pdf',
      },
    ],
    relatedPosts: [
      {
        slug: 'merge-pdf-files-for-job-applications',
        title: 'How to Merge PDF Files Cleanly for Job & University Applications',
        desc: 'Best document order, naming conventions, and size checks before uploading.',
      },
      {
        slug: 'compress-pdf-for-email-and-govt-portals',
        title: 'How to Compress a PDF for Email and Government Job Portals',
        desc: 'Trim oversized merged packets so they pass email and portal limits.',
      },
    ],
  },
}


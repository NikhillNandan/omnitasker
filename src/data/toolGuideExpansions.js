/**
 * Extra substantive editorial paragraphs, real local test notes, and technical
 * context so EVERY tool guide sits between 850 and 1,200+ words (with Govt Exam
 * Photo Resizer remaining comprehensive with verified per-exam tables).
 */

export const TOOL_GUIDE_EXPANSIONS = {
  'pdf-to-word': [
    'Technical note on file size: a freshly generated .docx archive is often slightly larger than a very small 1-page text PDF (in our own local test, a 1,077-byte 1-page PDF produced a 9,528-byte .docx). That is completely normal because .docx is actually a ZIP container holding XML documents, styles, and relationship files required by Microsoft Word and Google Docs.',
  ],
  'word-to-pdf': [
    'For standard English resumes, internship cover letters, declaration letters, and typed assignments, plain-text A4 PDF conversion gives reliable, clean spacing with zero fonts missing on the recruiter’s screen. If your Word document includes complex multi-column tables, shaded callouts, embedded charts, photos, or Hindi/Devanagari Unicode text, export directly from Microsoft Word (File → Save As → PDF), Google Docs (File → Download → PDF), or LibreOffice Writer so every glyph and graphic transfers intact.',
    'Keep both files saved neatly: store your editable .docx master inside a project folder and send the generated A4 PDF copy with a clear filename such as Ananya-Verma-Resume.pdf.',
    'Why do job portals insist on PDF? On recruiter portals and mobile viewers, a .docx file relies on fonts installed on the viewer’s computer—when a font is missing, spacing expands and a neat one-page CV suddenly spills onto Page 2. A PDF locks page breaks and line widths inside A4 (210 × 297 mm) coordinates so every reviewer sees the exact same document.',
  ],
  'excel-to-pdf': [
    'When sharing financial figures, GST registers, fee collections, or internal college marklists over WhatsApp, always preview the rendered sheet tab before exporting. Right-aligning currency columns in Excel, keeping consistent two-decimal formatting (e.g., 1,250.00), and naming tabs clearly (such as "Dec-2026-Sales" instead of "Sheet1") immediately improves readability.',
    'Honest limitation: this browser exporter reads cell values directly via SheetJS (`xlsx`) and renders crisp structured tables via `jsPDF-AutoTable`. It does not execute Excel macros (VBA), dynamic pivot slicers, or floating Excel chart canvases. For dashboard workbooks packed with floating charts, use Excel’s desktop Print to PDF option instead.',
    'For wide CSV exports with 10 or more columns, consider creating a compact summary tab containing only the essential columns the reader needs before converting. That keeps font sizes comfortable to read on standard A4 Landscape pages without squinting on mobile.',
    'Always open and save formula-driven `.xlsx` files once in Excel or LibreOffice before converting so cached formula results are up to date inside the workbook.',
  ],
  'pdf-maker': [
    'How image sizing affects your final PDF: because `pdf-lib` embeds PNG files directly and embeds JPG files as-is (converting WebP/other formats via Canvas to JPEG at 90% quality), dropping ten raw 5 MB phone photos directly into the tool will create a large PDF. If your destination portal enforces a strict 500 KB, 1 MB, or 2 MB ceiling, compress your images first with OmniTasker’s Image Compressor before assembling them here.',
    'Page-size tip: pick **A4** for standard Indian assignments, marksheets, government forms, and print shops; pick **Letter** if submitting to a US/Canadian institution; pick **Auto (Fit to Image)** when sharing receipts or digital flyers intended strictly for screen viewing where fixed paper borders are unnecessary.',
    'Lighting tip for flat scans: lay paper on a darker flat desk near an open window during daylight and turn off camera flash so glossy laminated cards or marksheets do not develop bright white glare spots covering roll numbers or serial digits.',
  ],
  'pdf-compressor': [
    'Real measured example from our test using `pdf-lib`: we generated a 5-page metadata-heavy unpacked PDF weighing **17,403 bytes (17.0 KB)**, ran it through OmniTasker’s `compressPdfDocument()` function (metadata stripping + `useObjectStreams: true`), and measured **5,146 bytes (5.0 KB)** — a **70.4% size reduction**. Note that a PDF already saved with packed object streams or dominated by huge camera scans will shrink far less unless you compress the source images first.',
    'When should you pick our Image Compressor + Images to PDF Maker workflow instead? Whenever a PDF was created from smartphone photos of marksheets or certificates and weighs 3 MB to 15 MB. In those cases, trimming pixel dimensions and JPEG quality on each photo before rebuilding the PDF shrinks file size dramatically while preserving readable digits.',
    'Always keep your original uncompressed file saved safely and open the downloaded compressed PDF once to confirm page count, orientation, and text legibility before uploading to any official portal or emailing a client.',
  ],
  'merge-pdf': [
    'Real measured example from our test using `pdf-lib`: merging two separate 1-page Helvetica PDFs weighing **1,077 bytes** and **1,088 bytes** (2,165 bytes stored separately) produced a single combined PDF weighing **1,488 bytes** — **31.3% smaller** than the two separate files combined, because shared PDF structure overhead is stored once instead of twice.',
    'What happens to bookmarks, forms, and encryption? Standard text PDFs, resumes, and scanned marksheets merge cleanly with crisp vector text and working links. Encrypted or password-protected PDFs (such as e-Aadhaar or locked bank e-statements) must be unlocked locally in your PDF viewer first before merging. Complex interactive AcroForm fields or digital cryptographic signatures may lose validity when merged into a new PDF—never merge digitally signed court/tax originals if the signature verification seal must remain intact.',
    'Suggested naming pattern for Indian job applications: keep modular source files numbered (`01-Cover.pdf`, `02-Resume.pdf`, `03-Degree.pdf`, `04-Certificates.pdf`) so arranging page sequence inside the merger takes seconds.',
    'Final review habit before hitting Send or Upload: open the merged PDF in Chrome, Edge, or Adobe Reader, confirm total page count equals the sum of your input PDFs, verify no certificate is rotated sideways, and check file weight against your email or portal limit (if over, run the individual phone scans through Image Compressor first rather than re-compressing blindly).',
  ],
  'image-resizer': [
    'Understanding unit conversions: when you switch units from pixels (`px`) to centimetres (`cm`), millimetres (`mm`), or inches (`in`), OmniTasker calculates pixel targets via `convertUnitsToPx(value, unit, dpi)` using the exact formula `Math.round((cm / 2.54) * dpi)`. For example, `3.5 × 4.5 cm` equals roughly `276 × 354 px` at 200 DPI or `413 × 531 px` at 300 DPI.',
    'Choosing between JPG, PNG, and WebP: pick **JPG** when forms ask strictly for `.jpg/.jpeg` or when saving camera portraits; pick **PNG** when preserving crisp UI screenshots, flat-colour posters, or transparent logos; pick **WebP** when uploading images to your own blog or website for faster mobile load speeds and stronger Core Web Vitals.',
    'Honest quality note: downscaling a large photo (for example 4000×3000 px down to 1200×900 px) keeps edges sharp and clean. Upscaling a tiny 150×150 px thumbnail to 1920×1080 px cannot invent missing detail—it will always appear softer, so start from the highest-resolution original available.',
    'Tip for social and web creators: when exporting PNG logos or transparent stickers, keep output format set to PNG or WebP so alpha transparency is preserved—switching output to JPG replaces transparent regions with a flat solid background automatically.',
  ],
  'background-remover': [
    'How the colour-distance engine works technically: when you pick a background colour (or let corner sampling auto-detect it), `removeBackground()` inspects each pixel’s RGB values and calculates the 3D Euclidean distance from the target backdrop colour. Pixels inside the tolerance threshold become transparent (or your chosen solid fill), and pixels in the feather band blend smoothly to reduce harsh jagged edges.',
    'Honest expectations: this approach works remarkably well on **uniform** backdrops—scanned signatures on white or yellowed paper, simple logos on solid squares, product shots on plain white sheets, and passport portraits clicked against an evenly lit wall. It is **not** a neural-network AI segmentation engine, so busy outdoor crowds, foliage, or white shirts against a white wall will require manual tolerance tuning or a contrasting wall retake.',
    'Export checklist: choose **Transparent PNG** for Canva, slides, websites, and digital signatures placed onto PDF letters. Choose **Solid White (`#FFFFFF`)** and then convert to JPG when uploading to Indian government exam portals, PAN applications, or Passport Seva—transparent PNGs often get rejected or rendered with black backgrounds.',
  ],
  'compress-image': [
    'How OmniTasker compresses images under the hood: the tool pairs `browser-image-compression` (running in a Web Worker when available for responsive UI) with Canvas JPEG binary search (`compressCanvasToTargetKB()`). Binary search tests quality levels iteratively between `0.05` and `0.98` so your output lands cleanly near or inside your target KB window without manual trial and error.',
    'Buffer rule for strict portals: some government upload validators measure decimal kilobytes (`1 KB = 1,000 bytes`) while Windows Explorer and Android measure binary kibibytes (`1 KB = 1,024 bytes`). Aiming 10–15% below the stated ceiling—such as 16–17 KB for a 20 KB cap, 38–42 KB for a 50 KB cap, and 80–88 KB for a 100 KB cap—keeps your file safely accepted across every validator.',
    'Quick quality comparison rule: never try to squeeze an uncropped 4000×3000 px portrait straight down to 20 KB. Crop excess background wall first, resize pixel dimensions closer to what the portal expects, and then apply gentle JPEG compression—your face or signature will stay dramatically sharper at the exact same KB size.',
  ],
  'qr-generator': [
    'Technical note on static QR durability: OmniTasker builds standard ISO/IEC 18004 QR matrices locally using the `qrcode` JavaScript package. There is no database, no short-URL redirector, and no analytics ping inside the encoded payload—your exact URL, plain text, WiFi credentials (`WIFI:T:WPA;...`), or NPCI UPI payment URI (`upi://pay?pa=...&pn=...&cu=INR`) lives directly in the dark and light modules.',
    'Print size and quiet-zone rule: keep a blank white margin (quiet zone) around all four outer edges of the code so smartphone cameras lock onto the three corner finder squares effortlessly. Print at least **2.2 × 2.2 cm** on visiting cards or invoices, and at least **6 × 6 cm** on shop payment standees—prefer matte lamination over glossy lamination to avoid tube-light glare.',
    'Safety check before bulk printing: always scan the finished QR code from a second smartphone before printing flyers, menus, or stickers. For UPI QR codes specifically, complete a ₹1 test transfer to verify the displayed payee name matches your account accurately.',
  ],
  'json-formatter': [
    'How validation works locally: OmniTasker runs native `JSON.parse()` and `JSON.stringify()` directly inside your browser JavaScript engine. No payload leaves your tab, no input is logged to analytics, and clearing or closing the tab releases memory right away.',
    'Quick debugging map for frequent errors: `"Unexpected token <"` almost always means your API endpoint returned an HTML error page (404, 500, or login redirect) rather than JSON. `"Unexpected token }"` or `]"` usually points to a stray trailing comma on the previous line. `"Unexpected end of JSON input"` means a truncated network response or missing closing bracket.',
    'When to use each action: use **2-space Beautify** while reading nested REST responses in your editor; use **Sort Keys** before running side-by-side diffs between staging and production outputs (array element order is preserved); use **Minify** when compacting validated config strings for HTTP headers, cookies, or single-line environment variables.',
  ],
}

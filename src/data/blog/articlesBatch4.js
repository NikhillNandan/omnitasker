/**
 * Blog Batch 4 (Articles 13–16):
 * 13. remove-image-background-for-passport-photo
 * 14. create-upi-payment-qr-code-for-shop
 * 15. format-validate-debug-json-errors
 * 16. is-it-safe-to-use-online-pdf-tools-browser-vs-upload
 */

export const BLOG_BATCH_4 = [
  {
    slug: 'remove-image-background-for-passport-photo',
    title: 'How to Remove an Image Background for Passport & Exam Photos (Free)',
    metaDescription:
      'Step-by-step guide to turning a dull wall photo into a clean white-background passport portrait or crisp signature cutout locally in your browser without paying credits.',
    category: 'Image Guides',
    publishedDate: '2026-11-23',
    updatedDate: '2026-12-08',
    author: 'OmniTasker Team',
    readTime: '6 min read',
    excerpt:
      'How to prepare a passport photo or scanned signature at home with a plain white background—and avoid common edge and file-format mistakes.',
    relatedTools: [
      { title: 'Background Remover', path: '/background-remover', desc: 'Remove uniform backgrounds and fill pure white or transparent.' },
      { title: 'Govt Exam Photo & Signature Resizer', path: '/govt-exam-photo-resizer', desc: 'Resize the clean white-background image to exam KB limits.' },
      { title: 'Custom Image Resizer', path: '/image-resizer', desc: 'Switch transparent PNG cutouts cleanly to JPG when needed.' },
    ],
    sections: [
      {
        heading: 'When you actually need a background remover (and when a plain wall is enough)',
        paragraphs: [
          'Most Indian exam forms, passport applications, and company ID portals ask for a plain white or light-coloured background. Even if you take a neat portrait against a bedroom wall, indoor lighting often makes that wall look yellowish, muddy grey, or uneven with dark shoulder shadows.',
          'OmniTasker’s browser-based Background Remover erases uniform background tones directly on your device so you can export either a transparent PNG (great for logos and Canva banners) or a clean pure white (#FFFFFF) portrait ready for online forms—without creating accounts, buying credits, or uploading your face to third-party servers.',
        ],
      },
      {
        heading: 'Set yourself up for a clean cutout before clicking anything',
        bullets: [
          'Stand 2–3 feet away from a plain wall so your shoulders do not cast a thick dark outline behind your ears.',
          'Wear a darker shirt or kurta that contrasts clearly against the wall—a white shirt against a white wall makes colour-based removal tricky.',
          'Face a window directly during daytime so both cheeks are lit evenly without harsh shadows on one side.',
          'Keep your hair tidy and away from bright overhead bulbs that create glowing highlights blending into the wall.',
        ],
      },
      {
        heading: 'Step-by-step: changing a passport photo background to white',
        steps: [
          {
            title: 'Upload your portrait to the Background Remover',
            desc: 'Drop your JPG, PNG, or WebP photo onto the canvas directly in your browser.',
          },
          {
            title: 'Sample the wall colour and tune tolerance gently',
            desc: 'Click the background area and nudge the tolerance slider up gradually until shadows vanish cleanly while hair edges and shirt collars stay intact.',
          },
          {
            title: 'Pick Solid White (#FFFFFF) fill',
            desc: 'For passport and government exam photos, replace transparency with pure white—never leave a checkerboard transparent backdrop.',
          },
          {
            title: 'Resize and export as JPG for portals',
            desc: 'Pass the clean portrait into OmniTasker’s Govt Exam Photo & Signature Resizer to set exact pixels, optional Name & Date strip (only when required), and target KB range in JPG format.',
          },
        ],
      },
      {
        heading: 'Bonus use: cleaning dull grey shadows off scanned signatures',
        paragraphs: [
          'The exact same workflow rescues dim phone photos of signatures and handwritten declarations. When a yellow bulb turns white A4 paper dull beige, removing that beige background tone leaves crisp dark black ink sitting on pure white—which then compresses much more cleanly down to 10–20 KB.',
        ],
      },
      {
        heading: 'Transparent PNG vs white-fill JPG: which should you download?',
        paragraphs: [
          'Pick transparent PNG for website logos, stickers, YouTube thumbnails, PowerPoint slides, and digital signatures you plan to place over PDF letters. Pick solid white JPG for Indian government exam portals, PAN applications, job portals, and passport forms, because those upload forms reject transparent PNGs or fill transparent regions with solid black.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does the white background remover work better on plain walls than outdoor scenes?',
        a: 'Client-side colour removal isolates pixels similar to the sampled backdrop tone. Uniform walls, paper sheets, and studio backdrops separate cleanly, while busy outdoor trees or patterned curtains have too many overlapping colours.',
      },
      {
        q: 'How do I prevent parts of my shirt or eyes from disappearing?',
        a: 'Lower the tolerance slider slightly so only background pixels close to the wall colour get cleared. Wearing clothing that contrasts with the wall helps tremendously.',
      },
      {
        q: 'Can I upload a transparent PNG straight to SSC, UPSC, or IBPS?',
        a: 'No—fill the background with pure white (#FFFFFF) and export as JPG/JPEG, because exam portals reject transparent PNGs or turn transparent pixels black.',
      },
      {
        q: 'Are there daily limits or watermarked downloads?',
        a: 'No. OmniTasker’s Background Remover runs free in your browser with zero credits, signups, or watermarks.',
      },
      {
        q: 'Is my portrait sent to a remote AI server?',
        a: 'No. All pixel operations execute locally in your browser using HTML5 Canvas image arrays.',
      },
    ],
  },

  {
    slug: 'create-upi-payment-qr-code-for-shop',
    title: 'How to Create a Permanent UPI Payment QR Code for Your Shop or Freelance Work',
    metaDescription:
      'Generate a permanent, non-expiring UPI payment QR code (works with GPay, PhonePe, Paytm, BHIM) in PNG or vector SVG—plus essential test-scan and security tips.',
    category: 'Business & Dev',
    publishedDate: '2026-11-26',
    updatedDate: '2026-12-08',
    author: 'OmniTasker Team',
    readTime: '6 min read',
    excerpt:
      'Stop paying for "dynamic" QR trials that stop working after 14 days. Learn how standard upi://pay QR codes work and how to print crisp SVG standees safely.',
    relatedTools: [
      { title: 'QR Code Generator', path: '/qr-generator', desc: 'Create permanent static UPI, URL, and WiFi QR codes.' },
      { title: 'Images to PDF Maker', path: '/pdf-maker', desc: 'Place your printed QR sheet neatly onto an A4 PDF.' },
      { title: 'Custom Image Resizer', path: '/image-resizer', desc: 'Resize PNG QR graphics cleanly for invoices and WhatsApp.' },
    ],
    sections: [
      {
        heading: 'Static vs dynamic QR codes: why some "free" QR codes stop working',
        paragraphs: [
          'If you have ever printed a flyer or counter sticker using a random QR generator website only to find it dead two weeks later with a "Trial Expired" screen, you ran into a dynamic redirect QR code. Those sites encode their own tracking link inside the square so they can charge a monthly fee later.',
          'A static UPI QR code encodes the standard NPCI payment link directly into the black-and-white pattern—there is no middleman server, no expiry date, and zero subscription fee. As long as your UPI ID remains active, that QR code keeps working forever.',
        ],
      },
      {
        heading: 'What goes inside a standard UPI payment QR link',
        paragraphs: [
          'Under the hood, Indian UPI QR codes follow a simple URI format recognised by BHIM, Google Pay, PhonePe, Paytm, Amazon Pay, and banking apps:',
        ],
        bullets: [
          'pa (Payee Address): your exact UPI ID, such as yourname@okicici or shopname@ybl.',
          'pn (Payee Name): the display name shown to customers on the payment confirmation screen.',
          'am (Amount — optional): leave blank for open counter payments, or fill a fixed number (e.g., 499.00) when invoicing a specific fee or course price.',
          'cu (Currency): INR for Indian Rupee transactions.',
          'tn (Transaction Note — optional): a short reference like "Invoice 104" or "Tuition Fee".',
        ],
      },
      {
        heading: 'Step-by-step: generating and printing a reliable UPI QR code',
        steps: [
          {
            title: 'Verify your exact UPI ID inside your bank/UPI app',
            desc: 'Copy your Virtual Payment Address (VPA) directly from Google Pay, PhonePe, BHIM, or your business bank app—never type it from memory.',
          },
          {
            title: 'Open OmniTasker’s QR Code Generator',
            desc: 'Select the UPI Payment mode, enter your UPI ID, payee name, and optional fixed amount or note.',
          },
          {
            title: 'Keep high contrast colours',
            desc: 'Classic dark black or deep navy squares on pure white scan reliably even under tube-light glare, scratched lamination, or budget smartphone cameras.',
          },
          {
            title: 'Download SVG for printing or PNG for WhatsApp',
            desc: 'Choose SVG if sending to a print shop for counter standees, visiting cards, or stickers—vector SVGs stay razor sharp at any size. Use PNG for digital invoices and WhatsApp sharing.',
          },
          {
            title: 'Run a real ₹1 test scan before printing bulk copies',
            desc: 'Scan the generated QR code from another phone, confirm the exact payee name displayed matches your account, and complete a ₹1 test transfer before printing standees.',
          },
        ],
      },
      {
        heading: 'Security reminders for shopkeepers and freelancers',
        bullets: [
          'Physically inspect counter stickers regularly to make sure nobody pasted a different sticker over your shop’s QR code.',
          'Remember: scanning a UPI QR code only sends money—you never need to scan someone’s QR code or enter your UPI PIN to RECEIVE a payment.',
          'Prefer official soundbox or merchant QR solutions from your bank if you need instant voice alerts, GST settlement logs, or high daily merchant transaction caps.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a UPI QR code generated on OmniTasker charge any commission?',
        a: 'No. OmniTasker simply encodes your standard upi://pay link locally inside your browser. Zero fees, no tracking redirects, and no intermediaries are involved.',
      },
      {
        q: 'Will it work with GPay, PhonePe, Paytm, and BHIM?',
        a: 'Yes. Because it follows the standard UPI URI structure, major UPI-enabled apps read it cleanly. Always run a quick test scan to verify your exact UPI ID.',
      },
      {
        q: 'What is the difference between a blank amount QR and a fixed amount QR?',
        a: 'Leaving amount blank lets customers type any rupee value (ideal for shops and cafés). Setting a fixed amount pre-fills the payment screen (handy for fixed workshop fees or individual invoices).',
      },
      {
        q: 'Should I print PNG or SVG on a laminated counter standee?',
        a: 'Always send the SVG file to your designer or print shop—it scales cleanly without blurry square corners.',
      },
      {
        q: 'Is my UPI ID saved on OmniTasker servers?',
        a: 'No. QR generation executes strictly in your browser memory with zero network uploads.',
      },
    ],
  },

  {
    slug: 'format-validate-debug-json-errors',
    title: 'How to Format, Validate & Fix Common JSON Syntax Errors',
    metaDescription:
      'Practical developer guide to beautifying minified JSON, minifying payloads, sorting keys for diffing, and fixing the 6 most common JSON.parse syntax errors quickly.',
    category: 'Business & Dev',
    publishedDate: '2026-11-29',
    updatedDate: '2026-12-08',
    author: 'OmniTasker Team',
    readTime: '7 min read',
    excerpt:
      'Why JSON rejects JavaScript habits like trailing commas and single quotes—plus a quick troubleshooting checklist for broken API responses.',
    relatedTools: [
      { title: 'JSON Formatter & Validator', path: '/json-formatter', desc: 'Beautify, minify, sort keys, and debug JSON locally.' },
      { title: 'QR Code Generator', path: '/qr-generator', desc: 'Encode compact JSON config snippets into QR codes.' },
      { title: 'Excel to PDF Converter', path: '/excel-to-pdf', desc: 'Turn exported tabular reports into clean shareable PDFs.' },
    ],
    sections: [
      {
        heading: 'Why strict JSON breaks even when an object looks right in JavaScript',
        paragraphs: [
          'JavaScript Object Notation (JSON) looks almost identical to a JavaScript object literal, which leads to constant confusion when editing config files, Postman bodies, or API payloads by hand. Under RFC 8259, JSON is much stricter than JavaScript or Python dictionaries—one tiny missing double quote or extra comma causes the entire payload to fail parsing.',
          'Formatting minified text first inside a validator immediately reveals nesting levels, unmatched brackets, and the exact line where parsing stopped.',
        ],
      },
      {
        heading: 'The 6 most common JSON syntax errors (and how to fix them)',
        table: {
          headers: ['Error Cause', 'Broken Example', 'Valid JSON Fix'],
          rows: [
            ['Trailing comma', '{"a": 1, "b": 2,}', '{"a": 1, "b": 2}'],
            ['Single quotes', "{'name': 'Asha'}", '{"name": "Asha"}'],
            ['Unquoted object keys', '{status: "ok"}', '{"status": "ok"}'],
            ['Comments inside JSON', '{ // config\n "port": 3000 }', '{ "port": 3000 }'],
            ['Python booleans/None', '{"active": True, "note": None}', '{"active": true, "note": null}'],
            ['Unescaped inner quotes', '{"msg": "Say "Hi""}', '{"msg": "Say \\"Hi\\""}'],
          ],
        },
      },
      {
        heading: 'Step-by-step debugging workflow for messy API payloads',
        steps: [
          {
            title: 'Paste the raw payload into OmniTasker’s JSON Formatter',
            desc: 'All parsing runs right inside your browser using native JSON.parse()—zero payloads leave your laptop.',
          },
          {
            title: 'Click Validate / Format (2-space or 4-space)',
            desc: 'Valid payloads snap immediately into readable indented blocks. Invalid inputs highlight the syntax issue so you can jump straight to the problem line.',
          },
          {
            title: 'Sort keys before comparing two responses',
            desc: 'When debugging why a staging API behaves differently from production, clicking Sort Keys orders properties alphabetically so diff tools highlight only real value changes.',
          },
          {
            title: 'Minify when placing JSON inside env vars or headers',
            desc: 'Once validated, click Minify to strip optional spaces and line breaks so payloads shrink neatly for HTTP headers, cookies, or single-line .env strings.',
          },
        ],
      },
      {
        heading: 'Security hygiene when using online JSON formatters',
        paragraphs: [
          'Developers regularly paste staging webhook dumps, OAuth responses, or database records into web formatters without checking where the site sends that text. Even when using a 100% client-side tool like OmniTasker, build the habit of redacting live bearer tokens, database passwords, and real customer emails whenever you share or inspect logs on a shared machine.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does JSON not allow // comments?',
        a: 'JSON was designed strictly as a lightweight data-interchange format rather than a human config scripting language. If you need comments, store metadata inside a regular key or use JSONC/YAML in build tooling that explicitly supports comments.',
      },
      {
        q: 'Does sorting keys alphabetically break arrays?',
        a: 'No. Proper JSON key sorting reorders object keys alphabetically while preserving the exact index sequence of every array.',
      },
      {
        q: 'Why did JSON.parse fail on "Unexpected token < in JSON at position 0"?',
        a: 'That almost always means the API returned an HTML error page (starting with <!DOCTYPE html> or <html>, like a 404 or 500 error) instead of JSON. Check the HTTP status code and response content type.',
      },
      {
        q: 'Is it safe to paste internal API responses into OmniTasker?',
        a: 'Yes—OmniTasker parses, formats, sorts, and minifies JSON purely inside your browser memory with zero backend upload requests.',
      },
      {
        q: 'Should I use 2-space or 4-space indentation?',
        a: 'Both produce completely valid JSON. Most JavaScript/TypeScript projects prefer 2 spaces to keep deeply nested payloads compact on laptop screens.',
      },
    ],
  },

  {
    slug: 'is-it-safe-to-use-online-pdf-tools-browser-vs-upload',
    title: 'Is It Safe to Use Online PDF Tools? Browser-Based vs Upload Servers',
    metaDescription:
      'Understand the real privacy difference between upload-based cloud converters and client-side browser PDF tools—especially for Aadhaar, PAN, bank statements, and resumes.',
    category: 'Privacy & Safety',
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-08',
    author: 'OmniTasker Team',
    readTime: '6 min read',
    excerpt:
      'Not all "free online PDF tools" work the same way under the hood. Learn how to tell in 10 seconds whether a site uploads your file or processes it privately on your device.',
    relatedTools: [
      { title: 'PDF to Word Converter', path: '/pdf-to-word', desc: '100% client-side text extraction with zero uploads.' },
      { title: 'PDF Compressor', path: '/pdf-compressor', desc: 'Compress sensitive IDs and certificates locally in RAM.' },
      { title: 'Merge PDF Documents', path: '/merge-pdf', desc: 'Combine PDFs right inside your browser tab.' },
    ],
    sections: [
      {
        heading: 'The hidden difference behind "Free Online Converter" websites',
        paragraphs: [
          'When you search Google for "compress PDF" or "merge Aadhaar PDF", two sites can look identical on the surface—a friendly drag-and-drop box, a progress bar, and a Download button. Under the hood, however, they operate on completely opposite architectures:',
        ],
        table: {
          headers: ['Aspect', 'Traditional Upload Server', 'Client-Side Browser Tool (OmniTasker)'],
          rows: [
            ['Where your file goes', 'Uploaded over internet to a remote cloud server', 'Stays inside your phone/laptop RAM'],
            ['Processing engine', 'Remote Linux/cloud backend queue', 'Your browser via JavaScript, Canvas & WebAssembly'],
            ['Risk of server leak or retention', 'Depends entirely on provider’s deletion policy', 'Zero server copy exists to leak or retain'],
            ['Speed on slow mobile data', 'Slow upload + queue + slow download', 'Instant after the page finishes loading'],
            ['Works offline after loading?', 'No', 'Yes—processing runs locally'],
          ],
        },
      },
      {
        heading: 'Which documents deserve extra caution?',
        paragraphs: [
          'Before dropping any file onto a random converter, pause and ask what happens if that document leaks. Documents like Aadhaar copies, PAN scans, passport pages, bank e-statements, ITR acknowledgements, medical lab reports, signed employment contracts, and GST Excel sheets contain personal and financial identifiers that attackers love.',
          'Whenever possible, handle sensitive documents strictly using offline desktop software or verified client-side browser utilities where zero bytes travel across the network.',
        ],
      },
      {
        heading: 'How to check for yourself in 15 seconds (no technical skills needed)',
        steps: [
          {
            title: 'Try the Airplane Mode / Offline test',
            desc: 'Load the tool page completely in your browser. Turn off Wi-Fi or turn on Airplane Mode briefly, then drop a dummy PDF or image and run the tool. True client-side tools still finish normally; upload-based sites fail immediately.',
          },
          {
            title: 'Watch the browser Network tab (for curious users)',
            desc: 'Press F12 → Network inside Chrome or Edge before uploading a test file. On a pure client-side tool, zero large POST requests leave your device when you select or convert the file.',
          },
          {
            title: 'Read the Privacy Policy carefully',
            desc: 'Look for specific explanations of how files are processed—not just vague slogans like "military-grade encryption". Even encrypted uploads still land on someone else’s hard drive temporarily.',
          },
        ],
      },
      {
        heading: 'Practical everyday safety habits for students and office users',
        bullets: [
          'Use Masked Aadhaar downloads from uidai.gov.in whenever the full 12-digit number is not strictly required.',
          'Avoid using public cyber café computers to leave unencrypted folders of PAN, Aadhaar, and signatures on the Desktop—always delete files and empty the Recycle Bin if you must use a shared PC.',
          'Keep strong passwords on archived personal folders and never email unmasked ID documents to unverified recruiters.',
          'Check that the website uses HTTPS (padlock icon) so scripts cannot be tampered with in transit over public Wi-Fi.',
        ],
      },
      {
        heading: 'How India’s DPDP Act fits in',
        paragraphs: [
          'India’s Digital Personal Data Protection (DPDP) Act, 2023 emphasizes data minimisation—collecting only what is strictly necessary. Choosing browser-based utilities takes data minimisation to its logical extreme for file processing: because your files never upload to OmniTasker, we never collect, store, or process copies of your documents on any server.',
        ],
      },
    ],
    faqs: [
      {
        q: 'If a site says "files deleted after 1 hour", is that the same as client-side?',
        a: 'No. "Deleted after 1 hour" means your file WAS uploaded to a remote server and stored there temporarily. Client-side processing means the file never leaves your device in the first place.',
      },
      {
        q: 'Do OmniTasker tools really work without uploading files?',
        a: 'Yes. All 12 utilities on OmniTasker—including PDF to Word, Word to PDF, Excel to PDF, Image Compressor, Background Remover, Govt Exam Photo Resizer, Merge PDF, QR Generator, and JSON Formatter—run entirely inside your browser memory.',
      },
      {
        q: 'Why does OmniTasker show a fast loading spinner the first time I open a tool?',
        a: 'Your browser downloads the tiny JavaScript/WebAssembly engine once so it can execute conversions locally on your CPU instead of sending your documents to a server.',
      },
      {
        q: 'Can browser tools still have ads without seeing my files?',
        a: 'Yes. Advertising scripts (when enabled after approval) display page-level ads based on page context/cookies—they never receive access to local files you drop inside the browser tool.',
      },
      {
        q: 'Should I still avoid public Wi-Fi when submitting official govt forms?',
        a: 'Always prefer your personal mobile data or trusted home Wi-Fi when submitting sensitive applications or making exam fee payments.',
      },
    ],
  },
]


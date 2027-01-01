/** Canonical End-User License Agreement for desktop and web. Do not fork this text. */

export const EULA_TITLE = 'End-User License Agreement (EULA)'
export const EULA_PRODUCT = 'Vista Image Studio'
export const EULA_VERSION = '2026-12-28'
export const EULA_LAST_UPDATED = 'December 28, 2026'
export const EULA_LICENSOR = 'The Streamic'
export const EULA_CONTACT = 'thestreamic@gmail.com'
export const EULA_CONTACT_MAILTO = `mailto:${EULA_CONTACT}`
export const EULA_SITE_PRIMARY = 'https://vistaimagestudio.thestreamic.in'
export const EULA_SITE_PUBLISHER = 'https://thestreamic.in'
export const EULA_STORAGE_KEY = 'vista-eula-accepted'
export const EULA_COPYRIGHT_YEAR = 2026

export const EULA_PATH = '/eula'
export const PRIVACY_PATH = '/privacy'
export const NOTICES_PATH = '/notices'
export const NOTICES_FILE_PATH = '/THIRD-PARTY-LICENSES.txt'

export const EULA_TEXT = `END-USER LICENSE AGREEMENT (EULA)
VISTA IMAGE STUDIO

Last Updated: September 27, 2026

PLEASE READ THIS END-USER LICENSE AGREEMENT ("AGREEMENT") CAREFULLY BEFORE
INSTALLING, ACCESSING, OR USING VISTA IMAGE STUDIO (THE "SOFTWARE"). BY
DOWNLOADING, INSTALLING, ACCESSING, OR USING THE SOFTWARE, OR BY CLICKING
"I AGREE," YOU ("YOU" OR "USER") ACCEPT AND AGREE TO BE BOUND BY THE TERMS
OF THIS AGREEMENT. IF YOU DO NOT AGREE TO THESE TERMS, DO NOT DOWNLOAD,
INSTALL, ACCESS, OR USE THE SOFTWARE.

This Agreement is between you and The Streamic ("Licensor," "we," "us," or
"our"), the publisher and distributor of Vista Image Studio, accessible via
vistaimagestudio.thestreamic.in and thestreamic.in.

--------------------------------------------------------------------------
1. DEFINITIONS
--------------------------------------------------------------------------

1.1 "Software" means the Vista Image Studio application in any form
distributed by Licensor, including the desktop application, the web
application, all associated files, AI models and algorithms bundled
with or served alongside it, documentation, updates, and any successor
versions.

1.2 "User Content" means any photos, images, files, or other content that
you import into, create with, or export from the Software.

1.3 "Third-Party Components" means any open-source or third-party
software, libraries, models, or code incorporated into or distributed
with the Software, as identified in the accompanying NOTICES or
THIRD-PARTY-LICENSES file.

--------------------------------------------------------------------------
2. LICENSE GRANT
--------------------------------------------------------------------------

2.1 Grant. Subject to your compliance with this Agreement, Licensor
grants you a limited, non-exclusive, non-transferable, non-sublicensable,
revocable license to install and use the Software, currently made
available free of charge, for personal or internal business use on
devices you own or control.

2.2 Restrictions. You shall not, and shall not permit any third party to:
  (a) copy, modify, adapt, translate, or create derivative works of the
      Software, except as expressly permitted by this Agreement or
      applicable law;
  (b) reverse engineer, decompile, disassemble, or otherwise attempt to
      derive the source code of the Software, except to the extent such
      restriction is prohibited by applicable law;
  (c) rent, lease, lend, sell, sublicense, redistribute, or otherwise
      transfer the Software or any rights therein to any third party;
  (d) remove, alter, or obscure any proprietary notices, labels, or marks
      on or in the Software;
  (e) use the Software for any unlawful purpose, or to process, generate,
      or distribute content that infringes the rights of any third party
      or violates applicable law;
  (f) use the Software to process content depicting child sexual abuse,
      non-consensual intimate imagery, or any other content prohibited
      under applicable law; or
  (g) circumvent, disable, or interfere with any security or
      license-verification features of the Software.

2.3 Reservation of Rights. All rights not expressly granted to you are
reserved by Licensor. This Agreement does not grant you any rights to
Licensor's trademarks, trade names, logos, or brand features (including
"Vista Image Studio," "The Streamic," "SignalBytes," or "AssetVista")
except as necessary to identify that you are a user of the Software.

2.4 Free Availability; No Guarantee of Continued Availability. The
Software is currently offered free of charge as part of a promotional
launch. Licensor reserves the right, at its sole discretion and at any
time, to (a) begin charging for the Software or any features, (b) offer
paid tiers alongside a free tier, (c) discontinue free access, or (d)
discontinue the Software entirely, in each case with or without notice,
subject to Section 9 (Term and Termination).

--------------------------------------------------------------------------
3. YOUR CONTENT AND DATA
--------------------------------------------------------------------------

3.1 Ownership of User Content. As between you and Licensor, you retain
all right, title, and interest in and to your User Content, including
all photos and images you import, edit, or export using the Software.
Licensor claims no ownership over, and no license to, your User Content.

3.2 Processing of User Content. The Software is designed so that User
Content is processed in the Software running on your device (in a
browser or desktop runtime, including Web Workers where used). Licensor
does not operate a photo-upload, photo-hosting, or cloud photo-editing
service for your library as part of core editing, and does not claim a
licence to use your User Content. You acknowledge that:
  (a) the web application requires network access to load and update the
      Software, scripts, styles, fonts, WASM runtimes, model files, and
      other assets from hosting infrastructure;
  (b) hosting providers, CDNs, DNS, TLS terminators, browsers, and
      network operators may log ordinary technical data about those
      requests;
  (c) this Section describes the Software as designed for core editing
      and does not extend to any separate online activity you choose
      (for example visiting Licensor's marketing site, emailing support,
      or any future opt-in online feature that is separately disclosed
      at the time of use); and
  (d) Licensor does not warrant that every session is offline or that
      no network traffic occurs when you use the Software.

3.3 Your Responsibility for Content. You are solely responsible for your
User Content and for ensuring you have all rights necessary to import,
edit, process, and export it using the Software, including rights
related to any third-party images, likenesses, trademarks, or copyrighted
material contained in your User Content. Licensor has no practical
ability to review, moderate, or control User Content processed in your
browser or desktop runtime and disclaims all responsibility for it.

3.4 AI-Assisted Features. The Software includes automated features
(including but not limited to background removal, denoising, upscaling,
face enhancement, low-light correction, dehaze, clarity adjustment, and
natural-language command parsing) that algorithmically alter User
Content ("AI Features"). Those features are designed to run in the
Software on your device. You acknowledge that:
  (a) AI Features are automated and may produce unexpected, inaccurate,
      or undesirable results;
  (b) face enhancement and similar features are experimental and may not
      perform reliably;
  (c) you are responsible for reviewing all output before relying on,
      publishing, or distributing it; and
  (d) Licensor makes no representation that AI Feature output will be
      accurate, suitable, or fit for any particular purpose.

3.5 Local Storage of User Content. Imported images, thumbnails, processed
pixels, and project autosave ("Local Copies") are written to storage on
the device and browser profile on which you use the Software, as
described below. Licensor does not operate a user photo library from
which Local Copies can be recovered after you delete them from that
device.

  (a) Web application. Imported photographs and thumbnails are stored in
      the browser's IndexedDB database named "vista-media-library,"
      object store "imports." On Microsoft Windows, Google Chrome stores
      that database in the browser profile then in use at:
      %LOCALAPPDATA%\\Google\\Chrome\\User Data\\<Profile>\\IndexedDB\\https_vistaimagestudio.thestreamic.in_0.indexeddb.leveldb
      together with the accompanying ".indexeddb.blob" folder. Microsoft
      Edge stores the same database under
      %LOCALAPPDATA%\\Microsoft\\Edge\\User Data\\<Profile>\\IndexedDB\\
      using the same site folder name. "<Profile>" means that browser
      profile, commonly named "Default," or "Profile 1" where another
      profile is in use. The edited project, including processed image
      data, is stored in that same profile's localStorage under the key
      "vista-autosave." Pixels in an open editing session are held in
      memory. A file outside those locations is created only when you
      export to a folder you select.

  (b) Desktop application. Local Copies are stored in the operating-system
      application-data folder for "Vista Image Studio." On Microsoft
      Windows that folder is %APPDATA%\\Vista Image Studio\\, which
      resolves to C:\\Users\\<you>\\AppData\\Roaming\\Vista Image Studio\\,
      where "<you>" is the Windows account name of the person using the
      Software. The most recent project autosave is the file
      "autosave\\recovery.lumen" inside that folder. Imported photographs
      are stored in the IndexedDB directory inside that folder for the
      origin "lumen://app."

  (c) The paths in this Section 3.5 are generic locations on the end
      user's own device. They are stated so that you may inspect or
      delete Local Copies. They are not accounts, cloud buckets, or
      storage facilities of Licensor. You may remove Local Copies by
      clearing this site's data in the browser, uninstalling the desktop
      application, or deleting the folders named above.

  (d) The Privacy Policy published for the Software describes these
      storage locations in further detail and applies together with this
      Section 3.5.

--------------------------------------------------------------------------
4. PRIVACY
--------------------------------------------------------------------------

4.1 Accounts and Analytics. The Software does not require account
creation with Licensor. Analytics and crash-reporting SDKs are off by
default in the editor. Local Copies are stored in the locations stated
in Section 3.5. The Software's Privacy Centre panel is a local status
view of host, desktop paths (where applicable), and related settings; it
does not mean the web application works without network access.

4.2 Network Delivery and Limited Data We May Receive. Use of the web
application necessarily involves network requests to obtain the Software
and its assets. Hosting and related infrastructure may process technical
logs of those requests as described in the Privacy Policy. If you contact
Licensor (e.g., via thestreamic@gmail.com) for support or feedback, or if
the Software includes an optional update-check or crash-reporting feature,
Licensor may receive limited information as necessary to provide that
specific function. Any such optional feature will be disclosed to you
in-app. This Agreement does not itself constitute a full Privacy Policy;
where a separate Privacy Policy is published for the Software, its terms
apply in addition to this Section 4.

--------------------------------------------------------------------------
5. THIRD-PARTY COMPONENTS
--------------------------------------------------------------------------

5.1 The Software may include Third-Party Components licensed under
separate open-source or third-party license terms, identified in the
accompanying NOTICES or THIRD-PARTY-LICENSES file distributed with the
Software. Your use of such Third-Party Components is subject to the
applicable third-party license terms in addition to this Agreement.
Licensor makes no representations or warranties regarding Third-Party
Components beyond what is stated in their respective licenses.

--------------------------------------------------------------------------
6. UPDATES
--------------------------------------------------------------------------

6.1 Licensor may, but is not obligated to, provide updates, patches, or
new versions of the Software. Such updates may be applied automatically
or may require your action. This Agreement governs any updates unless
accompanied by a separate license.

--------------------------------------------------------------------------
7. DISCLAIMER OF WARRANTIES
--------------------------------------------------------------------------

7.1 THE SOFTWARE IS PROVIDED "AS IS" AND "AS AVAILABLE," WITHOUT WARRANTY
OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY. TO THE MAXIMUM
EXTENT PERMITTED BY APPLICABLE LAW, LICENSOR EXPRESSLY DISCLAIMS ALL
WARRANTIES, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND
NON-INFRINGEMENT, AND ANY WARRANTIES ARISING OUT OF COURSE OF DEALING OR
USAGE OF TRADE.

7.2 LICENSOR DOES NOT WARRANT THAT: (A) THE SOFTWARE WILL BE
UNINTERRUPTED, ERROR-FREE, OR SECURE; (B) ANY DEFECTS WILL BE CORRECTED;
(C) THE SOFTWARE IS FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS; OR (D)
RESULTS OBTAINED FROM USE OF THE SOFTWARE, INCLUDING AI FEATURE OUTPUT,
WILL MEET YOUR REQUIREMENTS OR EXPECTATIONS.

7.3 YOU ARE SOLELY RESPONSIBLE FOR MAINTAINING BACKUP COPIES OF YOUR USER
CONTENT. LICENSOR IS NOT RESPONSIBLE FOR ANY LOSS, CORRUPTION, OR
UNINTENDED MODIFICATION OF USER CONTENT, WHETHER CAUSED BY THE SOFTWARE,
A SOFTWARE DEFECT, USER ERROR, OR ANY OTHER CAUSE.

--------------------------------------------------------------------------
8. LIMITATION OF LIABILITY
--------------------------------------------------------------------------

8.1 TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL
LICENSOR, ITS FOUNDER, AFFILIATES, OR ANY RELATED BRANDS (INCLUDING THE
STREAMIC, SIGNALBYTES, OR ASSETVISTA) BE LIABLE FOR ANY INDIRECT,
INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES,
INCLUDING BUT NOT LIMITED TO LOSS OF DATA, LOSS OF PROFITS, LOSS OF
GOODWILL, BUSINESS INTERRUPTION, OR COST OF SUBSTITUTE SOFTWARE, ARISING
OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE SOFTWARE, EVEN
IF LICENSOR HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

8.2 IF YOU USE THE SOFTWARE FOR BUSINESS, THEN TO THE MAXIMUM EXTENT
PERMITTED BY APPLICABLE LAW LICENSOR IS NOT LIABLE TO YOU FOR ANY LOSS OR
DAMAGE CONNECTED WITH IT, HOWEVER CAUSED, INCLUDING BY NEGLIGENCE. IF A
COURT DECIDES THAT THIS EXCLUSION CANNOT APPLY IN FULL, LICENSOR'S TOTAL
LIABILITY TO YOU FOR ALL CLAIMS TOGETHER IS LIMITED TO RS. 1 (ONE INDIAN
RUPEE) OR THE SAME VALUE IN YOUR CURRENCY.
If you use it for business, you must tell us in writing about any claim within
12 months of when you first knew of the problem, and give us 30 days to put it
right before you start legal action, unless you need an urgent court order.
If a court finds that a claim you made as a business user was knowingly false, you will pay our
reasonable legal costs. IF
YOU ARE A CONSUMER, THIS
SECTION 8.2 DOES NOT APPLY TO YOU, AND YOUR LEGAL RIGHTS ARE NOT AFFECTED.

8.3 The limitations in this Section 8 apply regardless of the legal
theory on which a claim is based (contract, tort, negligence, strict
liability, or otherwise) and even if any limited remedy fails of its
essential purpose. Some jurisdictions do not allow the exclusion or
limitation of certain damages or implied warranties; in such
jurisdictions, the above limitations apply only to the maximum extent
permitted by applicable law, and Licensor's liability will be limited to
the smallest amount permitted by law.

8.4 Nothing in this Agreement excludes or limits liability that cannot be
excluded or limited under applicable law, including liability for death
or personal injury caused by negligence, or fraud.

--------------------------------------------------------------------------
9. INDEMNIFICATION
--------------------------------------------------------------------------

This section applies only to business users. It does not apply to consumers.

9.1 To the maximum extent permitted by applicable law, you agree to
indemnify, defend, and hold harmless Licensor and its founder from and
against any claims, liabilities, damages, losses, and expenses (including
reasonable legal fees) arising out of or in any way connected with: (a)
your User Content; (b) your use or misuse of the Software; (c) your
violation of this Agreement; or (d) your violation of any rights of a
third party.

--------------------------------------------------------------------------
10. TERM AND TERMINATION
--------------------------------------------------------------------------

10.1 This Agreement is effective upon your first use of the Software and
continues until terminated.

10.2 You may terminate this Agreement at any time by uninstalling the
Software and destroying all copies in your possession.

10.3 Licensor may terminate or suspend your license to use the Software
at any time if you breach this Agreement, without prejudice to any other
rights or remedies available to Licensor.

10.4 Upon termination, all rights granted to you under this Agreement
immediately cease. Sections 3.1, 3.3, 5, 7, 8, 9, 11, and 12 shall
survive termination.

--------------------------------------------------------------------------
11. EXPORT AND COMPLIANCE
--------------------------------------------------------------------------

11.1 You agree to comply with all applicable export control and economic
sanctions laws and regulations in connection with your use of the
Software.

--------------------------------------------------------------------------
12. GENERAL
--------------------------------------------------------------------------

12.1 Entire Agreement. This Agreement, together with any Privacy Policy
and NOTICES/THIRD-PARTY-LICENSES file, constitutes the entire agreement
between you and Licensor regarding the Software and supersedes all prior
agreements and understandings.

12.2 Changes to this Agreement. Licensor may update this Agreement from
time to time. Material changes will be indicated by an updated "Last
Updated" date and, where practicable, notice within the Software.
Continued use of the Software after changes take effect constitutes
acceptance of the revised Agreement.

12.3 Severability. If any provision of this Agreement is held invalid or
unenforceable, that provision shall be enforced to the maximum extent
permissible, and the remaining provisions shall remain in full force and
effect.

12.4 No Waiver. No failure or delay by Licensor in exercising any right
under this Agreement shall operate as a waiver of that right.

12.5 Assignment. You may not assign or transfer this Agreement without
Licensor's prior written consent. Licensor may assign this Agreement
without restriction, including in connection with a merger, acquisition,
or sale of assets.

12.6 Governing Law. This Agreement shall be governed by the laws of
Ireland, without regard to its conflict of laws principles.

12.7 Dispute Resolution. The courts of Ireland shall have exclusive
jurisdiction over any dispute arising out of or relating to this
Agreement or the Software.

12.8 Contact. Questions about this Agreement may be directed to
thestreamic@gmail.com.

--------------------------------------------------------------------------
ACKNOWLEDGEMENT
--------------------------------------------------------------------------

BY CLICKING "I AGREE," OR BY DOWNLOADING, INSTALLING, OR USING THE
SOFTWARE, YOU ACKNOWLEDGE THAT YOU HAVE READ THIS AGREEMENT, UNDERSTAND
IT, AND AGREE TO BE BOUND BY ITS TERMS.

(c) 2026 The Streamic. All rights reserved.`

export const EULA_MARKDOWN = EULA_TEXT

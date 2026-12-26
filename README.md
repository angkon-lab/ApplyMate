# ApplyMate

Local-first Manifest V3 extension for Brave and Chrome.

## Version 2.0.0
- Personal, education, contact, address and passport profiles
- Two separate referee profiles (first name, last name, institution and official email)
- Stores data in `chrome.storage.local`; no ApplyMate server
- Skips non-empty fields and never submits a form

## Install
1. Download and extract this repository (or clone it).
2. Open `brave://extensions` or `chrome://extensions`.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the folder containing `manifest.json`.
5. Pin ApplyMate.

## Use
Fill the profile sections, click **Save profile**, open an application form, then choose **Fill this page**. Review all values and submit yourself.

## Privacy
Browser local storage is not a dedicated encrypted password vault. Do not use on shared devices if saving passport/NID details. Do not commit personal profile data or documents to GitHub. The repository should contain source code only. Referees' details should be saved/used only with their permission.

## Limitations
Field labels and custom form widgets vary. Some fields may not be detected, particularly inside frames or custom controls. Referee matching uses section headings where available and may need site-specific tuning. Verify all data and date formats. ApplyMate does not bypass site protections, upload documents or submit forms.

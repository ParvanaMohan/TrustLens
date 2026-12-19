# TrustLens — Internship & Job Offer Checker

**Verify before you trust. Think before you click.**

TrustLens is a web-based safety tool designed to help students identify potential scams in internship offers, job opportunities, suspicious links, and UPI payment requests. It analyzes submitted information, highlights warning signs, and generates a risk score to help users make more informed decisions.

**Live Demo:** https://parvanamohan.github.io/TrustLens/

**GitHub Repository:** https://github.com/ParvanaMohan/TrustLens

---

## About the Project

TrustLens was developed as a student project to address the growing concern of fraudulent internship offers, fake recruitment messages, suspicious payment requests, and online scams.

Students searching for internships and job opportunities may encounter fake recruiters, unrealistic salary promises, requests for registration fees, and suspicious links. TrustLens brings several basic safety checks together in one accessible web application.

The project aims to encourage students to pause, examine warning signs, and independently verify opportunities before sharing personal information or making payments.

## Key Features

- **Internship and Job Offer Checker:** Analyzes offer text for suspicious wording and potential recruitment scam indicators.
- **Screenshot Analysis:** Extracts text from uploaded screenshots using Optical Character Recognition (OCR).
- **Multilingual OCR:** Supports English, English + Hindi, and English + Malayalam text extraction.
- **Risk Score:** Provides a score from 0 to 100 based on detected warning signs.
- **Link Checker:** Examines submitted URLs for potentially suspicious patterns.
- **UPI ID Checker:** Checks submitted UPI IDs for potential warning signs.
- **Scam Alerts:** Presents scam-related alerts and safety information.
- **Report a Scam:** Helps users prepare a complaint draft.
- **Learning Resources:** Offers guidance on recognizing scams and practicing safer online behavior.
- **Local Report History:** Saves analysis reports in the browser using LocalStorage.

## Screenshots

| ![TrustLens Offer Checker](Screenshots/checkoffer.png)            |     ![TrustLens Screenshot Upload](Screenshots/uploadscreenshots.png)   |

| ![TrustLens Scam Detection](Screenshots/scam.png)                 |     ![TrustLens UPI Checker](Screenshots/upi.png)                       |

| ![TrustLens Report a Scam](Screenshots/reportscam.png)            |

## How It Works

1. **Submit information:** Enter an offer message, upload a screenshot, or provide a link or UPI ID.
2. **Analyze:** The application checks the submitted information using predefined rules. Uploaded screenshots are processed using OCR to extract text.
3. **Review the result:** Examine the risk score and the warning signs displayed by the application.
4. **Verify independently:** Contact the company through independently verified official channels.
5. **Take action:** Use the available learning resources or prepare a complaint draft if necessary.

## Risk Score Interpretation

| Risk Score | Interpretation |
|---|---|
| 0–24 | Lower detected risk; verification is still necessary |
| 25–54 | Caution advised; verify the details |
| 55–100 | High detected risk; investigate carefully before proceeding |

**Note:** The risk score is an indicative, rule-based assessment. It does not prove that an offer is genuine or fraudulent.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structures the web application |
| CSS3 | Styles the interface |
| JavaScript | Implements interactions and analysis logic |
| Tesseract.js | Extracts text from uploaded screenshots using OCR |
| LocalStorage | Stores report history in the browser |
| GitHub Pages | Hosts the live application |

## Project Structure

```text
TrustLens/
├── index.html
├── style.css
├── script.js
├── README.md
└── Screenshots/
    ├── checkoffer.png
    ├── uploadscreenshots.png
    ├── scam.png
    ├── upi.png
    ├── reportscam.png
    └── placeholder.txt
```

## Getting Started

### Run Locally

1. Clone or download the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Ensure an internet connection is available for external libraries such as Tesseract.js.

No backend server or database configuration is required for the current implementation.

## Privacy and Limitations

- Screenshot text extraction is performed in the browser using OCR.
- Analysis history is stored in browser LocalStorage.
- The application uses predefined rules and patterns rather than a comprehensive fraud-detection system.
- A risk score cannot independently establish whether a company, recruiter, website, or UPI recipient is trustworthy.
- Scam alerts and example entries should be independently verified.
- Users should avoid entering passwords, OTPs, banking credentials, or other sensitive information.

## Future Enhancements

- Integration with verified company and recruitment databases.
- Improved scam detection and contextual analysis.
- More extensive multilingual support.
- Verified community-based scam reporting.
- Additional URL and domain reputation checks.
- Improved accessibility and mobile usability.

## Acknowledgement

Developed as a student project in connection with **TEDx RSET Pre-Event 2 — Campus Uncharted**, focused on transforming concepts into working technological solutions.

## Disclaimer

TrustLens is an educational project intended to promote awareness of recruitment scams and safer online decision-making. Its results are indicative only and should not replace independent verification or professional advice. Always verify opportunities through official channels before sharing personal information or making payments.

---

**TrustLens — Verify before you trust.**

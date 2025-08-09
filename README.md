# Form Builder - upliance.ai (assignment)

## What's included
A Vite + React + TypeScript project implementing:
- Dynamic form builder (/create)
- Preview (/preview)
- My Forms list (/myforms)
- localStorage persistence (key: forms_v1)
- Derived fields via simple formula using `{{fieldId}}` placeholders
- Basic validations (notEmpty, minLength, maxLength, email, password)

## How to run locally
1. `npm install`
2. `npm run dev`
3. Open the displayed localhost URL.

## Notes
- This project is intentionally minimal but structured to be extended.
- Derived formulas are evaluated via a small safe wrapper; use `{{fieldId}}` placeholders.

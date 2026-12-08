# Farmers Database 2.0

Farmer registration and visitor entry system for **KVK Krishnagiri** (Krishi Vigyan Kendra), Tamil Nadu.

## Live pages

- [Farmer Registration](https://kvk-kgi-git.github.io/Database-2.0/)
- [Visitor Entry (staff only)](https://kvk-kgi-git.github.io/Database-2.0/visitor.html)

## Features

- Registration with a unique KVK Farmer ID
- Duplicate check by mobile number
- English and Tamil registration page
- Searchable Panchayat, occupation, crop and animal husbandry lists
- Post Office selection by PIN code
- Confirmation email, if the farmer gives an email address
- PIN-protected visitor entry
- Mobile-friendly layout

## How it works

| Part | Technology |
|---|---|
| Front end | HTML, CSS and JavaScript on GitHub Pages |
| Back end | Google Apps Script web app |
| Data | Google Sheets |
| Email | Gmail |

## Files

- `index.html`: farmer registration
- `visitor.html`: visitor entry
- `api.js`: connects the pages to the Apps Script back end

The back-end code is kept privately in Apps Script and is not part of this repository.

## Privacy

This system collects personal details of farmers for KVK Krishnagiri's services and activities. Do not add farmer data, PINs or other secrets to this repository.

## Developer

Developed by DiNeShKuMaR for KVK Krishnagiri.

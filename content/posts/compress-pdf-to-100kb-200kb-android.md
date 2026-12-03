---
title: "How to Compress a PDF to 200 KB or 100 KB on Android (Without Uploading It)"
description: "An upload form wants your PDF under 200 KB or 100 KB. Here's how to get there on an Android phone, offline, without making the document unreadable."
date: "2026-11-28"
seoTitle: "Compress a PDF to 200 KB or 100 KB on Android"
author: "DuoStrick Studio"
category: "Tips & Tricks"
tags: ["docqora", "pdf-tools", "compress-pdf", "compress-pdf-to-200kb", "compress-pdf-to-100kb", "reduce-pdf-size", "online-form-upload", "offline-pdf", "android-tips"]
image: "/blog/docqora-banner.jpg"
imageAlt: "Docqora compressing a scanned PDF on an Android phone to fit a 200 KB upload limit"
readTime: 6
featured: false
summary: ["Scanned pages are what make a PDF big. Remove pages the form doesn't need first, then compress.", "In Docqora, try Balanced compression, check the size, and only move to Strong if you are still over the limit.", "If a file still won't fit, rescan at a lower resolution in greyscale, or split it if the portal accepts several uploads. Always check the result is readable."]
---

Application portals, exam forms, visa sites and HR systems love a hard file limit: *"PDF only, maximum 200 KB."* Some go lower, to 100 KB. Your scanned certificate is 2.4 MB.

Most people search for an online compressor and upload the file. For a mark sheet, a passport scan or a bank statement, that means handing a sensitive document to a server you know nothing about. You can do the whole job on your phone instead, and it is usually faster.

This guide uses [**Docqora**](/apps/docqora), our free PDF toolkit for Android. It has no internet permission, so the file never leaves the phone. The same ideas apply to any offline tool.

## Why your PDF is so big

A PDF made from typed text is small: a few pages of text often come in well under 100 KB. A PDF made from a **scan or a phone photo** is different. Each page is stored as a picture, and the picture is most of the file size.

So the size of a scanned PDF depends on three things:

- **How many pages** it has
- **How large each page image is** (its resolution)
- **Colour or greyscale.** Colour images take much more space.

Compression works by storing those page images more efficiently. That is why scans shrink a lot and text-only PDFs barely change.

## Step 1: Check what the form actually needs

Before compressing anything, open the PDF and ask: does the portal need every page?

A two-sided certificate scanned as four pages, a blank back page, or an instructions sheet you scanned by mistake all add size. Docqora's page tools let you delete, reorder or rotate pages, so remove the ones you don't need. Every page you remove is size you don't have to squeeze out of the pages that remain.

## Step 2: Compress, starting gently

1. Open Docqora and tap **Compress**.
2. Choose the PDF.
3. Start with **Balanced** and save the copy. The original file is not changed.
4. Check the new size in your file manager.

If it is under the limit, stop. If not, run **Strong** on the *original* file, not on the already-compressed copy. Compressing the same images twice tends to make text blurry without saving much more space.

| Starting point | What usually works |
|---|---|
| Text PDF (typed, not scanned) | Often under the limit already; Light or Balanced is enough |
| 1–2 scanned pages | Balanced, then Strong if needed |
| Many scanned pages | Remove pages, then Strong; consider splitting (Step 4) |
| Colour photo of a document | Strong, or rescan in greyscale (Step 3) |

## Step 3: If it still won't fit, fix the scan, not the PDF

Getting a multi-page colour scan under 100 KB is hard for any compressor. The bigger win is to make a lighter scan in the first place:

- **Scan in greyscale or black-and-white** unless the form asks for colour. This alone often cuts the size dramatically.
- **Use a lower resolution.** Forms are read on screen, and around 150 dpi is usually enough for text to stay legible. Scanner apps sometimes default to much higher.
- **Crop to the page.** A photo with the table, your hand and the background around the document stores all of that as well.

Then turn the images into a PDF with Docqora's **Image to PDF**, and compress if you still need to.

## Step 4: Split when the portal allows it

Some portals have a per-file limit but accept several files: "Upload each certificate separately," or "Page 1" and "Page 2" boxes. In that case use **Split** in Docqora, by page range or one file per page. Each part then has the whole limit to itself.

Read the form carefully first. If it wants *one* file, splitting won't help.

## Step 5: Check it's still readable

A file under the limit that nobody can read is a rejected application. Before uploading:

- Zoom to 100% and read the smallest text: roll numbers, dates, signatures, stamps.
- Check that photos on ID documents are still recognisable.
- If it is borderline, go back a step (Balanced instead of Strong, or a slightly higher scan resolution) and accept a file closer to the limit.

## "Without losing quality": a straight answer

You will see tools promising to compress a PDF "without losing quality". For text PDFs that's broadly true, because there is little to lose. For scans it isn't: getting a photo-heavy file from megabytes down to 100 KB *always* means storing less detail. The real goal is to lose quality you can't see at normal reading size, and to keep checking that you haven't crossed that line.

## Why do this offline?

The documents that hit upload limits are the ones you'd least like to leave lying on someone else's server: ID cards, mark sheets, salary slips, address proofs. With an offline tool there is nothing to delete afterwards and no policy to trust, because the file never went anywhere. Docqora also works in airplane mode, which is handy in an office or exam centre with poor signal.

## Quick checklist

1. Delete pages the form doesn't need.
2. Compress with **Balanced**, check the size.
3. Still too big? **Strong**, starting from the original file.
4. Still too big? Rescan in greyscale at a lower resolution, crop, and rebuild with Image to PDF.
5. Multiple uploads allowed? **Split**.
6. Read it at 100% before you submit.

For merging several documents into one upload, or adding a password before you email a PDF, see our guide to [compressing, merging and splitting PDFs offline](/blog/compress-merge-pdf-offline-android-docqora).

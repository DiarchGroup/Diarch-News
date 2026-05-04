'use client'

import React, { useState } from 'react'

interface Section {
  id: string
  title: string
  content: React.ReactNode
}

function Accordion({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState<string | null>(sections[0]?.id ?? null)

  return (
    <div style={{ border: '1px solid #e2e2e2', borderRadius: 8, overflow: 'hidden' }}>
      {sections.map((section, i) => (
        <div key={section.id} style={{ borderTop: i === 0 ? 'none' : '1px solid #e2e2e2' }}>
          <button
            onClick={() => setOpen(open === section.id ? null : section.id)}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '14px 18px',
              background: open === section.id ? '#f5f5f5' : '#fff',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 15,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {section.title}
            <span style={{ fontSize: 12, color: '#666' }}>{open === section.id ? '▲' : '▼'}</span>
          </button>
          {open === section.id && (
            <div style={{ padding: '16px 18px', background: '#fafafa', fontSize: 14, lineHeight: 1.7 }}>
              {section.content}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function FieldTable({ rows }: { rows: { field: string; desc: string; required: boolean }[] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8 }}>
      <thead>
        <tr style={{ background: '#f0f0f0' }}>
          <th style={thStyle}>Field</th>
          <th style={thStyle}>What it does</th>
          <th style={{ ...thStyle, width: 80 }}>Required</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.field} style={{ borderBottom: '1px solid #e8e8e8' }}>
            <td style={{ ...tdStyle, fontFamily: 'monospace', color: '#1a6e4a' }}>{r.field}</td>
            <td style={tdStyle}>{r.desc}</td>
            <td style={{ ...tdStyle, textAlign: 'center' }}>{r.required ? '✅' : '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const thStyle: React.CSSProperties = {
  padding: '8px 10px',
  textAlign: 'left',
  fontWeight: 600,
  fontSize: 13,
  border: '1px solid #e2e2e2',
}

const tdStyle: React.CSSProperties = {
  padding: '8px 10px',
  fontSize: 13,
  border: '1px solid #e8e8e8',
  verticalAlign: 'top',
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 6, padding: '10px 14px', margin: '10px 0', fontSize: 13 }}>
      💡 {children}
    </div>
  )
}

function Warning({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff3e0', border: '1px solid #ffcc80', borderRadius: 6, padding: '10px 14px', margin: '10px 0', fontSize: 13 }}>
      ⚠️ {children}
    </div>
  )
}

const articleFields = [
  { field: 'title', desc: 'The headline shown on the website', required: true },
  { field: 'slug', desc: 'URL path — always click Generate after typing title', required: true },
  { field: 'excerpt', desc: 'Short summary (max 300 characters) shown in article cards', required: true },
  { field: 'body', desc: 'Full article content with rich text editor', required: false },
  { field: 'heroImage', desc: 'Main article image — set hotspot on the subject', required: false },
  { field: 'author', desc: 'Journalist who wrote the article — must exist first', required: true },
  { field: 'section', desc: 'Main category: India, Sports, Business, etc.', required: true },
  { field: 'topics', desc: 'Tags for the article — can add multiple', required: false },
  { field: 'isFeatured', desc: 'Show in Featured section on homepage', required: false },
  { field: 'isBreaking', desc: 'Add BREAKING NEWS label — use sparingly', required: false },
  { field: 'publishedAt', desc: 'Date and time of publication', required: true },
  { field: 'readingTime', desc: 'Estimated reading time in minutes (word count ÷ 200)', required: false },
  { field: 'seoTitle', desc: 'Headline for Google (50–70 chars)', required: false },
  { field: 'seoDescription', desc: 'Summary for Google (120–160 chars)', required: false },
  { field: 'ogImage', desc: 'Image for WhatsApp/Twitter share — defaults to heroImage', required: false },
  { field: 'language', desc: "'en' for English, 'hi' for Hindi", required: false },
  { field: 'hindiCategory', desc: 'Hindi sub-category — only shown when language = hi', required: false },
]

const videoFields = [
  { field: 'title', desc: 'Video headline', required: true },
  { field: 'slug', desc: 'URL path — click Generate', required: true },
  { field: 'thumbnail', desc: 'Preview image shown before play', required: true },
  { field: 'muxVideo', desc: 'Upload video file directly (MP4)', required: false },
  { field: 'embedUrl', desc: 'Paste YouTube or Vimeo URL instead of uploading', required: false },
  { field: 'duration', desc: 'Video length in seconds (e.g., 180 = 3 minutes)', required: true },
  { field: 'section', desc: 'Category the video belongs to', required: false },
  { field: 'topics', desc: 'Tags', required: false },
  { field: 'publishedAt', desc: 'Date and time of publication', required: true },
  { field: 'description', desc: 'Short description of the video', required: false },
]

const authorFields = [
  { field: 'name', desc: 'Full name of journalist', required: true },
  { field: 'slug', desc: 'Click Generate after name', required: true },
  { field: 'role', desc: "e.g., 'Senior Reporter', 'Editor'", required: false },
  { field: 'bio', desc: 'Short biography', required: false },
  { field: 'avatar', desc: 'Profile photo — set hotspot on face', required: false },
  { field: 'socialLinks.twitter', desc: 'Twitter profile URL', required: false },
  { field: 'socialLinks.linkedin', desc: 'LinkedIn profile URL', required: false },
  { field: 'socialLinks.email', desc: 'Email address', required: false },
]

const sectionFields = [
  { field: 'name', desc: 'Section name e.g., India, Sports', required: true },
  { field: 'slug', desc: 'URL slug — Generate from name', required: true },
  { field: 'description', desc: 'Short description of the section', required: false },
  { field: 'color', desc: 'Hex color code e.g., #E3120B for red', required: false },
  { field: 'order', desc: 'Display order — lower number = appears first in nav', required: true },
]

const topicFields = [
  { field: 'name', desc: 'Topic name e.g., Budget 2025, IPL', required: true },
  { field: 'slug', desc: 'Click Generate after name', required: true },
  { field: 'description', desc: 'What this topic covers', required: false },
  { field: 'isTrending', desc: 'Mark as trending — appears in trending section', required: false },
]

const hindiCategories = [
  { hindi: 'राष्ट्रीय', english: 'National' },
  { hindi: 'राज्य', english: 'State' },
  { hindi: 'खेल', english: 'Sports' },
  { hindi: 'मनोरंजन', english: 'Entertainment' },
  { hindi: 'व्यापार', english: 'Business' },
  { hindi: 'तकनीक', english: 'Technology' },
  { hindi: 'विदेश', english: 'International' },
]

const accordionSections: Section[] = [
  {
    id: 'quickstart',
    title: '⚡ Quick Start — Publish Your First Article (5 Steps)',
    content: (
      <ol style={{ paddingLeft: 20, margin: 0 }}>
        <li style={{ marginBottom: 8 }}><strong>Click Article</strong> in the left sidebar → click the compose icon (pencil).</li>
        <li style={{ marginBottom: 8 }}><strong>Type your Title</strong> → click <strong>Generate</strong> next to Slug.</li>
        <li style={{ marginBottom: 8 }}><strong>Fill Excerpt</strong> (max 300 chars), write <strong>Body</strong>, upload <strong>Hero Image</strong>.</li>
        <li style={{ marginBottom: 8 }}><strong>Select Author, Section</strong>, set <strong>Published At</strong> to now.</li>
        <li style={{ marginBottom: 8 }}><strong>Click Publish</strong> — your article is live! 🎉</li>
      </ol>
    ),
  },
  {
    id: 'articles',
    title: '📰 Articles — Field Reference',
    content: (
      <>
        <FieldTable rows={articleFields} />
        <Tip>Body editor tip: Click + between paragraphs to insert inline images. Always fill Alt Text on every image.</Tip>
        <Warning>Clicking Save creates a draft — NOT visible on website. You must click Publish to go live.</Warning>
      </>
    ),
  },
  {
    id: 'videos',
    title: '🎬 Videos — Field Reference',
    content: (
      <>
        <FieldTable rows={videoFields} />
        <Tip>If video is already on YouTube or Vimeo, paste the URL in Embed URL — no file upload needed.</Tip>
        <Warning>Duration is in seconds, not minutes. A 3-minute video = 180 seconds.</Warning>
      </>
    ),
  },
  {
    id: 'authors',
    title: '✍️ Authors — Field Reference',
    content: (
      <>
        <p style={{ marginTop: 0 }}>Create author profiles before assigning them to articles.</p>
        <FieldTable rows={authorFields} />
        <Tip>After uploading the avatar, click on the person's face to set the hotspot. This keeps the face visible when the image is cropped.</Tip>
      </>
    ),
  },
  {
    id: 'sections-topics',
    title: '🗂️ Sections & Topics — Field Reference',
    content: (
      <>
        <p style={{ fontWeight: 600, marginTop: 0 }}>Sections</p>
        <FieldTable rows={sectionFields} />
        <Warning>Do not create or delete sections without admin approval. Sections affect the whole site navigation.</Warning>
        <p style={{ fontWeight: 600 }}>Topics</p>
        <FieldTable rows={topicFields} />
        <Tip>Toggle isTrending ON for topics that are currently in the news cycle. Turn it OFF when the story fades.</Tip>
      </>
    ),
  },
  {
    id: 'hindi',
    title: '🇮🇳 Hindi Content Workflow',
    content: (
      <>
        <ol style={{ paddingLeft: 20, margin: '0 0 12px 0' }}>
          <li style={{ marginBottom: 6 }}>In the Article form, scroll to the <strong>Language</strong> field.</li>
          <li style={{ marginBottom: 6 }}>Select <strong>hi</strong> from the dropdown.</li>
          <li style={{ marginBottom: 6 }}>A new field <strong>Hindi Category</strong> appears below Language.</li>
          <li style={{ marginBottom: 6 }}>Select the correct category:</li>
        </ol>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 12 }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={thStyle}>Hindi</th>
              <th style={thStyle}>English meaning</th>
            </tr>
          </thead>
          <tbody>
            {hindiCategories.map((c) => (
              <tr key={c.hindi} style={{ borderBottom: '1px solid #e8e8e8' }}>
                <td style={{ ...tdStyle, fontSize: 15 }}>{c.hindi}</td>
                <td style={tdStyle}>{c.english}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Warning>Hindi Category only appears when Language is set to 'hi'. If you don't see it, check the Language field first.</Warning>
      </>
    ),
  },
  {
    id: 'errors',
    title: '🚨 Common Mistakes & Fixes',
    content: (
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={thStyle}>Mistake</th>
            <th style={thStyle}>Fix</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Forgot to generate slug', 'Click Generate next to the Slug field before publishing'],
            ['Article not showing on website', 'You clicked Save, not Publish. Open article → click Publish'],
            ["Can't find author in dropdown", 'Author does not exist yet — create it in the Author section first'],
            ['Hindi Category not visible', "Set Language to 'hi' — the field only appears for Hindi articles"],
            ['Image upload taking very long', 'File may be too large. Compress it below 5 MB and try again'],
            ['Red error on required field', 'Fill in all required fields (Title, Slug, Excerpt, Author, Section, Published At) before publishing'],
          ].map(([mistake, fix]) => (
            <tr key={mistake} style={{ borderBottom: '1px solid #e8e8e8' }}>
              <td style={{ ...tdStyle, color: '#c0392b' }}>{mistake}</td>
              <td style={tdStyle}>{fix}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
]

export function HelpPage() {
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 24px', fontFamily: 'system-ui, sans-serif', color: '#1a1a1a' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Help & Guide</h1>
      <p style={{ color: '#555', marginBottom: 24, fontSize: 14 }}>
        Quick reference for Diarch News Sanity Studio. Click a section to expand it.
      </p>

      <Accordion sections={accordionSections} />

      <div style={{ marginTop: 24, padding: '14px 18px', background: '#f0f4ff', borderRadius: 8, fontSize: 13, color: '#3a3a6a' }}>
        <strong>Need more help?</strong> Watch the full KT video or read the detailed Worker Guide. Contact your editor-in-chief or admin if you're stuck.
      </div>
    </div>
  )
}

// The type (WEB-26, WEB-34): the system's faces, by role and not by size
// (display, title, body, detail, label, caption), three weights; and the
// three sizes of the text she may choose, which every role follows.

import { the_gallery } from '../../texts/index.ts'

const words = the_gallery.samples.the_system

export default { title: 'Foundations/Type', component: undefined }

const the_roles = [
  ['display', 'weight-display', 'line-tight'],
  ['title', 'weight-strong', 'line-tight'],
  ['body', 'weight-regular', 'line'],
  ['detail', 'weight-regular', 'line-snug'],
  ['label', 'weight-strong', 'line-tight'],
  ['caption', 'weight-regular', 'line-snug'],
] as const

const TheRoles = () => (
  <div class="gallery-type">
    {the_roles.map(([role, weight, line]) => (
      <p key={role}>
        <span
          style={{
            fontSize: `var(--text-${role})`,
            fontWeight: `var(--${weight})`,
            lineHeight: `var(--${line})`,
          }}
        >
          {words.the_roles[role]}
        </span>
        <code>
          --text-{role} · --{weight} · --{line}
        </code>
      </p>
    ))}
  </div>
)

export const the_roles_of_the_type = { render: () => <TheRoles /> }

export const the_faces = {
  render: () => (
    <div class="gallery-type">
      <p>
        <span>{words.a_sentence}</span>
        <code>--font</code>
      </p>
      <p>
        <span style={{ fontFamily: 'var(--font-fixed)' }}>relay.example · 0.1.0</span>
        <code>--font-fixed</code>
      </p>
    </div>
  ),
}

export const the_text_large = {
  render: () => (
    <div data-text-size="large">
      <TheRoles />
    </div>
  ),
}

export const the_text_larger = {
  render: () => (
    <div data-text-size="larger">
      <TheRoles />
    </div>
  ),
}

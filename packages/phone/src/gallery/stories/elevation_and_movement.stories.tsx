// The elevation and the movement (WEB-34): a shadow only under what
// floats, on the paper that floats; two durations and a third, three
// curves, each moving a dot as it moves the components (none with
// `prefers-reduced-motion`).

export default { title: 'Foundations/Elevation and movement', component: undefined }

const the_shadows = ['shadow-raised', 'shadow-floating', 'shadow-lifted'] as const
const the_durations = ['duration-short', 'duration-medium', 'duration-long'] as const
const the_curves = ['ease-out', 'ease-in', 'ease-in-out'] as const

export const the_shadows_of_what_floats = {
  render: () => (
    <ul class="gallery-shapes">
      {the_shadows.map((name) => (
        <li key={name}>
          <span
            data-part="shape"
            style={{
              borderRadius: 'var(--radius-m)',
              background: 'var(--paper-floating)',
              boxShadow: `var(--${name})`,
            }}
          />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}

export const the_durations_and_the_curves = {
  render: () => (
    <ul class="gallery-shapes">
      {the_durations.map((name) => (
        <li key={name}>
          <span data-part="moves" style={{ animationDuration: `calc(var(--${name}) * 4)` }} />
          <code>--{name} × 4</code>
        </li>
      ))}
      {the_curves.map((name) => (
        <li key={name}>
          <span data-part="moves" style={{ animationTimingFunction: `var(--${name})` }} />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}

import { useDemoDevice, type FrameMode } from './device'

const modes: { value: Exclude<FrameMode, 'auto'>; label: string }[] = [
  { value: 'desktop', label: 'Desktop' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'phone', label: 'Phone' },
]

function DeviceSwitcher() {
  const { frameMode, setFrameMode } = useDemoDevice()

  return (
    <fieldset className="demo-device-switcher">
      <legend>Preview size</legend>
      <div role="group" aria-label="Preview size">
        {modes.map((mode) => (
          <button
            key={mode.value}
            type="button"
            aria-pressed={frameMode === mode.value}
            className={frameMode === mode.value ? 'is-active' : ''}
            onClick={() => setFrameMode(mode.value)}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default DeviceSwitcher

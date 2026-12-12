import { useId } from 'react'
import Modal from 'react-modal'
import { getUkrainianName } from '../../utils/getUkrainianName'
import styles from './CharacterModal.module.css'

// Hides the rest of the app from screen readers while the modal is open.
Modal.setAppElement('#root')

const STATUS_CLASS = {
  alive: styles.statusAlive,
  dead: styles.statusDead,
}

// The API spells missing data as lowercase "unknown".
const formatValue = (value) => (value === 'unknown' ? 'Unknown' : value)

const hasValue = (value) => typeof value === 'string' && value.trim() !== ''

function CharacterDetails({ character, titleId, onClose }) {
  const { name, image, status, species, type, gender, origin, location } = character

  const rows = [
    { label: 'Species', value: species },
    { label: 'Type', value: type },
    { label: 'Gender', value: gender },
    { label: 'Origin', value: origin?.name },
    { label: 'Location', value: location?.name },
  ].filter((row) => hasValue(row.value))

  return (
    <div className={styles.content}>
      <button
        type="button"
        className={styles.closeButton}
        aria-label="Close"
        onClick={onClose}
      >
        {/* SVG instead of the "×" glyph: font metrics push the glyph off-centre. */}
        <svg
          className={styles.closeIcon}
          viewBox="0 0 16 16"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M3 3 13 13M13 3 3 13" />
        </svg>
      </button>
      {/* Empty alt: the heading names the character. */}
      <img className={styles.image} src={image} alt="" />
      <div className={styles.body}>
        <h2 id={titleId} className={styles.name}>
          {name} <span className={styles.nameUk}>({getUkrainianName(character)})</span>
        </h2>
        <dl className={styles.details}>
          {hasValue(status) && (
            <div className={styles.row}>
              <dt className={styles.label}>Status</dt>
              <dd className={styles.value}>
                <span
                  className={`${styles.statusDot} ${STATUS_CLASS[status.toLowerCase()] ?? ''}`}
                  aria-hidden="true"
                />
                {formatValue(status)}
              </dd>
            </div>
          )}
          {rows.map(({ label, value }) => (
            <div key={label} className={styles.row}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>{formatValue(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

// Stays mounted and toggles isOpen: mounting react-modal already open leaves
// its body class and aria-hidden behind after close under StrictMode.
function CharacterModal({ character, onClose }) {
  const titleId = useId()

  return (
    // react-modal calls onRequestClose on Esc and on an overlay click.
    <Modal
      isOpen={character !== null}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
      aria={{ labelledby: titleId }}
    >
      {character && (
        <CharacterDetails character={character} titleId={titleId} onClose={onClose} />
      )}
    </Modal>
  )
}

export default CharacterModal

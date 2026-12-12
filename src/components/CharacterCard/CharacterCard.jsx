import { getUkrainianName } from '../../utils/getUkrainianName'
import styles from './CharacterCard.module.css'

function CharacterCard({ character }) {
  const { name, image, species, origin } = character

  return (
    <article className={styles.card}>
      {/* Empty alt: the heading below already names the character. */}
      <img className={styles.image} src={image} alt="" loading="lazy" />
      <div className={styles.body}>
        <h2 className={styles.name}>
          {name} <span className={styles.nameUk}>({getUkrainianName(character)})</span>
        </h2>
        <dl className={styles.details}>
          <div className={styles.row}>
            <dt className={styles.label}>Species</dt>
            <dd className={styles.value}>{species}</dd>
          </div>
          <div className={styles.row}>
            <dt className={styles.label}>Origin</dt>
            <dd className={styles.value}>{origin.name}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export default CharacterCard

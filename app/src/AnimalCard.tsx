
type AnimalCardProps = {
  id: number | string
  name: string
  type: string
  description: string
}

function AnimalCard(props: AnimalCardProps) {
  function openAnimal() {
    window.location.hash = `/item/${props.id}`
  }

  return (
    <article className="animal-card">
      <h3>{props.name}</h3>
      <p>Type: {props.type}</p>
      <p>{props.description}</p>

      <button onClick={openAnimal}>
        View details
      </button>
    </article>
  )
}

export default AnimalCard

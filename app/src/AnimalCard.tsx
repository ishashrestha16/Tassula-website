
type AnimalCardProps = {
<<<<<<< HEAD
  name: string;
  type: string;
  description: string;
};

function AnimalCard(props: AnimalCardProps) {
=======
  id: number | string
  name: string
  type: string
  description: string
}

function AnimalCard(props: AnimalCardProps) {
  function openAnimal() {
    window.location.hash = `/item/${props.id}`
  }

>>>>>>> e6f49aae0535b6559be135a9ac328e23154bc505
  return (
    <article className="animal-card">
      <h3>{props.name}</h3>
      <p>Type: {props.type}</p>
      <p>{props.description}</p>
<<<<<<< HEAD
    </article>
  );
}

export default AnimalCard;
=======

      <button onClick={openAnimal}>
        View details
      </button>
    </article>
  )
}

export default AnimalCard
>>>>>>> e6f49aae0535b6559be135a9ac328e23154bc505

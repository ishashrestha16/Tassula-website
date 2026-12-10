
type AnimalCardProps = {
  name: string;
  type: string;
  description: string;
};

function AnimalCard(props: AnimalCardProps) {
  return (
    <article className="animal-card">
      <h3>{props.name}</h3>
      <p>Type: {props.type}</p>
      <p>{props.description}</p>
    </article>
  );
}

export default AnimalCard;

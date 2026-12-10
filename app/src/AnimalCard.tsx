// Define the type here to fix the missing './types' error
export interface Animal {
  id: string | number;
  name?: string;
  species?: string;
  kind?: string;
  story?: string;
  image?: string;
  adopted?: boolean;
  arrived?: string;
}

interface AnimalCardProps {
  animal: Animal;
}

export function AnimalCard({ animal }: AnimalCardProps) {
  const name = animal.name || "Unknown Animal";
  const story = animal.story || "No story yet.";
  const kind = animal.kind || animal.species || "Animal";
  
  let waitingText = "";
  if (animal.arrived) {
    const arrival = new Date(animal.arrived + 'T12:00');
    if (!isNaN(arrival.getTime())) {
      const today = new Date();
      const diffDays = Math.ceil(Math.abs(today.getTime() - arrival.getTime()) / (1000 * 60 * 60 * 24));
      if (!isNaN(diffDays)) waitingText = ` (Waiting for ${diffDays} days)`;
    }
  }

  return (
    <article className="animal-card">
      {animal.image && (
        <img 
          src={animal.image} 
          alt={`Photo of ${name}`} 
          onError={(e) => (e.currentTarget.style.display = 'none')} 
        />
      )}
      <h3>{name} ({kind}) {waitingText}</h3>
      <p>{story}</p>
    </article>
  );
}
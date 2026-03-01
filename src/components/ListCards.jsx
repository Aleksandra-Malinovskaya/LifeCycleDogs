import { CardOfDog } from "./CardOfDog";

function ListCards({ masofDogs }) {
  return (
    <>
      <div className="galery">
        {masofDogs.map((item) => (
          <CardOfDog img={item} key={item} />
        ))}
      </div>
    </>
  );
}

export { ListCards };

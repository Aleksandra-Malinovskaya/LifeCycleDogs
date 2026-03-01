import { useEffect } from "react";
import { useState } from "react";
import { ListCards } from "./ListCards";

function Galery() {
  const [masOfDogs, setMasOfDogs] = useState([]);
  const [count, setCount] = useState(3);
  const [numberClick, setNumberClick] = useState(0);
  const [isLoading, setLoading] = useState(false);
  const [breeds, setBreeds] = useState({});
  const [breed, setBreed] = useState("");
  useEffect(() => {
    let responce = fetch("https://dog.ceo/api/breeds/list/all", {
      method: "GET",
    });
    responce
      .then((res) => res.json())
      .then((res) => {
        const allBreeds = res.message;
        setBreeds(allBreeds);
        const breedList = Object.keys(allBreeds);
        setBreed(breedList[0]);
      })
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (!breed) return;
    setLoading(true);
    let responce = fetch(
      `https://dog.ceo/api/breed/${breed}/images/random/${count}`,
      {
        method: "GET",
      }
    );
    responce
      .then((res) => res.json())
      .then((res) => {
        setMasOfDogs(res.message);
        setLoading(false);
      })
      .catch((error) => setLoading(false));
  }, [numberClick, breed]);
  return (
    <>
      {isLoading ? (
        <p>Загрузка...</p>
      ) : (
        <>
          <h3>Галерея собак</h3>
          <p>Картинки обновлены {numberClick} раз(а)</p>
          <select
            size={1}
            value={breed}
            onChange={(event) => {
              setBreed(event.target.value);
              setNumberClick((numberClick) => numberClick + 1);
            }}
          >
            {Object.keys(breeds).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <div className="see">
            <p>Показать</p>
            <input
              min={1}
              max={50}
              value={count}
              type="number"
              onChange={(event) => setCount(event.target.value)}
            ></input>
            <button
              onClick={() => setNumberClick((numberClick) => numberClick + 1)}
            >
              Обновить
            </button>
          </div>
          <ListCards masofDogs={masOfDogs} />
        </>
      )}
    </>
  );
}

export { Galery };

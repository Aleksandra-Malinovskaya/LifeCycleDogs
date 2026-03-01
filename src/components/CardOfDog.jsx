function CardOfDog({ img, item }) {
  return (
    <div className="card" key={item}>
      <img src={img} />
    </div>
  );
}

export { CardOfDog };

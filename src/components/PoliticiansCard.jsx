export default function PoliticiansCard({ image, name, position, biography }) {
  console.log("Card");
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img
        src={image}
        className="card-img-top"
        alt={name}
        onError={(e) =>
          (e.target.src =
            "https://media.istockphoto.com/id/1980276924/vector/no-photo-thumbnail-graphic-element-no-found-or-available-image-in-the-gallery-or-album-flat.jpg?s=612x612&w=0&k=20&c=ZBE3NqfzIeHGDPkyvulUw14SaWfDj2rZtyiKv3toItk=")
        }
      />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <span>
          <b>{position}</b>
        </span>
        <p className="card-text">{biography}</p>
      </div>
    </div>
  );
}

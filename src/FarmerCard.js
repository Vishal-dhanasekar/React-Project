function FarmerCard(props) {
    return (
      <div style={{ border: "2px solid green", padding: "10px", margin: "10px" }}>
        <h2>{props.name}</h2>
        <p>Location: {props.location}</p>
        <p>Favorite Crop: {props.crop}</p>
      </div>
    );
  }
  
  export default FarmerCard;
  
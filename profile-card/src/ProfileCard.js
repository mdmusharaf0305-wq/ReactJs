import PropTypes from "prop-types";
import "./ProfileCard.css"

 function ProfileCard(props) {
    return (
        <div className="profile-card">
            <img src={props.imageurl} alt="" />
            <h2>{props.name}</h2>
            <h2>{props.age}</h2>
            <p>{props.description}</p>
        </div>
    )
}

ProfileCard.propTypes = {
    imageurl: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired
}

export default ProfileCard;

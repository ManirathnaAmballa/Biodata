const Bio = () => {
    const age = 21;

    return (
        <div className="bio">
            <h2>MY BIO DATA</h2>

            <hr />

            <h2>Personal Details</h2>

            <p><strong>Name:</strong> Manirathna Amballa</p>
            <p><strong>Father's Name:</strong> Rajendra Amballa</p>
            <p><strong>Mother's Name:</strong> Rupa Amballa</p>
            <p><strong>Age:</strong> {age}</p>
            <p><strong>Date of Birth:</strong> 11/06/2005</p>
            <p><strong>Gender:</strong> Female</p>
            <p><strong>Marital Status:</strong> Single</p>
            <p><strong>Nationality:</strong> Indian</p>
            <p><strong>Blood Group:</strong> O+</p>
        </div>
    );
};

export default Bio;
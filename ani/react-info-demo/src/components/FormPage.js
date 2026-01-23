import React, { useState } from 'react';

function FormPage({ onSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        regno: ''
    });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Try to submit the form
        const isSuccess = onSubmit(formData);

        if (isSuccess) {
            // Reset form after successful submission
            setFormData({
                name: '',
                age: '',
                regno: ''
            });

            // Show success message
            setSuccessMessage('Student successfully added to database!');

            // Hide message after 3 seconds
            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);
        } else {
            // Show error message for duplicate
            setErrorMessage(`Registration number "${formData.regno}" already exists in the database!`);

            // Hide error message after 4 seconds
            setTimeout(() => {
                setErrorMessage('');
            }, 4000);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                {successMessage && (
                    <div className="success-message">
                        ✓ {successMessage}
                    </div>
                )}
                {errorMessage && (
                    <div className="error-message">
                        ⚠️ {errorMessage}
                    </div>
                )}
                <h1 className="form-title">Student Registration Form</h1>
                <p className="form-subtitle">Please fill out the form below to register</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="name">Name *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-input"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter your full name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="age">Age *</label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            className="form-input"
                            value={formData.age}
                            onChange={handleChange}
                            required
                            min="1"
                            max="120"
                            placeholder="Enter your age"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="regno">Registration Number *</label>
                        <input
                            type="text"
                            id="regno"
                            name="regno"
                            className="form-input"
                            value={formData.regno}
                            onChange={handleChange}
                            required
                            placeholder="Enter registration number (e.g., REG001)"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        <span style={{ position: 'relative', zIndex: 1 }}>Add to Database</span>
                    </button>
                </form>
            </div>
        </div>
    );
}

export default FormPage;

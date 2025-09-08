import { useState } from 'react';

function ContactUs() {
  // State for all form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneType, setPhoneType] = useState('');
  const [comments, setComments] = useState('');

  // Handle form submission
  const onSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    // Create an object with all the contact information
    const contactUsInformation = {
      name,
      email,
      phone,
      phoneType,
      comments,
      submittedOn: new Date()
    };

    console.log(contactUsInformation);

    // Reset the form
    setName('');
    setEmail('');
    setPhone('');
    setPhoneType('');
    setComments('');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', textAlign: 'left' }}>
      <h2>Contact Us</h2>
      <form onSubmit={onSubmit}>
        {/* Name input */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor='name'>Name:</label>
          <input
            id='name'
            type='text'
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder='Enter your name'
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.3rem' }}
          />
        </div>

        {/* Email input */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor='email'>Email:</label>
          <input
            id='email'
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder='Enter your email'
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.3rem' }}
          />
        </div>

        {/* Phone input + select */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor='phone'>Phone:</label>
          <input
            id='phone'
            type='text'
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder='Enter your phone number'
            style={{ width: '60%', padding: '0.5rem', marginRight: '0.5rem', marginTop: '0.3rem' }}
          />
          <select
            name='phoneType'
            value={phoneType}
            onChange={e => setPhoneType(e.target.value)}
            style={{ width: '35%', padding: '0.5rem', marginTop: '0.3rem' }}
          >
            <option value='' disabled>
              Select a phone type...
            </option>
            <option value='Home'>Home</option>
            <option value='Work'>Work</option>
            <option value='Mobile'>Mobile</option>
          </select>
        </div>

        {/* Comments textarea */}
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor='comments'>Comments:</label>
          <textarea
            id='comments'
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder='Enter your comments'
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.3rem' }}
          />
        </div>

        <button type='submit' style={{ padding: '0.5rem 1rem' }}>Submit</button>
      </form>

      {/* Display current state */}
      <div style={{ marginTop: '1rem' }}>
        <p><strong>Current Input:</strong></p>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Phone: {phone} ({phoneType})</p>
        <p>Comments: {comments}</p>
      </div>
    </div>
  );
}

export default ContactUs;


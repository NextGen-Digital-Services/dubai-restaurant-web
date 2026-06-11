import { useState } from 'react';

export default function useReservationForm() {
  const initialFields = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    date: '',
    time: '7:30 PM',
    guests: '2 Guests',
    occasion: 'None',
    specialRequests: ''
  };

  const [fields, setFields] = useState(initialFields);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFields(initialFields);
    setSubmitted(false);
  };

  return { fields, handleChange, handleSubmit, submitted, resetForm };
}

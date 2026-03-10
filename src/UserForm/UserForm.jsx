import { useState } from 'react';
import './UserForm.css';

function UserForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    codeOfGroup: '',
    email: ''
  });

  return (
    <div className="userForm">
      <form>
        <fieldset className="userFieldset">
          <label htmlFor='inputFirstName'>First Name</label>
          <input
            id="inputFirstName"
            // Тут відбувається зміна параметру у formData. Тобто оновлення інформації та рендеринг
            // Я колись використовував перевірку prev і при true -> виконувати оновлення, а інакше null, але я вже не пам'ятаю навіщо це. Мабуть, для оптимізації
            onChange={(e) => setFormData((prev) => (
              {
                ...prev,
                firstName: e.target.value || ''
              }
            ))}
          >
          </input>
          <label htmlFor='inputLastName'>Last Name</label>
          <input
            id="inputLastName"
            onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value || '' }))}
          >
          </input>
          <label htmlFor='inputCodeOfGroup'>Code of Group</label>
          <input
            id="inputCodeOfGroup"
            onChange={(e) => setFormData((prev) => ({ ...prev, codeOfGroup: e.target.value || '' }))}
          >
          </input>
          <label htmlFor='inputEmail'>Email</label>
          <input
            id="inputEmail"
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value || '' }))}
          >
          </input>
        </fieldset>
      </form>
      <div>
        <p>
          <b>First Name:</b> {formData.firstName}
        </p>
        <p>
          <b>Last Name:</b> {formData.lastName}
        </p>
        <p>
          <b>Code of Group:</b> {formData.codeOfGroup}
        </p>
        <p>
          <b>Email:</b> {formData.email}
        </p>
      </div>
    </div>
  );
}

export default UserForm;
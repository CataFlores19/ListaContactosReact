import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

export const ContactCard = ({ contact, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    onEdit(contact);
    navigate(`/add-contact/${contact.id}`);
  };

  const handleDelete = () => {
    onDelete(contact.id);
  };

  return (
    <div className="card mb-3 contact-card">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-2">
            <div className="contact-avatar">
              {contact.name?.charAt(0).toUpperCase() || 'N'}
            </div>
          </div>
          
          <div className="col-8">
            <h5 className="card-title mb-2">{contact.name}</h5>
            <div className="contact-info-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>{contact.address}</span>
            </div>
            <div className="contact-info-item">
              <i className="fas fa-phone"></i>
              <span>{contact.phone}</span>
            </div>
            <div className="contact-info-item">
              <i className="fas fa-envelope"></i>
              <span>{contact.email}</span>
            </div>
          </div>
          
          <div className="col-2 text-end">
            <div className="contact-actions">
              <button 
                type="button" 
                className="btn btn-outline-primary btn-sm"
                onClick={handleEdit}
                title="Editar contacto"
              >
                <i className="fas fa-edit"></i>
              </button>
              <button 
                type="button" 
                className="btn btn-outline-danger btn-sm"
                onClick={handleDelete}
                title="Eliminar contacto"
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ContactCard.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    address: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
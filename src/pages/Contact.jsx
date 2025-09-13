import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useGlobalReducer from '../hooks/useGlobalReducer.jsx';
import { ContactCard } from '../components/ContactCard.jsx';
import { ConfirmModal } from '../components/ConfirmModal.jsx';

export const Contact = () => {
  const { store, dispatch } = useGlobalReducer();
  const [showModal, setShowModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);

  const API_BASE_URL = 'https://playground.4geeks.com/contact';
  const DEFAULT_AGENDA_SLUG = 'mi-agenda';

  // Cargar la agenda y sus contactos
  const loadAgenda = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // Primero intentamos obtener la agenda
      const response = await fetch(`${API_BASE_URL}/agendas/${DEFAULT_AGENDA_SLUG}`);
      
      let agenda;
      if (response.ok) {
        agenda = await response.json();
      } else if (response.status === 404) {
        // Si no existe, la creamos
        const createResponse = await fetch(`${API_BASE_URL}/agendas/${DEFAULT_AGENDA_SLUG}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        if (createResponse.ok) {
          // Después de crear, obtenemos la agenda con los contactos
          const getResponse = await fetch(`${API_BASE_URL}/agendas/${DEFAULT_AGENDA_SLUG}`);
          agenda = await getResponse.json();
        } else {
          throw new Error('Error al crear la agenda');
        }
      } else {
        throw new Error('Error al obtener la agenda');
      }

      dispatch({ type: 'SET_AGENDA', payload: agenda });
      dispatch({ type: 'SET_CONTACTS', payload: agenda.contacts || [] });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  // Eliminar un contacto
  const removeContact = async (contactId) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const response = await fetch(`${API_BASE_URL}/agendas/${DEFAULT_AGENDA_SLUG}/contacts/${contactId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Error al eliminar contacto');
      }
      
      dispatch({ type: 'DELETE_CONTACT', payload: contactId });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  useEffect(() => {
    loadAgenda();
  }, []);

  const handleEditContact = (contact) => {
    dispatch({ type: 'SET_CURRENT_CONTACT', payload: contact });
  };

  const handleDeleteContact = (contactId) => {
    const contact = store.contacts.find(c => c.id === contactId);
    setContactToDelete(contact);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    if (contactToDelete) {
      try {
        await removeContact(contactToDelete.id);
        setShowModal(false);
        setContactToDelete(null);
      } catch (error) {
        console.error('Error al eliminar contacto:', error);
      }
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setContactToDelete(null);
  };

  if (store.loading) {
    return (
      <div className="container mt-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (store.error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          {store.error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-end mb-3">
            <Link to="/add-contact" className="btn btn-success">
              Add new contact
            </Link>
          </div>
          
          {store.contacts.length === 0 ? (
            <div className="text-center py-5">
              <h3>No hay contactos</h3>
              <p className="text-muted">Comienza agregando tu primer contacto</p>
              <Link to="/add-contact" className="btn btn-primary">
                Agregar Contacto
              </Link>
            </div>
          ) : (
            <div>
              {store.contacts.map(contact => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={handleEditContact}
                  onDelete={handleDeleteContact}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        show={showModal}
        title="Are you sure?"
        message={contactToDelete ? 
          `If you delete this thing the entire universe will go down!` : 
          'Esta acción no se puede deshacer.'
        }
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};
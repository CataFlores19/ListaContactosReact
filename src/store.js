export const initialStore=()=>{
  return{
    message: null,
    contacts: [],
    currentContact: null,
    agenda: null,
    loading: false,
    error: null
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'SET_LOADING':
      return {
        ...store,
        loading: action.payload
      };
    
    case 'SET_ERROR':
      return {
        ...store,
        error: action.payload,
        loading: false
      };
    
    case 'SET_CONTACTS':
      return {
        ...store,
        contacts: action.payload,
        loading: false,
        error: null
      };
    
    case 'ADD_CONTACT':
      return {
        ...store,
        contacts: [...store.contacts, action.payload],
        loading: false,
        error: null
      };
    
    case 'UPDATE_CONTACT':
      return {
        ...store,
        contacts: store.contacts.map(contact => 
          contact.id === action.payload.id ? action.payload : contact
        ),
        currentContact: null,
        loading: false,
        error: null
      };
    
    case 'DELETE_CONTACT':
      return {
        ...store,
        contacts: store.contacts.filter(contact => contact.id !== action.payload),
        loading: false,
        error: null
      };
    
    case 'SET_CURRENT_CONTACT':
      return {
        ...store,
        currentContact: action.payload
      };
    
    case 'SET_AGENDA':
      return {
        ...store,
        agenda: action.payload
      };
    
    default:
      return store;
  }    
}

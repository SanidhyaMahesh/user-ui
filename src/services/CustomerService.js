const API_URL = "http://localhost:8087/customers";

// Get all customers
const getAll = () => {
    return fetch(API_URL)
        .then(res => res.json());
};

// Create a new customer
const addCustomer  = (customer) => {
    return fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(customer)
    }).then(res => res.json());
};

// Delete a customer by ID
const remove = (id) => {
    return fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
};

// Export the service
const CustomerService = {
    getAll,
    addCustomer,
    remove
};

export default CustomerService;
